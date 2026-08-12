import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0046Id = Brand<string, 'Feature0046Id'>;

export type Feature0046Variant =
  | 'variant-0046-0'
  | 'variant-0046-1'
  | 'variant-0046-2'
  | 'variant-0046-3'
  | 'variant-0046-4'
  | 'variant-0046-5'
  | 'variant-0046-6'
  | 'variant-0046-7'
  | 'variant-0046-8'
  | 'variant-0046-9';

export interface Feature0046Entry {
  readonly id: Feature0046Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0046Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0046Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0046Entry>;
  readonly variant?: Feature0046Variant;
  readonly onSelect?: (entry: Feature0046Entry) => void;
}

export interface Feature0046State {
  readonly selectedId: Feature0046Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0046State: Feature0046State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0046Action =
  | { readonly type: 'select'; readonly id: Feature0046Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0046State['sortBy']; readonly dir: Feature0046State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
