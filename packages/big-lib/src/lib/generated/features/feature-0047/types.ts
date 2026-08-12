import type { Brand, DeepReadonly, Union, Level8 } from '../../shared/index.js';

export type Feature0047Id = Brand<string, 'Feature0047Id'>;

export type Feature0047Variant =
  | 'variant-0047-0'
  | 'variant-0047-1'
  | 'variant-0047-2'
  | 'variant-0047-3'
  | 'variant-0047-4'
  | 'variant-0047-5'
  | 'variant-0047-6'
  | 'variant-0047-7'
  | 'variant-0047-8'
  | 'variant-0047-9';

export interface Feature0047Entry {
  readonly id: Feature0047Id;
  readonly name: string;
  readonly score: number;
  readonly variant: Feature0047Variant;
  readonly meta: DeepReadonly<Record<string, string | number>>;
}

export interface Feature0047Props {
  readonly label: string;
  readonly entries: ReadonlyArray<Feature0047Entry>;
  readonly variant?: Feature0047Variant;
  readonly onSelect?: (entry: Feature0047Entry) => void;
}

export interface Feature0047State {
  readonly selectedId: Feature0047Id | null;
  readonly filter: string;
  readonly sortBy: 'name' | 'score' | 'variant';
  readonly sortDir: 'asc' | 'desc';
  readonly levels: Level8[];
}

export const initialFeature0047State: Feature0047State = {
  selectedId: null,
  filter: '',
  sortBy: 'name',
  sortDir: 'asc',
  levels: [],
};

export type Feature0047Action =
  | { readonly type: 'select'; readonly id: Feature0047Id | null }
  | { readonly type: 'filter'; readonly value: string }
  | { readonly type: 'sort'; readonly by: Feature0047State['sortBy']; readonly dir: Feature0047State['sortDir'] }
  | { readonly type: 'push-level'; readonly level: Level8 };
