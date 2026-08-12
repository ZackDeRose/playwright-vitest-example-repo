import type { Entry } from '../../shared/registry.js';
import { average, sum } from '../../shared/math.js';
import { humanize, truncate } from '../../shared/format.js';
import type { Feature048State } from './types.js';

export function filterEntries(entries: readonly Entry[], filter: string): Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function summarizeFeature048(entries: readonly Entry[]): string {
  if (entries.length === 0) return 'Feature048: empty';
  const scores = entries.map((e) => e.score);
  const label = humanize('feature 048');
  return truncate(
    `${label}: ${entries.length} entries, avg=${average(scores).toFixed(1)}, sum=${sum(scores)}`,
    120,
  );
}

export function reduceFeature048(
  state: Feature048State,
  action:
    | { type: 'select'; id: string | null }
    | { type: 'filter'; value: string },
): Feature048State {
  switch (action.type) {
    case 'select':
      return { ...state, selectedId: action.id };
    case 'filter':
      return { ...state, filter: action.value };
  }
}
