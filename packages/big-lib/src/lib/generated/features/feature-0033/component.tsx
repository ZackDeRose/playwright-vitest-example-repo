import { useCallback } from 'react';
import { useFeature0033 } from './hooks.js';
import type {
  Feature0033Entry,
  Feature0033Id,
  Feature0033Props,
} from './types.js';


function Feature0033Row0({ entry, onPick }: { entry: Feature0033Entry; onPick?: (id: Feature0033Id) => void }) {
  return (
    <li data-testid="feature-0033-row-0" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 0 for ${entry.name}`}
      >
        <span data-testid="feature-0033-row-0-name">{entry.name}</span>
        <span data-testid="feature-0033-row-0-score">{entry.score}</span>
        <span data-testid="feature-0033-row-0-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0033Row1({ entry, onPick }: { entry: Feature0033Entry; onPick?: (id: Feature0033Id) => void }) {
  return (
    <li data-testid="feature-0033-row-1" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 1 for ${entry.name}`}
      >
        <span data-testid="feature-0033-row-1-name">{entry.name}</span>
        <span data-testid="feature-0033-row-1-score">{entry.score}</span>
        <span data-testid="feature-0033-row-1-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0033Row2({ entry, onPick }: { entry: Feature0033Entry; onPick?: (id: Feature0033Id) => void }) {
  return (
    <li data-testid="feature-0033-row-2" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 2 for ${entry.name}`}
      >
        <span data-testid="feature-0033-row-2-name">{entry.name}</span>
        <span data-testid="feature-0033-row-2-score">{entry.score}</span>
        <span data-testid="feature-0033-row-2-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


function Feature0033Row3({ entry, onPick }: { entry: Feature0033Entry; onPick?: (id: Feature0033Id) => void }) {
  return (
    <li data-testid="feature-0033-row-3" data-variant={entry.variant}>
      <button
        type="button"
        onClick={() => onPick?.(entry.id)}
        aria-label={`Row 3 for ${entry.name}`}
      >
        <span data-testid="feature-0033-row-3-name">{entry.name}</span>
        <span data-testid="feature-0033-row-3-score">{entry.score}</span>
        <span data-testid="feature-0033-row-3-variant">{entry.variant}</span>
      </button>
    </li>
  );
}


export function Feature0033({ label, entries, onSelect }: Feature0033Props) {
  const { state, visible, summary, setFilter, select } = useFeature0033(entries);

  const handlePick = useCallback(
    (id: Feature0033Id) => {
      select(id);
      const entry = entries.find((e) => e.id === id);
      if (entry) onSelect?.(entry);
    },
    [select, onSelect, entries],
  );

  return (
    <section data-testid="feature-0033" aria-label={label}>
      <header>
        <h3>{label}</h3>
        <p data-testid="feature-0033-summary">{summary}</p>
      </header>
      <input
        aria-label={`Filter ${label}`}
        data-testid="feature-0033-filter"
        value={state.filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <ul>
        {visible.map((entry: Feature0033Entry, index: number) => {
          const RowComponent = [Feature0033Row0, Feature0033Row1, Feature0033Row2, Feature0033Row3][index % 4];
          return <RowComponent key={entry.id} entry={entry} onPick={handlePick} />;
        })}
      </ul>
    </section>
  );
}

export default Feature0033;
