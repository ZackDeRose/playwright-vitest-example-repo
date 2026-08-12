import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0044Id = Brand<string, 'Feature0044Id'>;

export type Feature0044Variant =
  | 'variant-0044-0'
  | 'variant-0044-1'
  | 'variant-0044-2'
  | 'variant-0044-3'
  | 'variant-0044-4'
  | 'variant-0044-5'
  | 'variant-0044-6'
  | 'variant-0044-7'
  | 'variant-0044-8'
  | 'variant-0044-9';

export interface Feature0044Entry {
  readonly id: Feature0044Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0044Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0044Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0044Entry>;
  readonly variant?: Feature0044Variant;
  readonly onSelect?: (entry: Feature0044Entry) => void;
}

export interface Feature0044State {
  readonly selectedId: Feature0044Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0044State: Feature0044State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0044Action =
  | { readonly type: 'select'; readonly id: Feature0044Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0044State['sortBy']; readonly dir: Feature0044State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
