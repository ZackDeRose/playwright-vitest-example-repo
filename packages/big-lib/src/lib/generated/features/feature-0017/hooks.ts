import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0017,
  reduceFeature0017,
  sortFeature0017,
  summarizeFeature0017,
} from './logic.js';
import {
  initialFeature0017State,
  type Feature0017Entry,
  type Feature0017State,
} from './types.js';

export function useFeature0017(entries: readonly Feature0017Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0017, initialFeature0017State);
  const filtered = useMemo(
    () => filterFeature0017(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0017(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0017(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0017State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
