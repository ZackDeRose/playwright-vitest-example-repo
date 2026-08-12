import type { Feature0056Entry } from '../feature-0056/types.js';
import type { Feature0003Entry } from '../feature-0003/types.js';
import type { Feature0010Entry } from '../feature-0010/types.js';
import { summarizeFeature0056 } from '../feature-0056/logic.js';
import { summarizeFeature0003 } from '../feature-0003/logic.js';
import { summarizeFeature0010 } from '../feature-0010/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0049Action,
  Feature0049Entry,
  Feature0049State,
} from './types.js';

export function filterFeature0049(
  entries: readonly Feature0049Entry[],
  filter: string,
): Feature0049Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0049(
  entries: readonly Feature0049Entry[],
  state: Feature0049State,
): Feature0049Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0049(
  entries: readonly Feature0049Entry[],
): string {
  if (entries.length === 0) return 'Feature0049: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0056.
  void summarizeFeature0056;
  // Reach into a cross-linked feature to force transitive transform of Feature0003.
  void summarizeFeature0003;
  // Reach into a cross-linked feature to force transitive transform of Feature0010.
  void summarizeFeature0010;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0049: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0049(
  state: Feature0049State,
  action: Feature0049Action,
): Feature0049State {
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
