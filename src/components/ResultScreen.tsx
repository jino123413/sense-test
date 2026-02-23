import React, { useState } from 'react';
import { TestResult, TestMode } from '../types';
import { MODE_INFO } from '../data/sense-levels';
import { EyeIcon } from './BrandIcons';
import { LevelGuideModal } from './LevelGuideModal';
import BannerAd from './BannerAd';

const BANNER_AD_GROUP_ID = 'ait.v2.live.7f5b26cc507649e9';

interface Props {
  result: TestResult;
  onRetry: () => void;
  onOtherMode: () => void;
  onProfile: () => void;
}

function getDescriptorLine(result: TestResult): string {
  if (result.mode === 'time') return `평균 오차 ${result.value}%`;
  if (result.mode === 'quantity') return `평균 오차 ${result.value}%`;
  return result.value === 0 ? '통과한 레벨 없음' : `레벨 ${result.value} 통과`;
}

function getTrialLabel(result: TestResult, val: number, idx: number): string {
  if (result.mode === 'size') return `레벨 ${val}`;
  return `${val}%`;
}

const TIME_TARGETS = [3, 5, 7, 10, 15];
const QUANTITY_TARGETS = [7, 12, 19, 28, 37, 48, 63, 84];

export function ResultScreen({ result, onRetry, onOtherMode, onProfile }: Props) {
  const [showGuide, setShowGuide] = useState(false);
  const { level, trials, mode } = result;

  const maxTrial = Math.max(...trials, 1);

  return (
    <div className="result-screen">
      {/* Hero - Glowing eye with level color */}
      <div className="result-hero">
        <div
          className="result-eye"
          style={{ filter: `drop-shadow(0 0 24px ${level.color}60)` }}
        >
          <svg width={100 * level.iconScale} height={66 * level.iconScale} viewBox="0 0 120 80">
            <path d="M4 40s24-32 56-32 56 32 56 32-24 32-56 32S4 40 4 40z" fill={level.color} opacity="0.2" stroke={level.color} strokeWidth="2.5" />
            <circle cx="60" cy="40" r="16" fill={level.color} opacity="0.35" />
            <circle cx="60" cy="40" r="8" fill={level.color} />
            <circle cx="65" cy="35" r="3" fill="white" opacity="0.7" />
          </svg>
        </div>
        <div className="result-level-name" style={{ color: level.color }}>
          {level.name}
        </div>
        <div className="result-detail">
          {getDescriptorLine(result)}
        </div>
        <button className="btn-level-guide" style={{ marginTop: 12 }} onClick={() => setShowGuide(true)}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5" />
            <path d="M7 6v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="7" cy="4.5" r="0.75" fill="currentColor" />
          </svg>
          눈 레벨 가이드
        </button>
      </div>

      <LevelGuideModal open={showGuide} onClose={() => setShowGuide(false)} />

      {/* Trial Chart */}
      <div className="trial-chart">
        <div className="trial-chart__title">
          {mode === 'size' ? '통과 레벨' : '시행별 오차율'}
        </div>
        {mode === 'size' ? (
          <div className="size-result-visual">
            <div className="size-levels-bar">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className={`size-level-dot ${i < trials[0] ? 'passed' : ''}`}
                  style={{ background: i < trials[0] ? level.color : '#E5E7EB' }}
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            {trials.map((val, i) => {
              const widthPct = maxTrial > 0 ? (val / maxTrial) * 100 : 0;
              const barColor = val < 10 ? '#22C55E' : val < 20 ? '#F97316' : '#EF4444';

              return (
                <div key={i} className="trial-bar-row">
                  <div className="trial-bar-label">{i + 1}</div>
                  <div className="trial-bar-track">
                    <div
                      className="trial-bar-fill"
                      style={{
                        width: `${Math.max(widthPct, 15)}%`,
                        background: barColor,
                      }}
                    >
                      {val}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="result-buttons">
        <button className="btn-primary" onClick={onRetry}>
          다시 도전
        </button>
        <button className="btn-secondary" onClick={onOtherMode}>
          다른 모드
        </button>
      </div>

      {/* Banner Ad */}
      <div style={{ margin: '16px 0' }}>
        <BannerAd adGroupId={BANNER_AD_GROUP_ID} />
      </div>

      {/* Profile */}
      <button className="btn-profile" onClick={onProfile}>
        <span>종합 프로필</span>
        <span className="ad-badge">AD</span>
      </button>
      <p className="ad-notice">광고 시청 후 종합 프로필을 확인할 수 있어요</p>
    </div>
  );
}
