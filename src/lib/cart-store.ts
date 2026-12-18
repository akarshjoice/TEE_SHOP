import { useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GarmentId, PrintId } from "@/lib/catalog";
import { shippingCost } from "@/lib/money";

export type CartLine = {
  key: string;
  slug: string;
  name: string;
  colorId: string;
  colorName: string;
  size: string;
  price: number;
  qty: number;
  garment: GarmentId;
  print: PrintId;
};

export type Order = {
  id: string;
  email: string;
  name: string;
  line1: string;
  city: string;
  region: string;
  postal: string;
  method: "standard" | "express";
  items: CartLine[];
  subtotal: number;
  shipping: number;
  total: number;
  placedAt: string;
};

type AddLine = Omit<CartLine, "key" | "qty"> & { qty?: number };

type CartState = {
  items: CartLine[];
  orders: Order[];
  hydrated: boolean;
  cartOpen: boolean;
  searchOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  add: (line: AddLine) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  placeOrder: (
    info: Pick<Order, "email" | "name" | "line1" | "city" | "region" | "postal" | "method">,
  ) => Order | null;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      orders: [],
      hydrated: false,
      cartOpen: false,
      searchOpen: false,
      setCartOpen: (cartOpen) => set({ cartOpen }),
      setSearchOpen: (searchOpen) => set({ searchOpen }),
      add: (line) => {
        const key = `${line.slug}:${line.colorId}:${line.size}`;
        const items = get().items.map((item) => ({ ...item }));
        const existing = items.find((item) => item.key === key);
        if (existing) existing.qty = Math.min(8, existing.qty + (line.qty ?? 1));
        else items.push({ ...line, key, qty: Math.min(8, line.qty ?? 1) });
        set({ items, cartOpen: true });
      },
      setQty: (key, qty) => {
        if (qty < 1) {
          set({ items: get().items.filter((item) => item.key !== key) });
          return;
        }
        set({
          items: get().items.map((item) =>
            item.key === key ? { ...item, qty: Math.min(8, qty) } : item,
          ),
        });
      },
      remove: (key) => set({ items: get().items.filter((item) => item.key !== key) }),
      placeOrder: (info) => {
        const items = get().items;
        if (!items.length) return null;
        const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
        const shipping = shippingCost(subtotal, info.method);
        const order: Order = {
          ...info,
          id: `AG-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
          items,
          subtotal,
          shipping,
          total: subtotal + shipping,
          placedAt: new Date().toISOString(),
        };
        set({
          items: [],
          orders: [order, ...get().orders].slice(0, 8),
          cartOpen: false,
        });
        return order;
      },
    }),
    {
      name: "agnus-cart",
      skipHydration: true,
      partialize: (state) => ({ items: state.items, orders: state.orders }),
    },
  ),
);

export function useHydrateCart() {
  useEffect(() => {
    void useCart.persist.rehydrate().finally(() => {
      useCart.setState({ hydrated: true });
    });
  }, []);
}

export function selectCount(state: CartState) {
  return state.items.reduce((sum, item) => sum + item.qty, 0);
}

export function selectSubtotal(state: CartState) {
  return state.items.reduce((sum, item) => sum + item.price * item.qty, 0);
}
