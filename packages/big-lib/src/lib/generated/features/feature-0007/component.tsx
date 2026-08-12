import { useCallback } from 'react';
import { useFeature0007 } from './hooks.js';
import type {
  Feature0007Entry,
  Feature0007Id,
  Feature0007Props,
} from './types.js';


function Feature0007Row0({ entry, onPick }: { entry: Feature0007Entry; onPick?: (id: Feature0007Id) => void }) {
  return (
    <li data-testid="feature-0007-row-0" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 0 for ${entry.name}`}
      >
        <span data-testid="feature-0007-row-0-name">{entry.name}</span>
        <span data-testid="feature-0007-row-0-score">{entry.score}</span>
        <span data-testid="feature-0007-row-0-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0007Row1({ entry, onPick }: { entry: Feature0007Entry; onPick?: (id: Feature0007Id) => void }) {
  return (
    <li data-testid="feature-0007-row-1" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 1 for ${entry.name}`}
      >
        <span data-testid="feature-0007-row-1-name">{entry.name}</span>
        <span data-testid="feature-0007-row-1-score">{entry.score}</span>
        <span data-testid="feature-0007-row-1-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0007Row2({ entry, onPick }: { entry: Feature0007Entry; onPick?: (id: Feature0007Id) => void }) {
  return (
    <li data-testid="feature-0007-row-2" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 2 for ${entry.name}`}
      >
        <span data-testid="feature-0007-row-2-name">{entry.name}</span>
        <span data-testid="feature-0007-row-2-score">{entry.score}</span>
        <span data-testid="feature-0007-row-2-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0007Row3({ entry, onPick }: { entry: Feature0007Entry; onPick?: (id: Feature0007Id) => void }) {
  return (
    <li data-testid="feature-0007-row-3" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 3 for ${entry.name}`}
      >
        <span data-testid="feature-0007-row-3-name">{entry.name}</span>
        <span data-testid="feature-0007-row-3-score">{entry.score}</span>
        <span data-testid="feature-0007-row-3-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


export function Feature0007({ label, entries, onSelect }: Feature0007Props) {
  const { state, visible, summary, setFilter, select } = useFeature0007(entries);

  const handlePick = useCallback(
    (id: Feature0007Id) => {
      select(id);
      const entry = entries.find((e) => e.id === id);
      if (entry) onSelect?.(entry);
    },
    [select, onSelect, entries],
  );

  return (
    <section data-testid="feature-0007" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-0007-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-0007-filter"
        value={state.filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <ul>
        {visible.map((entry: Feature0007Entry, index: number) => {
          const RowComponent = [Feature0007Row0, Feature0007Row1, Feature0007Row2, Feature0007Row3][index % 4];
          return <RowComponent key={entry.id} entry={entry} onPick={handlePick} />;
        })}
      </ul>
    </section>
  );
}

export default Feature0007;
