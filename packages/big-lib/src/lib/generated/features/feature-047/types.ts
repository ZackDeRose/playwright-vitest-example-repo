import type { Entry } from '../../shared/registry.js';

export interface Feature047Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature047State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature047State: Feature047State = {
  selectedId: null,
  filter: '',
};
