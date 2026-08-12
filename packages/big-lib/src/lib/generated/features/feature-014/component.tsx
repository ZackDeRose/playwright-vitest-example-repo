import { useMemo, useReducer } from 'react';
import type { Entry } from '../../shared/registry.js';
import {
  filterEntries,
  reduceFeature014,
  summarizeFeature014,
} from './logic.js';
import {
  initialFeature014State,
  type Feature014Props,
} from './types.js';

export function Feature014({ label, entries, onSelect }: Feature014Props) {
  const [state, dispatch] = useReducer(reduceFeature014, initialFeature014State);
  const visible = useMemo(
    () => filterEntries(entries, state.filter),
    [entries, state.filter],
  );
  const summary = useMemo(() => summarizeFeature014(entries), [entries]);

  return (
    <section data-testid="feature-014" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-014-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-014-filter"
        value={state.filter}
        onChange={(event) => dispatch({ type: 'filter', value: event.target.value })}
      />
      <ul>
        {visible.map((entry: Entry) => (
          <li
            key={entry.id}
            data-testid="feature-014-entry"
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

export default Feature014;
