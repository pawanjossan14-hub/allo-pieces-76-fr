import type { CartItem, Order, Product } from "./types";
import { getProductById } from "./products";

export const CART_KEY = "alloPieces_cart";
export const ORDERS_KEY = "alloPieces_orders";
export const ADMIN_KEY = "alloPieces_admin_auth";

const readJSON = <T,>(key: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const writeJSON = <T,>(key: string, value: T) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event("alloPieces-storage"));
};

export const notifyStoreChange = () => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("alloPieces-storage"));
};

export const loadCart = () => readJSON<CartItem[]>(CART_KEY, []);
export const saveCart = (cart: CartItem[]) => writeJSON(CART_KEY, cart);
export const clearCart = () => saveCart([]);

export const loadOrders = () => readJSON<Order[]>(ORDERS_KEY, []);
export const saveOrders = (orders: Order[]) => writeJSON(ORDERS_KEY, orders);

export const getOrderById = (id: string) => loadOrders().find((order) => order.id === id);

export const saveOrder = (order: Order) => {
  const orders = loadOrders();
  const next = [order, ...orders.filter((existing) => existing.id !== order.id)];
  saveOrders(next);
};

export const updateOrder = (id: string, patch: Partial<Order>) => {
  const orders = loadOrders().map((order) => (order.id === id ? { ...order, ...patch } : order));
  saveOrders(orders);
};

export const deleteOrder = (id: string) => {
  saveOrders(loadOrders().filter((order) => order.id !== id));
};

export const isAdminAuthenticated = () =>
  typeof window !== "undefined" ? window.sessionStorage.getItem(ADMIN_KEY) === "true" : false;

export const setAdminAuthenticated = (value: boolean) => {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(ADMIN_KEY, value ? "true" : "false");
};

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);

export const formatDate = (value: string) =>
  new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

export const formatShortDate = (value: string) =>
  new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(new Date(value));

export const calculateCartTotals = (items: CartItem[]) =>
  items.reduce(
    (acc, item) => {
      acc.totalHT += item.totalHT;
      acc.totalTVA += item.montantTVA;
      acc.totalTTC += item.totalTTC;
      return acc;
    },
    { totalHT: 0, totalTVA: 0, totalTTC: 0 }
  );

export const addProductToCart = (cart: CartItem[], product: Product, quantity = 1) => {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantite += quantity;
    existing.totalHT = existing.prixHT * existing.quantite;
    existing.montantTVA = existing.totalHT * 0.2;
    existing.totalTTC = existing.totalHT + existing.montantTVA;
    return [...cart];
  }

  const totalHT = product.prixHT * quantity;
  const montantTVA = totalHT * 0.2;
  return [
    ...cart,
    {
      ...product,
      quantite: quantity,
      totalHT,
      montantTVA,
      totalTTC: totalHT + montantTVA,
    },
  ];
};

export const updateCartQuantity = (cart: CartItem[], productId: string, delta: number) =>
  cart
    .map((item) => {
      if (item.id !== productId) return item;
      const quantite = Math.max(1, item.quantite + delta);
      const totalHT = item.prixHT * quantite;
      const montantTVA = totalHT * 0.2;
      return { ...item, quantite, totalHT, montantTVA, totalTTC: totalHT + montantTVA };
    })
    .filter(Boolean);

export const removeCartItem = (cart: CartItem[], productId: string) =>
  cart.filter((item) => item.id !== productId);

export const buildCartItem = (productId: string, quantity = 1) => {
  const product = getProductById(productId);
  if (!product) throw new Error("Produit introuvable");
  return addProductToCart([], product, quantity)[0];
};
