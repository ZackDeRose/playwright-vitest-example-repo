import type { Entry } from '../../shared/registry.js';

export interface Feature039Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature039State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature039State: Feature039State = {
  selectedId: null,
  filter: '',
};
