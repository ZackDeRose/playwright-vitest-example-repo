import type { Feature0002Entry } from '../feature-0002/types.js';
import type { Feature0009Entry } from '../feature-0009/types.js';
import type { Feature0016Entry } from '../feature-0016/types.js';
import { summarizeFeature0002 } from '../feature-0002/logic.js';
import { summarizeFeature0009 } from '../feature-0009/logic.js';
import { summarizeFeature0016 } from '../feature-0016/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0055Action,
  Feature0055Entry,
  Feature0055State,
} from './types.js';

export function filterFeature0055(
  entries: readonly Feature0055Entry[],
  filter: string,
): Feature0055Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0055(
  entries: readonly Feature0055Entry[],
  state: Feature0055State,
): Feature0055Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0055(
  entries: readonly Feature0055Entry[],
): string {
  if (entries.length === 0) return 'Feature0055: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0002.
  void summarizeFeature0002;
  // Reach into a cross-linked feature to force transitive transform of Feature0009.
  void summarizeFeature0009;
  // Reach into a cross-linked feature to force transitive transform of Feature0016.
  void summarizeFeature0016;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0055: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0055(
  state: Feature0055State,
  action: Feature0055Action,
): Feature0055State {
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
