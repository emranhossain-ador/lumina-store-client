"use client";
import { createContext, useCallback, useContext, useMemo } from "react";
import { Toaster, toast } from "sonner";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { seedCategories, seedProducts } from "@/data/mock";
import { finalPrice } from "@/lib/utils";
import type { CartItem, CartLine, Category, Product, Role } from "@/types";

interface Store {
  hydrated: boolean;
  role: Role; setRole: (r: Role) => void;
  products: Product[]; categories: Category[];
  saveProduct: (p: Product) => void; deleteProduct: (id: string) => void;
  saveCategory: (c: Category) => void; deleteCategory: (id: string) => void;
  lines: CartLine[]; cartCount: number; subtotal: number; savings: number;
  addToCart: (id: string, qty?: number) => void;
  updateQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void; clearCart: () => void;
}
const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore must be used inside StoreProvider");
  return s;
};

const upsert = <T extends { id: string }>(list: T[], item: T) =>
  list.some((x) => x.id === item.id) ? list.map((x) => (x.id === item.id ? item : x)) : [item, ...list];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole, hydrated] = useLocalStorage<Role>("lumina:role", "customer");
  const [cart, setCart] = useLocalStorage<CartItem[]>("lumina:cart", []);
  const [products, setProducts] = useLocalStorage<Product[]>("lumina:products", seedProducts);
  const [categories, setCategories] = useLocalStorage<Category[]>("lumina:categories", seedCategories);

  const addToCart = useCallback((id: string, qty = 1) => {
    setCart((c) => c.some((i) => i.productId === id)
      ? c.map((i) => (i.productId === id ? { ...i, qty: i.qty + qty } : i))
      : [...c, { productId: id, qty }]);
    toast.success("Added to cart");
  }, [setCart]);
  const updateQty = useCallback((id: string, qty: number) =>
    setCart((c) => c.map((i) => (i.productId === id ? { ...i, qty: Math.max(1, qty) } : i))), [setCart]);
  const removeFromCart = useCallback((id: string) => {
    setCart((c) => c.filter((i) => i.productId !== id));
    toast("Item removed from cart");
  }, [setCart]);
  const clearCart = useCallback(() => setCart([]), [setCart]);

  const lines = useMemo<CartLine[]>(() => cart.flatMap((i) => {
    const product = products.find((p) => p.id === i.productId);
    return product ? [{ product, qty: i.qty }] : [];
  }), [cart, products]);

  const value: Store = {
    hydrated, role, setRole, products, categories, lines,
    cartCount: lines.reduce((s, l) => s + l.qty, 0),
    subtotal: lines.reduce((s, l) => s + l.product.price * l.qty, 0),
    savings: lines.reduce((s, l) => s + (l.product.price - finalPrice(l.product)) * l.qty, 0),
    saveProduct: (p) => setProducts((l) => upsert(l, p)),
    deleteProduct: (id) => { setProducts((l) => l.filter((p) => p.id !== id)); setCart((c) => c.filter((i) => i.productId !== id)); },
    saveCategory: (c) => setCategories((l) => upsert(l, c)),
    deleteCategory: (id) => setCategories((l) => l.filter((c) => c.id !== id)),
    addToCart, updateQty, removeFromCart, clearCart,
  };
  return (
    <Ctx.Provider value={value}>
      {children}
      <Toaster richColors position="top-right" />
    </Ctx.Provider>
  );
}
