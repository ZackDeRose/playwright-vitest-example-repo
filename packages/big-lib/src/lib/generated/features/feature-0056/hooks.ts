import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0056,
  reduceFeature0056,
  sortFeature0056,
  summarizeFeature0056,
} from './logic.js';
import {
  initialFeature0056State,
  type Feature0056Entry,
  type Feature0056State,
} from './types.js';

export function useFeature0056(entries: readonly Feature0056Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0056, initialFeature0056State);
  const filtered = useMemo(
    () => filterFeature0056(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0056(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0056(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0056State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
