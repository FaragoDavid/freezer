import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, setDoc } from 'firebase/firestore';

import { db } from '../services/firebase';
import type { Item } from '../types';
import { CACHE_KEY, type Store } from './store';

const COLLECTION = 'items';

function cacheRead(): Item[] | null {
  const raw = localStorage.getItem(CACHE_KEY);
  return raw ? (JSON.parse(raw) as Item[]) : null;
}

function cacheWrite(items: Item[]): void {
  localStorage.setItem(CACHE_KEY, JSON.stringify(items));
}

export const remoteStore: Store = {
  async readItems(forceRefresh?: boolean) {
    const cached = forceRefresh ? null : cacheRead();
    if (cached) return cached;
    const snapshot = await getDocs(query(collection(db, COLLECTION), orderBy('expires')));
    const items = snapshot.docs.map((d) => {
      const data = d.data() as Omit<Item, 'id'>;
      return { ...data, id: d.id, freezer: data.freezer ?? '1', opened: data.opened ?? false } satisfies Item;
    });
    cacheWrite(items);
    return items;
  },

  async addItem(item) {
    const docRef = await addDoc(collection(db, COLLECTION), item);
    const cached = cacheRead() ?? [];
    cacheWrite([...cached, { ...item, id: docRef.id }]);
    return docRef.id;
  },

  async updateItem({ id, ...data }) {
    await setDoc(doc(db, COLLECTION, id), data);
    const cached = cacheRead();
    if (cached) cacheWrite(cached.map((item) => (item.id === id ? { ...data, id } : item)));
  },

  async deleteItem(id) {
    await deleteDoc(doc(db, COLLECTION, id));
    const cached = cacheRead();
    if (cached) cacheWrite(cached.filter((item) => item.id !== id));
  },
};
