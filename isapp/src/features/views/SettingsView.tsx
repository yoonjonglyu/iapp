import React, { useState } from 'react';
import styled from 'styled-components';
import {
  Smartphone,
  GitFork,
  Trash2,
  CheckCircle,
  Moon,
} from 'lucide-react';

const Container = styled.div`
  width: 100%;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  box-sizing: border-box;
`;

const ProfileCard = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px;
  background: rgba(255, 255, 255, 0.024);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);

  .avatar {
    width: 46px;
    height: 46px;
    border-radius: 12px;
    background: var(--accent-parchment);
    color: #0d0e11;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.92rem;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .meta {
    display: flex;
    flex-direction: column;
    gap: 3px;

    .name {
      font-size: 0.98rem;
      font-weight: 600;
      color: var(--text-primary);
      letter-spacing: -0.01em;
    }

    .desc {
      font-size: 0.74rem;
      color: var(--text-muted);
    }
  }
`;

const SectionGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  h4 {
    font-size: 0.7rem;
    font-weight: 600;
    color: var(--text-muted);
    padding: 0 2px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
`;

const MenuList = styled.div`
  display: flex;
  flex-direction: column;
  background: rgba(255, 255, 255, 0.024);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
`;

const MenuItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);

  &:last-child {
    border-bottom: none;
  }

  .left {
    display: flex;
    align-items: center;
    gap: 11px;
    color: var(--text-primary);
    font-size: 0.84rem;
    font-weight: 500;
  }

  .right {
    font-size: 0.76rem;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    gap: 6px;
  }
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--accent-vermilion);
  font-size: 0.82rem;
  font-weight: 500;
  padding: 12px 16px;
  width: 100%;
  border-radius: var(--radius-lg);
  background: rgba(199, 107, 99, 0.08);
  border: 1px solid rgba(199, 107, 99, 0.22);
  transition: all 0.2s ease;

  &:hover {
    background: rgba(199, 107, 99, 0.14);
  }
`;

const SettingsView: React.FC = () => {
  const [cleared, setCleared] = useState(false);

  const handleClearRecent = () => {
    localStorage.removeItem('recentApps');
    setCleared(true);
    setTimeout(() => {
      window.location.reload();
    }, 600);
  };

  return (
    <Container>
      <ProfileCard>
        <img
          src="/favicon.svg"
          alt="IsApp"
          style={{ width: 46, height: 46, borderRadius: 12, flexShrink: 0 }}
        />
        <div className="meta">
          <span className="name">IsApp Launcher</span>
          <span className="desc">Asharyu Obsidian Edition · RyuisLabs</span>
        </div>
      </ProfileCard>

      <SectionGroup>
        <h4>Environment</h4>
        <MenuList>
          <MenuItem>
            <div className="left">
              <Moon size={16} strokeWidth={1.7} color="var(--accent-bronze)" />
              <span>디자인 테마</span>
            </div>
            <div className="right">
              <span>Asharyu Obsidian</span>
            </div>
          </MenuItem>

          <MenuItem>
            <div className="left">
              <Smartphone size={16} strokeWidth={1.7} color="var(--accent-bronze)" />
              <span>PWA 앱 상태</span>
            </div>
            <div className="right">
              <CheckCircle size={13} color="var(--accent-jade)" />
              <span>준비 완료</span>
            </div>
          </MenuItem>
        </MenuList>
      </SectionGroup>

      <SectionGroup>
        <h4>데이터 관리</h4>
        <ActionButton className="pressable" onClick={handleClearRecent}>
          <Trash2 size={16} />
          <span>{cleared ? '기록 삭제 완료! 새로고침 중...' : '최근 사용 앱 기록 초기화'}</span>
        </ActionButton>
      </SectionGroup>

      <SectionGroup>
        <h4>정보 & 링크</h4>
        <MenuList>
          <a
            href="https://github.com/yoonjonglyu/iapp"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <MenuItem className="pressable">
              <div className="left">
                <GitFork size={18} />
                <span>GitHub 저장소 방문</span>
              </div>
              <div className="right">
                <span>yoonjonglyu/iapp</span>
              </div>
            </MenuItem>
          </a>
        </MenuList>
      </SectionGroup>
    </Container>
  );
};

export default SettingsView;
