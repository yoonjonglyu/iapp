/**
 * Cloudflare Hybrid Sub-App Route Registry
 *
 * 메인 Worker: `apps` (app.ryuislabs.com)
 * Workers(Service Binding)와 Cloudflare Pages(HTTP 프록시)를 동시에 지원합니다.
 *
 * 새 하위 앱 추가 방법:
 * 1. 아래 SUB_APP_ROUTES 배열에 앱 항목을 추가합니다.
 * 2. 루트 `wrangler.jsonc` 및 `isapp/wrangler.jsonc`의 `assets.run_worker_first`에
 *    `"/앱경로"`, `"/앱경로/*"`를 추가합니다.
 * 3. Worker 프로젝트인 경우 `wrangler.jsonc`의 `services` 배열에 바인딩을 추가합니다.
 *    (바인딩 이름은 Cloudflare 대시보드의 서비스 바인딩 이름과 정확히 일치해야 합니다.)
 * 4. Pages 프로젝트인 경우 Cloudflare 대시보드 환경 변수(또는 `wrangler.jsonc`의 `vars`)에
 *    `originEnvVar`로 지정한 키(예: `MY_APP_ORIGIN`)로 실제 배포 URL을 설정합니다.
 */
export const SUB_APP_ROUTES = [
  {
    id: 'logos-path',
    prefix: '/logos-path',
    // 대시보드 서비스 바인딩: WORKER_0 -> logos-path
    binding: 'WORKER_0',
    originEnvVar: 'LOGOS_PATH_ORIGIN',
    stripPrefix: true,
    rewriteHtmlPaths: true,
  },
  {
    id: 'mindtower',
    prefix: '/mindtower',
    // 대시보드 서비스 바인딩: mindtower -> mindtower
    binding: 'mindtower',
    originEnvVar: 'MINDTOWER_ORIGIN',
    stripPrefix: true,
    rewriteHtmlPaths: true,
  },
];
