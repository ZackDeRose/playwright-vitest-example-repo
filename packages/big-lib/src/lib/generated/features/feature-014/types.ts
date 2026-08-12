import type { Entry } from '../../shared/registry.js';

export interface Feature014Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature014State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature014State: Feature014State = {
  selectedId: null,
  filter: '',
};
