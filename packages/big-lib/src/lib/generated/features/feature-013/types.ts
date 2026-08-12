import type { Entry } from '../../shared/registry.js';

export interface Feature013Props {
  label: string;
  entries: Entry[];
  onSelect?: (entry: Entry) => void;
}

export interface Feature013State {
  selectedId: string | null;
  filter: string;
}

export const initialFeature013State: Feature013State = {
  selectedId: null,
  filter: '',
};
