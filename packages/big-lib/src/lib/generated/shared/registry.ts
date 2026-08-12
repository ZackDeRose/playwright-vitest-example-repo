import { formatId } from './format.js';
import { clamp } from './math.js';

export interface Entry {
  id: string;
  name: string;
  score: number;
}

export function makeEntry(prefix: string, index: number, name: string, raw: number): Entry {
  return {
    id: formatId(prefix, index),
    name,
    score: clamp(raw, 0, 100),
  };
}

export function topN(entries: readonly Entry[], n: number): Entry[] {
  return [...entries].sort((a, b) => b.score - a.score).slice(0, n);
}
