import type { Feature0015Entry } from '../feature-0015/types.js';
import type { Feature0022Entry } from '../feature-0022/types.js';
import type { Feature0029Entry } from '../feature-0029/types.js';
import { summarizeFeature0015 } from '../feature-0015/logic.js';
import { summarizeFeature0022 } from '../feature-0022/logic.js';
import { summarizeFeature0029 } from '../feature-0029/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0008Action,
  Feature0008Entry,
  Feature0008State,
} from './types.js';

export function filterFeature0008(
  entries: readonly Feature0008Entry[],
  filter: string,
): Feature0008Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0008(
  entries: readonly Feature0008Entry[],
  state: Feature0008State,
): Feature0008Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0008(
  entries: readonly Feature0008Entry[],
): string {
  if (entries.length === 0) return 'Feature0008: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0015.
  void summarizeFeature0015;
  // Reach into a cross-linked feature to force transitive transform of Feature0022.
  void summarizeFeature0022;
  // Reach into a cross-linked feature to force transitive transform of Feature0029.
  void summarizeFeature0029;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0008: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0008(
  state: Feature0008State,
  action: Feature0008Action,
): Feature0008State {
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
