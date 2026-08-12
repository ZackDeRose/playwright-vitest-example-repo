import type { Entry } from '../../shared/registry.js';

export interface Feature053Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature053State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature053State: Feature053State = {
  selectedId: null,
  filter: '',
};
