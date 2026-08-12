import { useCallback } from 'react';
import { useFeature0001 } from './hooks.js';
import type {
  Feature0001Entry,
  Feature0001Id,
  Feature0001Props,
} from './types.js';


function Feature0001Row0({ entry, onPick }: { entry: Feature0001Entry; onPick?: (id: Feature0001Id) => void }) {
  return (
    <li data-testid="feature-0001-row-0" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 0 for ${entry.name}`}
      >
        <span data-testid="feature-0001-row-0-name">{entry.name}</span>
        <span data-testid="feature-0001-row-0-score">{entry.score}</span>
        <span data-testid="feature-0001-row-0-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0001Row1({ entry, onPick }: { entry: Feature0001Entry; onPick?: (id: Feature0001Id) => void }) {
  return (
    <li data-testid="feature-0001-row-1" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 1 for ${entry.name}`}
      >
        <span data-testid="feature-0001-row-1-name">{entry.name}</span>
        <span data-testid="feature-0001-row-1-score">{entry.score}</span>
        <span data-testid="feature-0001-row-1-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0001Row2({ entry, onPick }: { entry: Feature0001Entry; onPick?: (id: Feature0001Id) => void }) {
  return (
    <li data-testid="feature-0001-row-2" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 2 for ${entry.name}`}
      >
        <span data-testid="feature-0001-row-2-name">{entry.name}</span>
        <span data-testid="feature-0001-row-2-score">{entry.score}</span>
        <span data-testid="feature-0001-row-2-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0001Row3({ entry, onPick }: { entry: Feature0001Entry; onPick?: (id: Feature0001Id) => void }) {
  return (
    <li data-testid="feature-0001-row-3" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 3 for ${entry.name}`}
      >
        <span data-testid="feature-0001-row-3-name">{entry.name}</span>
        <span data-testid="feature-0001-row-3-score">{entry.score}</span>
        <span data-testid="feature-0001-row-3-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


export function Feature0001({ label, entries, onSelect }: Feature0001Props) {
  const { state, visible, summary, setFilter, select } = useFeature0001(entries);

  const handlePick = useCallback(
    (id: Feature0001Id) => {
      select(id);
      const entry = entries.find((e) => e.id === id);
      if (entry) onSelect?.(entry);
    },
    [select, onSelect, entries],
  );

  return (
    <section data-testid="feature-0001" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-0001-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-0001-filter"
        value={state.filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <ul>
        {visible.map((entry: Feature0001Entry, index: number) => {
          const RowComponent = [Feature0001Row0, Feature0001Row1, Feature0001Row2, Feature0001Row3][index % 4];
          return <RowComponent key={entry.id} entry={entry} onPick={handlePick} />;
        })}
      </ul>
    </section>
  );
}

export default Feature0001;
