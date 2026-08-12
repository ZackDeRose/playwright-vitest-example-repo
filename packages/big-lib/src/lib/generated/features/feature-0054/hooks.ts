import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0054,
  reduceFeature0054,
  sortFeature0054,
  summarizeFeature0054,
} from './logic.js';
import {
  initialFeature0054State,
  type Feature0054Entry,
  type Feature0054State,
} from './types.js';

export function useFeature0054(entries: readonly Feature0054Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0054, initialFeature0054State);
  const filtered = useMemo(
    () => filterFeature0054(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0054(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0054(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0054State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
