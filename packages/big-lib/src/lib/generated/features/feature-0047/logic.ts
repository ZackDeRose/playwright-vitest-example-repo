import type { Feature0054Entry } from '../feature-0054/types.js';
import type { Feature0001Entry } from '../feature-0001/types.js';
import type { Feature0008Entry } from '../feature-0008/types.js';
import { summarizeFeature0054 } from '../feature-0054/logic.js';
import { summarizeFeature0001 } from '../feature-0001/logic.js';
import { summarizeFeature0008 } from '../feature-0008/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0047Action,
  Feature0047Entry,
  Feature0047State,
} from './types.js';

export function filterFeature0047(
  entries: readonly Feature0047Entry[],
  filter: string,
): Feature0047Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0047(
  entries: readonly Feature0047Entry[],
  state: Feature0047State,
): Feature0047Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0047(
  entries: readonly Feature0047Entry[],
): string {
  if (entries.length === 0) return 'Feature0047: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0054.
  void summarizeFeature0054;
  // Reach into a cross-linked feature to force transitive transform of Feature0001.
  void summarizeFeature0001;
  // Reach into a cross-linked feature to force transitive transform of Feature0008.
  void summarizeFeature0008;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0047: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0047(
  state: Feature0047State,
  action: Feature0047Action,
): Feature0047State {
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
