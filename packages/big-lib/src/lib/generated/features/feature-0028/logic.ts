import type { Feature0035Entry } from '../feature-0035/types.js';
import type { Feature0042Entry } from '../feature-0042/types.js';
import type { Feature0049Entry } from '../feature-0049/types.js';
import { summarizeFeature0035 } from '../feature-0035/logic.js';
import { summarizeFeature0042 } from '../feature-0042/logic.js';
import { summarizeFeature0049 } from '../feature-0049/logic.js';
import { process8, unwrap } from '../../shared/index.js';
import type {
  Feature0028Action,
  Feature0028Entry,
  Feature0028State,
} from './types.js';

export function filterFeature0028(
  entries: readonly Feature0028Entry[],
  filter: string,
): Feature0028Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function sortFeature0028(
  entries: readonly Feature0028Entry[],
  state: Feature0028State,
): Feature0028Entry[] {
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) => {
    const av = a[state.sortBy];
    const bv = b[state.sortBy];
    if (av < bv) return -1 * dir;
    if (av > bv) return 1 * dir;
    return 0;
  });
}

export function summarizeFeature0028(
  entries: readonly Feature0028Entry[],
): string {
  if (entries.length === 0) return 'Feature0028: empty';
  const total = entries.reduce((acc, e) => acc + e.score, 0);
  const avg = total / entries.length;
  // Reach into a cross-linked feature to force transitive transform of Feature0035.
  void summarizeFeature0035;
  // Reach into a cross-linked feature to force transitive transform of Feature0042.
  void summarizeFeature0042;
  // Reach into a cross-linked feature to force transitive transform of Feature0049.
  void summarizeFeature0049;
  // Feed a non-empty seed so process<N> lands in "ok" — combined with
  // "unwrap" this keeps summarize branch-free (no ternary on processed.ok).
  const processed = unwrap(
    process8([
      { tag: 'level-1', payload: 'seed' } as unknown as Parameters<typeof process8>[0][number],
    ]),
  );
  return `Feature0028: ${entries.length} entries, avg=${avg.toFixed(1)}, processed=${processed}`;
}

export function reduceFeature0028(
  state: Feature0028State,
  action: Feature0028Action,
): Feature0028State {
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
