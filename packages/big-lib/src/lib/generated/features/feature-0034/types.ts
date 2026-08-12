import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0034Id = Brand<string, 'Feature0034Id'>;

export type Feature0034Variant =
  | 'variant-0034-0'
  | 'variant-0034-1'
  | 'variant-0034-2'
  | 'variant-0034-3'
  | 'variant-0034-4'
  | 'variant-0034-5'
  | 'variant-0034-6'
  | 'variant-0034-7'
  | 'variant-0034-8'
  | 'variant-0034-9';

export interface Feature0034Entry {
  readonly id: Feature0034Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0034Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0034Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0034Entry>;
  readonly variant?: Feature0034Variant;
  readonly onSelect?: (entry: Feature0034Entry) => void;
}

export interface Feature0034State {
  readonly selectedId: Feature0034Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0034State: Feature0034State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0034Action =
  | { readonly type: 'select'; readonly id: Feature0034Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0034State['sortBy']; readonly dir: Feature0034State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
