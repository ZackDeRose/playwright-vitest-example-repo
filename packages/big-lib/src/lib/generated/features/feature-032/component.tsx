import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature032,
  summarizeFeature032,
} from './logic.js';
import {
  initialFeature032State,
  type Feature032Props,
} from './types.js';

export function Feature032({ label, entries, onSelect }: Feature032Props) {
  const [state, dispatch] = useReducer(reduceFeature032, initialFeature032State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature032(entries), [entries]);

  return (
    <section data-testid="feature-032" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-032-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-032-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-032-entry"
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

export default Feature032;
