"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, LogOut, Menu, ShoppingCart, User } from "lucide-react";
import { Logo } from "./logo";
import { SearchInput } from "@/components/common/search-input";
import { RoleSwitcher } from "@/components/common/role-switcher";
import { CartSheet } from "@/components/customer/cart-sheet";
import { Button, buttonClass } from "@/components/ui/button";
import { useStore } from "@/components/providers";
import { authClient, useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function CustomerNavbar() {
  const { cartCount, hydrated, role, setRole } = useStore();
  const { data: session, isPending } = useSession();
  const [cartOpen, setCartOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const user = session?.user;
  const loggedIn = !!user;
  const isAdmin = loggedIn && (user?.role === "admin" || role === "admin");
  const account = isAdmin
    ? { href: "/admin", label: "Dashboard", icon: LayoutDashboard }
    : { href: "/customer/profile", label: "Profile", icon: User };
  const links = [
    { href: "/", label: "Home" }, { href: "/items", label: "All Items" },
    { href: "/customer/orders", label: "My Orders" }, { href: "/customer/profile", label: "Profile" },
    ...(role === "admin" ? [{ href: "/admin", label: "Admin" }] : []),
  ];
  const search = (e: React.FormEvent) => { e.preventDefault(); setMenu(false); router.push(`/items?q=${encodeURIComponent(q)}`); };
  const logout = async () => {
    await authClient.signOut();
    setRole("customer");
    setMenu(false);
    toast.success("Logged out");
    router.push("/login");
    router.refresh();
  };
  const AccountIcon = account.icon;
  const authArea = isPending ? (
    <span aria-hidden className="hidden h-10 w-44 sm:block" />
  ) : loggedIn ? (
    <>
      <Link href={account.href} className={buttonClass("default", "default", "hidden sm:inline-flex")}>{account.label}</Link>
      <Link href={account.href} aria-label={account.label} className={buttonClass("ghost", "icon", "sm:hidden")}><AccountIcon className="h-5 w-5" /></Link>
      <Button variant="ghost" size="icon" aria-label="Log out" onClick={logout}><LogOut className="h-5 w-5" /></Button>
    </>
  ) : (
    <>
      <Link href="/login" className={buttonClass("ghost", "default", "hidden sm:inline-flex")}>Login</Link>
      <Link href="/register" className={buttonClass("default", "default", "hidden sm:inline-flex")}>Register</Link>
      <Link href="/customer/profile" aria-label="Profile" className={buttonClass("ghost", "icon", "sm:hidden")}><User className="h-5 w-5" /></Link>
    </>
  );
  const searchBox = (
    <form onSubmit={search} role="search"><SearchInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" /></form>
  );
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Toggle menu" onClick={() => setMenu((m) => !m)}><Menu className="h-5 w-5" /></Button>
        <Logo />
        <nav aria-label="Main" className="ml-6 hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={cn("rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted", pathname === l.href ? "text-primary" : "text-muted-foreground")}>{l.label}</Link>
          ))}
        </nav>
        <div className="mx-auto hidden w-full max-w-sm md:block">{searchBox}</div>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <RoleSwitcher className="hidden xl:inline-flex" />
          <Button variant="ghost" size="icon" className="relative" aria-label={`Cart, ${cartCount} items`} onClick={() => setCartOpen(true)}>
            <ShoppingCart className="h-5 w-5" />
            {hydrated && cartCount > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">{cartCount}</span>}
          </Button>
          {authArea}
        </div>
      </div>
      {menu && (
        <div className="space-y-3 border-t border-border bg-card p-4 lg:hidden">
          <div className="md:hidden">{searchBox}</div>
          <nav aria-label="Mobile" className="grid gap-1">
            {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setMenu(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted">{l.label}</Link>)}
          </nav>
          {!isPending && (
            loggedIn ? (
              <div className="flex gap-2 sm:hidden">
                <Link href={account.href} onClick={() => setMenu(false)} className={buttonClass("default", "default", "flex-1")}>{account.label}</Link>
                <Button variant="outline" className="flex-1" onClick={logout}>Log out</Button>
              </div>
            ) : (
              <div className="flex gap-2 sm:hidden">
                <Link href="/login" className={buttonClass("outline", "default", "flex-1")}>Login</Link>
                <Link href="/register" className={buttonClass("default", "default", "flex-1")}>Register</Link>
              </div>
            )
          )}
          <RoleSwitcher />
        </div>
      )}
      <CartSheet open={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}
