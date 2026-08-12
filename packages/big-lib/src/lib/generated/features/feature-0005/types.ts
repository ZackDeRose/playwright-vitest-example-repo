import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0005Id = Brand<string, 'Feature0005Id'>;

export type Feature0005Variant =
  | 'variant-0005-0'
  | 'variant-0005-1'
  | 'variant-0005-2'
  | 'variant-0005-3'
  | 'variant-0005-4'
  | 'variant-0005-5'
  | 'variant-0005-6'
  | 'variant-0005-7'
  | 'variant-0005-8'
  | 'variant-0005-9';

export interface Feature0005Entry {
  readonly id: Feature0005Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0005Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0005Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0005Entry>;
  readonly variant?: Feature0005Variant;
  readonly onSelect?: (entry: Feature0005Entry) => void;
}

export interface Feature0005State {
  readonly selectedId: Feature0005Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0005State: Feature0005State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0005Action =
  | { readonly type: 'select'; readonly id: Feature0005Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0005State['sortBy']; readonly dir: Feature0005State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
