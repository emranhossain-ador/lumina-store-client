"use client";
import { ProductCard } from "./product-card";
import { Skeleton } from "@/components/ui/misc";
import { useStore } from "@/components/providers";
import type { Product } from "@/types";

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <Skeleton className="aspect-square rounded-none" />
      <div className="space-y-2 p-4"><Skeleton className="h-3 w-1/3" /><Skeleton className="h-4 w-full" /><Skeleton className="h-5 w-1/2" /><Skeleton className="h-8 w-full" /></div>
    </div>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  const { hydrated } = useStore();
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {hydrated ? products.map((p) => <ProductCard key={p.id} product={p} />) : Array.from({ length: 4 }, (_, i) => <ProductCardSkeleton key={i} />)}
    </div>
  );
}
