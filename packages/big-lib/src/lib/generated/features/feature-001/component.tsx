import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature001,
  summarizeFeature001,
} from './logic.js';
import {
  initialFeature001State,
  type Feature001Props,
} from './types.js';

export function Feature001({ label, entries, onSelect }: Feature001Props) {
  const [state, dispatch] = useReducer(reduceFeature001, initialFeature001State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature001(entries), [entries]);

  return (
    <section data-testid="feature-001" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-001-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-001-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-001-entry"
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

export default Feature001;
