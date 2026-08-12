import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0027Id = Brand<string, 'Feature0027Id'>;

export type Feature0027Variant =
  | 'variant-0027-0'
  | 'variant-0027-1'
  | 'variant-0027-2'
  | 'variant-0027-3'
  | 'variant-0027-4'
  | 'variant-0027-5'
  | 'variant-0027-6'
  | 'variant-0027-7'
  | 'variant-0027-8'
  | 'variant-0027-9';

export interface Feature0027Entry {
  readonly id: Feature0027Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0027Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0027Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0027Entry>;
  readonly variant?: Feature0027Variant;
  readonly onSelect?: (entry: Feature0027Entry) => void;
}

export interface Feature0027State {
  readonly selectedId: Feature0027Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0027State: Feature0027State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0027Action =
  | { readonly type: 'select'; readonly id: Feature0027Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0027State['sortBy']; readonly dir: Feature0027State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
