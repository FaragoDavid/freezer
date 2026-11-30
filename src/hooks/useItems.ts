import { useEffect, useMemo, useState } from 'react';

import { useStore } from '../data/store';
import type { Item } from '../types';
import { compareItems } from '../utils/sort';

export function useItems(enabled: boolean) {
  const store = useStore();
  const [items, setItems] = useState<Item[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const sortedItems = useMemo(() => (items ? [...items].sort(compareItems) : []), [items]);

  useEffect(() => {
    if (!enabled) return;
    store
      .readItems()
      .then(setItems)
      .catch((e: Error) => setError(e.message));
  }, [enabled]);

  async function refresh() {
    setError(null);
    try {
      setItems(await store.readItems(true));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Betöltési hiba');
    }
  }

  async function addItem(item: Omit<Item, 'id'>): Promise<void> {
    if (!items) return;
    setSaving(true);
    setError(null);
    try {
      const newId = await store.addItem(item);
      setItems([...items, { ...item, id: newId }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Mentési hiba');
    } finally {
      setSaving(false);
    }
  }

  async function updateItem(item: Item): Promise<void> {
    if (!items) return;
    setSaving(true);
    setError(null);
    try {
      await store.updateItem(item);
      setItems(items.map((existing) => (existing.id === item.id ? item : existing)));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Mentési hiba');
    } finally {
      setSaving(false);
    }
  }

  async function deleteItem(id: string): Promise<void> {
    if (!items) return;
    setSaving(true);
    setError(null);
    try {
      await store.deleteItem(id);
      setItems(items.filter((item) => item.id !== id));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Törlési hiba');
    } finally {
      setSaving(false);
    }
  }

  return { loaded: items !== null, sortedItems, error, saving, refresh, addItem, updateItem, deleteItem };
}
