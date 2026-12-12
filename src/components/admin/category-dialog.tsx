"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FormInput, FormSelect } from "@/components/common/form-input";
import { ImageUpload } from "@/components/common/image-upload";
import { useStore } from "@/components/providers";
import { img, slugify } from "@/lib/utils";
import type { Category } from "@/types";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  slug: z.string().min(2, "Slug is required").regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers and hyphens only"),
  status: z.enum(["active", "inactive"]),
});
type Values = z.infer<typeof schema>;
const empty: Values = { name: "", slug: "", status: "active" };

export function CategoryDialog({ open, onClose, category }: { open: boolean; onClose: () => void; category: Category | null }) {
  const { saveCategory } = useStore();
  const [image, setImage] = useState("");
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: empty });

  useEffect(() => {
    if (!open) return;
    reset(category ? { name: category.name, slug: category.slug, status: category.status } : empty);
    setImage(category?.image ?? "");
  }, [open, category, reset]);

  const submit = (v: Values) => {
    saveCategory({ id: category?.id ?? `c${Date.now()}`, ...v, image: image || img(`cat-${v.slug}`) });
    toast.success(category ? "Category updated" : "Category created");
    onClose();
  };
  return (
    <Dialog open={open} onClose={onClose} title={category ? "Edit category" : "Add category"} description="Categories group products in your storefront.">
      <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
        <FormInput label="Name" error={errors.name?.message} {...register("name", { onChange: (e) => !category && setValue("slug", slugify(e.target.value)) })} />
        <FormInput label="Slug" error={errors.slug?.message} {...register("slug")} />
        <FormSelect label="Status" {...register("status")}><option value="active">Active</option><option value="inactive">Inactive</option></FormSelect>
        <ImageUpload value={image} onChange={setImage} label="Category image" />
        <div className="flex justify-end gap-2 pt-2"><Button variant="outline" onClick={onClose}>Cancel</Button><Button type="submit">{category ? "Save changes" : "Create category"}</Button></div>
      </form>
    </Dialog>
  );
}
