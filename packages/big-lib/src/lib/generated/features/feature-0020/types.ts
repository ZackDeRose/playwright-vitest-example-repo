import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0020Id = Brand<string, 'Feature0020Id'>;

export type Feature0020Variant =
  | 'variant-0020-0'
  | 'variant-0020-1'
  | 'variant-0020-2'
  | 'variant-0020-3'
  | 'variant-0020-4'
  | 'variant-0020-5'
  | 'variant-0020-6'
  | 'variant-0020-7'
  | 'variant-0020-8'
  | 'variant-0020-9';

export interface Feature0020Entry {
  readonly id: Feature0020Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0020Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0020Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0020Entry>;
  readonly variant?: Feature0020Variant;
  readonly onSelect?: (entry: Feature0020Entry) => void;
}

export interface Feature0020State {
  readonly selectedId: Feature0020Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0020State: Feature0020State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0020Action =
  | { readonly type: 'select'; readonly id: Feature0020Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0020State['sortBy']; readonly dir: Feature0020State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
