import { useCallback } from 'react';
import { useFeature0056 } from './hooks.js';
import type {
  Feature0056Entry,
  Feature0056Id,
  Feature0056Props,
} from './types.js';


function Feature0056Row0({ entry, onPick }: { entry: Feature0056Entry; onPick?: (id: Feature0056Id) => void }) {
  return (
    <li data-testid="feature-0056-row-0" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 0 for ${entry.name}`}
      >
        <span data-testid="feature-0056-row-0-name">{entry.name}</span>
        <span data-testid="feature-0056-row-0-score">{entry.score}</span>
        <span data-testid="feature-0056-row-0-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0056Row1({ entry, onPick }: { entry: Feature0056Entry; onPick?: (id: Feature0056Id) => void }) {
  return (
    <li data-testid="feature-0056-row-1" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 1 for ${entry.name}`}
      >
        <span data-testid="feature-0056-row-1-name">{entry.name}</span>
        <span data-testid="feature-0056-row-1-score">{entry.score}</span>
        <span data-testid="feature-0056-row-1-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0056Row2({ entry, onPick }: { entry: Feature0056Entry; onPick?: (id: Feature0056Id) => void }) {
  return (
    <li data-testid="feature-0056-row-2" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 2 for ${entry.name}`}
      >
        <span data-testid="feature-0056-row-2-name">{entry.name}</span>
        <span data-testid="feature-0056-row-2-score">{entry.score}</span>
        <span data-testid="feature-0056-row-2-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0056Row3({ entry, onPick }: { entry: Feature0056Entry; onPick?: (id: Feature0056Id) => void }) {
  return (
    <li data-testid="feature-0056-row-3" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 3 for ${entry.name}`}
      >
        <span data-testid="feature-0056-row-3-name">{entry.name}</span>
        <span data-testid="feature-0056-row-3-score">{entry.score}</span>
        <span data-testid="feature-0056-row-3-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


export function Feature0056({ label, entries, onSelect }: Feature0056Props) {
  const { state, visible, summary, setFilter, select } = useFeature0056(entries);

  const handlePick = useCallback(
    (id: Feature0056Id) => {
      select(id);
      const entry = entries.find((e) => e.id === id);
      if (entry) onSelect?.(entry);
    },
    [select, onSelect, entries],
  );

  return (
    <section data-testid="feature-0056" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-0056-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-0056-filter"
        value={state.filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <ul>
        {visible.map((entry: Feature0056Entry, index: number) => {
          const RowComponent = [Feature0056Row0, Feature0056Row1, Feature0056Row2, Feature0056Row3][index % 4];
          return <RowComponent key={entry.id} entry={entry} onPick={handlePick} />;
        })}
      </ul>
    </section>
  );
}

export default Feature0056;
