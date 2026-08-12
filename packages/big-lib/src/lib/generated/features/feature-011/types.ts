import type { Entry } from '../../shared/registry.js';

export interface Feature011Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature011State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature011State: Feature011State = {
  selectedId: null,
  filter: '',
};
