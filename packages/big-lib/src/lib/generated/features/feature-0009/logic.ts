import type { Feature0016Entry } from '../feature-0016/types.js';
import type { Feature0023Entry } from '../feature-0023/types.js';
import type { Feature0030Entry } from '../feature-0030/types.js';
import { summarizeFeature0016 } from '../feature-0016/logic.js';
import { summarizeFeature0023 } from '../feature-0023/logic.js';
import { summarizeFeature0030 } from '../feature-0030/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0009Action,
  Feature0009Entry,
  Feature0009State,
} from './types.js';

export function filterFeature0009(
  entries: readonly Feature0009Entry[],
  filter: string,
): Feature0009Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0009(
  entries: readonly Feature0009Entry[],
  state: Feature0009State,
): Feature0009Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0009(
  entries: readonly Feature0009Entry[],
): string {
  if (entries.length === 0) return 'Feature0009: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0016.
  void summarizeFeature0016;
  // Reach into a cross-linked feature to force transitive transform of Feature0023.
  void summarizeFeature0023;
  // Reach into a cross-linked feature to force transitive transform of Feature0030.
  void summarizeFeature0030;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0009: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0009(
  state: Feature0009State,
  action: Feature0009Action,
): Feature0009State {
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
