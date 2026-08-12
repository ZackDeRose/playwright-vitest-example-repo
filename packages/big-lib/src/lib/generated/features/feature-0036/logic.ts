import type { Feature0043Entry } from '../feature-0043/types.js';
import type { Feature0050Entry } from '../feature-0050/types.js';
import type { Feature0057Entry } from '../feature-0057/types.js';
import { summarizeFeature0043 } from '../feature-0043/logic.js';
import { summarizeFeature0050 } from '../feature-0050/logic.js';
import { summarizeFeature0057 } from '../feature-0057/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0036Action,
  Feature0036Entry,
  Feature0036State,
} from './types.js';

export function filterFeature0036(
  entries: readonly Feature0036Entry[],
  filter: string,
): Feature0036Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0036(
  entries: readonly Feature0036Entry[],
  state: Feature0036State,
): Feature0036Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0036(
  entries: readonly Feature0036Entry[],
): string {
  if (entries.length === 0) return 'Feature0036: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0043.
  void summarizeFeature0043;
  // Reach into a cross-linked feature to force transitive transform of Feature0050.
  void summarizeFeature0050;
  // Reach into a cross-linked feature to force transitive transform of Feature0057.
  void summarizeFeature0057;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0036: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0036(
  state: Feature0036State,
  action: Feature0036Action,
): Feature0036State {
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
