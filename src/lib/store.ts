"use client";
// Small browser-storage-backed stores for the cart and the logged-in user,
// read with useSyncExternalStore so pages render the same on server and client.
import { useSyncExternalStore } from "react";
import type { User } from "./types";
import { setToken } from "./api";

function createStore<T>(key: string, empty: T) {
  let value: T = empty;
  let loaded = false;
  const listeners = new Set<() => void>();

  function load() {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = localStorage.getItem(key);
      if (raw) value = JSON.parse(raw) as T;
    } catch {
      value = empty;
    }
  }

  return {
    get(): T {
      load();
      return value;
    },
    set(next: T) {
      load();
      value = next;
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Storage blocked: keep working in memory for this visit.
      }
      listeners.forEach((l) => l());
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    empty,
  };
}

// ---- Cart ----
export type CartItem = {
  sku: string;
  size: string;
  quantity: number;
  group_id: string;
  name: string;
  color: string;
  price: number;
  mrp: number | null;
  image: string | null;
};

const EMPTY_CART: CartItem[] = [];
export const cartStore = createStore<CartItem[]>("nd_cart", EMPTY_CART);
export const MAX_QTY = 10;

export function useCart(): CartItem[] {
  return useSyncExternalStore(cartStore.subscribe, cartStore.get, () => EMPTY_CART);
}

export function addToCart(item: CartItem) {
  const items = cartStore.get();
  const i = items.findIndex((x) => x.sku === item.sku && x.size === item.size);
  if (i >= 0) {
    const next = [...items];
    next[i] = { ...item, quantity: Math.min(next[i].quantity + item.quantity, MAX_QTY) };
    cartStore.set(next);
  } else {
    cartStore.set([...items, item]);
  }
}

export function setQuantity(sku: string, size: string, quantity: number) {
  const next = cartStore
    .get()
    .map((x) => (x.sku === sku && x.size === size ? { ...x, quantity: Math.min(Math.max(quantity, 1), MAX_QTY) } : x));
  cartStore.set(next);
}

export function removeFromCart(sku: string, size: string) {
  cartStore.set(cartStore.get().filter((x) => !(x.sku === sku && x.size === size)));
}

export function replaceCart(items: CartItem[]) {
  cartStore.set(items);
}

// ---- Logged-in user ----
const NO_USER: User | null = null;
export const userStore = createStore<User | null>("nd_user", NO_USER);

export function useUser(): User | null {
  return useSyncExternalStore(userStore.subscribe, userStore.get, () => NO_USER);
}

export function logIn(token: string, user: User) {
  setToken(token);
  userStore.set(user);
}

export function logOut() {
  setToken(null);
  userStore.set(null);
}
