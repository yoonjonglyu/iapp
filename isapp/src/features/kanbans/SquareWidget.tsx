import React from 'react';
import styled from 'styled-components';
import {
  Calculator,
  Layers,
  ScrollText,
  Wallet,
  Zap,
} from 'lucide-react';

export interface QuickWidgetProps {
  openMiniApp: (name: string) => void;
  openExternalApp: (app: {
    name: string;
    icon: string;
    uri: string;
    type?: string;
    category?: string;
  }) => void;
}

const WidgetBox = styled.div`
  display: flex;
  flex-direction: column;
  padding: 14px 16px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
`;

const WidgetHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 11px;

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
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;

  @media (max-width: 380px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const QuickActionBtn = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 12px 6px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(255, 255, 255, 0.065);
  border-radius: var(--radius-md);
  color: var(--accent-parchment);
  transition: all 0.2s var(--ease-spring);

  &:hover {
    background: rgba(255, 255, 255, 0.06);
    border-color: var(--glass-border-highlight);
    transform: translateY(-1px);
  }

  .label {
    font-size: 0.7rem;
    font-weight: 500;
    color: var(--text-secondary);
    white-space: nowrap;
  }
`;

const SquareWidget: React.FC<QuickWidgetProps> = ({
  openMiniApp,
  openExternalApp,
}) => {
  return (
    <WidgetBox>
      <WidgetHeader>
        <div className="title-group">
          <Zap className="icon" size={13} strokeWidth={1.8} />
          <span>Quick Launch</span>
        </div>
      </WidgetHeader>

      <Grid>
        <QuickActionBtn
          type="button"
          className="pressable"
          onClick={() =>
            openExternalApp({
              name: 'Mind Tower',
              icon: 'tower',
              uri: '/mindtower/',
              type: 'external',
              category: 'labs',
            })
          }
        >
          <Layers size={18} strokeWidth={1.6} />
          <span className="label">Mind Tower</span>
        </QuickActionBtn>

        <QuickActionBtn
          type="button"
          className="pressable"
          onClick={() =>
            openExternalApp({
              name: 'Logos Path',
              icon: 'scroll',
              uri: '/logos-path/',
              type: 'external',
              category: 'labs',
            })
          }
        >
          <ScrollText size={18} strokeWidth={1.6} />
          <span className="label">Logos Path</span>
        </QuickActionBtn>

        <QuickActionBtn
          type="button"
          className="pressable"
          onClick={() => openMiniApp('multicalculator')}
        >
          <Calculator size={18} strokeWidth={1.6} />
          <span className="label">계산기</span>
        </QuickActionBtn>

        <QuickActionBtn
          type="button"
          className="pressable"
          onClick={() => openMiniApp('financecalculator')}
        >
          <Wallet size={18} strokeWidth={1.6} />
          <span className="label">금융계산</span>
        </QuickActionBtn>
      </Grid>
    </WidgetBox>
  );
};

export default SquareWidget;
