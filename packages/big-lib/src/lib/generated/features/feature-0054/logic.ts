import type { Feature0001Entry } from '../feature-0001/types.js';
import type { Feature0008Entry } from '../feature-0008/types.js';
import type { Feature0015Entry } from '../feature-0015/types.js';
import { summarizeFeature0001 } from '../feature-0001/logic.js';
import { summarizeFeature0008 } from '../feature-0008/logic.js';
import { summarizeFeature0015 } from '../feature-0015/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0054Action,
  Feature0054Entry,
  Feature0054State,
} from './types.js';

export function filterFeature0054(
  entries: readonly Feature0054Entry[],
  filter: string,
): Feature0054Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0054(
  entries: readonly Feature0054Entry[],
  state: Feature0054State,
): Feature0054Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0054(
  entries: readonly Feature0054Entry[],
): string {
  if (entries.length === 0) return 'Feature0054: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0001.
  void summarizeFeature0001;
  // Reach into a cross-linked feature to force transitive transform of Feature0008.
  void summarizeFeature0008;
  // Reach into a cross-linked feature to force transitive transform of Feature0015.
  void summarizeFeature0015;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0054: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0054(
  state: Feature0054State,
  action: Feature0054Action,
): Feature0054State {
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
