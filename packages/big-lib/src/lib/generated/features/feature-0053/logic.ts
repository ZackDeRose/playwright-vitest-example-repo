import type { Feature0060Entry } from '../feature-0060/types.js';
import type { Feature0007Entry } from '../feature-0007/types.js';
import type { Feature0014Entry } from '../feature-0014/types.js';
import { summarizeFeature0060 } from '../feature-0060/logic.js';
import { summarizeFeature0007 } from '../feature-0007/logic.js';
import { summarizeFeature0014 } from '../feature-0014/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0053Action,
  Feature0053Entry,
  Feature0053State,
} from './types.js';

export function filterFeature0053(
  entries: readonly Feature0053Entry[],
  filter: string,
): Feature0053Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0053(
  entries: readonly Feature0053Entry[],
  state: Feature0053State,
): Feature0053Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0053(
  entries: readonly Feature0053Entry[],
): string {
  if (entries.length === 0) return 'Feature0053: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0060.
  void summarizeFeature0060;
  // Reach into a cross-linked feature to force transitive transform of Feature0007.
  void summarizeFeature0007;
  // Reach into a cross-linked feature to force transitive transform of Feature0014.
  void summarizeFeature0014;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0053: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0053(
  state: Feature0053State,
  action: Feature0053Action,
): Feature0053State {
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
