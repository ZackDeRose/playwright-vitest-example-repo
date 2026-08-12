import type { Feature0018Entry } from '../feature-0018/types.js';
import type { Feature0025Entry } from '../feature-0025/types.js';
import type { Feature0032Entry } from '../feature-0032/types.js';
import { summarizeFeature0018 } from '../feature-0018/logic.js';
import { summarizeFeature0025 } from '../feature-0025/logic.js';
import { summarizeFeature0032 } from '../feature-0032/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0011Action,
  Feature0011Entry,
  Feature0011State,
} from './types.js';

export function filterFeature0011(
  entries: readonly Feature0011Entry[],
  filter: string,
): Feature0011Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0011(
  entries: readonly Feature0011Entry[],
  state: Feature0011State,
): Feature0011Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0011(
  entries: readonly Feature0011Entry[],
): string {
  if (entries.length === 0) return 'Feature0011: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0018.
  void summarizeFeature0018;
  // Reach into a cross-linked feature to force transitive transform of Feature0025.
  void summarizeFeature0025;
  // Reach into a cross-linked feature to force transitive transform of Feature0032.
  void summarizeFeature0032;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0011: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0011(
  state: Feature0011State,
  action: Feature0011Action,
): Feature0011State {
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
