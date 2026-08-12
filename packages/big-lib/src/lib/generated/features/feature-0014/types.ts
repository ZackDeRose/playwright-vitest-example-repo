import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0014Id = Brand<string, 'Feature0014Id'>;

export type Feature0014Variant =
  | 'variant-0014-0'
  | 'variant-0014-1'
  | 'variant-0014-2'
  | 'variant-0014-3'
  | 'variant-0014-4'
  | 'variant-0014-5'
  | 'variant-0014-6'
  | 'variant-0014-7'
  | 'variant-0014-8'
  | 'variant-0014-9';

export interface Feature0014Entry {
  readonly id: Feature0014Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0014Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0014Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0014Entry>;
  readonly variant?: Feature0014Variant;
  readonly onSelect?: (entry: Feature0014Entry) => void;
}

export interface Feature0014State {
  readonly selectedId: Feature0014Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0014State: Feature0014State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0014Action =
  | { readonly type: 'select'; readonly id: Feature0014Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0014State['sortBy']; readonly dir: Feature0014State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
