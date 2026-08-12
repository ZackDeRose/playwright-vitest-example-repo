import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature048,
  summarizeFeature048,
} from './logic.js';
import {
  initialFeature048State,
  type Feature048Props,
} from './types.js';

export function Feature048({ label, entries, onSelect }: Feature048Props) {
  const [state, dispatch] = useReducer(reduceFeature048, initialFeature048State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature048(entries), [entries]);

  return (
    <section data-testid="feature-048" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-048-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-048-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-048-entry"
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

export default Feature048;
