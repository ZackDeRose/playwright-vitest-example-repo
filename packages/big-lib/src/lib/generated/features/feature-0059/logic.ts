import type { Feature0006Entry } from '../feature-0006/types.js';
import type { Feature0013Entry } from '../feature-0013/types.js';
import type { Feature0020Entry } from '../feature-0020/types.js';
import { summarizeFeature0006 } from '../feature-0006/logic.js';
import { summarizeFeature0013 } from '../feature-0013/logic.js';
import { summarizeFeature0020 } from '../feature-0020/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0059Action,
  Feature0059Entry,
  Feature0059State,
} from './types.js';

export function filterFeature0059(
  entries: readonly Feature0059Entry[],
  filter: string,
): Feature0059Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0059(
  entries: readonly Feature0059Entry[],
  state: Feature0059State,
): Feature0059Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0059(
  entries: readonly Feature0059Entry[],
): string {
  if (entries.length === 0) return 'Feature0059: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0006.
  void summarizeFeature0006;
  // Reach into a cross-linked feature to force transitive transform of Feature0013.
  void summarizeFeature0013;
  // Reach into a cross-linked feature to force transitive transform of Feature0020.
  void summarizeFeature0020;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0059: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0059(
  state: Feature0059State,
  action: Feature0059Action,
): Feature0059State {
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
