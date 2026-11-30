import { Plus, RefreshCw } from 'lucide-react';
import { useState } from 'react';

import ConfirmDialog from './components/ConfirmDialog';
import ItemDialog from './components/ItemDialog';
import ItemTable from './components/ItemTable';
import Login from './components/Login';
import { useItems } from './hooks/useItems';
import { useAuth } from './services/auth';
import type { Item } from './types';

type DialogState = { mode: 'add' } | { mode: 'edit'; item: Item } | null;

export default function App() {
  const user = useAuth();
  const { loaded, sortedItems, error, saving, refresh, addItem, updateItem, deleteItem } = useItems(!!user);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  function scrollToId(id: string) {
    const row = document.querySelector<HTMLElement>(`tr[data-id="${id}"]`);
    if (!row) return;
    row.scrollIntoView({ behavior: 'smooth', block: 'center' });
    row.classList.remove('row-highlighted');
    void row.offsetWidth;
    row.classList.add('row-highlighted');
  }

  async function handleSave(item: Item) {
    setDialog(null);
    if (dialog?.mode === 'edit') {
      await updateItem(item);
      scrollToId(item.id);
    } else {
      const { id: _ignored, ...data } = item;
      await addItem(data);
    }
  }

  async function handleDelete(id: string) {
    await deleteItem(id);
    setDeleteId(null);
  }

  if (user === undefined) return <div className="loading-text">Betöltés…</div>;
  if (user === null) return <Login />;

  return (
    <div className="page">
      <div className="page-inner">
        <header className="page-header">
          <div className="page-heading">
            <h1 className="page-title">Fagyasztó</h1>
          </div>

          <div className="header-actions">
            <button onClick={refresh} className="btn-icon btn-icon-only" aria-label="Frissítés">
              <RefreshCw size={16} />
            </button>

            <button
              id="add-item-button"
              onClick={() => setDialog({ mode: 'add' })}
              className="btn-primary btn-icon-only"
              aria-label="Új tétel"
            >
              <Plus size={16} />
            </button>
          </div>
        </header>

        {error && <div className="error-banner">{error}</div>}

        {!loaded ? (
          <div className="loading-text">Betöltés…</div>
        ) : (
          <>
            <ItemTable sortedItems={sortedItems} onEdit={(item) => setDialog({ mode: 'edit', item })} onDelete={setDeleteId} />
            {saving && <div className="saving-text">Mentés…</div>}
          </>
        )}
      </div>

      <button onClick={() => setDialog({ mode: 'add' })} className="btn-fab" aria-label="Új tétel">
        <Plus size={24} />
      </button>

      {dialog && (
        <ItemDialog initial={dialog.mode === 'edit' ? dialog.item : undefined} onSave={handleSave} onCancel={() => setDialog(null)} />
      )}

      {deleteId && <ConfirmDialog onConfirm={() => handleDelete(deleteId)} onCancel={() => setDeleteId(null)} />}
    </div>
  );
}
