import type { Feature0027Entry } from '../feature-0027/types.js';
import type { Feature0034Entry } from '../feature-0034/types.js';
import type { Feature0041Entry } from '../feature-0041/types.js';
import { summarizeFeature0027 } from '../feature-0027/logic.js';
import { summarizeFeature0034 } from '../feature-0034/logic.js';
import { summarizeFeature0041 } from '../feature-0041/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0020Action,
  Feature0020Entry,
  Feature0020State,
} from './types.js';

export function filterFeature0020(
  entries: readonly Feature0020Entry[],
  filter: string,
): Feature0020Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0020(
  entries: readonly Feature0020Entry[],
  state: Feature0020State,
): Feature0020Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0020(
  entries: readonly Feature0020Entry[],
): string {
  if (entries.length === 0) return 'Feature0020: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0027.
  void summarizeFeature0027;
  // Reach into a cross-linked feature to force transitive transform of Feature0034.
  void summarizeFeature0034;
  // Reach into a cross-linked feature to force transitive transform of Feature0041.
  void summarizeFeature0041;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0020: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0020(
  state: Feature0020State,
  action: Feature0020Action,
): Feature0020State {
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
