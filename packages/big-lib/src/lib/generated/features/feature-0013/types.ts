import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0013Id = Brand<string, 'Feature0013Id'>;

export type Feature0013Variant =
  | 'variant-0013-0'
  | 'variant-0013-1'
  | 'variant-0013-2'
  | 'variant-0013-3'
  | 'variant-0013-4'
  | 'variant-0013-5'
  | 'variant-0013-6'
  | 'variant-0013-7'
  | 'variant-0013-8'
  | 'variant-0013-9';

export interface Feature0013Entry {
  readonly id: Feature0013Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0013Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0013Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0013Entry>;
  readonly variant?: Feature0013Variant;
  readonly onSelect?: (entry: Feature0013Entry) => void;
}

export interface Feature0013State {
  readonly selectedId: Feature0013Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0013State: Feature0013State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0013Action =
  | { readonly type: 'select'; readonly id: Feature0013Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0013State['sortBy']; readonly dir: Feature0013State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
