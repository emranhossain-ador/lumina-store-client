import Image from "next/image";
import { ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { finalPrice, formatPrice } from "@/lib/utils";
import { useStore } from "@/components/providers";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, categories } = useStore();
  const cat = categories.find((c) => c.id === product.categoryId)?.name;
  const out = product.stock === 0;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image src={product.image} alt={product.name} fill unoptimized sizes="(max-width:768px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        {product.discount > 0 && <span className="absolute left-3 top-3 rounded-full bg-destructive px-2.5 py-1 text-xs font-semibold text-white">-{product.discount}%</span>}
        {out && <span className="absolute inset-0 flex items-center justify-center bg-foreground/50 text-sm font-semibold text-white">Out of stock</span>}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        {cat && <span className="text-xs font-medium text-muted-foreground">{cat}</span>}
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug">{product.name}</h3>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />{product.rating.toFixed(1)}
        </div>
        <div className="mt-auto flex items-baseline gap-2">
          <span className="text-lg font-bold">{formatPrice(finalPrice(product))}</span>
          {product.discount > 0 && <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>}
        </div>
        <Button size="sm" disabled={out} onClick={() => addToCart(product.id)} className="w-full"><ShoppingCart className="h-4 w-4" />Add to Cart</Button>
      </div>
    </article>
  );
}
