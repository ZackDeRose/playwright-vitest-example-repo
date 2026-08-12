import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0023,
  reduceFeature0023,
  sortFeature0023,
  summarizeFeature0023,
} from './logic.js';
import {
  initialFeature0023State,
  type Feature0023Entry,
  type Feature0023State,
} from './types.js';

export function useFeature0023(entries: readonly Feature0023Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0023, initialFeature0023State);
  const filtered = useMemo(
    () => filterFeature0023(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0023(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0023(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0023State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
