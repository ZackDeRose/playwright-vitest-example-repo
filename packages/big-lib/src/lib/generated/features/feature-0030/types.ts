import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0030Id = Brand<string, 'Feature0030Id'>;

export type Feature0030Variant =
  | 'variant-0030-0'
  | 'variant-0030-1'
  | 'variant-0030-2'
  | 'variant-0030-3'
  | 'variant-0030-4'
  | 'variant-0030-5'
  | 'variant-0030-6'
  | 'variant-0030-7'
  | 'variant-0030-8'
  | 'variant-0030-9';

export interface Feature0030Entry {
  readonly id: Feature0030Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0030Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0030Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0030Entry>;
  readonly variant?: Feature0030Variant;
  readonly onSelect?: (entry: Feature0030Entry) => void;
}

export interface Feature0030State {
  readonly selectedId: Feature0030Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0030State: Feature0030State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0030Action =
  | { readonly type: 'select'; readonly id: Feature0030Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0030State['sortBy']; readonly dir: Feature0030State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
