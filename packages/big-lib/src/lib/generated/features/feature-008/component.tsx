import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature008,
  summarizeFeature008,
} from './logic.js';
import {
  initialFeature008State,
  type Feature008Props,
} from './types.js';

export function Feature008({ label, entries, onSelect }: Feature008Props) {
  const [state, dispatch] = useReducer(reduceFeature008, initialFeature008State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature008(entries), [entries]);

  return (
    <section data-testid="feature-008" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-008-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-008-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-008-entry"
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

export default Feature008;
