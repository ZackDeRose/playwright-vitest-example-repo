import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0051Id = Brand<string, 'Feature0051Id'>;

export type Feature0051Variant =
  | 'variant-0051-0'
  | 'variant-0051-1'
  | 'variant-0051-2'
  | 'variant-0051-3'
  | 'variant-0051-4'
  | 'variant-0051-5'
  | 'variant-0051-6'
  | 'variant-0051-7'
  | 'variant-0051-8'
  | 'variant-0051-9';

export interface Feature0051Entry {
  readonly id: Feature0051Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0051Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0051Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0051Entry>;
  readonly variant?: Feature0051Variant;
  readonly onSelect?: (entry: Feature0051Entry) => void;
}

export interface Feature0051State {
  readonly selectedId: Feature0051Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0051State: Feature0051State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0051Action =
  | { readonly type: 'select'; readonly id: Feature0051Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0051State['sortBy']; readonly dir: Feature0051State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
