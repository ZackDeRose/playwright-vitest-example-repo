import type { Feature0045Entry } from '../feature-0045/types.js';
import type { Feature0052Entry } from '../feature-0052/types.js';
import type { Feature0059Entry } from '../feature-0059/types.js';
import { summarizeFeature0045 } from '../feature-0045/logic.js';
import { summarizeFeature0052 } from '../feature-0052/logic.js';
import { summarizeFeature0059 } from '../feature-0059/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0038Action,
  Feature0038Entry,
  Feature0038State,
} from './types.js';

export function filterFeature0038(
  entries: readonly Feature0038Entry[],
  filter: string,
): Feature0038Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0038(
  entries: readonly Feature0038Entry[],
  state: Feature0038State,
): Feature0038Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0038(
  entries: readonly Feature0038Entry[],
): string {
  if (entries.length === 0) return 'Feature0038: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0045.
  void summarizeFeature0045;
  // Reach into a cross-linked feature to force transitive transform of Feature0052.
  void summarizeFeature0052;
  // Reach into a cross-linked feature to force transitive transform of Feature0059.
  void summarizeFeature0059;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0038: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0038(
  state: Feature0038State,
  action: Feature0038Action,
): Feature0038State {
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
