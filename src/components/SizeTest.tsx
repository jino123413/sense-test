import React, { useState, useCallback, useMemo } from 'react';

interface Props {
  onComplete: (trials: number[]) => void;
  onBack: () => void;
}

const DIFF_PERCENTS = [20, 15, 10, 7, 5, 3, 2, 1];
const BASE_RADIUS = 60;

export function SizeTest({ onComplete, onBack }: Props) {
  const [level, setLevel] = useState(0);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'correct' | 'wrong'>('ready');
  const [selectedSide, setSelectedSide] = useState<'left' | 'right' | null>(null);

  // Which side has the bigger circle (randomized each level)
  const biggerSide = useMemo(() => Math.random() < 0.5 ? 'left' : 'right', [level]);

  const diffPct = DIFF_PERCENTS[level] || 1;
  const bigRadius = BASE_RADIUS;
  const smallRadius = BASE_RADIUS * (1 - diffPct / 100);

  const leftRadius = biggerSide === 'left' ? bigRadius : smallRadius;
  const rightRadius = biggerSide === 'right' ? bigRadius : smallRadius;

  const handleStart = useCallback(() => {
    setPhase('playing');
  }, []);

  const handleSelect = useCallback((side: 'left' | 'right') => {
    if (phase !== 'playing') return;
    setSelectedSide(side);

    if (side === biggerSide) {
      setPhase('correct');
      setTimeout(() => {
        const nextLevel = level + 1;
        if (nextLevel >= DIFF_PERCENTS.length) {
          onComplete([DIFF_PERCENTS.length]);
          return;
        }
        setLevel(nextLevel);
        setPhase('playing');
        setSelectedSide(null);
      }, 600);
    } else {
      setPhase('wrong');
    }
  }, [phase, biggerSide, level, onComplete]);

  const handleFinish = useCallback(() => {
    onComplete([level]);
  }, [level, onComplete]);

  return (
    <div className="test-fullscreen size-bg">
      <button className="test-back-btn" onClick={onBack}>
        <i className="ri-arrow-left-s-line" />
      </button>

      <div className="test-round-indicator">
        레벨 {level + 1} / {DIFF_PERCENTS.length}
      </div>

      {phase === 'ready' && (
        <div className="size-ready">
          <div className="size-eye">
            <svg width="80" height="56" viewBox="0 0 120 80">
              <path d="M4 40s24-32 56-32 56 32 56 32-24 32-56 32S4 40 4 40z" fill="#0EA5E9" opacity="0.15" stroke="#0EA5E9" strokeWidth="2" />
              <circle cx="60" cy="40" r="12" fill="#0EA5E9" opacity="0.3" />
              <circle cx="60" cy="40" r="6" fill="#0EA5E9" />
            </svg>
          </div>
          <p className="size-instruction">더 큰 원을 골라주세요</p>
          <p className="size-sub">차이가 점점 줄어듭니다</p>
          <button className="test-start-btn" onClick={handleStart}>
            시작
          </button>
        </div>
      )}

      {(phase === 'playing' || phase === 'correct') && (
        <div className="size-circles">
          <p className="size-hint">더 큰 원을 탭하세요</p>
          <div className="size-circles__row">
            <button
              className={`size-circle-btn ${selectedSide === 'left' ? (phase === 'correct' ? 'correct' : '') : ''}`}
              onClick={() => handleSelect('left')}
              disabled={phase === 'correct'}
            >
              <div
                className="size-circle"
                style={{
                  width: leftRadius * 2,
                  height: leftRadius * 2,
                  background: selectedSide === 'left' && phase === 'correct' ? '#22C55E' : '#0EA5E9',
                }}
              />
            </button>
            <button
              className={`size-circle-btn ${selectedSide === 'right' ? (phase === 'correct' ? 'correct' : '') : ''}`}
              onClick={() => handleSelect('right')}
              disabled={phase === 'correct'}
            >
              <div
                className="size-circle"
                style={{
                  width: rightRadius * 2,
                  height: rightRadius * 2,
                  background: selectedSide === 'right' && phase === 'correct' ? '#22C55E' : '#0EA5E9',
                }}
              />
            </button>
          </div>
        </div>
      )}

      {phase === 'wrong' && (
        <div className="size-wrong">
          <div className="size-wrong__icon">
            <svg width="64" height="64" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="28" fill="#EF4444" opacity="0.15" />
              <path d="M22 22l20 20M42 22L22 42" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
          <p className="size-wrong__text">틀렸습니다!</p>
          <p className="size-wrong__level">{level === 0 ? '아쉽게도 첫 레벨에서 탈락' : `레벨 ${level}까지 통과`}</p>
          <div className="size-wrong__answer">
            <span>정답: {biggerSide === 'left' ? '왼쪽' : '오른쪽'} (차이 {diffPct}%)</span>
          </div>
          <button className="test-next-btn" onClick={handleFinish}>
            결과 보기
          </button>
        </div>
      )}
    </div>
  );
}
