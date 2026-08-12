import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0035,
  reduceFeature0035,
  sortFeature0035,
  summarizeFeature0035,
} from './logic.js';
import {
  initialFeature0035State,
  type Feature0035Entry,
  type Feature0035State,
} from './types.js';

export function useFeature0035(entries: readonly Feature0035Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0035, initialFeature0035State);
  const filtered = useMemo(
    () => filterFeature0035(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0035(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0035(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0035State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
