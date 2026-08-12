import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0018Id = Brand<string, 'Feature0018Id'>;

export type Feature0018Variant =
  | 'variant-0018-0'
  | 'variant-0018-1'
  | 'variant-0018-2'
  | 'variant-0018-3'
  | 'variant-0018-4'
  | 'variant-0018-5'
  | 'variant-0018-6'
  | 'variant-0018-7'
  | 'variant-0018-8'
  | 'variant-0018-9';

export interface Feature0018Entry {
  readonly id: Feature0018Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0018Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0018Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0018Entry>;
  readonly variant?: Feature0018Variant;
  readonly onSelect?: (entry: Feature0018Entry) => void;
}

export interface Feature0018State {
  readonly selectedId: Feature0018Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0018State: Feature0018State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0018Action =
  | { readonly type: 'select'; readonly id: Feature0018Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0018State['sortBy']; readonly dir: Feature0018State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
