"use client";
import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronRight, SearchX } from "lucide-react";
import { ProductGrid } from "@/components/products/product-grid";
import { SearchInput } from "@/components/common/search-input";
import { FilterDropdown } from "@/components/common/filter-dropdown";
import { Pagination } from "@/components/common/pagination";
import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { useStore } from "@/components/providers";
import { finalPrice } from "@/lib/utils";

const PAGE_SIZE = 8;
const MAX = 300;

function Items() {
  const params = useSearchParams();
  const { products, categories } = useStore();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [cat, setCat] = useState(params.get("category") ?? "all");
  const [sort, setSort] = useState(params.get("sort") ?? "latest");
  const [max, setMax] = useState(MAX);
  const [page, setPage] = useState(1);

  useEffect(() => { setQ(params.get("q") ?? ""); setCat(params.get("category") ?? "all"); setSort(params.get("sort") ?? "latest"); setPage(1); }, [params]);
  useEffect(() => setPage(1), [q, cat, sort, max]);

  const filtered = useMemo(() => {
    const list = products.filter((p) => p.status === "active"
      && p.name.toLowerCase().includes(q.toLowerCase())
      && (cat === "all" || p.categoryId === cat)
      && finalPrice(p) <= max);
    return list.sort((a, b) => sort === "price-asc" ? finalPrice(a) - finalPrice(b) : sort === "price-desc" ? finalPrice(b) - finalPrice(a) : b.createdAt.localeCompare(a.createdAt));
  }, [products, q, cat, sort, max]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const reset = () => { setQ(""); setCat("all"); setMax(MAX); setSort("latest"); };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary">Home</Link><ChevronRight className="h-4 w-4" /><span className="text-foreground">All Items</span>
      </nav>
      <h1 className="text-3xl font-bold tracking-tight">All Items</h1>
      <p className="mt-1 text-sm text-muted-foreground">{filtered.length} products found</p>

      <div className="mt-6 grid gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft md:grid-cols-2 lg:grid-cols-4">
        <SearchInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" />
        <FilterDropdown label="Category" value={cat} onChange={setCat} options={[{ label: "All categories", value: "all" }, ...categories.map((c) => ({ label: c.name, value: c.id }))]} />
        <FilterDropdown label="Sort by" value={sort} onChange={setSort} options={[{ label: "Latest", value: "latest" }, { label: "Price: Low to High", value: "price-asc" }, { label: "Price: High to Low", value: "price-desc" }]} />
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          Max price: <span className="font-semibold text-foreground">${max}</span>
          <input type="range" min={10} max={MAX} step={10} value={max} onChange={(e) => setMax(Number(e.target.value))} className="accent-primary" aria-label="Maximum price" />
        </label>
      </div>

      <div className="mt-8">
        {filtered.length === 0 ? (
          <EmptyState icon={SearchX} title="No products match your filters" description="Try a different search or clear the filters." action={<Button onClick={reset}>Clear filters</Button>} />
        ) : (
          <>
            <ProductGrid products={pageItems} />
            <Pagination page={page} totalPages={totalPages} onChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
          </>
        )}
      </div>
    </div>
  );
}

export default function ItemsPage() {
  return <Suspense fallback={<div className="p-10 text-center text-muted-foreground">Loading…</div>}><Items /></Suspense>;
}
