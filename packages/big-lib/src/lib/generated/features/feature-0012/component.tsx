import { useCallback } from 'react';
import { useFeature0012 } from './hooks.js';
import type {
  Feature0012Entry,
  Feature0012Id,
  Feature0012Props,
} from './types.js';


function Feature0012Row0({ entry, onPick }: { entry: Feature0012Entry; onPick?: (id: Feature0012Id) => void }) {
  return (
    <li data-testid="feature-0012-row-0" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 0 for ${entry.name}`}
      >
        <span data-testid="feature-0012-row-0-name">{entry.name}</span>
        <span data-testid="feature-0012-row-0-score">{entry.score}</span>
        <span data-testid="feature-0012-row-0-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0012Row1({ entry, onPick }: { entry: Feature0012Entry; onPick?: (id: Feature0012Id) => void }) {
  return (
    <li data-testid="feature-0012-row-1" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 1 for ${entry.name}`}
      >
        <span data-testid="feature-0012-row-1-name">{entry.name}</span>
        <span data-testid="feature-0012-row-1-score">{entry.score}</span>
        <span data-testid="feature-0012-row-1-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0012Row2({ entry, onPick }: { entry: Feature0012Entry; onPick?: (id: Feature0012Id) => void }) {
  return (
    <li data-testid="feature-0012-row-2" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 2 for ${entry.name}`}
      >
        <span data-testid="feature-0012-row-2-name">{entry.name}</span>
        <span data-testid="feature-0012-row-2-score">{entry.score}</span>
        <span data-testid="feature-0012-row-2-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0012Row3({ entry, onPick }: { entry: Feature0012Entry; onPick?: (id: Feature0012Id) => void }) {
  return (
    <li data-testid="feature-0012-row-3" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 3 for ${entry.name}`}
      >
        <span data-testid="feature-0012-row-3-name">{entry.name}</span>
        <span data-testid="feature-0012-row-3-score">{entry.score}</span>
        <span data-testid="feature-0012-row-3-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


export function Feature0012({ label, entries, onSelect }: Feature0012Props) {
  const { state, visible, summary, setFilter, select } = useFeature0012(entries);

  const handlePick = useCallback(
    (id: Feature0012Id) => {
      select(id);
      const entry = entries.find((e) => e.id === id);
      if (entry) onSelect?.(entry);
    },
    [select, onSelect, entries],
  );

  return (
    <section data-testid="feature-0012" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-0012-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-0012-filter"
        value={state.filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <ul>
        {visible.map((entry: Feature0012Entry, index: number) => {
          const RowComponent = [Feature0012Row0, Feature0012Row1, Feature0012Row2, Feature0012Row3][index % 4];
          return <RowComponent key={entry.id} entry={entry} onPick={handlePick} />;
        })}
      </ul>
    </section>
  );
}

export default Feature0012;
