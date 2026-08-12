import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0028,
  reduceFeature0028,
  sortFeature0028,
  summarizeFeature0028,
} from './logic.js';
import {
  initialFeature0028State,
  type Feature0028Entry,
  type Feature0028State,
} from './types.js';

export function useFeature0028(entries: readonly Feature0028Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0028, initialFeature0028State);
  const filtered = useMemo(
    () => filterFeature0028(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0028(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0028(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0028State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
