import React, { useState, useCallback } from 'react';
import { TestMode, StorageData } from '../types';
import { SENSE_LEVELS, MODE_INFO } from '../data/sense-levels';
import { TimerIcon, DotsIcon, CirclesIcon } from './BrandIcons';

interface Props {
  records: StorageData;
  onBack: () => void;
  onStartTest: (mode: TestMode) => void;
}

const MODES: TestMode[] = ['time', 'quantity', 'size'];

const MODE_ICONS: Record<TestMode, React.FC<{ size?: number; color?: string; className?: string }>> = {
  time: TimerIcon,
  quantity: DotsIcon,
  size: CirclesIcon,
};

/** Map level id to 0-5 scale */
function levelToScale(levelId: string): number {
  const idx = SENSE_LEVELS.findIndex((l) => l.id === levelId);
  if (idx === -1) return 0;
  return SENSE_LEVELS.length - 1 - idx;
}

/** Generate arc path for a sector */
function sectorPath(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  const start = {
    x: cx + r * Math.cos((startAngle * Math.PI) / 180),
    y: cy + r * Math.sin((startAngle * Math.PI) / 180),
  };
  const end = {
    x: cx + r * Math.cos((endAngle * Math.PI) / 180),
    y: cy + r * Math.sin((endAngle * Math.PI) / 180),
  };
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M${cx},${cy} L${start.x},${start.y} A${r},${r} 0 ${largeArc} 1 ${end.x},${end.y} Z`;
}

/** Build trend line SVG path */
function buildTrendPath(values: number[], width: number, height: number, mode: TestMode): string {
  if (values.length < 2) return '';
  const isInverted = mode !== 'size';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const pad = 8;
  const usableW = width - pad * 2;
  const usableH = height - pad * 2;

  return values
    .map((v, i) => {
      const x = pad + (i / (values.length - 1)) * usableW;
      let normalized = (v - min) / range;
      if (isInverted) normalized = 1 - normalized;
      const y = pad + (1 - normalized) * usableH;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export function ProfileScreen({ records, onBack, onStartTest }: Props) {
  const [shareComplete, setShareComplete] = useState(false);
  const hasAnyRecord = MODES.some((m) => records[m]);

  const handleShare = useCallback(async () => {
    const lines = MODES.map((mode) => {
      const rec = records[mode];
      const label = MODE_INFO[mode].name;
      return rec ? `${label}: ${rec.bestLevel.name}` : `${label}: --`;
    });
    const shareText = `눈치 있는 사람 종합 프로필\n${lines.join(' | ')}`;

    try {
      const { share, getTossShareLink } = await import('@apps-in-toss/web-framework');
      const tossLink = await getTossShareLink('intoss://sense-test/home');
      await share({ message: `${shareText}\n${tossLink}` });
    } catch {
      try {
        if (navigator.share) {
          await navigator.share({ title: '눈치 있는 사람', text: shareText });
        } else {
          await navigator.clipboard.writeText(shareText);
          setShareComplete(true);
          setTimeout(() => setShareComplete(false), 2000);
        }
      } catch {}
    }
  }, [records]);

  const cx = 140;
  const cy = 140;
  const outerR = 100;
  const pupilR = 24;
  const sectorAngles = [-90, 30, 150]; // start angles for 3 sectors

  const sectorData = MODES.map((mode, i) => {
    const rec = records[mode];
    const scale = rec ? levelToScale(rec.bestLevel.id) : 0;
    const opacity = 0.15 + (scale / 5) * 0.7;
    const color = rec ? rec.bestLevel.color : '#D1D5DB';
    const startAngle = sectorAngles[i];
    const endAngle = startAngle + 120;
    return { mode, rec, scale, opacity, color, startAngle, endAngle };
  });

  return (
    <div className="profile-screen">
      <button className="profile-back-btn" onClick={onBack}>
        <i className="ri-arrow-left-s-line" />
      </button>
      <h2 className="profile-title">종합 프로필</h2>

      {/* Iris Chart */}
      <div className="iris-chart">
        <svg viewBox="0 0 280 280" className="iris-chart__svg">
          {/* Outer ring */}
          <circle cx={cx} cy={cy} r={outerR} fill="none" stroke="#E5E7EB" strokeWidth="1" />

          {/* 3 sectors */}
          {sectorData.map((s, i) => (
            <path
              key={i}
              d={sectorPath(cx, cy, outerR, s.startAngle, s.endAngle)}
              fill={s.color}
              fillOpacity={s.opacity}
              stroke="white"
              strokeWidth="2"
            />
          ))}

          {/* Inner circles for iris texture */}
          <circle cx={cx} cy={cy} r={outerR * 0.7} fill="none" stroke="white" strokeWidth="1" opacity="0.3" />
          <circle cx={cx} cy={cy} r={outerR * 0.4} fill="none" stroke="white" strokeWidth="1" opacity="0.2" />

          {/* Pupil */}
          <circle cx={cx} cy={cy} r={pupilR} fill="#0C1520" />
          <circle cx={cx + 6} cy={cy - 6} r={5} fill="white" opacity="0.4" />
          <circle cx={cx - 4} cy={cy + 4} r={2.5} fill="white" opacity="0.2" />

          {/* Sector labels */}
          {sectorData.map((s, i) => {
            const midAngle = s.startAngle + 60;
            const labelR = outerR + 20;
            const lx = cx + labelR * Math.cos((midAngle * Math.PI) / 180);
            const ly = cy + labelR * Math.sin((midAngle * Math.PI) / 180);
            return (
              <text
                key={i}
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="11"
                fill="#6B7280"
                fontFamily="var(--font)"
              >
                {MODE_INFO[s.mode].name}
              </text>
            );
          })}
        </svg>
      </div>

      {/* Mode Summary Cards */}
      <div className="mode-summary">
        {MODES.map((mode) => {
          const rec = records[mode];
          const Icon = MODE_ICONS[mode];

          return (
            <div key={mode} className="mode-summary-card">
              <Icon size={24} color={rec ? rec.bestLevel.color : '#D1D5DB'} />
              <div className="mode-summary-card__icon">{MODE_INFO[mode].name}</div>
              {rec ? (
                <div className="mode-summary-card__level" style={{ color: rec.bestLevel.color }}>
                  <span className="mode-summary-card__dot" style={{ background: rec.bestLevel.color }} />
                  {rec.bestLevel.name}
                </div>
              ) : (
                <div className="mode-summary-card__level">--</div>
              )}
            </div>
          );
        })}
      </div>

      {/* History Section */}
      <div className="history-section">
        <div className="history-title">변화 추이</div>
        {MODES.map((mode) => {
          const rec = records[mode];
          if (!rec) {
            return (
              <div key={mode} className="empty-record">
                <div className="history-label">{MODE_INFO[mode].name}</div>
                <p className="empty-record__text">아직 기록이 없어요</p>
                <button className="empty-record__btn" onClick={() => onStartTest(mode)}>
                  도전하기
                </button>
              </div>
            );
          }
          if (rec.history.length < 2) {
            return (
              <div key={mode} className="history-chart">
                <div className="history-label">{MODE_INFO[mode].name}</div>
                <p className="text-xs text-gray-400 mt-1">기록이 더 쌓이면 추이를 볼 수 있어요</p>
              </div>
            );
          }

          const values = rec.history.slice(0, 5).reverse().map((h) => h.value);
          const trendPath = buildTrendPath(values, 200, 60, mode);

          return (
            <div key={mode} className="history-chart">
              <div className="history-label">{MODE_INFO[mode].name}</div>
              <svg viewBox="0 0 200 60" className="history-section__trend-svg">
                <path
                  d={trendPath}
                  fill="none"
                  stroke={rec.bestLevel.color}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {values.map((v, i) => {
                  const isInverted = mode !== 'size';
                  const min = Math.min(...values);
                  const max = Math.max(...values);
                  const range = max - min || 1;
                  const pad = 8;
                  const x = pad + (i / (values.length - 1)) * (200 - pad * 2);
                  let normalized = (v - min) / range;
                  if (isInverted) normalized = 1 - normalized;
                  const y = pad + (1 - normalized) * (60 - pad * 2);
                  return (
                    <circle
                      key={i}
                      cx={x}
                      cy={y}
                      r="3.5"
                      fill={rec.bestLevel.color}
                      stroke="white"
                      strokeWidth="1.5"
                    />
                  );
                })}
              </svg>
            </div>
          );
        })}
      </div>

      {/* Share */}
      <button className="btn-share" onClick={handleShare}>
        <i className="ri-share-line" />
        <span>{shareComplete ? '복사 완료!' : '공유하기'}</span>
      </button>
    </div>
  );
}
