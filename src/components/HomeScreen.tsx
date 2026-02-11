import React, { useState } from 'react';
import { TestMode, StorageData } from '../types';
import { MODE_INFO } from '../data/sense-levels';
import { EyeIcon, TimerIcon, DotsIcon, CirclesIcon, SparkIcon } from './BrandIcons';
import { LevelGuideModal } from './LevelGuideModal';

interface Props {
  onStartTest: (mode: TestMode) => void;
  onOpenProfile: () => void;
  records: StorageData;
}

const MODES: TestMode[] = ['time', 'quantity', 'size'];

const MODE_ICONS: Record<TestMode, React.FC<{ size?: number; color?: string; className?: string }>> = {
  time: TimerIcon,
  quantity: DotsIcon,
  size: CirclesIcon,
};

// Positions for 3 mode buttons around the center eye (120° apart)
// top, bottom-left, bottom-right
const MODE_POSITIONS = [
  { top: '2%', left: '50%', transform: 'translateX(-50%)' },
  { bottom: '8%', left: '12%' },
  { bottom: '8%', right: '12%' },
];

export function HomeScreen({ onStartTest, onOpenProfile, records }: Props) {
  const [showGuide, setShowGuide] = useState(false);

  return (
    <div className="home-screen">
      {/* Hero */}
      <div className="hero-section">
        <div className="hero-eye">
          <EyeIcon size={72} color="#0EA5E9" />
          <SparkIcon size={14} color="#38BDF8" className="spark spark-1" />
          <SparkIcon size={10} color="#0EA5E9" className="spark spark-2" />
          <SparkIcon size={12} color="#38BDF8" className="spark spark-3" />
        </div>
        <h1 className="hero-title">눈치 있는 사람</h1>
        <p className="hero-subtitle">당신의 감각은 얼마나 정확할까</p>
        <button className="btn-level-guide" onClick={() => setShowGuide(true)}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5" />
            <path d="M7 6v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="7" cy="4.5" r="0.75" fill="currentColor" />
          </svg>
          눈 레벨 가이드
        </button>
      </div>

      <LevelGuideModal open={showGuide} onClose={() => setShowGuide(false)} />

      {/* Radial Mode Layout */}
      <div className="radial-container">
        {/* Center eye */}
        <div className="radial-center">
          <div className="radial-center__iris">
            <svg width="80" height="80" viewBox="0 0 80 80">
              <defs>
                <radialGradient id="irisGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.6" />
                  <stop offset="60%" stopColor="#0284C7" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.1" />
                </radialGradient>
              </defs>
              <circle cx="40" cy="40" r="38" fill="url(#irisGrad)" stroke="#0EA5E9" strokeWidth="2" />
              <circle cx="40" cy="40" r="14" fill="#0C4A6E" />
              <circle cx="46" cy="34" r="4" fill="white" opacity="0.6" />
              <circle cx="34" cy="44" r="2" fill="white" opacity="0.3" />
            </svg>
          </div>
        </div>

        {/* Mode buttons around the center */}
        {MODES.map((mode, i) => {
          const info = MODE_INFO[mode];
          const record = records[mode];
          const Icon = MODE_ICONS[mode];
          const pos = MODE_POSITIONS[i];

          return (
            <button
              key={mode}
              className="radial-mode-btn"
              style={pos as React.CSSProperties}
              onClick={() => onStartTest(mode)}
            >
              <div className="radial-mode-btn__icon">
                <Icon size={28} color={record ? record.bestLevel.color : '#0EA5E9'} />
              </div>
              <div className="radial-mode-btn__name">{info.name}</div>
              {record && (
                <div
                  className="radial-mode-btn__badge"
                  style={{ background: `${record.bestLevel.color}20`, color: record.bestLevel.color }}
                >
                  {record.bestLevel.name}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Mode List (alternative accessible layout below radial) */}
      <div className="mode-cards">
        {MODES.map((mode) => {
          const info = MODE_INFO[mode];
          const record = records[mode];
          const Icon = MODE_ICONS[mode];

          return (
            <button
              key={mode}
              className="mode-card"
              onClick={() => onStartTest(mode)}
            >
              <div className="mode-card__icon">
                <Icon size={32} color={record ? record.bestLevel.color : '#0EA5E9'} />
              </div>
              <div className="mode-card__info">
                <div className="mode-card__name">{info.name}</div>
                <div className="mode-card__desc">{info.description}</div>
                {record && (
                  <div
                    className="mode-card__badge"
                    style={{ background: `${record.bestLevel.color}18`, color: record.bestLevel.color }}
                  >
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: record.bestLevel.color, display: 'inline-block' }} />
                    {record.bestLevel.name}
                  </div>
                )}
              </div>
              <div className="mode-card__arrow">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </button>
          );
        })}
      </div>

      {/* Profile Button */}
      <div style={{ width: '100%', marginTop: 8 }}>
        <button className="btn-profile" onClick={onOpenProfile}>
          <span>종합 프로필 보기</span>
          <span className="ad-badge">AD</span>
        </button>
        <p className="ad-notice">광고 시청 후 프로필을 확인할 수 있어요</p>
      </div>
    </div>
  );
}
