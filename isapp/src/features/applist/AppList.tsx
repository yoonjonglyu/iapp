import React, { useState } from 'react';
import styled from 'styled-components';
import {
  Archive,
  ArrowUpRight,
  BookOpen,
  Calculator,
  Compass,
  Cpu,
  FileText,
  GitBranch,
  Globe,
  Landmark,
  Layers,
  MoveHorizontal,
  Orbit,
  Palette,
  ScrollText,
  Search,
  Shield,
  Wallet,
  Wrench,
} from 'lucide-react';
import type { AppIconKey, AppItem } from '../../apps';

export interface AppListProps {
  apps: AppItem[];
  handleAppClick: (app: AppItem) => void;
  searchQuery?: string;
}

const Container = styled.div`
  width: 100%;
  padding: 10px 20px 28px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-sizing: border-box;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 0 2px;

  h2 {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--text-secondary);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  span.count {
    font-size: 0.72rem;
    color: var(--text-muted);
    font-variant-numeric: tabular-nums;
  }
`;

const CategoryTabs = styled.div`
  display: flex;
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 2px;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const TabButton = styled.button<{ $active: boolean }>`
  padding: 6px 13px;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: ${({ $active }) => ($active ? '600' : '500')};
  color: ${({ $active }) => ($active ? '#0d0e11' : 'var(--text-secondary)')};
  background: ${({ $active }) =>
    $active ? 'var(--accent-parchment)' : 'rgba(255, 255, 255, 0.025)'};
  border: 1px solid
    ${({ $active }) =>
      $active ? 'var(--accent-parchment)' : 'var(--glass-border)'};
  transition: all 0.2s var(--ease-spring);
  white-space: nowrap;

  &:hover {
    color: ${({ $active }) => ($active ? '#0d0e11' : 'var(--text-primary)')};
    border-color: ${({ $active }) =>
      $active ? 'var(--accent-parchment)' : 'var(--glass-border-highlight)'};
  }
`;

const AppGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;

  @media (max-width: 360px) {
    grid-template-columns: 1fr;
  }
`;

const AppCard = styled.button`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  padding: 15px 14px;
  min-height: 112px;
  text-align: left;
  background: rgba(255, 255, 255, 0.022);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
  transition: all 0.22s var(--ease-spring);

  &:hover {
    background: rgba(255, 255, 255, 0.048);
    border-color: var(--glass-border-highlight);
    transform: translateY(-2px);
  }
`;

const CardTop = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const IconFrame = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: var(--accent-parchment);
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const TagPill = styled.span<{ $highlight?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: ${({ $highlight }) =>
    $highlight ? 'var(--accent-bronze)' : 'var(--text-muted)'};
  background: ${({ $highlight }) =>
    $highlight ? 'rgba(200, 169, 126, 0.1)' : 'rgba(255, 255, 255, 0.03)'};
  border: 1px solid
    ${({ $highlight }) =>
      $highlight ? 'rgba(200, 169, 126, 0.24)' : 'rgba(255, 255, 255, 0.06)'};
  padding: 2px 7px;
  border-radius: var(--radius-full);
`;

const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
  width: 100%;

  .title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
  }

  .name {
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--text-primary);
    letter-spacing: -0.015em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ext-icon {
    color: var(--text-muted);
    flex-shrink: 0;
  }

  .desc {
    font-size: 0.72rem;
    color: var(--text-muted);
    line-height: 1.35;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

const EmptySearch = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 44px 16px;
  color: var(--text-muted);
  gap: 10px;
  border: 1px dashed var(--glass-border);
  border-radius: var(--radius-lg);

  p {
    font-size: 0.82rem;
  }
`;

const categories = [
  { id: 'all', label: '전체' },
  { id: 'labs', label: 'RyuisLabs' },
  { id: 'productivity', label: '몰입 · 생산성' },
  { id: 'utility', label: '내장 도구' },
  { id: 'links', label: '링크' },
];

export const renderLucideIcon = (key?: AppIconKey, size = 18) => {
  const props = { size, strokeWidth: 1.6 };
  switch (key) {
    case 'tower':
      return <Layers {...props} />;
    case 'scroll':
      return <ScrollText {...props} />;
    case 'palette':
      return <Palette {...props} />;
    case 'landmark':
      return <Landmark {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'file-text':
      return <FileText {...props} />;
    case 'shield':
      return <Shield {...props} />;
    case 'orbit':
      return <Orbit {...props} />;
    case 'calculator':
      return <Calculator {...props} />;
    case 'wallet':
      return <Wallet {...props} />;
    case 'github':
      return <GitBranch {...props} />;
    case 'archive':
      return <Archive {...props} />;
    case 'move-horizontal':
      return <MoveHorizontal {...props} />;
    case 'wrench':
      return <Wrench {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    default:
      return <BookOpen {...props} />;
  }
};

const inferIconKey = (app: AppItem): AppIconKey | undefined => {
  if (app.iconKey) return app.iconKey;
  switch (app.id) {
    case 'mindtower':
      return 'tower';
    case 'logos-path':
      return 'scroll';
    case 'asharyu-docs':
      return 'palette';
    case 'isa-archive':
      return 'landmark';
    case 'ryuislabs-portal':
      return 'globe';
    case 'daoxin':
      return 'compass';
    case 'memo':
      return 'file-text';
    case 'seedvault':
      return 'shield';
    case 'ability-gravity':
      return 'orbit';
    case 'multicalculator':
      return 'calculator';
    case 'financecalculator':
      return 'wallet';
    case 'iapp-github':
      return 'github';
    default:
      return undefined;
  }
};

const AppList: React.FC<AppListProps> = ({
  apps,
  handleAppClick,
  searchQuery = '',
}) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredApps = apps.filter((app) => {
    const matchesSearch =
      searchQuery === '' ||
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' || app.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const renderAppIcon = (app: AppItem) => {
    if (app.iconType === 'img' && app.icon.startsWith('http')) {
      return <img src={app.icon} alt={app.name} />;
    }
    const key = inferIconKey(app);
    return renderLucideIcon(key, 17);
  };

  return (
    <Container>
      <SectionHeader>
        <h2>Directory</h2>
        <span className="count">{filteredApps.length} items</span>
      </SectionHeader>

      {!searchQuery ? (
        <CategoryTabs>
          {categories.map((cat) => (
            <TabButton
              key={cat.id}
              className="pressable"
              $active={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.label}
            </TabButton>
          ))}
        </CategoryTabs>
      ) : null}

      {filteredApps.length > 0 ? (
        <AppGrid>
          {filteredApps.map((app) => {
            const highlight = app.badge === 'NEW' || app.badge === 'LIVE';
            return (
              <AppCard
                key={app.id}
                type="button"
                className="pressable"
                onClick={() => handleAppClick(app)}
              >
                <CardTop>
                  <IconFrame>{renderAppIcon(app)}</IconFrame>
                  {app.badge ? (
                    <TagPill $highlight={highlight}>{app.badge}</TagPill>
                  ) : null}
                </CardTop>

                <CardBody>
                  <div className="title-row">
                    <span className="name">{app.name}</span>
                    {app.type === 'external_link' ? (
                      <ArrowUpRight className="ext-icon" size={13} />
                    ) : null}
                  </div>
                  <p className="desc">{app.description}</p>
                </CardBody>
              </AppCard>
            );
          })}
        </AppGrid>
      ) : (
        <EmptySearch>
          <Search size={20} strokeWidth={1.5} />
          <p>일치하는 항목이 없습니다.</p>
        </EmptySearch>
      )}
    </Container>
  );
};

export default AppList;
