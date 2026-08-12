import type { Feature0032Entry } from '../feature-0032/types.js';
import type { Feature0039Entry } from '../feature-0039/types.js';
import type { Feature0046Entry } from '../feature-0046/types.js';
import { summarizeFeature0032 } from '../feature-0032/logic.js';
import { summarizeFeature0039 } from '../feature-0039/logic.js';
import { summarizeFeature0046 } from '../feature-0046/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0025Action,
  Feature0025Entry,
  Feature0025State,
} from './types.js';

export function filterFeature0025(
  entries: readonly Feature0025Entry[],
  filter: string,
): Feature0025Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0025(
  entries: readonly Feature0025Entry[],
  state: Feature0025State,
): Feature0025Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0025(
  entries: readonly Feature0025Entry[],
): string {
  if (entries.length === 0) return 'Feature0025: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0032.
  void summarizeFeature0032;
  // Reach into a cross-linked feature to force transitive transform of Feature0039.
  void summarizeFeature0039;
  // Reach into a cross-linked feature to force transitive transform of Feature0046.
  void summarizeFeature0046;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0025: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0025(
  state: Feature0025State,
  action: Feature0025Action,
): Feature0025State {
  switch (action.type) {
    case 'select':
      return { ...state, selectedId: action.id };
    case 'filter':
      return { ...state, filter: action.value };
    case 'sort':
      return { ...state, sortBy: action.by, sortDir: action.dir };
    case 'push-level':
      return { ...state, levels: [...state.levels, action.level] };
  }
}
