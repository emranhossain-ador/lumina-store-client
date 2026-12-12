"use client";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Sheet } from "@/components/ui/dialog";
import { Button, buttonClass } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import { useStore } from "@/components/providers";
import { finalPrice, formatPrice } from "@/lib/utils";

export function CartSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lines, subtotal, savings, updateQty, removeFromCart } = useStore();
  return (
    <Sheet open={open} onClose={onClose} title="Your cart">
      {lines.length === 0 ? (
        <EmptyState icon={ShoppingBag} title="Your cart is empty" description="Add some products to get started." />
      ) : (
        <div className="flex h-full flex-col">
          <ul className="flex-1 divide-y divide-border">
            {lines.map(({ product: p, qty }) => (
              <li key={p.id} className="flex gap-3 py-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-muted"><Image src={p.image} alt={p.name} fill unoptimized sizes="64px" className="object-cover" /></div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.name}</p>
                  <p className="text-sm text-muted-foreground">{formatPrice(finalPrice(p))}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-7 w-7" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => updateQty(p.id, qty - 1)}><Minus className="h-3 w-3" /></Button>
                    <span className="w-6 text-center text-sm" aria-live="polite">{qty}</span>
                    <Button variant="outline" size="icon" className="h-7 w-7" aria-label="Increase quantity" onClick={() => updateQty(p.id, qty + 1)}><Plus className="h-3 w-3" /></Button>
                    <Button variant="ghost" size="icon" className="ml-auto h-7 w-7 text-destructive" aria-label="Remove item" onClick={() => removeFromCart(p.id)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="space-y-3 border-t border-border pt-4">
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span className="font-semibold">{formatPrice(subtotal - savings)}</span></div>
            <Link href="/checkout" onClick={onClose} className={buttonClass("default", "lg", "w-full")}>Checkout</Link>
          </div>
        </div>
      )}
    </Sheet>
  );
}
