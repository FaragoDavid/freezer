import { createContext, useContext } from 'react';

import type { Item } from '../types';

export const CACHE_KEY = 'freezer_items';

export interface Store {
  readItems(forceRefresh?: boolean): Promise<Item[]>;
  addItem(item: Omit<Item, 'id'>): Promise<string>;
  updateItem(item: Item): Promise<void>;
  deleteItem(id: string): Promise<void>;
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ store, children }: { store: Store; children: React.ReactNode }) {
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore must be used within a StoreProvider');
  return store;
}
