import type { Entry } from '../../shared/registry.js';

export interface Feature050Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature050State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature050State: Feature050State = {
  selectedId: null,
  filter: '',
};
