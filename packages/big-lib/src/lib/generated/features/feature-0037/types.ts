import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0037Id = Brand<string, 'Feature0037Id'>;

export type Feature0037Variant =
  | 'variant-0037-0'
  | 'variant-0037-1'
  | 'variant-0037-2'
  | 'variant-0037-3'
  | 'variant-0037-4'
  | 'variant-0037-5'
  | 'variant-0037-6'
  | 'variant-0037-7'
  | 'variant-0037-8'
  | 'variant-0037-9';

export interface Feature0037Entry {
  readonly id: Feature0037Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0037Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0037Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0037Entry>;
  readonly variant?: Feature0037Variant;
  readonly onSelect?: (entry: Feature0037Entry) => void;
}

export interface Feature0037State {
  readonly selectedId: Feature0037Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0037State: Feature0037State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0037Action =
  | { readonly type: 'select'; readonly id: Feature0037Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0037State['sortBy']; readonly dir: Feature0037State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
