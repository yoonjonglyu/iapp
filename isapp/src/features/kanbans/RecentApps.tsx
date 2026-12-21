import React from 'react';
import styled from 'styled-components';
import {
  Calculator,
  Clock,
  Compass,
  FileText,
  Layers,
  ScrollText,
  Wallet,
} from 'lucide-react';
import useRecent from '../../hooks/useRecent';

interface RecentAppsProps {
  openApp: (app: {
    name: string;
    icon: string;
    uri: string;
    type?: string;
    id?: string;
    category?: string;
  }) => void;
}

const WidgetBox = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 14px 16px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
`;

const WidgetHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;

  .title-group {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-secondary);
  }

  .icon {
    color: var(--accent-bronze);
  }

  .count-tag {
    font-size: 0.68rem;
    font-weight: 500;
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
  }
`;

const AppsScroll = styled.div`
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 2px;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const AppChip = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: var(--radius-full);
  white-space: nowrap;
  flex-shrink: 0;
  color: var(--text-primary);
  transition: all 0.2s var(--ease-spring);

  &:hover {
    background: rgba(255, 255, 255, 0.065);
    border-color: var(--glass-border-highlight);
  }

  .icon-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--accent-bronze);
    width: 16px;
    height: 16px;

    img {
      width: 16px;
      height: 16px;
      border-radius: 4px;
      object-fit: cover;
    }
  }

  .name {
    font-size: 0.76rem;
    font-weight: 500;
    color: var(--text-primary);
  }
`;

const fallbackPresets = [
  {
    name: 'Mind Tower',
    icon: 'tower',
    uri: '/mindtower/',
    type: 'external',
  },
  {
    name: 'Logos Path',
    icon: 'scroll',
    uri: '/logos-path/',
    type: 'external',
  },
  {
    name: '다기능 계산기',
    icon: 'calculator',
    uri: 'multicalculator',
    type: 'internal',
  },
  {
    name: '금융 계산기',
    icon: 'wallet',
    uri: 'financecalculator',
    type: 'internal',
  },
];

const renderRecentIcon = (icon: string) => {
  if (icon.startsWith('http')) {
    return <img src={icon} alt="app icon" />;
  }
  switch (icon) {
    case 'tower':
      return <Layers size={14} strokeWidth={1.7} />;
    case 'scroll':
      return <ScrollText size={14} strokeWidth={1.7} />;
    case 'calculator':
      return <Calculator size={14} strokeWidth={1.7} />;
    case 'wallet':
      return <Wallet size={14} strokeWidth={1.7} />;
    case 'compass':
      return <Compass size={14} strokeWidth={1.7} />;
    case 'file-text':
      return <FileText size={14} strokeWidth={1.7} />;
    default:
      return <Layers size={14} strokeWidth={1.7} />;
  }
};

const RecentApps: React.FC<RecentAppsProps> = ({ openApp }) => {
  const { recentApps } = useRecent();

  const validRecentApps = recentApps.filter(
    (app) => app.type !== 'external_link'
  );
  const displayApps =
    validRecentApps.length > 0 ? validRecentApps : fallbackPresets;

  return (
    <WidgetBox>
      <WidgetHeader>
        <div className="title-group">
          <Clock className="icon" size={13} strokeWidth={1.8} />
          <span>{validRecentApps.length > 0 ? 'Recent' : 'Pinned'}</span>
        </div>
        <span className="count-tag">{displayApps.length}</span>
      </WidgetHeader>

      <AppsScroll>
        {displayApps.map((app, idx) => (
          <AppChip
            key={`${app.name}-${idx}`}
            type="button"
            className="pressable"
            onClick={() => openApp(app)}
          >
            <span className="icon-wrap">{renderRecentIcon(app.icon)}</span>
            <span className="name">{app.name}</span>
          </AppChip>
        ))}
      </AppsScroll>
    </WidgetBox>
  );
};

export default RecentApps;
