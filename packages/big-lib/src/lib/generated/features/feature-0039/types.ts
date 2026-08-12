import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0039Id = Brand<string, 'Feature0039Id'>;

export type Feature0039Variant =
  | 'variant-0039-0'
  | 'variant-0039-1'
  | 'variant-0039-2'
  | 'variant-0039-3'
  | 'variant-0039-4'
  | 'variant-0039-5'
  | 'variant-0039-6'
  | 'variant-0039-7'
  | 'variant-0039-8'
  | 'variant-0039-9';

export interface Feature0039Entry {
  readonly id: Feature0039Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0039Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0039Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0039Entry>;
  readonly variant?: Feature0039Variant;
  readonly onSelect?: (entry: Feature0039Entry) => void;
}

export interface Feature0039State {
  readonly selectedId: Feature0039Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0039State: Feature0039State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0039Action =
  | { readonly type: 'select'; readonly id: Feature0039Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0039State['sortBy']; readonly dir: Feature0039State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
