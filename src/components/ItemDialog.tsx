import { addMonths, format } from 'date-fns';
import { useState } from 'react';

import { useEscape } from '../hooks/use-escape';
import type { Category, Freezer, Item, Unit } from '../types';

interface ItemDialogProps {
  initial?: Item;
  onSave: (item: Item) => void;
  onCancel: () => void;
}

function emptyForm() {
  return {
    name: '',
    category: '' as Category | '',
    freezer: '1' as Freezer,
    opened: false,
    quantity: '1',
    unit: 'adag' as Unit,
    added: format(new Date(), 'yyyy-MM-dd'),
    expires: format(addMonths(new Date(), 6), 'yyyy-MM-dd'),
  };
}

function itemToForm(item: Item) {
  return {
    name: item.name,
    category: item.category as Category | '',
    freezer: item.freezer,
    opened: item.opened,
    quantity: String(item.quantity),
    unit: item.unit,
    added: item.added,
    expires: item.expires,
  };
}

export default function ItemDialog({ initial, onSave, onCancel }: ItemDialogProps) {
  const [form, setForm] = useState(() => (initial ? itemToForm(initial) : emptyForm()));

  const set = <K extends keyof ReturnType<typeof emptyForm>>(key: K, value: ReturnType<typeof emptyForm>[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  useEscape(onCancel);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name || !form.category || !form.added || !form.expires) return;

    const raw = Number(form.quantity.replace(',', '.'));
    const quantity = form.unit === 'db' ? Math.max(1, Math.round(raw || 1)) : raw > 0 ? raw : 1;

    onSave({
      id: initial?.id ?? '',
      name,
      category: form.category,
      freezer: form.freezer,
      opened: form.opened,
      quantity,
      unit: form.unit,
      added: form.added,
      expires: form.expires,
    });
  };

  return (
    <div className="overlay" onClick={onCancel}>
      <div className="modal max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">{initial ? 'Tétel szerkesztése' : 'Új tétel'}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Field label="Megnevezés" type="text" autoFocus value={form.name} onChange={(v) => set('name', v)} required />
          <div className="form-field">
            <label className="form-label">Kategória</label>
            <select
              value={form.category}
              onChange={(e) => set('category', e.target.value as Category | '')}
              className="form-input"
              required
            >
              <option value="" disabled>
                Válassz…
              </option>
              <option value="alapanyag">Alapanyag</option>
              <option value="keszetel">Készétel</option>
            </select>
          </div>
          <div className="form-field">
            <label className="form-label">Fagyasztó</label>
            <select value={form.freezer} onChange={(e) => set('freezer', e.target.value as Freezer)} className="form-input">
              <option value="1">1. fagyasztó</option>
              <option value="2">2. fagyasztó</option>
            </select>
          </div>
          <div className="form-field">
            <label className="form-label form-label-checkbox" htmlFor="field-opened">
              Megnyitva
            </label>
            <input
              id="field-opened"
              type="checkbox"
              checked={form.opened}
              onChange={(e) => set('opened', e.target.checked)}
              className="form-checkbox"
            />
          </div>
          <div className="form-field">
            <label className="form-label">Mennyiség</label>
            <div className="flex gap-2 w-full">
              <input
                type="number"
                inputMode="decimal"
                step={form.unit === 'kg' ? 'any' : '1'}
                min={form.unit === 'kg' ? '0' : '1'}
                value={form.quantity}
                onChange={(e) => set('quantity', e.target.value)}
                className="form-input flex-1"
              />
              <select value={form.unit} onChange={(e) => set('unit', e.target.value as Unit)} className="form-input w-auto">
                <option value="adag">adag</option>
                <option value="kg">kg</option>
                <option value="db">db</option>
              </select>
            </div>
          </div>
          <Field label="Hozzáadva" type="date" value={form.added} onChange={(v) => set('added', v)} required />
          <Field label="Lejárat" type="date" value={form.expires} onChange={(v) => set('expires', v)} required />
          <div className="flex gap-2 justify-end mt-2">
            <button type="button" onClick={onCancel} className="btn-secondary">
              Mégse
            </button>
            <button type="submit" className="btn-primary">
              Mentés
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface FieldProps {
  label: string;
  type: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  min?: string;
  autoFocus?: boolean;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}

function Field({ label, type, value, onChange, ...rest }: FieldProps) {
  return (
    <div className="form-field">
      <label className="form-label">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="form-input" {...rest} />
    </div>
  );
}
