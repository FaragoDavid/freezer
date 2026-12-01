import { differenceInCalendarDays, format, parseISO } from 'date-fns';
import { hu } from 'date-fns/locale';

import type { Unit } from '../types';

const SOON_DAYS = 7;

export function formatQuantity(quantity: number, unit: Unit): string {
  if (unit === 'kg') {
    return `${new Intl.NumberFormat('hu-HU', { maximumFractionDigits: 2 }).format(quantity)} kg`;
  }
  return `${quantity} ${unit}`;
}

export function formatDate(iso: string): string {
  return format(parseISO(iso), 'yyyy. MMM d.', { locale: hu });
}

export function formatDateShort(iso: string): string {
  return format(parseISO(iso), 'MMM d.', { locale: hu });
}

export function daysUntil(iso: string): number {
  return differenceInCalendarDays(parseISO(iso), new Date());
}

export type ExpiryStatus = 'expired' | 'soon' | 'ok';

export function expiryStatus(iso: string): ExpiryStatus {
  const days = daysUntil(iso);
  if (days < 0) return 'expired';
  if (days <= SOON_DAYS) return 'soon';
  return 'ok';
}

export function expiryNote(iso: string): string {
  const days = daysUntil(iso);
  if (days < 0) return 'lejárt';
  if (days === 0) return 'ma jár le';
  return `${days} nap`;
}
