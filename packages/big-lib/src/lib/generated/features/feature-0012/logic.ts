import type { Feature0019Entry } from '../feature-0019/types.js';
import type { Feature0026Entry } from '../feature-0026/types.js';
import type { Feature0033Entry } from '../feature-0033/types.js';
import { summarizeFeature0019 } from '../feature-0019/logic.js';
import { summarizeFeature0026 } from '../feature-0026/logic.js';
import { summarizeFeature0033 } from '../feature-0033/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0012Action,
  Feature0012Entry,
  Feature0012State,
} from './types.js';

export function filterFeature0012(
  entries: readonly Feature0012Entry[],
  filter: string,
): Feature0012Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0012(
  entries: readonly Feature0012Entry[],
  state: Feature0012State,
): Feature0012Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0012(
  entries: readonly Feature0012Entry[],
): string {
  if (entries.length === 0) return 'Feature0012: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0019.
  void summarizeFeature0019;
  // Reach into a cross-linked feature to force transitive transform of Feature0026.
  void summarizeFeature0026;
  // Reach into a cross-linked feature to force transitive transform of Feature0033.
  void summarizeFeature0033;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0012: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0012(
  state: Feature0012State,
  action: Feature0012Action,
): Feature0012State {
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
