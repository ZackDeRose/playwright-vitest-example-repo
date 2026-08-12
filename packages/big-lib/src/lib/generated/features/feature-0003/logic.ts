import type { Feature0010Entry } from '../feature-0010/types.js';
import type { Feature0017Entry } from '../feature-0017/types.js';
import type { Feature0024Entry } from '../feature-0024/types.js';
import { summarizeFeature0010 } from '../feature-0010/logic.js';
import { summarizeFeature0017 } from '../feature-0017/logic.js';
import { summarizeFeature0024 } from '../feature-0024/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0003Action,
  Feature0003Entry,
  Feature0003State,
} from './types.js';

export function filterFeature0003(
  entries: readonly Feature0003Entry[],
  filter: string,
): Feature0003Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0003(
  entries: readonly Feature0003Entry[],
  state: Feature0003State,
): Feature0003Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0003(
  entries: readonly Feature0003Entry[],
): string {
  if (entries.length === 0) return 'Feature0003: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0010.
  void summarizeFeature0010;
  // Reach into a cross-linked feature to force transitive transform of Feature0017.
  void summarizeFeature0017;
  // Reach into a cross-linked feature to force transitive transform of Feature0024.
  void summarizeFeature0024;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0003: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0003(
  state: Feature0003State,
  action: Feature0003Action,
): Feature0003State {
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
