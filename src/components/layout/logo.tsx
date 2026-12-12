import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground"><ShoppingBag className="h-5 w-5" /></span>
      <span className="text-lg">Lumina</span>
    </Link>
  );
}
