import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Search, X } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  padding: 20px 20px 14px 20px;
  background: rgba(11, 12, 15, 0.84);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  border-bottom: 1px solid var(--glass-border);
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const TopRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
`;

const TimeAndDate = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;

  .time {
    font-size: 1.5rem;
    font-weight: 600;
    letter-spacing: -0.04em;
    line-height: 1.05;
    font-variant-numeric: tabular-nums;
    color: var(--text-primary);
  }

  .date {
    font-size: 0.74rem;
    font-weight: 500;
    color: var(--text-muted);
    letter-spacing: 0.01em;
  }
`;

const StatusPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 11px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-full);

  .pill-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-jade);
  }

  .pill-text {
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--text-secondary);
  }
`;

const SearchContainer = styled.div<{ $isFocused: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 40px;
  padding: 0 13px;
  background: ${({ $isFocused }) =>
    $isFocused ? 'rgba(255, 255, 255, 0.045)' : 'rgba(255, 255, 255, 0.025)'};
  border: 1px solid
    ${({ $isFocused }) =>
      $isFocused ? 'var(--glass-border-highlight)' : 'var(--glass-border)'};
  border-radius: var(--radius-md);
  transition: all 0.2s var(--ease-spring);

  .search-icon {
    color: ${({ $isFocused }) =>
      $isFocused ? 'var(--accent-bronze)' : 'var(--text-muted)'};
    margin-right: 9px;
    flex-shrink: 0;
    transition: color 0.2s ease;
  }

  input {
    flex: 1;
    background: transparent;
    border: none;
    color: var(--text-primary);
    font-size: 0.84rem;
    font-weight: 400;

    &::placeholder {
      color: var(--text-muted);
    }
  }

  .clear-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-muted);
    padding: 4px;
    border-radius: 50%;
    &:hover {
      color: var(--text-primary);
      background: rgba(255, 255, 255, 0.08);
    }
  }
`;

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('ko-KR', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
      setCurrentDate(
        now.toLocaleDateString('ko-KR', {
          month: 'long',
          day: 'numeric',
          weekday: 'short',
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <HeaderWrapper>
      <TopRow>
        <TimeAndDate>
          <span className="time">{currentTime || '09:00'}</span>
          <span className="date">{currentDate || 'RyuisLabs Launcher'}</span>
        </TimeAndDate>

        <StatusPill>
          <img
            src="/favicon.svg"
            alt=""
            style={{ width: 15, height: 15, borderRadius: 4, display: 'block' }}
          />
          <span className="pill-text">IsApp</span>
        </StatusPill>
      </TopRow>

      <SearchContainer $isFocused={isFocused}>
        <Search className="search-icon" size={15} strokeWidth={1.8} />
        <input
          type="text"
          placeholder="앱, 문서, 도구 검색..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {searchQuery ? (
          <button
            className="clear-btn"
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="검색어 지우기"
          >
            <X size={14} />
          </button>
        ) : null}
      </SearchContainer>
    </HeaderWrapper>
  );
};

export default Header;
