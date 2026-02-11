import React from 'react';
import { SENSE_LEVELS, MODE_INFO } from '../data/sense-levels';
import { EyeIcon } from './BrandIcons';

interface Props {
  open: boolean;
  onClose: () => void;
}

const MODE_COLUMNS = [
  { key: 'time', label: '시간' },
  { key: 'quantity', label: '수량' },
  { key: 'size', label: '크기' },
] as const;

function formatCondition(level: typeof SENSE_LEVELS[number], mode: string): string {
  if (mode === 'time') {
    return level.timeMax === Infinity ? '30%+' : `~${level.timeMax}%`;
  }
  if (mode === 'quantity') {
    return level.quantityMax === Infinity ? '40%+' : `~${level.quantityMax}%`;
  }
  return level.sizeMin === 0 ? 'Lv.2' : `Lv.${level.sizeMin}+`;
}

export function LevelGuideModal({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div className="level-modal-overlay" onClick={onClose}>
      <div className="level-modal" onClick={(e) => e.stopPropagation()}>
        <div className="level-modal__header">
          <h3 className="level-modal__title">눈 레벨 가이드</h3>
          <button className="level-modal__close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="level-modal__list">
          {SENSE_LEVELS.map((level) => (
            <div key={level.id} className="level-modal__row">
              <div className="level-modal__icon">
                <EyeIcon size={28 * level.iconScale} color={level.color} />
              </div>
              <div className="level-modal__info">
                <div className="level-modal__name" style={{ color: level.color }}>
                  {level.name}
                </div>
                <div className="level-modal__conditions">
                  {MODE_COLUMNS.map((col) => (
                    <span key={col.key} className="level-modal__cond">
                      {col.label} {formatCondition(level, col.key)}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="level-modal__note">
          낮은 오차율 / 높은 크기 레벨일수록 상위 등급
        </p>
      </div>
    </div>
  );
}
