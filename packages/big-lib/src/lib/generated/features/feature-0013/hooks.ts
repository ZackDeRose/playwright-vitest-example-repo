import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0013,
  reduceFeature0013,
  sortFeature0013,
  summarizeFeature0013,
} from './logic.js';
import {
  initialFeature0013State,
  type Feature0013Entry,
  type Feature0013State,
} from './types.js';

export function useFeature0013(entries: readonly Feature0013Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0013, initialFeature0013State);
  const filtered = useMemo(
    () => filterFeature0013(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0013(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0013(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0013State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
