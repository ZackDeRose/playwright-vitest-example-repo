import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0060,
  reduceFeature0060,
  sortFeature0060,
  summarizeFeature0060,
} from './logic.js';
import {
  initialFeature0060State,
  type Feature0060Entry,
  type Feature0060State,
} from './types.js';

export function useFeature0060(entries: readonly Feature0060Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0060, initialFeature0060State);
  const filtered = useMemo(
    () => filterFeature0060(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0060(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0060(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0060State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
