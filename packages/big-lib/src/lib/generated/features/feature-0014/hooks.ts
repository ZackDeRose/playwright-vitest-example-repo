import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0014,
  reduceFeature0014,
  sortFeature0014,
  summarizeFeature0014,
} from './logic.js';
import {
  initialFeature0014State,
  type Feature0014Entry,
  type Feature0014State,
} from './types.js';

export function useFeature0014(entries: readonly Feature0014Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0014, initialFeature0014State);
  const filtered = useMemo(
    () => filterFeature0014(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0014(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0014(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0014State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
