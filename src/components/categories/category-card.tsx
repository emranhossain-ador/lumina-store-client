import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/types";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link href={`/items?category=${category.id}`} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-soft">
      <Image src={category.image} alt="" fill unoptimized sizes="(max-width:768px) 50vw, 16vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
      <span className="absolute bottom-3 left-3 text-sm font-semibold text-white">{category.name}</span>
    </Link>
  );
}
