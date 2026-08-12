import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature047,
  summarizeFeature047,
} from './logic.js';
import {
  initialFeature047State,
  type Feature047Props,
} from './types.js';

export function Feature047({ label, entries, onSelect }: Feature047Props) {
  const [state, dispatch] = useReducer(reduceFeature047, initialFeature047State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature047(entries), [entries]);

  return (
    <section data-testid="feature-047" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-047-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-047-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-047-entry"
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

export default Feature047;
