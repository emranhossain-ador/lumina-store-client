"use client";
import Link from "next/link";
import { useState } from "react";
import { ShieldAlert } from "lucide-react";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AdminHeader } from "@/components/admin/admin-header";
import { Sheet } from "@/components/ui/dialog";
import { Button, buttonClass } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";
import { useStore } from "@/components/providers";
import { cn } from "@/lib/utils";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { role, setRole, hydrated } = useStore();
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);

  if (!hydrated) return <div className="min-h-screen" />;
  if (role !== "admin") return (
    <div className="mx-auto flex min-h-screen max-w-lg items-center px-4">
      <EmptyState icon={ShieldAlert} title="Admin access only" description="This is a demo: switch to the Admin role to open the dashboard."
        action={<div className="flex gap-2"><Button onClick={() => setRole("admin")}>Switch to Admin</Button><Link href="/" className={buttonClass("outline")}>Back to Store</Link></div>} />
    </div>
  );
  return (
    <div className="min-h-screen">
      <aside className={cn("fixed inset-y-0 left-0 z-20 hidden border-r border-border bg-card p-4 transition-all lg:block", collapsed ? "w-20" : "w-64")}>
        <AdminSidebar collapsed={collapsed} />
      </aside>
      <Sheet open={drawer} onClose={() => setDrawer(false)} title="Menu" side="left"><AdminSidebar onNavigate={() => setDrawer(false)} /></Sheet>
      <div className={cn("transition-all", collapsed ? "lg:pl-20" : "lg:pl-64")}>
        <AdminHeader collapsed={collapsed} onToggleCollapse={() => setCollapsed((c) => !c)} onOpenDrawer={() => setDrawer(true)} />
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
