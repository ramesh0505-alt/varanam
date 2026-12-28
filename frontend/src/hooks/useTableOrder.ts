import { useCallback, useEffect, useMemo, useState } from 'react';
import { MENU_ITEMS, type MenuItem } from '../data/periyar.ts';

export const TABLE_ORDER_STORAGE_KEY = 'varnam-table-order';

export type OrderQuantities = Record<string, number>;

export interface OrderLineItem {
  item: MenuItem;
  quantity: number;
  subtotal: number | null;
}

export interface TableOrderState {
  quantities: OrderQuantities;
  items: OrderLineItem[];
  totalCount: number;
  totalPrice: number;
  hasPendingPrices: boolean;
  add: (itemId: string) => void;
  remove: (itemId: string) => void;
  setQty: (itemId: string, qty: number) => void;
  clear: () => void;
  formatOrderText: () => string;
}

const MENU_ITEM_BY_ID: Record<string, MenuItem> = Object.fromEntries(
  MENU_ITEMS.map((item) => [item.id, item])
);

function isPendingPrice(item: MenuItem): boolean {
  return item.price === null || item.pricePending === true || item.price <= 0;
}

/** Filters and normalizes a raw quantity map against known menu items. */
export function sanitizeOrderMap(raw: unknown): OrderQuantities {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {};
  }

  const next: OrderQuantities = {};
  for (const [id, qty] of Object.entries(raw as Record<string, unknown>)) {
    if (!MENU_ITEM_BY_ID[id]) continue;
    if (typeof qty !== 'number' || !Number.isFinite(qty)) continue;
    const normalized = Math.min(99, Math.floor(qty));
    if (normalized > 0) {
      next[id] = normalized;
    }
  }
  return next;
}

/** Computes line items, total item count, and confirmed INR total price. */
export function calculateOrderSummary(quantities: OrderQuantities): {
  items: OrderLineItem[];
  totalCount: number;
  totalPrice: number;
  hasPendingPrices: boolean;
} {
  const items: OrderLineItem[] = [];
  let totalCount = 0;
  let totalPrice = 0;
  let hasPendingPrices = false;

  for (const menuItem of MENU_ITEMS) {
    const qty = quantities[menuItem.id] ?? 0;
    if (qty > 0) {
      const pending = isPendingPrice(menuItem);
      const subtotal = pending ? null : menuItem.price * qty;
      items.push({ item: menuItem, quantity: qty, subtotal });
      totalCount += qty;
      if (subtotal !== null) {
        totalPrice += subtotal;
      } else {
        hasPendingPrices = true;
      }
    }
  }

  return { items, totalCount, totalPrice, hasPendingPrices };
}

/** Formats the active table order into plain text for clipboard sharing. */
export function formatOrderListText(
  items: OrderLineItem[],
  totalPrice: number,
  hasPendingPrices = false
): string {
  if (items.length === 0) {
    return '';
  }

  const lines = items.map(({ item, quantity, subtotal }) =>
    subtotal === null
      ? `${quantity} × ${item.name} (Price pending)`
      : `${quantity} × ${item.name} (₹${subtotal})`
  );

  const totalLine = hasPendingPrices
    ? totalPrice > 0
      ? `Confirmed subtotal: ₹${totalPrice} (some prices pending owner confirmation)`
      : 'Total: Price pending owner confirmation'
    : `Total: ₹${totalPrice}`;

  return ['Varnam Kitchen & Family Restaurant — Table list', ...lines, totalLine].join('\n');
}

function readStoredOrder(): OrderQuantities {
  if (typeof window === 'undefined') {
    return {};
  }

  try {
    const raw = window.localStorage.getItem(TABLE_ORDER_STORAGE_KEY);
    if (!raw) return {};
    return sanitizeOrderMap(JSON.parse(raw));
  } catch {
    return {};
  }
}

/**
 * Manages the interactive table dish list on `/menu` with localStorage persistence.
 */
export function useTableOrder(): TableOrderState {
  const [quantities, setQuantities] = useState<OrderQuantities>(readStoredOrder);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (Object.keys(quantities).length === 0) {
        window.localStorage.removeItem(TABLE_ORDER_STORAGE_KEY);
      } else {
        window.localStorage.setItem(
          TABLE_ORDER_STORAGE_KEY,
          JSON.stringify(quantities)
        );
      }
    } catch {
      // Ignore storage quota or private-browsing errors
    }
  }, [quantities]);

  const setQty = useCallback((itemId: string, qty: number) => {
    if (!MENU_ITEM_BY_ID[itemId]) return;

    setQuantities((prev) => {
      const normalized = Number.isFinite(qty) ? Math.min(99, Math.floor(qty)) : 0;
      if (normalized <= 0) {
        if (!(itemId in prev)) return prev;
        const { [itemId]: _removed, ...rest } = prev;
        return rest;
      }
      if (prev[itemId] === normalized) return prev;
      return { ...prev, [itemId]: normalized };
    });
  }, []);

  const add = useCallback((itemId: string) => {
    if (!MENU_ITEM_BY_ID[itemId]) return;
    setQuantities((prev) => ({
      ...prev,
      [itemId]: Math.min(99, (prev[itemId] ?? 0) + 1),
    }));
  }, []);

  const remove = useCallback((itemId: string) => {
    if (!MENU_ITEM_BY_ID[itemId]) return;
    setQuantities((prev) => {
      const current = prev[itemId] ?? 0;
      if (current <= 1) {
        if (!(itemId in prev)) return prev;
        const { [itemId]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: current - 1 };
    });
  }, []);

  const clear = useCallback(() => {
    setQuantities({});
  }, []);

  const { items, totalCount, totalPrice, hasPendingPrices } = useMemo(
    () => calculateOrderSummary(quantities),
    [quantities]
  );

  const formatOrderText = useCallback(
    () => formatOrderListText(items, totalPrice, hasPendingPrices),
    [items, totalPrice, hasPendingPrices]
  );

  return {
    quantities,
    items,
    totalCount,
    totalPrice,
    hasPendingPrices,
    add,
    remove,
    setQty,
    clear,
    formatOrderText,
  };
}
