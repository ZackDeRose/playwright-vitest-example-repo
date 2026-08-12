import type { Feature0037Entry } from '../feature-0037/types.js';
import type { Feature0044Entry } from '../feature-0044/types.js';
import type { Feature0051Entry } from '../feature-0051/types.js';
import { summarizeFeature0037 } from '../feature-0037/logic.js';
import { summarizeFeature0044 } from '../feature-0044/logic.js';
import { summarizeFeature0051 } from '../feature-0051/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0030Action,
  Feature0030Entry,
  Feature0030State,
} from './types.js';

export function filterFeature0030(
  entries: readonly Feature0030Entry[],
  filter: string,
): Feature0030Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0030(
  entries: readonly Feature0030Entry[],
  state: Feature0030State,
): Feature0030Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0030(
  entries: readonly Feature0030Entry[],
): string {
  if (entries.length === 0) return 'Feature0030: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0037.
  void summarizeFeature0037;
  // Reach into a cross-linked feature to force transitive transform of Feature0044.
  void summarizeFeature0044;
  // Reach into a cross-linked feature to force transitive transform of Feature0051.
  void summarizeFeature0051;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0030: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0030(
  state: Feature0030State,
  action: Feature0030Action,
): Feature0030State {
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
