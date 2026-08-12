import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature050,
  summarizeFeature050,
} from './logic.js';
import {
  initialFeature050State,
  type Feature050Props,
} from './types.js';

export function Feature050({ label, entries, onSelect }: Feature050Props) {
  const [state, dispatch] = useReducer(reduceFeature050, initialFeature050State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature050(entries), [entries]);

  return (
    <section data-testid="feature-050" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-050-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-050-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-050-entry"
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

export default Feature050;
