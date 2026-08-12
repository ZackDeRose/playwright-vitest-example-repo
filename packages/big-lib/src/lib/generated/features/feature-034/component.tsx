import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature034,
  summarizeFeature034,
} from './logic.js';
import {
  initialFeature034State,
  type Feature034Props,
} from './types.js';

export function Feature034({ label, entries, onSelect }: Feature034Props) {
  const [state, dispatch] = useReducer(reduceFeature034, initialFeature034State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature034(entries), [entries]);

  return (
    <section data-testid="feature-034" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-034-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-034-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-034-entry"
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

export default Feature034;
