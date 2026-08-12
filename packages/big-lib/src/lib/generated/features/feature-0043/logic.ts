import type { Feature0050Entry } from '../feature-0050/types.js';
import type { Feature0057Entry } from '../feature-0057/types.js';
import type { Feature0004Entry } from '../feature-0004/types.js';
import { summarizeFeature0050 } from '../feature-0050/logic.js';
import { summarizeFeature0057 } from '../feature-0057/logic.js';
import { summarizeFeature0004 } from '../feature-0004/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0043Action,
  Feature0043Entry,
  Feature0043State,
} from './types.js';

export function filterFeature0043(
  entries: readonly Feature0043Entry[],
  filter: string,
): Feature0043Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0043(
  entries: readonly Feature0043Entry[],
  state: Feature0043State,
): Feature0043Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0043(
  entries: readonly Feature0043Entry[],
): string {
  if (entries.length === 0) return 'Feature0043: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0050.
  void summarizeFeature0050;
  // Reach into a cross-linked feature to force transitive transform of Feature0057.
  void summarizeFeature0057;
  // Reach into a cross-linked feature to force transitive transform of Feature0004.
  void summarizeFeature0004;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0043: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0043(
  state: Feature0043State,
  action: Feature0043Action,
): Feature0043State {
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
