import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-700",
  Processing: "bg-primary/10 text-primary",
  Shipped: "bg-violet-100 text-violet-700",
  Delivered: "bg-success/10 text-success",
  Cancelled: "bg-destructive/10 text-destructive",
  Paid: "bg-success/10 text-success",
  Unpaid: "bg-amber-100 text-amber-700",
  Refunded: "bg-muted text-muted-foreground",
  active: "bg-success/10 text-success",
  inactive: "bg-muted text-muted-foreground",
};
export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", styles[status] ?? styles.inactive)}>
      {status}
    </span>
  );
}
