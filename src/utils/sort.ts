import type { Item } from '../types';

export type SortKey = 'name' | 'expires';
export type SortDir = 'asc' | 'desc';

export function compareItems(a: Item, b: Item): number {
  return a.expires.localeCompare(b.expires) || a.added.localeCompare(b.added) || a.name.localeCompare(b.name, 'hu');
}

export function compareItemsBy(key: SortKey, dir: SortDir): (a: Item, b: Item) => number {
  return (a, b) => {
    const base = key === 'name' ? a.name.localeCompare(b.name, 'hu') : a.expires.localeCompare(b.expires) || a.added.localeCompare(b.added);
    return dir === 'asc' ? base : -base;
  };
}
