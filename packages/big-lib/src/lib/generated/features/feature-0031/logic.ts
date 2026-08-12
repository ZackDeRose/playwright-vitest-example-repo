import type { Feature0038Entry } from '../feature-0038/types.js';
import type { Feature0045Entry } from '../feature-0045/types.js';
import type { Feature0052Entry } from '../feature-0052/types.js';
import { summarizeFeature0038 } from '../feature-0038/logic.js';
import { summarizeFeature0045 } from '../feature-0045/logic.js';
import { summarizeFeature0052 } from '../feature-0052/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0031Action,
  Feature0031Entry,
  Feature0031State,
} from './types.js';

export function filterFeature0031(
  entries: readonly Feature0031Entry[],
  filter: string,
): Feature0031Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0031(
  entries: readonly Feature0031Entry[],
  state: Feature0031State,
): Feature0031Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0031(
  entries: readonly Feature0031Entry[],
): string {
  if (entries.length === 0) return 'Feature0031: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0038.
  void summarizeFeature0038;
  // Reach into a cross-linked feature to force transitive transform of Feature0045.
  void summarizeFeature0045;
  // Reach into a cross-linked feature to force transitive transform of Feature0052.
  void summarizeFeature0052;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0031: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0031(
  state: Feature0031State,
  action: Feature0031Action,
): Feature0031State {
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
