import { makeEntry, type Entry } from './shared/registry.js';

export function seedEntries(prefix: string, count: number): Entry[] {
  const entries: Entry[] = [];
  for (let i = 0; i < count; i++) {
    entries.push(
      makeEntry(prefix, i, `Entry ${i}`, ((i * 13 + prefix.length * 7) % 100)),
    );
  }
  return entries;
}
