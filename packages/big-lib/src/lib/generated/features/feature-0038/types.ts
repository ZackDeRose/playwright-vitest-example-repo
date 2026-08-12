import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0038Id = Brand<string, 'Feature0038Id'>;

export type Feature0038Variant =
  | 'variant-0038-0'
  | 'variant-0038-1'
  | 'variant-0038-2'
  | 'variant-0038-3'
  | 'variant-0038-4'
  | 'variant-0038-5'
  | 'variant-0038-6'
  | 'variant-0038-7'
  | 'variant-0038-8'
  | 'variant-0038-9';

export interface Feature0038Entry {
  readonly id: Feature0038Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0038Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0038Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0038Entry>;
  readonly variant?: Feature0038Variant;
  readonly onSelect?: (entry: Feature0038Entry) => void;
}

export interface Feature0038State {
  readonly selectedId: Feature0038Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0038State: Feature0038State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0038Action =
  | { readonly type: 'select'; readonly id: Feature0038Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0038State['sortBy']; readonly dir: Feature0038State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
