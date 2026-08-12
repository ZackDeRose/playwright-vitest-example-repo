import type { Feature0041Entry } from '../feature-0041/types.js';
import type { Feature0048Entry } from '../feature-0048/types.js';
import type { Feature0055Entry } from '../feature-0055/types.js';
import { summarizeFeature0041 } from '../feature-0041/logic.js';
import { summarizeFeature0048 } from '../feature-0048/logic.js';
import { summarizeFeature0055 } from '../feature-0055/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0034Action,
  Feature0034Entry,
  Feature0034State,
} from './types.js';

export function filterFeature0034(
  entries: readonly Feature0034Entry[],
  filter: string,
): Feature0034Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0034(
  entries: readonly Feature0034Entry[],
  state: Feature0034State,
): Feature0034Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0034(
  entries: readonly Feature0034Entry[],
): string {
  if (entries.length === 0) return 'Feature0034: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0041.
  void summarizeFeature0041;
  // Reach into a cross-linked feature to force transitive transform of Feature0048.
  void summarizeFeature0048;
  // Reach into a cross-linked feature to force transitive transform of Feature0055.
  void summarizeFeature0055;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0034: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0034(
  state: Feature0034State,
  action: Feature0034Action,
): Feature0034State {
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
