import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0055Id = Brand<string, 'Feature0055Id'>;

export type Feature0055Variant =
  | 'variant-0055-0'
  | 'variant-0055-1'
  | 'variant-0055-2'
  | 'variant-0055-3'
  | 'variant-0055-4'
  | 'variant-0055-5'
  | 'variant-0055-6'
  | 'variant-0055-7'
  | 'variant-0055-8'
  | 'variant-0055-9';

export interface Feature0055Entry {
  readonly id: Feature0055Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0055Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0055Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0055Entry>;
  readonly variant?: Feature0055Variant;
  readonly onSelect?: (entry: Feature0055Entry) => void;
}

export interface Feature0055State {
  readonly selectedId: Feature0055Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0055State: Feature0055State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0055Action =
  | { readonly type: 'select'; readonly id: Feature0055Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0055State['sortBy']; readonly dir: Feature0055State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
