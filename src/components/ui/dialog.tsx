"use client";
import { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props { open: boolean; onClose: () => void; title: string; description?: string; children: React.ReactNode; className?: string }

function useEscape(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, [open, onClose]);
}

const Header = ({ title, description, onClose }: Pick<Props, "title" | "description" | "onClose">) => (
  <div className="mb-4 flex items-start justify-between gap-4">
    <div>
      <h2 className="text-lg font-semibold">{title}</h2>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
    </div>
    <button onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 hover:bg-muted"><X className="h-4 w-4" /></button>
  </div>
);

export function Dialog({ open, onClose, title, description, children, className }: Props) {
  useEscape(open, onClose);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label={title} className={cn("relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-card p-6 shadow-xl", className)}>
        <Header title={title} description={description} onClose={onClose} />
        {children}
      </div>
    </div>
  );
}

export function Sheet({ open, onClose, title, side = "right", children, className }: Omit<Props, "description"> & { side?: "left" | "right" }) {
  useEscape(open, onClose);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-foreground/40" onClick={onClose} />
      <aside role="dialog" aria-modal="true" aria-label={title} className={cn("absolute top-0 flex h-full w-[88%] max-w-sm flex-col bg-card p-5 shadow-xl", side === "right" ? "right-0" : "left-0", className)}>
        <Header title={title} onClose={onClose} />
        <div className="flex-1 overflow-y-auto">{children}</div>
      </aside>
    </div>
  );
}
