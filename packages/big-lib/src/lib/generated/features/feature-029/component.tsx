import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature029,
  summarizeFeature029,
} from './logic.js';
import {
  initialFeature029State,
  type Feature029Props,
} from './types.js';

export function Feature029({ label, entries, onSelect }: Feature029Props) {
  const [state, dispatch] = useReducer(reduceFeature029, initialFeature029State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature029(entries), [entries]);

  return (
    <section data-testid="feature-029" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-029-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-029-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-029-entry"
            data-selected={state.selectedId === entry.id ? 'true' : 'false'}
          >
            <button
              type="button"
              onClick={() => {
                dispatch({ type: 'select', id: entry.id });
                onSelect?.(entry);
              }}
            >
              {entry.name} — {entry.score}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Feature029;
