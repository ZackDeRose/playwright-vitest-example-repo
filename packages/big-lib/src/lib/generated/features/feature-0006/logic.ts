import type { Feature0013Entry } from '../feature-0013/types.js';
import type { Feature0020Entry } from '../feature-0020/types.js';
import type { Feature0027Entry } from '../feature-0027/types.js';
import { summarizeFeature0013 } from '../feature-0013/logic.js';
import { summarizeFeature0020 } from '../feature-0020/logic.js';
import { summarizeFeature0027 } from '../feature-0027/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0006Action,
  Feature0006Entry,
  Feature0006State,
} from './types.js';

export function filterFeature0006(
  entries: readonly Feature0006Entry[],
  filter: string,
): Feature0006Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0006(
  entries: readonly Feature0006Entry[],
  state: Feature0006State,
): Feature0006Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0006(
  entries: readonly Feature0006Entry[],
): string {
  if (entries.length === 0) return 'Feature0006: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0013.
  void summarizeFeature0013;
  // Reach into a cross-linked feature to force transitive transform of Feature0020.
  void summarizeFeature0020;
  // Reach into a cross-linked feature to force transitive transform of Feature0027.
  void summarizeFeature0027;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0006: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0006(
  state: Feature0006State,
  action: Feature0006Action,
): Feature0006State {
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
