import { useCallback, useMemo, useReducer } from 'react';
import {
  filterFeature0057,
  reduceFeature0057,
  sortFeature0057,
  summarizeFeature0057,
} from './logic.js';
import {
  initialFeature0057State,
  type Feature0057Entry,
  type Feature0057State,
} from './types.js';

export function useFeature0057(entries: readonly Feature0057Entry[]) {
  const [state, dispatch] = useReducer(reduceFeature0057, initialFeature0057State);
  const filtered = useMemo(
    () => filterFeature0057(entries, state.filter),
    [entries, state.filter],
  );
  const visible = useMemo(
    () => sortFeature0057(filtered, state),
    [filtered, state],
  );
  const summary = useMemo(() => summarizeFeature0057(entries), [entries]);

  const setFilter = useCallback(
    (value: string) => dispatch({ type: 'filter', value }),
    [dispatch],
  );
  const select = useCallback(
    (id: Feature0057State['selectedId']) => dispatch({ type: 'select', id }),
    [dispatch],
  );

  return { state, visible, summary, setFilter, select };
}
