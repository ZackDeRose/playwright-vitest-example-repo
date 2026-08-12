import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0009Id = Brand<string, 'Feature0009Id'>;

export type Feature0009Variant =
  | 'variant-0009-0'
  | 'variant-0009-1'
  | 'variant-0009-2'
  | 'variant-0009-3'
  | 'variant-0009-4'
  | 'variant-0009-5'
  | 'variant-0009-6'
  | 'variant-0009-7'
  | 'variant-0009-8'
  | 'variant-0009-9';

export interface Feature0009Entry {
  readonly id: Feature0009Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0009Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0009Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0009Entry>;
  readonly variant?: Feature0009Variant;
  readonly onSelect?: (entry: Feature0009Entry) => void;
}

export interface Feature0009State {
  readonly selectedId: Feature0009Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0009State: Feature0009State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0009Action =
  | { readonly type: 'select'; readonly id: Feature0009Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0009State['sortBy']; readonly dir: Feature0009State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
