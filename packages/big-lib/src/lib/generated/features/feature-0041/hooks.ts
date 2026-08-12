import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0041,
  reduceFeature0041,
  sortFeature0041,
  summarizeFeature0041,
} from './logic.js';
import {
  initialFeature0041State,
  type Feature0041Entry,
  type Feature0041State,
} from './types.js';

export function useFeature0041(entries: readonly Feature0041Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0041, initialFeature0041State);
  const filtered = useMemo(
    () => filterFeature0041(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0041(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0041(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0041State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
