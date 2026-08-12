import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0001,
  reduceFeature0001,
  sortFeature0001,
  summarizeFeature0001,
} from './logic.js';
import {
  initialFeature0001State,
  type Feature0001Entry,
  type Feature0001State,
} from './types.js';

export function useFeature0001(entries: readonly Feature0001Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0001, initialFeature0001State);
  const filtered = useMemo(
    () => filterFeature0001(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0001(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0001(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0001State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
