import type { Entry } from '../../shared/registry.js';
import { average, sum } from '../../shared/math.js';
import { humanize, truncate } from '../../shared/format.js';
import type { Feature023State } from './types.js';

export function filterEntries(entries: readonly Entry[], filter: string): Entry[] {
  const needle = filter.trim().toLowerCase();
  if (!needle) return [...entries];
  return entries.filter((e) => e.name.toLowerCase().includes(needle));
}

export function summarizeFeature023(entries: readonly Entry[]): string {
  if (entries.length === 0) return 'Feature023: empty';
  const scores = entries.map((e) => e.score);
  const label = humanize('feature 023');
  return truncate(
    `${label}: ${entries.length} entries, avg=${average(scores).toFixed(1)}, sum=${sum(scores)}`,
    120,
  );
}

export function reduceFeature023(
  state: Feature023State,
  action:
    | { type: 'select'; id: string | null }
    | { type: 'filter'; value: string },
): Feature023State {
  switch (action.type) {
    case 'select':
      return { ...state, selectedId: action.id };
    case 'filter':
      return { ...state, filter: action.value };
  }
}
