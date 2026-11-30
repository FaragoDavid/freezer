import type { Item } from '../types';
import { CACHE_KEY, type Store } from './store';

function read(): Item[] {
  if (import.meta.env.VITE_MOCK_ITEMS) {
    const records = JSON.parse(import.meta.env.VITE_MOCK_ITEMS) as Item[];
    localStorage.setItem(CACHE_KEY, JSON.stringify(records));
    return records;
  }
  const raw = localStorage.getItem(CACHE_KEY);
  return raw ? (JSON.parse(raw) as Item[]) : [];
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
