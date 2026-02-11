import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
}

export function EyeIcon({ size = 24, color = 'currentColor', className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} style={{ color }}>
      {/* Eye shape */}
      <path d="M4 24s8-14 20-14 20 14 20 14-8 14-20 14S4 24 4 24z" stroke="currentColor" strokeWidth="3" fill="none" />
      {/* Iris */}
      <circle cx="24" cy="24" r="8" fill="currentColor" opacity="0.3" />
      {/* Pupil */}
      <circle cx="24" cy="24" r="4" fill="currentColor" />
      {/* Light reflection */}
      <circle cx="27" cy="21" r="1.5" fill="white" />
    </svg>
  );
}

export function TimerIcon({ size = 24, color = 'currentColor', className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} style={{ color }}>
      <circle cx="24" cy="26" r="16" stroke="currentColor" strokeWidth="3" fill="none" />
      <line x1="24" y1="26" x2="24" y2="16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="24" y1="26" x2="32" y2="26" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="20" y1="6" x2="28" y2="6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <line x1="24" y1="6" x2="24" y2="10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function DotsIcon({ size = 24, color = 'currentColor', className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} style={{ color }}>
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <circle cx="28" cy="8" r="3" fill="currentColor" opacity="0.8" />
      <circle cx="40" cy="16" r="3.5" fill="currentColor" opacity="0.7" />
      <circle cx="8" cy="28" r="3" fill="currentColor" opacity="0.9" />
      <circle cx="20" cy="24" r="4.5" fill="currentColor" />
      <circle cx="36" cy="30" r="3" fill="currentColor" opacity="0.6" />
      <circle cx="14" cy="40" r="3.5" fill="currentColor" opacity="0.8" />
      <circle cx="30" cy="40" r="4" fill="currentColor" opacity="0.7" />
      <circle cx="42" cy="42" r="2.5" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

export function CirclesIcon({ size = 24, color = 'currentColor', className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} style={{ color }}>
      <circle cx="18" cy="24" r="14" stroke="currentColor" strokeWidth="3" fill="currentColor" fillOpacity="0.15" />
      <circle cx="32" cy="24" r="11" stroke="currentColor" strokeWidth="2.5" fill="currentColor" fillOpacity="0.1" />
    </svg>
  );
}

export function SparkIcon({ size = 24, color = 'currentColor', className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={{ color }}>
      <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z" fill="currentColor" />
    </svg>
  );
}
