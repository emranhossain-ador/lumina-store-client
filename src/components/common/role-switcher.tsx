"use client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useStore } from "@/components/providers";
import { cn } from "@/lib/utils";
import type { Role } from "@/types";

export function RoleSwitcher({ className }: { className?: string }) {
  const { role, setRole } = useStore();
  const router = useRouter();
  const go = (r: Role) => { setRole(r); toast.success(`Demo role: ${r}`); router.push(r === "admin" ? "/admin" : "/"); };
  return (
    <div role="group" aria-label="Demo role switcher" className={cn("inline-flex rounded-lg bg-muted p-0.5 text-xs font-medium", className)}>
      {(["customer", "admin"] as Role[]).map((r) => (
        <button key={r} onClick={() => go(r)} aria-pressed={role === r} className={cn("rounded-md px-3 py-1.5 capitalize transition-colors", role === r ? "bg-card shadow-sm" : "text-muted-foreground hover:text-foreground")}>{r}</button>
      ))}
    </div>
  );
}
