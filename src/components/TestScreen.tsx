import React from 'react';
import { TestMode } from '../types';
import { TimeTest } from './TimeTest';
import { QuantityTest } from './QuantityTest';
import { SizeTest } from './SizeTest';

interface Props {
  mode: TestMode;
  onComplete: (trials: number[]) => void;
  onBack: () => void;
}

export function TestScreen({ mode, onComplete, onBack }: Props) {
  switch (mode) {
    case 'time':
      return <TimeTest onComplete={onComplete} onBack={onBack} />;
    case 'quantity':
      return <QuantityTest onComplete={onComplete} onBack={onBack} />;
    case 'size':
      return <SizeTest onComplete={onComplete} onBack={onBack} />;
  }
}
