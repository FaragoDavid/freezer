import type { Item } from '../types';
import { CACHE_KEY, type Store } from './store';

function read(): Item[] {
  let raw: string | null;
  if (import.meta.env.VITE_MOCK_ITEMS) {
    raw = import.meta.env.VITE_MOCK_ITEMS as string;
    localStorage.setItem(CACHE_KEY, raw);
  } else {
    raw = localStorage.getItem(CACHE_KEY);
  }
  if (!raw) return [];
  return (JSON.parse(raw) as Item[]).map((item) => ({ ...item, freezer: item.freezer ?? '1', opened: item.opened ?? false }));
}

function write(items: Item[]): void {
  localStorage.setItem(CACHE_KEY, JSON.stringify(items));
}

export const localStore: Store = {
  async readItems() {
    return read();
  },

  async addItem(item) {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    write([...read(), { ...item, id }]);
    return id;
  },

  async updateItem({ id, ...data }) {
    write(read().map((item) => (item.id === id ? { ...data, id } : item)));
  },

  async deleteItem(id) {
    write(read().filter((item) => item.id !== id));
  },
};
