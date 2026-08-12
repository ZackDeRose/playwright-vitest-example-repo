import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0036Id = Brand<string, 'Feature0036Id'>;

export type Feature0036Variant =
  | 'variant-0036-0'
  | 'variant-0036-1'
  | 'variant-0036-2'
  | 'variant-0036-3'
  | 'variant-0036-4'
  | 'variant-0036-5'
  | 'variant-0036-6'
  | 'variant-0036-7'
  | 'variant-0036-8'
  | 'variant-0036-9';

export interface Feature0036Entry {
  readonly id: Feature0036Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0036Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0036Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0036Entry>;
  readonly variant?: Feature0036Variant;
  readonly onSelect?: (entry: Feature0036Entry) => void;
}

export interface Feature0036State {
  readonly selectedId: Feature0036Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0036State: Feature0036State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0036Action =
  | { readonly type: 'select'; readonly id: Feature0036Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0036State['sortBy']; readonly dir: Feature0036State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
