import React, { useState, useRef, useCallback, useEffect } from 'react';

interface Props {
  onComplete: (trials: number[]) => void;
  onBack: () => void;
}

const TARGET_TIMES = [3, 5, 7, 10, 15];

type Phase = 'ready' | 'waiting' | 'result';

export function TimeTest({ onComplete, onBack }: Props) {
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<Phase>('ready');
  const [elapsed, setElapsed] = useState(0);
  const [trials, setTrials] = useState<number[]>([]);
  const startRef = useRef(0);
  const animRef = useRef(0);
  const [eyeProgress, setEyeProgress] = useState(0);

  const target = TARGET_TIMES[round];

  const startTimer = useCallback(() => {
    setPhase('waiting');
    setElapsed(0);
    setEyeProgress(0);
    startRef.current = Date.now();

    const animate = () => {
      const now = Date.now();
      const diff = (now - startRef.current) / 1000;
      setElapsed(diff);
      // Eye closing animation: progress 0->1 over a longer period for ambiance
      setEyeProgress(Math.min(diff / (target * 1.5), 1));
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
  }, [target]);

  const handleTap = useCallback(() => {
    if (phase !== 'waiting') return;
    cancelAnimationFrame(animRef.current);
    const actualTime = (Date.now() - startRef.current) / 1000;
    const errorPct = Math.abs(actualTime - target) / target * 100;
    setElapsed(actualTime);
    setPhase('result');
    setTrials(prev => [...prev, Math.round(errorPct * 10) / 10]);
  }, [phase, target]);

  const handleNext = useCallback(() => {
    const nextRound = round + 1;
    if (nextRound >= TARGET_TIMES.length) {
      onComplete([...trials]);
      return;
    }
    setRound(nextRound);
    setPhase('ready');
    setElapsed(0);
    setEyeProgress(0);
  }, [round, trials, onComplete]);

  useEffect(() => {
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  // Eye lid height for the closing animation
  const lidHeight = eyeProgress * 50;

  return (
    <div className="test-fullscreen" onClick={phase === 'waiting' ? handleTap : undefined}>
      <button className="test-back-btn" onClick={(e) => { e.stopPropagation(); onBack(); }}>
        <i className="ri-arrow-left-s-line" />
      </button>

      <div className="test-round-indicator">
        {round + 1} / {TARGET_TIMES.length}
      </div>

      {phase === 'ready' && (
        <div className="time-ready">
          <div className="time-eye-container">
            <svg width="120" height="80" viewBox="0 0 120 80">
              <path d="M4 40s24-32 56-32 56 32 56 32-24 32-56 32S4 40 4 40z" fill="#0EA5E9" opacity="0.15" stroke="#0EA5E9" strokeWidth="2" />
              <circle cx="60" cy="40" r="16" fill="#0EA5E9" opacity="0.3" />
              <circle cx="60" cy="40" r="8" fill="#0EA5E9" />
              <circle cx="65" cy="35" r="3" fill="white" opacity="0.8" />
            </svg>
          </div>
          <div className="time-target">
            <span className="time-target__number">{target}</span>
            <span className="time-target__unit">초</span>
          </div>
          <p className="time-instruction">위 시간이 지났다고 느끼면 탭하세요</p>
          <button className="test-start-btn" onClick={(e) => { e.stopPropagation(); startTimer(); }}>
            시작
          </button>
        </div>
      )}

      {phase === 'waiting' && (
        <div className="time-waiting">
          <div className="time-eye-container">
            <svg width="160" height="100" viewBox="0 0 160 100">
              {/* Eye outline */}
              <path d="M5 50s32-40 75-40 75 40 75 40-32 40-75 40S5 50 5 50z" fill="#0EA5E9" opacity="0.1" stroke="#0EA5E9" strokeWidth="2" />
              {/* Iris */}
              <circle cx="80" cy="50" r="20" fill="#0EA5E9" opacity="0.25" />
              {/* Pupil */}
              <circle cx="80" cy="50" r="10" fill="#0EA5E9" />
              <circle cx="86" cy="44" r="3.5" fill="white" opacity="0.7" />
              {/* Upper eyelid closing */}
              <path d={`M5 50s32-40 75-40 75 40 75 40 L155 50 Q80 ${50 - 40 + lidHeight * 0.8} 5 50 Z`} fill="#F0F9FF" />
              {/* Lower eyelid closing */}
              <path d={`M5 50s32 40 75 40 75-40 75-40 L155 50 Q80 ${50 + 40 - lidHeight * 0.8} 5 50 Z`} fill="#F0F9FF" />
            </svg>
          </div>
          <p className="time-waiting-text">지금!</p>
          <p className="time-waiting-sub">시간이 됐다고 느끼면 탭</p>
        </div>
      )}

      {phase === 'result' && (
        <div className="time-result" onClick={(e) => e.stopPropagation()}>
          <div className="time-result__target">목표: {target}초</div>
          <div className="time-result__actual">실제: {elapsed.toFixed(2)}초</div>
          <div className="time-result__error" style={{ color: trials[trials.length - 1] < 10 ? '#22C55E' : trials[trials.length - 1] < 20 ? '#F97316' : '#EF4444' }}>
            오차 {trials[trials.length - 1]}%
          </div>
          {/* Visual: target vs actual bar */}
          <div className="time-comparison">
            <div className="time-bar">
              <div className="time-bar__label">목표</div>
              <div className="time-bar__track">
                <div className="time-bar__fill time-bar__fill--target" style={{ width: `${Math.min((target / Math.max(target, elapsed)) * 100, 100)}%` }} />
              </div>
            </div>
            <div className="time-bar">
              <div className="time-bar__label">실제</div>
              <div className="time-bar__track">
                <div className="time-bar__fill time-bar__fill--actual" style={{ width: `${Math.min((elapsed / Math.max(target, elapsed)) * 100, 100)}%` }} />
              </div>
            </div>
          </div>
          <button className="test-next-btn" onClick={handleNext}>
            {round + 1 >= TARGET_TIMES.length ? '결과 보기' : '다음'}
          </button>
        </div>
      )}
    </div>
  );
}
