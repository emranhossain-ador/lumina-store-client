"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Banknote, Check, CheckCircle2, CreditCard, ShoppingBag } from "lucide-react";
import { Button, buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/misc";
import { FormInput, FormTextarea } from "@/components/common/form-input";
import { EmptyState } from "@/components/common/empty-state";
import { useStore } from "@/components/providers";
import { customerProfile } from "@/data/mock";
import { cn, finalPrice, formatPrice } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().regex(/^[+\d][\d\s-]{6,}$/, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email"),
  address: z.string().min(8, "Enter your full address"),
  city: z.string().min(2, "City is required"),
  postal: z.string().min(3, "Postal code is required"),
  payment: z.enum(["cod", "card"]),
});
type Values = z.infer<typeof schema>;

const steps = ["Cart", "Shipping", "Payment", "Confirmation"];

export default function CheckoutPage() {
  const { lines, subtotal, savings, clearCart, hydrated } = useStore();
  const [orderId, setOrderId] = useState<string | null>(null);
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: customerProfile.name, email: customerProfile.email, phone: customerProfile.phone, payment: "cod" },
  });
  const payment = watch("payment");
  const shipping = subtotal - savings >= 100 || lines.length === 0 ? 0 : 8;
  const total = subtotal - savings + shipping;
  const step = orderId ? 3 : 1;

  const Progress = (
    <ol className="mb-8 flex items-center justify-between gap-2" aria-label="Checkout progress">
      {steps.map((s, i) => (
        <li key={s} className="flex flex-1 items-center gap-2 text-sm">
          <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold", i <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>{i < step ? <Check className="h-4 w-4" /> : i + 1}</span>
          <span className={cn("hidden sm:inline", i === step ? "font-semibold" : "text-muted-foreground")}>{s}</span>
          {i < steps.length - 1 && <span className="h-px flex-1 bg-border" />}
        </li>
      ))}
    </ol>
  );

  if (orderId) return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      {Progress}
      <Card className="p-10 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-success" />
        <h1 className="mt-4 text-2xl font-bold">Order placed!</h1>
        <p className="mt-2 text-muted-foreground">Thank you. Your order <span className="font-semibold text-foreground">{orderId}</span> is being processed.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/customer/orders" className={buttonClass("default")}>View orders</Link>
          <Link href="/items" className={buttonClass("outline")}>Continue shopping</Link>
        </div>
      </Card>
    </div>
  );

  if (hydrated && lines.length === 0) return (
    <div className="mx-auto max-w-2xl px-4 py-16"><EmptyState icon={ShoppingBag} title="Your cart is empty" description="Add items before checking out." action={<Link href="/items" className={buttonClass("default")}>Browse products</Link>} /></div>
  );

  const submit = () => {
    setOrderId(`ORD-${1000 + Math.floor(Math.random() * 9000)}`);
    clearCart();
    toast.success("Order placed successfully");
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Checkout</h1>
      {Progress}
      <form onSubmit={handleSubmit(submit)} noValidate className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Card className="space-y-4 p-6">
            <h2 className="text-lg font-semibold">Shipping information</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormInput label="Full name" error={errors.name?.message} {...register("name")} />
              <FormInput label="Phone" type="tel" error={errors.phone?.message} {...register("phone")} />
            </div>
            <FormInput label="Email" type="email" error={errors.email?.message} {...register("email")} />
            <FormTextarea label="Address" placeholder="Street address, apartment, suite…" error={errors.address?.message} {...register("address")} />
            <div className="grid gap-4 sm:grid-cols-2">
              <FormInput label="City" error={errors.city?.message} {...register("city")} />
              <FormInput label="Postal code" error={errors.postal?.message} {...register("postal")} />
            </div>
          </Card>
          <Card className="p-6">
            <h2 className="mb-4 text-lg font-semibold">Payment method</h2>
            <div role="radiogroup" aria-label="Payment method" className="grid gap-3 sm:grid-cols-2">
              {([["cod", "Cash on Delivery", "Pay when it arrives", Banknote], ["card", "Credit / Debit Card", "UI only, no real payment", CreditCard]] as const).map(([v, t, d, Icon]) => (
                <button type="button" key={v} role="radio" aria-checked={payment === v} onClick={() => setValue("payment", v)} className={cn("flex items-center gap-3 rounded-xl border p-4 text-left transition-colors", payment === v ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "hover:bg-muted")}>
                  <Icon className="h-6 w-6 text-primary" /><span><span className="block text-sm font-semibold">{t}</span><span className="text-xs text-muted-foreground">{d}</span></span>
                </button>
              ))}
            </div>
          </Card>
        </div>
        <Card className="h-fit space-y-4 p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold">Order summary</h2>
          <ul className="divide-y divide-border">
            {lines.map(({ product: p, qty }) => (
              <li key={p.id} className="flex items-center gap-3 py-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-muted"><Image src={p.image} alt={p.name} fill unoptimized sizes="56px" className="object-cover" /></div>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{p.name}</p><p className="text-xs text-muted-foreground">Qty {qty} × {formatPrice(finalPrice(p))}</p></div>
                <span className="text-sm font-semibold">{formatPrice(finalPrice(p) * qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Discount</dt><dd className="text-success">-{formatPrice(savings)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
            <div className="flex justify-between border-t border-border pt-3 text-base font-bold"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
          </dl>
          <Button type="submit" size="lg" className="w-full">Place Order</Button>
        </Card>
      </form>
    </div>
  );
}
