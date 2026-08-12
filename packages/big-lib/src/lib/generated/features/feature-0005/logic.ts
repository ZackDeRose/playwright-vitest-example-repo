import type { Feature0012Entry } from '../feature-0012/types.js';
import type { Feature0019Entry } from '../feature-0019/types.js';
import type { Feature0026Entry } from '../feature-0026/types.js';
import { summarizeFeature0012 } from '../feature-0012/logic.js';
import { summarizeFeature0019 } from '../feature-0019/logic.js';
import { summarizeFeature0026 } from '../feature-0026/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0005Action,
  Feature0005Entry,
  Feature0005State,
} from './types.js';

export function filterFeature0005(
  entries: readonly Feature0005Entry[],
  filter: string,
): Feature0005Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0005(
  entries: readonly Feature0005Entry[],
  state: Feature0005State,
): Feature0005Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0005(
  entries: readonly Feature0005Entry[],
): string {
  if (entries.length === 0) return 'Feature0005: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0012.
  void summarizeFeature0012;
  // Reach into a cross-linked feature to force transitive transform of Feature0019.
  void summarizeFeature0019;
  // Reach into a cross-linked feature to force transitive transform of Feature0026.
  void summarizeFeature0026;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0005: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0005(
  state: Feature0005State,
  action: Feature0005Action,
): Feature0005State {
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
