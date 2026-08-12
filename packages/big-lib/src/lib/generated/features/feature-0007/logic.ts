import type { Feature0014Entry } from '../feature-0014/types.js';
import type { Feature0021Entry } from '../feature-0021/types.js';
import type { Feature0028Entry } from '../feature-0028/types.js';
import { summarizeFeature0014 } from '../feature-0014/logic.js';
import { summarizeFeature0021 } from '../feature-0021/logic.js';
import { summarizeFeature0028 } from '../feature-0028/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0007Action,
  Feature0007Entry,
  Feature0007State,
} from './types.js';

export function filterFeature0007(
  entries: readonly Feature0007Entry[],
  filter: string,
): Feature0007Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0007(
  entries: readonly Feature0007Entry[],
  state: Feature0007State,
): Feature0007Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0007(
  entries: readonly Feature0007Entry[],
): string {
  if (entries.length === 0) return 'Feature0007: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0014.
  void summarizeFeature0014;
  // Reach into a cross-linked feature to force transitive transform of Feature0021.
  void summarizeFeature0021;
  // Reach into a cross-linked feature to force transitive transform of Feature0028.
  void summarizeFeature0028;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0007: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0007(
  state: Feature0007State,
  action: Feature0007Action,
): Feature0007State {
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
