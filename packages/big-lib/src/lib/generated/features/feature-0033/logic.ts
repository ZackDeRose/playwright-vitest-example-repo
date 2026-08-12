import type { Feature0040Entry } from '../feature-0040/types.js';
import type { Feature0047Entry } from '../feature-0047/types.js';
import type { Feature0054Entry } from '../feature-0054/types.js';
import { summarizeFeature0040 } from '../feature-0040/logic.js';
import { summarizeFeature0047 } from '../feature-0047/logic.js';
import { summarizeFeature0054 } from '../feature-0054/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0033Action,
  Feature0033Entry,
  Feature0033State,
} from './types.js';

export function filterFeature0033(
  entries: readonly Feature0033Entry[],
  filter: string,
): Feature0033Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0033(
  entries: readonly Feature0033Entry[],
  state: Feature0033State,
): Feature0033Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0033(
  entries: readonly Feature0033Entry[],
): string {
  if (entries.length === 0) return 'Feature0033: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0040.
  void summarizeFeature0040;
  // Reach into a cross-linked feature to force transitive transform of Feature0047.
  void summarizeFeature0047;
  // Reach into a cross-linked feature to force transitive transform of Feature0054.
  void summarizeFeature0054;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0033: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0033(
  state: Feature0033State,
  action: Feature0033Action,
): Feature0033State {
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
