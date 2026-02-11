import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react';

interface Props {
  onComplete: (trials: number[]) => void;
  onBack: () => void;
}

const DOT_COUNTS = [7, 12, 19, 28, 37, 48, 63, 84];
const DISPLAY_TIME = 700; // ms

type Phase = 'ready' | 'showing' | 'guessing' | 'result';

function generateDots(count: number): { x: number; y: number; r: number }[] {
  const dots: { x: number; y: number; r: number }[] = [];
  const minDist = 14;
  let attempts = 0;
  while (dots.length < count && attempts < count * 50) {
    const x = 10 + Math.random() * 280;
    const y = 10 + Math.random() * 280;
    const r = 3 + Math.random() * 3;
    const ok = dots.every(d => {
      const dx = d.x - x;
      const dy = d.y - y;
      return Math.sqrt(dx * dx + dy * dy) > minDist;
    });
    if (ok) dots.push({ x, y, r });
    attempts++;
  }
  // Fill remaining without collision check
  while (dots.length < count) {
    dots.push({ x: 10 + Math.random() * 280, y: 10 + Math.random() * 280, r: 3 + Math.random() * 3 });
  }
  return dots;
}

export function QuantityTest({ onComplete, onBack }: Props) {
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<Phase>('ready');
  const [guess, setGuess] = useState(25);
  const [trials, setTrials] = useState<number[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const target = DOT_COUNTS[round];
  const dots = useMemo(() => generateDots(target), [target, round]);

  const startRound = useCallback(() => {
    setPhase('showing');
    timerRef.current = setTimeout(() => {
      setPhase('guessing');
      // Set initial guess to slider midpoint (no hint about actual count)
      const mid = Math.max(1, Math.round(target * 0.3));
      const max = Math.round(target * 2.0);
      setGuess(Math.round((mid + max) / 2));
    }, DISPLAY_TIME);
  }, [target]);

  const handleSubmit = useCallback(() => {
    const errorPct = Math.abs(guess - target) / target * 100;
    const roundedError = Math.round(errorPct * 10) / 10;
    setTrials(prev => [...prev, roundedError]);
    setPhase('result');
  }, [guess, target]);

  const handleNext = useCallback(() => {
    const nextRound = round + 1;
    if (nextRound >= DOT_COUNTS.length) {
      onComplete([...trials]);
      return;
    }
    setRound(nextRound);
    setPhase('ready');
  }, [round, trials, onComplete]);

  useEffect(() => {
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  // Slider range
  const sliderMin = Math.max(1, Math.round(target * 0.3));
  const sliderMax = Math.round(target * 2.0);

  return (
    <div className="test-fullscreen quantity-bg">
      <button className="test-back-btn" onClick={onBack}>
        <i className="ri-arrow-left-s-line" />
      </button>

      <div className="test-round-indicator">
        {round + 1} / {DOT_COUNTS.length}
      </div>

      {phase === 'ready' && (
        <div className="quantity-ready">
          <div className="quantity-eye">
            <svg width="80" height="56" viewBox="0 0 120 80">
              <path d="M4 40s24-32 56-32 56 32 56 32-24 32-56 32S4 40 4 40z" fill="#0EA5E9" opacity="0.15" stroke="#0EA5E9" strokeWidth="2" />
              <circle cx="60" cy="40" r="12" fill="#0EA5E9" opacity="0.3" />
              <circle cx="60" cy="40" r="6" fill="#0EA5E9" />
            </svg>
          </div>
          <p className="quantity-instruction">점이 몇 개인지 세어보세요</p>
          <p className="quantity-sub">0.7초간 보여드립니다</p>
          <button className="test-start-btn" onClick={startRound}>
            보여주세요
          </button>
        </div>
      )}

      {phase === 'showing' && (
        <div className="quantity-display">
          <div className="quantity-dot-area">
            <svg width="300" height="300" viewBox="0 0 300 300">
              {dots.map((dot, i) => (
                <circle
                  key={i}
                  cx={dot.x}
                  cy={dot.y}
                  r={dot.r}
                  fill="#0EA5E9"
                  className="dot-appear"
                  style={{ animationDelay: `${i * 5}ms` }}
                />
              ))}
            </svg>
          </div>
        </div>
      )}

      {phase === 'guessing' && (
        <div className="quantity-guess">
          <p className="quantity-guess__title">점이 몇 개였을까요?</p>
          <div className="quantity-guess__value">{guess}</div>
          <div className="quantity-slider-container">
            <span className="quantity-slider-label">{sliderMin}</span>
            <input
              type="range"
              min={sliderMin}
              max={sliderMax}
              value={guess}
              onChange={(e) => setGuess(parseInt(e.target.value, 10))}
              className="quantity-slider"
            />
            <span className="quantity-slider-label">{sliderMax}</span>
          </div>
          <button className="test-next-btn" onClick={handleSubmit}>
            확인
          </button>
        </div>
      )}

      {phase === 'result' && (
        <div className="quantity-result">
          <div className="quantity-result__comparison">
            <div className="quantity-result__item">
              <span className="quantity-result__label">정답</span>
              <span className="quantity-result__number">{target}</span>
            </div>
            <div className="quantity-result__vs">vs</div>
            <div className="quantity-result__item">
              <span className="quantity-result__label">추정</span>
              <span className="quantity-result__number">{guess}</span>
            </div>
          </div>
          <div className="quantity-result__error" style={{ color: trials[trials.length - 1] < 15 ? '#22C55E' : trials[trials.length - 1] < 30 ? '#F97316' : '#EF4444' }}>
            오차 {trials[trials.length - 1]}%
          </div>
          <button className="test-next-btn" onClick={handleNext}>
            {round + 1 >= DOT_COUNTS.length ? '결과 보기' : '다음'}
          </button>
        </div>
      )}
    </div>
  );
}
