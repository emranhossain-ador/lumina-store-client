"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, FolderTree, LayoutDashboard, LogOut, Package } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { useStore } from "@/components/providers";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/items", label: "Items", icon: Package },
];

export function AdminSidebar({ collapsed = false, onNavigate }: { collapsed?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { setRole } = useStore();
  const item = "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors";
  return (
    <div className="flex h-full flex-col gap-6">
      <div className={cn("px-1", collapsed && "flex justify-center")}>{collapsed ? <Link href="/admin" aria-label="Dashboard" className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">L</Link> : <Logo />}</div>
      <nav aria-label="Admin" className="flex-1 space-y-1">
        {nav.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} onClick={onNavigate} title={label} className={cn(item, collapsed && "justify-center", pathname === href ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
            <Icon className="h-5 w-5 shrink-0" />{!collapsed && label}
          </Link>
        ))}
      </nav>
      <div className="space-y-1 border-t border-border pt-4">
        <Link href="/" onClick={onNavigate} title="Back to Store" className={cn(item, "text-muted-foreground hover:bg-muted hover:text-foreground", collapsed && "justify-center")}><ArrowLeft className="h-5 w-5 shrink-0" />{!collapsed && "Back to Store"}</Link>
        <button onClick={() => { setRole("customer"); toast.success("Logged out"); router.push("/login"); }} title="Logout" className={cn(item, "w-full text-destructive hover:bg-destructive/10", collapsed && "justify-center")}><LogOut className="h-5 w-5 shrink-0" />{!collapsed && "Logout"}</button>
      </div>
    </div>
  );
}
