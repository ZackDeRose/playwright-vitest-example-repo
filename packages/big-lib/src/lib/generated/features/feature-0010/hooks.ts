import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0010,
  reduceFeature0010,
  sortFeature0010,
  summarizeFeature0010,
} from './logic.js';
import {
  initialFeature0010State,
  type Feature0010Entry,
  type Feature0010State,
} from './types.js';

export function useFeature0010(entries: readonly Feature0010Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0010, initialFeature0010State);
  const filtered = useMemo(
    () => filterFeature0010(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0010(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0010(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0010State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
