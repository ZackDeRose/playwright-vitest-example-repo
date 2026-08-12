import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0043Id = Brand<string, 'Feature0043Id'>;

export type Feature0043Variant =
  | 'variant-0043-0'
  | 'variant-0043-1'
  | 'variant-0043-2'
  | 'variant-0043-3'
  | 'variant-0043-4'
  | 'variant-0043-5'
  | 'variant-0043-6'
  | 'variant-0043-7'
  | 'variant-0043-8'
  | 'variant-0043-9';

export interface Feature0043Entry {
  readonly id: Feature0043Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0043Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0043Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0043Entry>;
  readonly variant?: Feature0043Variant;
  readonly onSelect?: (entry: Feature0043Entry) => void;
}

export interface Feature0043State {
  readonly selectedId: Feature0043Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0043State: Feature0043State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0043Action =
  | { readonly type: 'select'; readonly id: Feature0043Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0043State['sortBy']; readonly dir: Feature0043State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
