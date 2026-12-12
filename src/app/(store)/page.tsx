"use client";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ArrowRight, Headphones, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { CategoryCard } from "@/components/categories/category-card";
import { ProductGrid } from "@/components/products/product-grid";
import { Input } from "@/components/ui/input";
import { Button, buttonClass } from "@/components/ui/button";
import { useStore } from "@/components/providers";
import { img } from "@/lib/utils";

const Section = ({ title, href, children }: { title: string; href?: string; children: React.ReactNode }) => (
  <section className="mx-auto max-w-7xl px-4 pt-14">
    <div className="mb-6 flex items-end justify-between">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      {href && <Link href={href} className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">View all <ArrowRight className="h-4 w-4" /></Link>}
    </div>
    {children}
  </section>
);

const newsletter = z.object({ email: z.string().email("Enter a valid email address") });

export default function HomePage() {
  const { products, categories } = useStore();
  const active = products.filter((p) => p.status === "active");
  const featured = [...active].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const latest = [...active].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4);
  const best = [...active].sort((a, b) => b.sold - a.sold).slice(0, 4);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<{ email: string }>({ resolver: zodResolver(newsletter) });

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-blue-800 text-primary-foreground">
          <div className="grid items-center gap-8 p-8 md:grid-cols-2 md:p-14">
            <div className="space-y-5">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium">New season · Up to 25% off</span>
              <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">Everyday essentials, beautifully made.</h1>
              <p className="max-w-md text-primary-foreground/80">Discover a curated collection of electronics, fashion and home goods, shipped to your door in days.</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/items" className={buttonClass("secondary", "lg", "bg-white text-primary hover:bg-white/90")}>Shop now</Link>
                <Link href="/items?sort=latest" className={buttonClass("ghost", "lg", "text-white hover:bg-white/10")}>New arrivals</Link>
              </div>
            </div>
            <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl md:block">
              <Image src={img("hero-banner", 900, 700)} alt="Featured products" fill unoptimized priority sizes="50vw" className="object-cover" />
            </div>
          </div>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[[Truck, "Free shipping", "On orders over $100"], [RotateCcw, "Easy returns", "30-day guarantee"], [ShieldCheck, "Secure checkout", "Protected payments"], [Headphones, "24/7 support", "We're here to help"]].map(([I, t, d]) => {
            const Icon = I as typeof Truck;
            return <li key={t as string} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4"><Icon className="h-6 w-6 text-primary" /><div><p className="text-sm font-semibold">{t as string}</p><p className="text-xs text-muted-foreground">{d as string}</p></div></li>;
          })}
        </ul>
      </section>

      <Section title="Shop by category">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.filter((c) => c.status === "active").map((c) => <CategoryCard key={c.id} category={c} />)}
        </div>
      </Section>
      <Section title="Featured products" href="/items"><ProductGrid products={featured} /></Section>
      <Section title="Latest products" href="/items?sort=latest"><ProductGrid products={latest} /></Section>

      <section className="mx-auto max-w-7xl px-4 pt-14">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-foreground p-8 text-white md:flex-row md:items-center md:p-12">
          <div><p className="text-sm font-medium text-blue-300">Limited-time offer</p><h2 className="mt-1 text-3xl font-bold">Extra 20% off Fashion</h2><p className="mt-2 text-white/70">Refresh your wardrobe with our season-end deals.</p></div>
          <Link href="/items?category=c2" className={buttonClass("default", "lg")}>Grab the deal</Link>
        </div>
      </section>

      <Section title="Best sellers" href="/items"><ProductGrid products={best} /></Section>

      <section className="mx-auto max-w-7xl px-4 pt-14">
        <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-soft md:p-12">
          <h2 className="text-2xl font-bold">Join our newsletter</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">Get 10% off your first order plus early access to new drops.</p>
          <form onSubmit={handleSubmit(() => { toast.success("Thanks for subscribing!"); reset(); })} className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row" noValidate>
            <div className="flex-1 text-left">
              <Input type="email" placeholder="you@example.com" aria-label="Email" aria-invalid={!!errors.email} {...register("email")} />
              {errors.email && <p role="alert" className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
            </div>
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </section>
    </>
  );
}
