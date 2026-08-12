import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0002Id = Brand<string, 'Feature0002Id'>;

export type Feature0002Variant =
  | 'variant-0002-0'
  | 'variant-0002-1'
  | 'variant-0002-2'
  | 'variant-0002-3'
  | 'variant-0002-4'
  | 'variant-0002-5'
  | 'variant-0002-6'
  | 'variant-0002-7'
  | 'variant-0002-8'
  | 'variant-0002-9';

export interface Feature0002Entry {
  readonly id: Feature0002Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0002Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0002Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0002Entry>;
  readonly variant?: Feature0002Variant;
  readonly onSelect?: (entry: Feature0002Entry) => void;
}

export interface Feature0002State {
  readonly selectedId: Feature0002Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0002State: Feature0002State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0002Action =
  | { readonly type: 'select'; readonly id: Feature0002Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0002State['sortBy']; readonly dir: Feature0002State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
