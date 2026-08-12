import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0001Id = Brand<string, 'Feature0001Id'>;

export type Feature0001Variant =
  | 'variant-0001-0'
  | 'variant-0001-1'
  | 'variant-0001-2'
  | 'variant-0001-3'
  | 'variant-0001-4'
  | 'variant-0001-5'
  | 'variant-0001-6'
  | 'variant-0001-7'
  | 'variant-0001-8'
  | 'variant-0001-9';

export interface Feature0001Entry {
  readonly id: Feature0001Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0001Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0001Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0001Entry>;
  readonly variant?: Feature0001Variant;
  readonly onSelect?: (entry: Feature0001Entry) => void;
}

export interface Feature0001State {
  readonly selectedId: Feature0001Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0001State: Feature0001State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0001Action =
  | { readonly type: 'select'; readonly id: Feature0001Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0001State['sortBy']; readonly dir: Feature0001State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
