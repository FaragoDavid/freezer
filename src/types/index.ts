export type Unit = 'adag' | 'kg' | 'db';

export type Category = 'alapanyag' | 'keszetel';

export type Freezer = 'kinti' | 'benti';

export interface Item {
  id: string;
  name: string;
  category: Category;
  freezer: Freezer;
  opened: boolean;
  quantity: number;
  unit: Unit;
  added: string; // ISO yyyy-MM-dd — when it went into the freezer
  expires: string; // ISO yyyy-MM-dd — best-before / expiration date
}
