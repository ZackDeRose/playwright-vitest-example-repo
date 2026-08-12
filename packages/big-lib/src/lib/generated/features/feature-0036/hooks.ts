import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0036,
  reduceFeature0036,
  sortFeature0036,
  summarizeFeature0036,
} from './logic.js';
import {
  initialFeature0036State,
  type Feature0036Entry,
  type Feature0036State,
} from './types.js';

export function useFeature0036(entries: readonly Feature0036Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0036, initialFeature0036State);
  const filtered = useMemo(
    () => filterFeature0036(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0036(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0036(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0036State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
