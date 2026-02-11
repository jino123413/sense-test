import { SenseLevel, TestMode } from '../types';

export const SENSE_LEVELS: SenseLevel[] = [
  {
    id: 'hawk',
    name: '매의 눈',
    color: '#FFD700',
    timeMax: 5,
    quantityMax: 10,
    sizeMin: 8,
    iconScale: 1.6,
  },
  {
    id: 'cat',
    name: '고양이 눈',
    color: '#0EA5E9',
    timeMax: 10,
    quantityMax: 15,
    sizeMin: 7,
    iconScale: 1.35,
  },
  {
    id: 'fox',
    name: '여우 눈',
    color: '#F97316',
    timeMax: 15,
    quantityMax: 20,
    sizeMin: 5,
    iconScale: 1.15,
  },
  {
    id: 'owl',
    name: '올빼미 눈',
    color: '#8B5CF6',
    timeMax: 20,
    quantityMax: 30,
    sizeMin: 4,
    iconScale: 1.0,
  },
  {
    id: 'puppy',
    name: '강아지 눈',
    color: '#EC4899',
    timeMax: 30,
    quantityMax: 40,
    sizeMin: 3,
    iconScale: 0.85,
  },
  {
    id: 'mole',
    name: '두더지 눈',
    color: '#6B7280',
    timeMax: Infinity,
    quantityMax: Infinity,
    sizeMin: 0,
    iconScale: 0.7,
  },
];

export const MODE_INFO: Record<TestMode, { name: string; description: string; icon: string }> = {
  time: {
    name: '시간 감각',
    description: '정확히 그 시간에 탭!',
    icon: 'ri-timer-line',
  },
  quantity: {
    name: '수량 감각',
    description: '점의 개수를 맞혀라!',
    icon: 'ri-bubble-chart-line',
  },
  size: {
    name: '크기 감각',
    description: '더 큰 원을 골라라!',
    icon: 'ri-contrast-2-line',
  },
};
