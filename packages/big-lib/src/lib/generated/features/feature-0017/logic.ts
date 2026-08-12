import type { Feature0024Entry } from '../feature-0024/types.js';
import type { Feature0031Entry } from '../feature-0031/types.js';
import type { Feature0038Entry } from '../feature-0038/types.js';
import { summarizeFeature0024 } from '../feature-0024/logic.js';
import { summarizeFeature0031 } from '../feature-0031/logic.js';
import { summarizeFeature0038 } from '../feature-0038/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0017Action,
  Feature0017Entry,
  Feature0017State,
} from './types.js';

export function filterFeature0017(
  entries: readonly Feature0017Entry[],
  filter: string,
): Feature0017Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0017(
  entries: readonly Feature0017Entry[],
  state: Feature0017State,
): Feature0017Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0017(
  entries: readonly Feature0017Entry[],
): string {
  if (entries.length === 0) return 'Feature0017: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0024.
  void summarizeFeature0024;
  // Reach into a cross-linked feature to force transitive transform of Feature0031.
  void summarizeFeature0031;
  // Reach into a cross-linked feature to force transitive transform of Feature0038.
  void summarizeFeature0038;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0017: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0017(
  state: Feature0017State,
  action: Feature0017Action,
): Feature0017State {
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
