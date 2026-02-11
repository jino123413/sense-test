import { TestMode, TestResult, ModeRecord, StorageData } from '../types';
import { isBetter } from './sense-engine';

const STORAGE_KEY = 'sense-test-data';
const MAX_HISTORY = 10;

async function getItem(key: string): Promise<string | null> {
  try {
    const { Storage } = await import('@apps-in-toss/web-framework');
    if (Storage && typeof Storage.getItem === 'function') {
      const val = await Storage.getItem(key);
      if (val !== null && val !== undefined) return val;
    }
  } catch {}
  try {
    return localStorage.getItem(key);
  } catch {}
  return null;
}

async function setItem(key: string, value: string): Promise<void> {
  try {
    const { Storage } = await import('@apps-in-toss/web-framework');
    if (Storage && typeof Storage.setItem === 'function') {
      await Storage.setItem(key, value);
    }
  } catch {}
  try {
    localStorage.setItem(key, value);
  } catch {}
}

async function load(): Promise<StorageData> {
  try {
    const raw = await getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
}

async function save(data: StorageData): Promise<void> {
  try {
    await setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export async function saveResult(result: TestResult): Promise<void> {
  const data = await load();
  const key = result.mode as keyof StorageData;
  const existing = data[key];

  if (!existing) {
    data[key] = {
      bestValue: result.value,
      bestLevel: result.level,
      history: [result],
    };
  } else {
    existing.history = [result, ...existing.history].slice(0, MAX_HISTORY);
    if (isBetter(result.mode, result.value, existing.bestValue)) {
      existing.bestValue = result.value;
      existing.bestLevel = result.level;
    }
  }

  await save(data);
}

export async function getModeRecord(mode: TestMode): Promise<ModeRecord | null> {
  const data = await load();
  return data[mode as keyof StorageData] || null;
}

export async function getAllRecords(): Promise<StorageData> {
  return load();
}
