import { AppContext } from '../context';
import { Application } from "../types";

export const Query = {
  applications: (_parent: unknown, _args: unknown, context: AppContext): Application[] => {
    return context.store.applications;
  },
  application: (_parent: unknown, args: { id: string }, context: AppContext): Application | null => {
    return context.store.applications.find(el => el.id === args.id) ?? null;
  }
};
