import type { Entry } from '../../shared/registry.js';

export interface Feature034Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature034State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature034State: Feature034State = {
  selectedId: null,
  filter: '',
};
