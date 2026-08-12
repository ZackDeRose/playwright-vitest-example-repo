import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0030,
  reduceFeature0030,
  sortFeature0030,
  summarizeFeature0030,
} from './logic.js';
import {
  initialFeature0030State,
  type Feature0030Entry,
  type Feature0030State,
} from './types.js';

export function useFeature0030(entries: readonly Feature0030Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0030, initialFeature0030State);
  const filtered = useMemo(
    () => filterFeature0030(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0030(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0030(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0030State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
