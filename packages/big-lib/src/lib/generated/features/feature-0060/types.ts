import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0060Id = Brand<string, 'Feature0060Id'>;

export type Feature0060Variant =
  | 'variant-0060-0'
  | 'variant-0060-1'
  | 'variant-0060-2'
  | 'variant-0060-3'
  | 'variant-0060-4'
  | 'variant-0060-5'
  | 'variant-0060-6'
  | 'variant-0060-7'
  | 'variant-0060-8'
  | 'variant-0060-9';

export interface Feature0060Entry {
  readonly id: Feature0060Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0060Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0060Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0060Entry>;
  readonly variant?: Feature0060Variant;
  readonly onSelect?: (entry: Feature0060Entry) => void;
}

export interface Feature0060State {
  readonly selectedId: Feature0060Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0060State: Feature0060State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0060Action =
  | { readonly type: 'select'; readonly id: Feature0060Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0060State['sortBy']; readonly dir: Feature0060State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
