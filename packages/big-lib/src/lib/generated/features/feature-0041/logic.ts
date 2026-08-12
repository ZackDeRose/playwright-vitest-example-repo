import type { Feature0048Entry } from '../feature-0048/types.js';
import type { Feature0055Entry } from '../feature-0055/types.js';
import type { Feature0002Entry } from '../feature-0002/types.js';
import { summarizeFeature0048 } from '../feature-0048/logic.js';
import { summarizeFeature0055 } from '../feature-0055/logic.js';
import { summarizeFeature0002 } from '../feature-0002/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0041Action,
  Feature0041Entry,
  Feature0041State,
} from './types.js';

export function filterFeature0041(
  entries: readonly Feature0041Entry[],
  filter: string,
): Feature0041Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0041(
  entries: readonly Feature0041Entry[],
  state: Feature0041State,
): Feature0041Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0041(
  entries: readonly Feature0041Entry[],
): string {
  if (entries.length === 0) return 'Feature0041: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0048.
  void summarizeFeature0048;
  // Reach into a cross-linked feature to force transitive transform of Feature0055.
  void summarizeFeature0055;
  // Reach into a cross-linked feature to force transitive transform of Feature0002.
  void summarizeFeature0002;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0041: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0041(
  state: Feature0041State,
  action: Feature0041Action,
): Feature0041State {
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
