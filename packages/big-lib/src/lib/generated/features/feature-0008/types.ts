import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0008Id = Brand<string, 'Feature0008Id'>;

export type Feature0008Variant =
  | 'variant-0008-0'
  | 'variant-0008-1'
  | 'variant-0008-2'
  | 'variant-0008-3'
  | 'variant-0008-4'
  | 'variant-0008-5'
  | 'variant-0008-6'
  | 'variant-0008-7'
  | 'variant-0008-8'
  | 'variant-0008-9';

export interface Feature0008Entry {
  readonly id: Feature0008Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0008Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0008Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0008Entry>;
  readonly variant?: Feature0008Variant;
  readonly onSelect?: (entry: Feature0008Entry) => void;
}

export interface Feature0008State {
  readonly selectedId: Feature0008Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0008State: Feature0008State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0008Action =
  | { readonly type: 'select'; readonly id: Feature0008Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0008State['sortBy']; readonly dir: Feature0008State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
