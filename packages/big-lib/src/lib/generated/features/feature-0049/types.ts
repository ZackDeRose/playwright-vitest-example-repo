import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0049Id = Brand<string, 'Feature0049Id'>;

export type Feature0049Variant =
  | 'variant-0049-0'
  | 'variant-0049-1'
  | 'variant-0049-2'
  | 'variant-0049-3'
  | 'variant-0049-4'
  | 'variant-0049-5'
  | 'variant-0049-6'
  | 'variant-0049-7'
  | 'variant-0049-8'
  | 'variant-0049-9';

export interface Feature0049Entry {
  readonly id: Feature0049Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0049Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0049Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0049Entry>;
  readonly variant?: Feature0049Variant;
  readonly onSelect?: (entry: Feature0049Entry) => void;
}

export interface Feature0049State {
  readonly selectedId: Feature0049Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0049State: Feature0049State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0049Action =
  | { readonly type: 'select'; readonly id: Feature0049Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0049State['sortBy']; readonly dir: Feature0049State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
