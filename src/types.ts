export type Screen = 'home' | 'test' | 'result' | 'profile';

export type TestMode = 'time' | 'quantity' | 'size';

export interface SenseLevel {
  id: string;
  name: string;
  color: string;
  /** 시간 감각 오차율 상한 (미만, %) */
  timeMax: number;
  /** 수량 감각 오차율 상한 (미만, %) */
  quantityMax: number;
  /** 크기 감각 통과 레벨 하한 (이상) */
  sizeMin: number;
  iconScale: number;
}

export interface TestResult {
  mode: TestMode;
  /** 개별 시행 결과 (오차율 % 또는 통과 레벨) */
  trials: number[];
  /** 최종 대표값 (오차율 % 또는 통과 레벨) */
  value: number;
  /** 판정된 레벨 */
  level: SenseLevel;
  timestamp: number;
}

export interface ModeRecord {
  bestValue: number;
  bestLevel: SenseLevel;
  history: TestResult[];
}

export interface StorageData {
  time?: ModeRecord;
  quantity?: ModeRecord;
  size?: ModeRecord;
}
