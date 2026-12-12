"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FolderTree, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DataTable, type Column } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { SearchInput } from "@/components/common/search-input";
import { EmptyState } from "@/components/common/empty-state";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { Pagination } from "@/components/common/pagination";
import { PageHeader } from "@/components/admin/page-header";
import { CategoryDialog } from "@/components/admin/category-dialog";
import { useStore } from "@/components/providers";
import type { Category } from "@/types";

const SIZE = 6;

export default function AdminCategoriesPage() {
  const { categories, products, deleteCategory } = useStore();
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Category | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleting, setDeleting] = useState<Category | null>(null);
  useEffect(() => setPage(1), [q]);

  const rows = categories.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));
  const pages = Math.max(1, Math.ceil(rows.length / SIZE));
  const count = (id: string) => products.filter((p) => p.categoryId === id).length;
  const openForm = (c: Category | null) => { setEditing(c); setFormOpen(true); };

  const columns: Column<Category>[] = [
    { key: "img", header: "Image", cell: (c) => <div className="relative h-11 w-11 overflow-hidden rounded-lg bg-muted"><Image src={c.image} alt={c.name} fill unoptimized sizes="44px" className="object-cover" /></div> },
    { key: "name", header: "Name", cell: (c) => <span className="font-medium">{c.name}</span> },
    { key: "slug", header: "Slug", cell: (c) => <code className="text-xs text-muted-foreground">{c.slug}</code> },
    { key: "n", header: "Products", cell: (c) => count(c.id) },
    { key: "s", header: "Status", cell: (c) => <StatusBadge status={c.status} /> },
    { key: "a", header: "Actions", className: "text-right", cell: (c) => (
      <div className="flex justify-end gap-1">
        <Button variant="ghost" size="icon" aria-label={`Edit ${c.name}`} onClick={() => openForm(c)}><Pencil className="h-4 w-4" /></Button>
        <Button variant="ghost" size="icon" className="text-destructive" aria-label={`Delete ${c.name}`} onClick={() => setDeleting(c)}><Trash2 className="h-4 w-4" /></Button>
      </div>) },
  ];
  return (
    <>
      <PageHeader title="Categories" description="Organize your catalog into browsable groups." action={<Button onClick={() => openForm(null)}><Plus className="h-4 w-4" />Add Category</Button>} />
      <SearchInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search categories…" className="mb-4 max-w-sm" />
      {rows.length === 0 ? (
        <EmptyState icon={FolderTree} title="No categories found" description="Create a category or adjust your search." action={<Button onClick={() => openForm(null)}>Add Category</Button>} />
      ) : (
        <><DataTable columns={columns} rows={rows.slice((page - 1) * SIZE, page * SIZE)} rowKey={(c) => c.id} /><Pagination page={page} totalPages={pages} onChange={setPage} /></>
      )}
      <CategoryDialog open={formOpen} onClose={() => setFormOpen(false)} category={editing} />
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} title="Delete category?" description={`“${deleting?.name}” will be permanently removed.`}
        onConfirm={() => { if (deleting && count(deleting.id) > 0) return toast.error("Move or delete this category's products first"); if (deleting) { deleteCategory(deleting.id); toast.success("Category deleted"); } }} />
    </>
  );
}
