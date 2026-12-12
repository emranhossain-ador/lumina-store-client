"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Bell, ChevronDown, Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { SearchInput } from "@/components/common/search-input";
import { RoleSwitcher } from "@/components/common/role-switcher";
import { Dropdown } from "@/components/ui/dropdown";
import { Button } from "@/components/ui/button";
import { useStore } from "@/components/providers";
import { activity } from "@/data/mock";

export function AdminHeader({ collapsed, onToggleCollapse, onOpenDrawer }: { collapsed: boolean; onToggleCollapse: () => void; onOpenDrawer: () => void }) {
  const router = useRouter();
  const { setRole } = useStore();
  const [q, setQ] = useState("");
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-card/90 px-4 backdrop-blur">
      <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu" onClick={onOpenDrawer}><Menu className="h-5 w-5" /></Button>
      <Button variant="ghost" size="icon" className="hidden lg:inline-flex" aria-label="Toggle sidebar" onClick={onToggleCollapse}>{collapsed ? <PanelLeftOpen className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}</Button>
      <form role="search" className="hidden w-full max-w-sm sm:block" onSubmit={(e) => { e.preventDefault(); router.push(`/admin/items?q=${encodeURIComponent(q)}`); }}>
        <SearchInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search items…" />
      </form>
      <div className="ml-auto flex items-center gap-2">
        <RoleSwitcher className="hidden md:inline-flex" />
        <Dropdown label="Notifications" trigger={<span className="relative flex h-10 w-10 items-center justify-center rounded-lg hover:bg-muted"><Bell className="h-5 w-5" /><span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-destructive" /></span>}>
          {() => (
            <div className="w-72">
              <p className="px-3 py-2 text-sm font-semibold">Notifications</p>
              <ul>{activity.slice(0, 3).map((a) => <li key={a.text} className="rounded-lg px-3 py-2 text-sm hover:bg-muted"><p>{a.text}</p><p className="text-xs text-muted-foreground">{a.time}</p></li>)}</ul>
            </div>
          )}
        </Dropdown>
        <Dropdown label="Admin menu" trigger={<span className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-muted"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">AD</span><span className="hidden text-left text-sm sm:block"><span className="block font-medium leading-tight">Admin</span><span className="block text-xs text-muted-foreground">admin@lumina.com</span></span><ChevronDown className="hidden h-4 w-4 sm:block" /></span>}>
          {(close) => (
            <>
              <Link href="/" onClick={close} className="block rounded-lg px-3 py-2 text-sm hover:bg-muted">Back to Store</Link>
              <Link href="/customer/profile" onClick={close} className="block rounded-lg px-3 py-2 text-sm hover:bg-muted">My profile</Link>
              <button onClick={() => { close(); setRole("customer"); toast.success("Logged out"); router.push("/login"); }} className="block w-full rounded-lg px-3 py-2 text-left text-sm text-destructive hover:bg-destructive/10">Logout</button>
            </>
          )}
        </Dropdown>
      </div>
    </header>
  );
}
