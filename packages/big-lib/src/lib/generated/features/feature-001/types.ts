import type { Entry } from '../../shared/registry.js';

export interface Feature001Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature001State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature001State: Feature001State = {
  selectedId: null,
  filter: '',
};
