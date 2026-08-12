import type { Entry } from '../../shared/registry.js';

export interface Feature052Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature052State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature052State: Feature052State = {
  selectedId: null,
  filter: '',
};
