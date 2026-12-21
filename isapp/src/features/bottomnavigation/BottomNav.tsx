import React from 'react';
import styled from 'styled-components';
import { Compass, LayoutGrid, SlidersHorizontal } from 'lucide-react';

export type NavTabType = 'home' | 'miniapps' | 'settings';

interface BottomNavProps {
  currentTab: NavTabType;
  onTabChange: (tab: NavTabType) => void;
}

const DockContainer = styled.div`
  position: fixed;
  bottom: 18px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
  pointer-events: none;
`;

const GlassDock = styled.nav`
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px;
  background: rgba(14, 15, 19, 0.86);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: var(--radius-full);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.6);
`;

const DockItem = styled.button<{ $active: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 9px 18px;
  border-radius: var(--radius-full);
  background: ${({ $active }) =>
    $active ? 'var(--accent-parchment)' : 'transparent'};
  color: ${({ $active }) =>
    $active ? '#0d0e11' : 'var(--text-secondary)'};
  transition: all 0.22s var(--ease-spring);

  &:hover {
    color: ${({ $active }) => ($active ? '#0d0e11' : 'var(--text-primary)')};
    background: ${({ $active }) =>
      $active ? 'var(--accent-parchment)' : 'rgba(255, 255, 255, 0.05)'};
  }

  .label {
    font-size: 0.78rem;
    font-weight: ${({ $active }) => ($active ? '600' : '500')};
    letter-spacing: -0.01em;
    white-space: nowrap;
  }
`;

const navItems: { id: NavTabType; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: '런처', icon: <Compass size={16} strokeWidth={1.8} /> },
  { id: 'miniapps', label: '도구', icon: <LayoutGrid size={16} strokeWidth={1.8} /> },
  { id: 'settings', label: '설정', icon: <SlidersHorizontal size={16} strokeWidth={1.8} /> },
];

const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onTabChange }) => {
  return (
    <DockContainer>
      <GlassDock>
        {navItems.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <DockItem
              key={item.id}
              className="pressable"
              $active={isActive}
              onClick={() => onTabChange(item.id)}
            >
              {item.icon}
              <span className="label">{item.label}</span>
            </DockItem>
          );
        })}
      </GlassDock>
    </DockContainer>
  );
};

export default BottomNav;
