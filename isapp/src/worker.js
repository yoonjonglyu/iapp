import { SUB_APP_ROUTES } from './routes.config.js';

// 긴 prefix가 먼저 매칭되도록 정렬 (예: /app/sub -> /app 순서)
const SORTED_ROUTES = [...SUB_APP_ROUTES].sort(
  (a, b) => b.prefix.length - a.prefix.length
);

function matchRoute(pathname) {
  for (const route of SORTED_ROUTES) {
    const prefix = route.prefix.endsWith('/')
      ? route.prefix.slice(0, -1)
      : route.prefix;
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
      return { ...route, normalizedPrefix: prefix };
    }
  }
  return null;
}

function buildTargetPath(pathname, normalizedPrefix, stripPrefix) {
  if (!stripPrefix) return pathname;
  const stripped = pathname.slice(normalizedPrefix.length);
  return stripped.startsWith('/') ? stripped : `/${stripped}`;
}

function rewriteRedirectLocation(response, upstreamOrigin, publicOrigin) {
  const location = response.headers.get('location');
  if (!location || !upstreamOrigin) return response;

  try {
    const locUrl = new URL(location, upstreamOrigin);
    if (locUrl.origin === new URL(upstreamOrigin).origin) {
      const rewritten = new Response(response.body, response);
      rewritten.headers.set(
        'Location',
        `${publicOrigin}${locUrl.pathname}${locUrl.search}${locUrl.hash}`
      );
      return rewritten;
    }
  } catch {
    // 상대 경로나 파싱 불가 헤더는 그대로 유지
  }
  return response;
}

function withDiagnosticHeaders(response, routeId, mode) {
  const headers = new Headers(response.headers);
  headers.set('X-Bound-App', routeId);
  headers.set('X-Bound-Mode', mode);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function rewriteHtmlAssetPaths(response, prefix) {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('text/html')) {
    return response;
  }

  const prefixAttr = (attrName) => ({
    element(el) {
      const val = el.getAttribute(attrName);
      if (
        val &&
        val.startsWith('/') &&
        !val.startsWith('//') &&
        val !== prefix &&
        !val.startsWith(`${prefix}/`)
      ) {
        el.setAttribute(attrName, `${prefix}${val}`);
      }
    },
  });

  return new HTMLRewriter()
    .on('script[src]', prefixAttr('src'))
    .on('link[href]', prefixAttr('href'))
    .on('img[src]', prefixAttr('src'))
    .on('source[src]', prefixAttr('src'))
    .transform(response);
}

async function forwardRequest(request, env, route, url) {
  const targetPath = buildTargetPath(
    url.pathname,
    route.normalizedPrefix,
    Boolean(route.stripPrefix)
  );
  const serviceBinding =
    route.binding && env && typeof env[route.binding]?.fetch === 'function'
      ? env[route.binding]
      : null;

  // 1) Cloudflare Worker Service Binding 우선 처리 (무지연 내부 호출)
  if (serviceBinding) {
    const targetUrl = new URL(`${targetPath}${url.search}`, url.origin);
    const headers = new Headers(request.headers);
    headers.set('X-Forwarded-Host', url.host);
    headers.set('X-Forwarded-Proto', url.protocol.replace(':', ''));

    const init = {
      method: request.method,
      headers,
      redirect: 'manual',
    };
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      init.body = request.body;
    }

    const res = await serviceBinding.fetch(new Request(targetUrl.toString(), init));
    const processed =
      route.stripPrefix && route.rewriteHtmlPaths
        ? rewriteHtmlAssetPaths(res, route.normalizedPrefix)
        : res;
    return withDiagnosticHeaders(processed, route.id, 'service-binding');
  }

  // 2) Cloudflare Pages (*.pages.dev) 또는 외부 origin HTTP 프록시 처리
  const resolvedOrigin =
    route.origin || (route.originEnvVar ? env?.[route.originEnvVar] : null);
  if (resolvedOrigin) {
    const upstreamBase = resolvedOrigin.replace(/\/$/, '');
    const upstreamUrl = new URL(`${targetPath}${url.search}`, upstreamBase);
    const headers = new Headers(request.headers);
    headers.delete('host');
    headers.set('X-Forwarded-Host', url.host);
    headers.set('X-Forwarded-Proto', url.protocol.replace(':', ''));

    const init = {
      method: request.method,
      headers,
      redirect: 'manual',
    };
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      init.body = request.body;
    }

    const upstreamRes = await fetch(upstreamUrl.toString(), init);
    const rewrittenRes = rewriteRedirectLocation(
      upstreamRes,
      upstreamBase,
      url.origin
    );
    const processed =
      route.stripPrefix && route.rewriteHtmlPaths
        ? rewriteHtmlAssetPaths(rewrittenRes, route.normalizedPrefix)
        : rewrittenRes;
    return withDiagnosticHeaders(processed, route.id, 'pages-proxy');
  }

  return new Response(
    JSON.stringify({
      error: 'Upstream not configured',
      app: route.id,
      message: `No service binding (${route.binding}) or origin env var (${route.originEnvVar}) is configured for ${route.prefix}.`,
    }),
    {
      status: 502,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    }
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. 헬스 체크 엔드포인트 (기존 functions/api/health.ts 호환)
    if (url.pathname === '/api/health') {
      return new Response(
        JSON.stringify({
          status: 'healthy',
          service: 'isapp',
          routes: SORTED_ROUTES.map((route) => {
            const hasService =
              route.binding && typeof env?.[route.binding]?.fetch === 'function';
            const hasOrigin = Boolean(
              route.origin || (route.originEnvVar && env?.[route.originEnvVar])
            );
            return {
              id: route.id,
              prefix: route.prefix,
              mode: hasService
                ? 'service-binding'
                : hasOrigin
                  ? 'pages-proxy'
                  : 'unconfigured',
            };
          }),
        }),
        {
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store',
          },
        }
      );
    }

    // 2. 하위 앱 라우팅 (Workers Service Binding / Pages HTTP Proxy)
    const matched = matchRoute(url.pathname);
    if (matched) {
      if (url.pathname === matched.normalizedPrefix) {
        return Response.redirect(
          `${url.origin}${matched.normalizedPrefix}/${url.search}`,
          308
        );
      }
      return forwardRequest(request, env, matched, url);
    }

    // 3. 기본 정적 자산(IsApp SPA) 서빙
    return env.ASSETS.fetch(request);
  },
};
