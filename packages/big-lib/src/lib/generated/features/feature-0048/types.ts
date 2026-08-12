import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0048Id = Brand<string, 'Feature0048Id'>;

export type Feature0048Variant =
  | 'variant-0048-0'
  | 'variant-0048-1'
  | 'variant-0048-2'
  | 'variant-0048-3'
  | 'variant-0048-4'
  | 'variant-0048-5'
  | 'variant-0048-6'
  | 'variant-0048-7'
  | 'variant-0048-8'
  | 'variant-0048-9';

export interface Feature0048Entry {
  readonly id: Feature0048Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0048Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0048Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0048Entry>;
  readonly variant?: Feature0048Variant;
  readonly onSelect?: (entry: Feature0048Entry) => void;
}

export interface Feature0048State {
  readonly selectedId: Feature0048Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0048State: Feature0048State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0048Action =
  | { readonly type: 'select'; readonly id: Feature0048Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0048State['sortBy']; readonly dir: Feature0048State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
