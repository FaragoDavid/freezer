export type Unit = 'adag' | 'kg' | 'db';

export type Category = 'alapanyag' | 'keszetel';

export type Freezer = '1' | '2';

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
