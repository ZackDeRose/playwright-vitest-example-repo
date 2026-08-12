import { useCallback } from 'react';
import { useFeature0059 } from './hooks.js';
import type {
  Feature0059Entry,
  Feature0059Id,
  Feature0059Props,
} from './types.js';


function Feature0059Row0({ entry, onPick }: { entry: Feature0059Entry; onPick?: (id: Feature0059Id) => void }) {
  return (
    <li data-testid="feature-0059-row-0" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 0 for ${entry.name}`}
      >
        <span data-testid="feature-0059-row-0-name">{entry.name}</span>
        <span data-testid="feature-0059-row-0-score">{entry.score}</span>
        <span data-testid="feature-0059-row-0-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0059Row1({ entry, onPick }: { entry: Feature0059Entry; onPick?: (id: Feature0059Id) => void }) {
  return (
    <li data-testid="feature-0059-row-1" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 1 for ${entry.name}`}
      >
        <span data-testid="feature-0059-row-1-name">{entry.name}</span>
        <span data-testid="feature-0059-row-1-score">{entry.score}</span>
        <span data-testid="feature-0059-row-1-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0059Row2({ entry, onPick }: { entry: Feature0059Entry; onPick?: (id: Feature0059Id) => void }) {
  return (
    <li data-testid="feature-0059-row-2" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 2 for ${entry.name}`}
      >
        <span data-testid="feature-0059-row-2-name">{entry.name}</span>
        <span data-testid="feature-0059-row-2-score">{entry.score}</span>
        <span data-testid="feature-0059-row-2-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0059Row3({ entry, onPick }: { entry: Feature0059Entry; onPick?: (id: Feature0059Id) => void }) {
  return (
    <li data-testid="feature-0059-row-3" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 3 for ${entry.name}`}
      >
        <span data-testid="feature-0059-row-3-name">{entry.name}</span>
        <span data-testid="feature-0059-row-3-score">{entry.score}</span>
        <span data-testid="feature-0059-row-3-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


export function Feature0059({ label, entries, onSelect }: Feature0059Props) {
  const { state, visible, summary, setFilter, select } = useFeature0059(entries);

  const handlePick = useCallback(
    (id: Feature0059Id) => {
      select(id);
      const entry = entries.find((e) => e.id === id);
      if (entry) onSelect?.(entry);
    },
    [select, onSelect, entries],
  );

  return (
    <section data-testid="feature-0059" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-0059-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-0059-filter"
        value={state.filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <ul>
        {visible.map((entry: Feature0059Entry, index: number) => {
          const RowComponent = [Feature0059Row0, Feature0059Row1, Feature0059Row2, Feature0059Row3][index % 4];
          return <RowComponent key={entry.id} entry={entry} onPick={handlePick} />;
        })}
      </ul>
    </section>
  );
}

export default Feature0059;
