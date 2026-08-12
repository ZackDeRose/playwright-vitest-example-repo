import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0028Id = Brand<string, 'Feature0028Id'>;

export type Feature0028Variant =
  | 'variant-0028-0'
  | 'variant-0028-1'
  | 'variant-0028-2'
  | 'variant-0028-3'
  | 'variant-0028-4'
  | 'variant-0028-5'
  | 'variant-0028-6'
  | 'variant-0028-7'
  | 'variant-0028-8'
  | 'variant-0028-9';

export interface Feature0028Entry {
  readonly id: Feature0028Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0028Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0028Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0028Entry>;
  readonly variant?: Feature0028Variant;
  readonly onSelect?: (entry: Feature0028Entry) => void;
}

export interface Feature0028State {
  readonly selectedId: Feature0028Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0028State: Feature0028State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0028Action =
  | { readonly type: 'select'; readonly id: Feature0028Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0028State['sortBy']; readonly dir: Feature0028State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
