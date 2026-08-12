import type { Feature0004Entry } from '../feature-0004/types.js';
import type { Feature0011Entry } from '../feature-0011/types.js';
import type { Feature0018Entry } from '../feature-0018/types.js';
import { summarizeFeature0004 } from '../feature-0004/logic.js';
import { summarizeFeature0011 } from '../feature-0011/logic.js';
import { summarizeFeature0018 } from '../feature-0018/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0057Action,
  Feature0057Entry,
  Feature0057State,
} from './types.js';

export function filterFeature0057(
  entries: readonly Feature0057Entry[],
  filter: string,
): Feature0057Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0057(
  entries: readonly Feature0057Entry[],
  state: Feature0057State,
): Feature0057Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0057(
  entries: readonly Feature0057Entry[],
): string {
  if (entries.length === 0) return 'Feature0057: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0004.
  void summarizeFeature0004;
  // Reach into a cross-linked feature to force transitive transform of Feature0011.
  void summarizeFeature0011;
  // Reach into a cross-linked feature to force transitive transform of Feature0018.
  void summarizeFeature0018;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0057: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0057(
  state: Feature0057State,
  action: Feature0057Action,
): Feature0057State {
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
