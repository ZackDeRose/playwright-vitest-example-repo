import type { Feature0022Entry } from '../feature-0022/types.js';
import type { Feature0029Entry } from '../feature-0029/types.js';
import type { Feature0036Entry } from '../feature-0036/types.js';
import { summarizeFeature0022 } from '../feature-0022/logic.js';
import { summarizeFeature0029 } from '../feature-0029/logic.js';
import { summarizeFeature0036 } from '../feature-0036/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0015Action,
  Feature0015Entry,
  Feature0015State,
} from './types.js';

export function filterFeature0015(
  entries: readonly Feature0015Entry[],
  filter: string,
): Feature0015Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0015(
  entries: readonly Feature0015Entry[],
  state: Feature0015State,
): Feature0015Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0015(
  entries: readonly Feature0015Entry[],
): string {
  if (entries.length === 0) return 'Feature0015: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0022.
  void summarizeFeature0022;
  // Reach into a cross-linked feature to force transitive transform of Feature0029.
  void summarizeFeature0029;
  // Reach into a cross-linked feature to force transitive transform of Feature0036.
  void summarizeFeature0036;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0015: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0015(
  state: Feature0015State,
  action: Feature0015Action,
): Feature0015State {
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
