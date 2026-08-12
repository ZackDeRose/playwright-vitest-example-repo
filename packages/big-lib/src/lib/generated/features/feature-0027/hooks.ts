import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0027,
  reduceFeature0027,
  sortFeature0027,
  summarizeFeature0027,
} from './logic.js';
import {
  initialFeature0027State,
  type Feature0027Entry,
  type Feature0027State,
} from './types.js';

export function useFeature0027(entries: readonly Feature0027Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0027, initialFeature0027State);
  const filtered = useMemo(
    () => filterFeature0027(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0027(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0027(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0027State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
