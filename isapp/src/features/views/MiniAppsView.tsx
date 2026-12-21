import React from 'react';
import styled from 'styled-components';
import { ArrowRight, Calculator, Wallet } from 'lucide-react';

interface MiniAppsViewProps {
  onOpenMiniApp: (name: string) => void;
}

const Container = styled.div`
  width: 100%;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-sizing: border-box;
`;

const SectionTitle = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;

  h3 {
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-secondary);
  }

  span {
    font-size: 0.72rem;
    color: var(--text-muted);
  }
`;

const MiniAppCards = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const MiniCard = styled.button`
  text-align: left;
  padding: 18px;
  background: rgba(255, 255, 255, 0.024);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: all 0.22s var(--ease-spring);

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: var(--glass-border-highlight);
    transform: translateY(-2px);
  }

  .header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;

    .icon-box {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.045);
      border: 1px solid rgba(255, 255, 255, 0.09);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--accent-parchment);
    }

    .badge {
      font-size: 0.64rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      color: var(--accent-bronze);
      background: rgba(200, 169, 126, 0.1);
      padding: 3px 8px;
      border-radius: var(--radius-full);
      border: 1px solid rgba(200, 169, 126, 0.24);
    }
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: 5px;

    h4 {
      font-size: 0.98rem;
      font-weight: 600;
      color: var(--text-primary);
      letter-spacing: -0.015em;
    }

    p {
      font-size: 0.78rem;
      color: var(--text-muted);
      line-height: 1.45;
    }
  }

  .footer-row {
    width: 100%;
    padding-top: 12px;
    border-top: 1px solid rgba(255, 255, 255, 0.055);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--text-secondary);
  }
`;

const MiniAppsView: React.FC<MiniAppsViewProps> = ({ onOpenMiniApp }) => {
  return (
    <Container>
      <SectionTitle>
        <h3>Built-in Tools</h3>
        <span>오프라인 독립 실행</span>
      </SectionTitle>

      <MiniAppCards>
        <MiniCard
          type="button"
          className="pressable"
          onClick={() => onOpenMiniApp('multicalculator')}
        >
          <div className="header-row">
            <div className="icon-box">
              <Calculator size={19} strokeWidth={1.6} />
            </div>
            <span className="badge">CORE</span>
          </div>
          <div className="content">
            <h4>다기능 계산기</h4>
            <p>사칙연산, 공학용 수식, 연속 연산 히스토리를 오프라인에서 즉시 실행합니다.</p>
          </div>
          <div className="footer-row">
            <span>일반 · 공학용 연산</span>
            <ArrowRight size={15} />
          </div>
        </MiniCard>

        <MiniCard
          type="button"
          className="pressable"
          onClick={() => onOpenMiniApp('financecalculator')}
        >
          <div className="header-row">
            <div className="icon-box">
              <Wallet size={19} strokeWidth={1.6} />
            </div>
            <span className="badge">FINANCE</span>
          </div>
          <div className="content">
            <h4>금융 계산기</h4>
            <p>예금·적금 만기 이자, 대출 원리금 상환액, 복리 수익률을 정밀하게 계산합니다.</p>
          </div>
          <div className="footer-row">
            <span>이자 · 상환 · 복리</span>
            <ArrowRight size={15} />
          </div>
        </MiniCard>
      </MiniAppCards>
    </Container>
  );
};

export default MiniAppsView;
