import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0017Id = Brand<string, 'Feature0017Id'>;

export type Feature0017Variant =
  | 'variant-0017-0'
  | 'variant-0017-1'
  | 'variant-0017-2'
  | 'variant-0017-3'
  | 'variant-0017-4'
  | 'variant-0017-5'
  | 'variant-0017-6'
  | 'variant-0017-7'
  | 'variant-0017-8'
  | 'variant-0017-9';

export interface Feature0017Entry {
  readonly id: Feature0017Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0017Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0017Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0017Entry>;
  readonly variant?: Feature0017Variant;
  readonly onSelect?: (entry: Feature0017Entry) => void;
}

export interface Feature0017State {
  readonly selectedId: Feature0017Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0017State: Feature0017State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0017Action =
  | { readonly type: 'select'; readonly id: Feature0017Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0017State['sortBy']; readonly dir: Feature0017State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
