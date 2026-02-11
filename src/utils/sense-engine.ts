import { TestMode, SenseLevel, TestResult } from '../types';
import { SENSE_LEVELS } from '../data/sense-levels';

/** 배열의 평균 */
export function average(arr: number[]): number {
  if (arr.length === 0) return 0;
  return arr.reduce((s, v) => s + v, 0) / arr.length;
}

/** 오차율 계산 (%) */
export function errorRate(actual: number, expected: number): number {
  if (expected === 0) return 0;
  return Math.abs(actual - expected) / expected * 100;
}

/** 모드별 대표값 계산 */
export function computeValue(mode: TestMode, trials: number[]): number {
  if (mode === 'time') return Math.round(average(trials) * 10) / 10;
  if (mode === 'quantity') return Math.round(average(trials) * 10) / 10;
  // size: 통과 레벨 수 = max
  return Math.max(...trials, 0);
}

/** 모드+값으로 눈 레벨 판정 */
export function getLevel(mode: TestMode, value: number): SenseLevel {
  for (const level of SENSE_LEVELS) {
    if (mode === 'time' && value < level.timeMax) return level;
    if (mode === 'quantity' && value < level.quantityMax) return level;
    if (mode === 'size' && value >= level.sizeMin) return level;
  }
  return SENSE_LEVELS[SENSE_LEVELS.length - 1];
}

/** 테스트 결과 생성 */
export function createResult(mode: TestMode, trials: number[]): TestResult {
  const value = computeValue(mode, trials);
  const level = getLevel(mode, value);
  return { mode, trials, value, level, timestamp: Date.now() };
}

/** 값이 더 좋은지 비교 (lower error = better for time/quantity, higher level = better for size) */
export function isBetter(mode: TestMode, newVal: number, oldVal: number): boolean {
  if (mode === 'size') return newVal > oldVal;
  return newVal < oldVal;
}
