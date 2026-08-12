import type { Feature0055Entry } from '../feature-0055/types.js';
import type { Feature0002Entry } from '../feature-0002/types.js';
import type { Feature0009Entry } from '../feature-0009/types.js';
import { summarizeFeature0055 } from '../feature-0055/logic.js';
import { summarizeFeature0002 } from '../feature-0002/logic.js';
import { summarizeFeature0009 } from '../feature-0009/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0048Action,
  Feature0048Entry,
  Feature0048State,
} from './types.js';

export function filterFeature0048(
  entries: readonly Feature0048Entry[],
  filter: string,
): Feature0048Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0048(
  entries: readonly Feature0048Entry[],
  state: Feature0048State,
): Feature0048Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0048(
  entries: readonly Feature0048Entry[],
): string {
  if (entries.length === 0) return 'Feature0048: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0055.
  void summarizeFeature0055;
  // Reach into a cross-linked feature to force transitive transform of Feature0002.
  void summarizeFeature0002;
  // Reach into a cross-linked feature to force transitive transform of Feature0009.
  void summarizeFeature0009;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0048: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0048(
  state: Feature0048State,
  action: Feature0048Action,
): Feature0048State {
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
