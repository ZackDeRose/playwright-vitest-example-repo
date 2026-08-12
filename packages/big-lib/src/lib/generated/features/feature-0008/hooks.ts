import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0008,
  reduceFeature0008,
  sortFeature0008,
  summarizeFeature0008,
} from './logic.js';
import {
  initialFeature0008State,
  type Feature0008Entry,
  type Feature0008State,
} from './types.js';

export function useFeature0008(entries: readonly Feature0008Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0008, initialFeature0008State);
  const filtered = useMemo(
    () => filterFeature0008(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0008(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0008(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0008State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
