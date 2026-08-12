import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0035Id = Brand<string, 'Feature0035Id'>;

export type Feature0035Variant =
  | 'variant-0035-0'
  | 'variant-0035-1'
  | 'variant-0035-2'
  | 'variant-0035-3'
  | 'variant-0035-4'
  | 'variant-0035-5'
  | 'variant-0035-6'
  | 'variant-0035-7'
  | 'variant-0035-8'
  | 'variant-0035-9';

export interface Feature0035Entry {
  readonly id: Feature0035Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0035Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0035Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0035Entry>;
  readonly variant?: Feature0035Variant;
  readonly onSelect?: (entry: Feature0035Entry) => void;
}

export interface Feature0035State {
  readonly selectedId: Feature0035Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0035State: Feature0035State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0035Action =
  | { readonly type: 'select'; readonly id: Feature0035Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0035State['sortBy']; readonly dir: Feature0035State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
