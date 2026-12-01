import { ChevronDown, ChevronUp, CookingPot, Pencil, SquareArrowLeftEnter, Trash2 } from 'lucide-react';
import { Fragment, useMemo, useState } from 'react';

import { useNarrow } from '../hooks/use-narrow';
import type { Category, Item } from '../types';
import { expiryNote, expiryStatus, formatDate, formatDateShort, formatQuantity } from '../utils/format';
import { compareItemsBy, type SortDir, type SortKey } from '../utils/sort';

interface ItemTableProps {
  sortedItems: Item[];
  onEdit: (item: Item) => void;
  onDelete: (id: string) => void;
}

type CategoryFilter = 'all' | Category;

const FILTERS: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'Mind' },
  { value: 'alapanyag', label: 'Alapanyag' },
  { value: 'keszetel', label: 'Készétel' },
];

export default function ItemTable({ sortedItems, onEdit, onDelete }: ItemTableProps) {
  const isNarrow = useNarrow();
  const formatItemDate = isNarrow ? formatDateShort : formatDate;

  const [sortKey, setSortKey] = useState<SortKey>('expires');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const items = useMemo(() => {
    const sorted = [...sortedItems].sort(compareItemsBy(sortKey, sortDir));
    return filter === 'all' ? sorted : sorted.filter((item) => item.category === filter);
  }, [sortedItems, sortKey, sortDir, filter]);

  function toggleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((dir) => (dir === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  }

  function sortIndicator(key: SortKey) {
    if (key !== sortKey) return null;
    return sortDir === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />;
  }

  return (
    <>
      <div className="table-filter">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={value === filter ? 'filter-btn filter-btn-active' : 'filter-btn'}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="table-card">
        <table>
          <thead>
            <tr className="table-header-row">
              {!isNarrow && <th className="table-header-cell">Hozzáadva</th>}
              <th
                className="table-header-cell table-header-cell-sort"
                aria-sort={sortKey === 'name' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
              >
                <button type="button" className="sort-header" onClick={() => toggleSort('name')}>
                  Tétel
                  {sortIndicator('name')}
                </button>
              </th>
              <th className="table-header-cell-num">{isNarrow ? 'Menny.' : 'Mennyiség'}</th>
              <th
                className="table-header-cell table-header-cell-sort"
                aria-sort={sortKey === 'expires' ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
              >
                <button type="button" className="sort-header" onClick={() => toggleSort('expires')}>
                  Lejárat
                  {sortIndicator('expires')}
                </button>
              </th>
              <th className="table-header-cell" />
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td className="empty-text" colSpan={isNarrow ? 4 : 5}>
                  {filter === 'all' ? 'Üres a fagyasztó' : 'Nincs ilyen kategóriájú tétel'}
                </td>
              </tr>
            ) : (
              items.map((item) => {
                const status = expiryStatus(item.expires);
                return (
                  <tr key={item.id} data-id={item.id} className="table-row">
                    {!isNarrow && <td className="table-cell-date">{formatItemDate(item.added)}</td>}
                    <td className="table-cell">
                      <div className="table-cell-name-inner">
                        <span className={item.opened ? 'item-name item-name-opened' : 'item-name'}>
                          {item.category === 'keszetel' && <CookingPot size={14} className="category-icon" aria-label="Készétel" />}
                          {item.name}
                        </span>
                        {item.freezer === 'kinti' && (
                          <SquareArrowLeftEnter size={14} className="outside-freezer-icon" aria-label="Kinti fagyasztó" />
                        )}
                      </div>
                    </td>
                    <td className="table-cell-num">{formatQuantity(item.quantity, item.unit)}</td>
                    <td className="table-cell-date">
                      <span className={status === 'expired' ? 'expired' : status === 'soon' ? 'soon' : undefined}>
                        {formatItemDate(item.expires)}
                      </span>
                      {!isNarrow && status !== 'ok' && <span className="expiry-note">{expiryNote(item.expires)}</span>}
                    </td>
                    <td className="table-cell-actions">
                      <button onClick={() => onEdit(item)} className="btn-icon" aria-label="Szerkesztés">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => onDelete(item.id)} className="btn-icon" aria-label="Törlés">
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
