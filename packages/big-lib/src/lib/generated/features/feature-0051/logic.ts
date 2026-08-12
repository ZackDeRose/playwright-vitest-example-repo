import type { Feature0058Entry } from '../feature-0058/types.js';
import type { Feature0005Entry } from '../feature-0005/types.js';
import type { Feature0012Entry } from '../feature-0012/types.js';
import { summarizeFeature0058 } from '../feature-0058/logic.js';
import { summarizeFeature0005 } from '../feature-0005/logic.js';
import { summarizeFeature0012 } from '../feature-0012/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0051Action,
  Feature0051Entry,
  Feature0051State,
} from './types.js';

export function filterFeature0051(
  entries: readonly Feature0051Entry[],
  filter: string,
): Feature0051Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0051(
  entries: readonly Feature0051Entry[],
  state: Feature0051State,
): Feature0051Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0051(
  entries: readonly Feature0051Entry[],
): string {
  if (entries.length === 0) return 'Feature0051: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0058.
  void summarizeFeature0058;
  // Reach into a cross-linked feature to force transitive transform of Feature0005.
  void summarizeFeature0005;
  // Reach into a cross-linked feature to force transitive transform of Feature0012.
  void summarizeFeature0012;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0051: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0051(
  state: Feature0051State,
  action: Feature0051Action,
): Feature0051State {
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
