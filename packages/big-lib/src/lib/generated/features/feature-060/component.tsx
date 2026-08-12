import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature060,
  summarizeFeature060,
} from './logic.js';
import {
  initialFeature060State,
  type Feature060Props,
} from './types.js';

export function Feature060({ label, entries, onSelect }: Feature060Props) {
  const [state, dispatch] = useReducer(reduceFeature060, initialFeature060State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature060(entries), [entries]);

  return (
    <section data-testid="feature-060" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-060-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-060-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-060-entry"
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

export default Feature060;
