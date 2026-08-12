import { useCallback } from 'react';
import { useFeature0038 } from './hooks.js';
import type {
  Feature0038Entry,
  Feature0038Id,
  Feature0038Props,
} from './types.js';


function Feature0038Row0({ entry, onPick }: { entry: Feature0038Entry; onPick?: (id: Feature0038Id) => void }) {
  return (
    <li data-testid="feature-0038-row-0" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 0 for ${entry.name}`}
      >
        <span data-testid="feature-0038-row-0-name">{entry.name}</span>
        <span data-testid="feature-0038-row-0-score">{entry.score}</span>
        <span data-testid="feature-0038-row-0-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0038Row1({ entry, onPick }: { entry: Feature0038Entry; onPick?: (id: Feature0038Id) => void }) {
  return (
    <li data-testid="feature-0038-row-1" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 1 for ${entry.name}`}
      >
        <span data-testid="feature-0038-row-1-name">{entry.name}</span>
        <span data-testid="feature-0038-row-1-score">{entry.score}</span>
        <span data-testid="feature-0038-row-1-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0038Row2({ entry, onPick }: { entry: Feature0038Entry; onPick?: (id: Feature0038Id) => void }) {
  return (
    <li data-testid="feature-0038-row-2" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 2 for ${entry.name}`}
      >
        <span data-testid="feature-0038-row-2-name">{entry.name}</span>
        <span data-testid="feature-0038-row-2-score">{entry.score}</span>
        <span data-testid="feature-0038-row-2-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0038Row3({ entry, onPick }: { entry: Feature0038Entry; onPick?: (id: Feature0038Id) => void }) {
  return (
    <li data-testid="feature-0038-row-3" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 3 for ${entry.name}`}
      >
        <span data-testid="feature-0038-row-3-name">{entry.name}</span>
        <span data-testid="feature-0038-row-3-score">{entry.score}</span>
        <span data-testid="feature-0038-row-3-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


export function Feature0038({ label, entries, onSelect }: Feature0038Props) {
  const { state, visible, summary, setFilter, select } = useFeature0038(entries);

  const handlePick = useCallback(
    (id: Feature0038Id) => {
      select(id);
      const entry = entries.find((e) => e.id === id);
      if (entry) onSelect?.(entry);
    },
    [select, onSelect, entries],
  );

  return (
    <section data-testid="feature-0038" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-0038-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-0038-filter"
        value={state.filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <ul>
        {visible.map((entry: Feature0038Entry, index: number) => {
          const RowComponent = [Feature0038Row0, Feature0038Row1, Feature0038Row2, Feature0038Row3][index % 4];
          return <RowComponent key={entry.id} entry={entry} onPick={handlePick} />;
        })}
      </ul>
    </section>
  );
}

export default Feature0038;
