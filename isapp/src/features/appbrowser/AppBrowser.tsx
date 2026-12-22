import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled, { keyframes } from 'styled-components';
import { ExternalLink, Lock, RotateCw, X } from 'lucide-react';

export interface AppBrowserProps {
  initialUrl: string;
  appName?: string;
  handleClose?: () => void;
}

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(5, 6, 8, 0.72);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  padding: 0;

  @media (min-width: 521px) {
    padding: 20px;
  }
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100dvh;
  max-height: 100dvh;
  background-color: var(--bg-primary);
  overflow: hidden;
  animation: ${slideUp} 0.26s var(--ease-spring);

  @media (min-width: 521px) {
    width: min(100%, 520px);
    height: calc(100dvh - 40px);
    max-height: calc(100dvh - 40px);
    border-radius: 26px;
    border: 1px solid rgba(239, 234, 224, 0.14);
    box-shadow: 0 28px 64px -16px rgba(0, 0, 0, 0.8);
  }
`;

const HeaderBar = styled.div`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: rgba(11, 12, 15, 0.94);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--glass-border);
  padding: 8px 12px 10px 12px;
  gap: 8px;
`;

const DragHandle = styled.div`
  width: 34px;
  height: 3.5px;
  background: rgba(239, 234, 224, 0.18);
  border-radius: var(--radius-full);
  margin: 2px auto 0 auto;
`;

const NavRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

const ActionBtn = styled.button`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--glass-border);
  transition: all 0.2s var(--ease-spring);

  &:hover {
    color: var(--text-primary);
    background: rgba(255, 255, 255, 0.09);
    border-color: var(--glass-border-highlight);
  }

  &.close-btn {
    color: var(--accent-vermilion);
    background: rgba(199, 107, 99, 0.08);
    border-color: rgba(199, 107, 99, 0.24);

    &:hover {
      background: rgba(199, 107, 99, 0.18);
      color: #e6958e;
    }
  }
`;

const UrlCapsule = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 12px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-full);
  color: var(--text-secondary);
  font-size: 0.75rem;
  overflow: hidden;

  .lock-icon {
    color: var(--accent-jade);
    flex-shrink: 0;
  }

  .url-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const IframeWrapper = styled.div`
  flex: 1;
  min-height: 0;
  position: relative;
  background: #0d0e11;
  overflow: auto;
  -webkit-overflow-scrolling: touch;
`;

const StyledIframe = styled.iframe`
  display: block;
  width: 100%;
  height: 100%;
  border: none;
  background: #0d0e11;
`;

const AppBrowser: React.FC<AppBrowserProps> = ({
  initialUrl,
  appName,
  handleClose,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isRotating, setIsRotating] = useState(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && handleClose) {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [handleClose]);

  const getDomain = (rawUrl: string) => {
    try {
      const parsed = new URL(rawUrl, window.location.origin);
      return `${parsed.hostname}${parsed.pathname === '/' ? '' : parsed.pathname}`;
    } catch {
      return rawUrl;
    }
  };

  const handleReload = () => {
    setIsRotating(true);
    if (iframeRef.current) {
      iframeRef.current.src = initialUrl;
    }
    setTimeout(() => setIsRotating(false), 700);
  };

  const handleOpenExternal = () => {
    window.open(initialUrl, '_blank', 'noopener,noreferrer');
  };

  const content = (
    <Backdrop onClick={handleClose}>
      <Container onClick={(e) => e.stopPropagation()}>
        <HeaderBar>
          <DragHandle />
          <NavRow>
            <ActionBtn
              type="button"
              className="pressable"
              onClick={handleReload}
              title="새로고침"
              aria-label="새로고침"
            >
              <RotateCw
                size={14}
                style={{
                  transform: isRotating ? 'rotate(360deg)' : 'none',
                  transition: 'transform 0.7s ease',
                }}
              />
            </ActionBtn>

            <UrlCapsule>
              <Lock className="lock-icon" size={11} />
              <span className="url-text">
                {appName ? `${appName} · ${getDomain(initialUrl)}` : getDomain(initialUrl)}
              </span>
            </UrlCapsule>

            <ActionBtn
              type="button"
              className="pressable"
              onClick={handleOpenExternal}
              title="새 창에서 열기"
              aria-label="새 창에서 열기"
            >
              <ExternalLink size={14} />
            </ActionBtn>

            <ActionBtn
              type="button"
              className="close-btn pressable"
              onClick={handleClose}
              title="닫기"
              aria-label="닫기"
            >
              <X size={15} />
            </ActionBtn>
          </NavRow>
        </HeaderBar>

        <IframeWrapper>
          <StyledIframe
            ref={iframeRef}
            src={initialUrl}
            title={appName || 'App Browser'}
            scrolling="yes"
          />
        </IframeWrapper>
      </Container>
    </Backdrop>
  );

  return createPortal(content, document.body);
};

export default AppBrowser;
