import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Pagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (p: number) => void }) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1.5 pt-6">
      <Button variant="outline" size="icon" aria-label="Previous page" disabled={page === 1} onClick={() => onChange(page - 1)}><ChevronLeft className="h-4 w-4" /></Button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <Button key={n} variant={n === page ? "default" : "outline"} size="icon" aria-current={n === page ? "page" : undefined} onClick={() => onChange(n)}>{n}</Button>
      ))}
      <Button variant="outline" size="icon" aria-label="Next page" disabled={page === totalPages} onClick={() => onChange(page + 1)}><ChevronRight className="h-4 w-4" /></Button>
    </nav>
  );
}
