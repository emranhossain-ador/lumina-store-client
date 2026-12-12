"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FormInput, FormSelect, FormTextarea } from "@/components/common/form-input";
import { ImageUpload } from "@/components/common/image-upload";
import { useStore } from "@/components/providers";
import { img } from "@/lib/utils";
import type { Product } from "@/types";

const num = (msg: string) => ({ invalid_type_error: msg, required_error: msg });
const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  categoryId: z.string().min(1, "Select a category"),
  price: z.number(num("Enter a price")).positive("Price must be greater than 0"),
  discount: z.number(num("Enter 0 for no discount")).min(0, "Min 0").max(90, "Max 90"),
  stock: z.number(num("Enter stock")).int("Whole numbers only").min(0, "Min 0"),
  status: z.enum(["active", "inactive"]),
  description: z.string().min(10, "Add a short description (10+ characters)"),
});
type Values = z.infer<typeof schema>;
const empty: Values = { name: "", categoryId: "", price: 0, discount: 0, stock: 0, status: "active", description: "" };

export function ProductDialog({ open, onClose, product }: { open: boolean; onClose: () => void; product: Product | null }) {
  const { saveProduct, categories } = useStore();
  const [image, setImage] = useState("");
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: empty });

  useEffect(() => {
    if (!open) return;
    reset(product ? { name: product.name, categoryId: product.categoryId, price: product.price, discount: product.discount, stock: product.stock, status: product.status, description: product.description } : empty);
    setImage(product?.image ?? "");
  }, [open, product, reset]);

  const submit = (v: Values) => {
    const id = product?.id ?? `p${Date.now()}`;
    saveProduct({
      rating: 4.5, sold: 0, createdAt: new Date().toISOString().slice(0, 10), ...product, ...v, id, image: image || img(`product-${id}`),
    });
    toast.success(product ? "Item updated" : "Item created");
    onClose();
  };
  return (
    <Dialog open={open} onClose={onClose} title={product ? "Edit item" : "Add new item"} description="Fill in the product details below." className="max-w-xl">
      <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
        <FormInput label="Product name" error={errors.name?.message} {...register("name")} />
        <div className="grid gap-4 sm:grid-cols-2">
          <FormSelect label="Category" error={errors.categoryId?.message} {...register("categoryId")}>
            <option value="">Select…</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </FormSelect>
          <FormSelect label="Status" {...register("status")}><option value="active">Active</option><option value="inactive">Inactive</option></FormSelect>
          <FormInput label="Price ($)" type="number" step="0.01" error={errors.price?.message} {...register("price", { valueAsNumber: true })} />
          <FormInput label="Discount (%)" type="number" error={errors.discount?.message} {...register("discount", { valueAsNumber: true })} />
          <FormInput label="Stock quantity" type="number" error={errors.stock?.message} {...register("stock", { valueAsNumber: true })} />
        </div>
        <FormTextarea label="Description" error={errors.description?.message} {...register("description")} />
        <ImageUpload value={image} onChange={setImage} label="Product image" />
        <div className="flex justify-end gap-2 pt-2"><Button variant="outline" onClick={onClose}>Cancel</Button><Button type="submit">{product ? "Save changes" : "Create item"}</Button></div>
      </form>
    </Dialog>
  );
}
