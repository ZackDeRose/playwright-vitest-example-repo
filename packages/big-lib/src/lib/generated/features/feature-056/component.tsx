import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature056,
  summarizeFeature056,
} from './logic.js';
import {
  initialFeature056State,
  type Feature056Props,
} from './types.js';

export function Feature056({ label, entries, onSelect }: Feature056Props) {
  const [state, dispatch] = useReducer(reduceFeature056, initialFeature056State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature056(entries), [entries]);

  return (
    <section data-testid="feature-056" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-056-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-056-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-056-entry"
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

export default Feature056;
