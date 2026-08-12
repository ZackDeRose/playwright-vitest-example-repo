import type { Brand } from './shared/index.js';

export function seedEntries<T extends { id: Brand<string, string> }>(
  make: (i: number, name: string, score: number) => T,
  count: number,
  prefix: string,
): T[] {
  const out: T[] = [];
  for (let i = 0; i < count; i++) {
    out.push(make(i, `${prefix} entry ${i}`, (i * 13 + prefix.length * 7) % 100));
  }
  return out;
}
