import { applications } from './data/store.js';

export interface AppContext {
  store: {
    applications: typeof applications;
  };
}

export function createContext(): AppContext {
  return {
    store: { applications },
  };
}
