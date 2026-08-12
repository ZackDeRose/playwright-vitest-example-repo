import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0022,
  reduceFeature0022,
  sortFeature0022,
  summarizeFeature0022,
} from './logic.js';
import {
  initialFeature0022State,
  type Feature0022Entry,
  type Feature0022State,
} from './types.js';

export function useFeature0022(entries: readonly Feature0022Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0022, initialFeature0022State);
  const filtered = useMemo(
    () => filterFeature0022(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0022(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0022(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0022State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
