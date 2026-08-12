import type { Feature0033Entry } from '../feature-0033/types.js';
import type { Feature0040Entry } from '../feature-0040/types.js';
import type { Feature0047Entry } from '../feature-0047/types.js';
import { summarizeFeature0033 } from '../feature-0033/logic.js';
import { summarizeFeature0040 } from '../feature-0040/logic.js';
import { summarizeFeature0047 } from '../feature-0047/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0026Action,
  Feature0026Entry,
  Feature0026State,
} from './types.js';

export function filterFeature0026(
  entries: readonly Feature0026Entry[],
  filter: string,
): Feature0026Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0026(
  entries: readonly Feature0026Entry[],
  state: Feature0026State,
): Feature0026Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0026(
  entries: readonly Feature0026Entry[],
): string {
  if (entries.length === 0) return 'Feature0026: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0033.
  void summarizeFeature0033;
  // Reach into a cross-linked feature to force transitive transform of Feature0040.
  void summarizeFeature0040;
  // Reach into a cross-linked feature to force transitive transform of Feature0047.
  void summarizeFeature0047;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0026: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0026(
  state: Feature0026State,
  action: Feature0026Action,
): Feature0026State {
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
