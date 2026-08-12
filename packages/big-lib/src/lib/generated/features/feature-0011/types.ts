import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0011Id = Brand<string, 'Feature0011Id'>;

export type Feature0011Variant =
  | 'variant-0011-0'
  | 'variant-0011-1'
  | 'variant-0011-2'
  | 'variant-0011-3'
  | 'variant-0011-4'
  | 'variant-0011-5'
  | 'variant-0011-6'
  | 'variant-0011-7'
  | 'variant-0011-8'
  | 'variant-0011-9';

export interface Feature0011Entry {
  readonly id: Feature0011Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0011Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0011Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0011Entry>;
  readonly variant?: Feature0011Variant;
  readonly onSelect?: (entry: Feature0011Entry) => void;
}

export interface Feature0011State {
  readonly selectedId: Feature0011Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0011State: Feature0011State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0011Action =
  | { readonly type: 'select'; readonly id: Feature0011Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0011State['sortBy']; readonly dir: Feature0011State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
