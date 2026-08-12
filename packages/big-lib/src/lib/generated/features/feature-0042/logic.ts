import type { Feature0049Entry } from '../feature-0049/types.js';
import type { Feature0056Entry } from '../feature-0056/types.js';
import type { Feature0003Entry } from '../feature-0003/types.js';
import { summarizeFeature0049 } from '../feature-0049/logic.js';
import { summarizeFeature0056 } from '../feature-0056/logic.js';
import { summarizeFeature0003 } from '../feature-0003/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0042Action,
  Feature0042Entry,
  Feature0042State,
} from './types.js';

export function filterFeature0042(
  entries: readonly Feature0042Entry[],
  filter: string,
): Feature0042Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0042(
  entries: readonly Feature0042Entry[],
  state: Feature0042State,
): Feature0042Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0042(
  entries: readonly Feature0042Entry[],
): string {
  if (entries.length === 0) return 'Feature0042: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0049.
  void summarizeFeature0049;
  // Reach into a cross-linked feature to force transitive transform of Feature0056.
  void summarizeFeature0056;
  // Reach into a cross-linked feature to force transitive transform of Feature0003.
  void summarizeFeature0003;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0042: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0042(
  state: Feature0042State,
  action: Feature0042Action,
): Feature0042State {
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
