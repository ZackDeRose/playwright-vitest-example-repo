import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0037,
  reduceFeature0037,
  sortFeature0037,
  summarizeFeature0037,
} from './logic.js';
import {
  initialFeature0037State,
  type Feature0037Entry,
  type Feature0037State,
} from './types.js';

export function useFeature0037(entries: readonly Feature0037Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0037, initialFeature0037State);
  const filtered = useMemo(
    () => filterFeature0037(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0037(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0037(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0037State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
