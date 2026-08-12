import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0042Id = Brand<string, 'Feature0042Id'>;

export type Feature0042Variant =
  | 'variant-0042-0'
  | 'variant-0042-1'
  | 'variant-0042-2'
  | 'variant-0042-3'
  | 'variant-0042-4'
  | 'variant-0042-5'
  | 'variant-0042-6'
  | 'variant-0042-7'
  | 'variant-0042-8'
  | 'variant-0042-9';

export interface Feature0042Entry {
  readonly id: Feature0042Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0042Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0042Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0042Entry>;
  readonly variant?: Feature0042Variant;
  readonly onSelect?: (entry: Feature0042Entry) => void;
}

export interface Feature0042State {
  readonly selectedId: Feature0042Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0042State: Feature0042State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0042Action =
  | { readonly type: 'select'; readonly id: Feature0042Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0042State['sortBy']; readonly dir: Feature0042State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
