"use client";
import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Package, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DataTable, type Column } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { SearchInput } from "@/components/common/search-input";
import { FilterDropdown } from "@/components/common/filter-dropdown";
import { EmptyState } from "@/components/common/empty-state";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { Pagination } from "@/components/common/pagination";
import { PageHeader } from "@/components/admin/page-header";
import { ProductDialog } from "@/components/admin/product-dialog";
import { useStore } from "@/components/providers";
import { cn, finalPrice, formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

const SIZE = 8;

function AdminItems() {
  const params = useSearchParams();
  const { products, categories, deleteProduct } = useStore();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [cat, setCat] = useState("all");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Product | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleting, setDeleting] = useState<Product | null>(null);
  useEffect(() => setQ(params.get("q") ?? ""), [params]);
  useEffect(() => setPage(1), [q, cat, status]);

  const rows = products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) && (cat === "all" || p.categoryId === cat) && (status === "all" || p.status === status));
  const pages = Math.max(1, Math.ceil(rows.length / SIZE));
  const openForm = (p: Product | null) => { setEditing(p); setFormOpen(true); };

  const columns: Column<Product>[] = [
    { key: "img", header: "Item", cell: (p) => (
      <div className="flex items-center gap-3">
        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-muted"><Image src={p.image} alt={p.name} fill unoptimized sizes="44px" className="object-cover" /></div>
        <span className="max-w-[220px] truncate font-medium">{p.name}</span>
      </div>) },
    { key: "cat", header: "Category", cell: (p) => categories.find((c) => c.id === p.categoryId)?.name ?? "-" },
    { key: "price", header: "Price", cell: (p) => <span>{formatPrice(finalPrice(p))}{p.discount > 0 && <span className="ml-1 text-xs text-muted-foreground line-through">{formatPrice(p.price)}</span>}</span> },
    { key: "stock", header: "Stock", cell: (p) => <span className={cn(p.stock === 0 && "font-semibold text-destructive")}>{p.stock}</span> },
    { key: "s", header: "Status", cell: (p) => <StatusBadge status={p.status} /> },
    { key: "a", header: "Actions", className: "text-right", cell: (p) => (
      <div className="flex justify-end gap-1">
        <Button variant="ghost" size="icon" aria-label={`Edit ${p.name}`} onClick={() => openForm(p)}><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="icon" className="text-destructive" aria-label={`Delete ${p.name}`} onClick={() => setDeleting(p)}><Trash2 className="h-4 w-4" /></Button>
      </div>) },
  ];
  return (
    <>
      <PageHeader title="Items" description="Manage your products, pricing and stock." action={<Button onClick={() => openForm(null)}><Plus className="h-4 w-4" />Add New Item</Button>} />
      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <SearchInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" />
        <FilterDropdown label="Category" value={cat} onChange={setCat} options={[{ label: "All categories", value: "all" }, ...categories.map((c) => ({ label: c.name, value: c.id }))]} />
        <FilterDropdown label="Status" value={status} onChange={setStatus} options={[{ label: "All statuses", value: "all" }, { label: "Active", value: "active" }, { label: "Inactive", value: "inactive" }]} />
      </div>
      {rows.length === 0 ? (
        <EmptyState icon={Package} title="No items found" description="Try changing your filters or add a new item." action={<Button onClick={() => openForm(null)}>Add New Item</Button>} />
      ) : (
        <><DataTable columns={columns} rows={rows.slice((page - 1) * SIZE, page * SIZE)} rowKey={(p) => p.id} /><Pagination page={page} totalPages={pages} onChange={setPage} /></>
      )}
      <ProductDialog open={formOpen} onClose={() => setFormOpen(false)} product={editing} />
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} title="Delete item?" description={`“${deleting?.name}” will be permanently removed.`}
        onConfirm={() => { if (deleting) { deleteProduct(deleting.id); toast.success("Item deleted"); } }} />
    </>
  );
}

export default function AdminItemsPage() {
  return <Suspense fallback={null}><AdminItems /></Suspense>;
}
