"use client";
import { useState } from "react";
import { CheckCircle2, Clock, Package, Truck } from "lucide-react";
import { Card } from "@/components/ui/misc";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { DataTable, type Column } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { mockOrders } from "@/data/mock";
import { formatDate, formatPrice } from "@/lib/utils";
import type { Order } from "@/types";

export default function OrdersPage() {
  const [selected, setSelected] = useState<Order | null>(null);
  const count = (s: Order["status"]) => mockOrders.filter((o) => o.status === s).length;
  const stats = [
    { label: "Total orders", value: mockOrders.length, icon: Package },
    { label: "In progress", value: count("Pending") + count("Processing"), icon: Clock },
    { label: "Shipped", value: count("Shipped"), icon: Truck },
    { label: "Delivered", value: count("Delivered"), icon: CheckCircle2 },
  ];
  const columns: Column<Order>[] = [
    { key: "id", header: "Order ID", cell: (o) => <span className="font-medium">{o.id}</span> },
    { key: "date", header: "Date", cell: (o) => formatDate(o.date) },
    { key: "total", header: "Total", cell: (o) => formatPrice(o.total) },
    { key: "pay", header: "Payment", cell: (o) => <StatusBadge status={o.payment} /> },
    { key: "status", header: "Status", cell: (o) => <StatusBadge status={o.status} /> },
    { key: "act", header: "", className: "text-right", cell: (o) => <Button variant="outline" size="sm" onClick={() => setSelected(o)}>View Details</Button> },
  ];
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight">My Orders</h1>
      <p className="mt-1 text-sm text-muted-foreground">Track and review all of your purchases.</p>
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, icon: I }) => (
          <Card key={label} className="flex items-center gap-3 p-4"><div className="rounded-xl bg-primary/10 p-2.5 text-primary"><I className="h-5 w-5" /></div><div><p className="text-2xl font-bold">{value}</p><p className="text-xs text-muted-foreground">{label}</p></div></Card>
        ))}
      </div>
      <div className="mt-8 hidden md:block"><DataTable columns={columns} rows={mockOrders} rowKey={(o) => o.id} /></div>
      <ul className="mt-8 space-y-3 md:hidden">
        {mockOrders.map((o) => (
          <li key={o.id}><Card className="space-y-3 p-4">
            <div className="flex items-center justify-between"><span className="font-semibold">{o.id}</span><StatusBadge status={o.status} /></div>
            <div className="flex items-center justify-between text-sm text-muted-foreground"><span>{formatDate(o.date)}</span><StatusBadge status={o.payment} /></div>
            <div className="flex items-center justify-between"><span className="font-bold">{formatPrice(o.total)}</span><Button variant="outline" size="sm" onClick={() => setSelected(o)}>View Details</Button></div>
          </Card></li>
        ))}
      </ul>
      <Dialog open={!!selected} onClose={() => setSelected(null)} title={selected ? `Order ${selected.id}` : ""} description={selected ? formatDate(selected.date) : ""}>
        {selected && (
          <div className="space-y-4">
            <ul className="divide-y divide-border text-sm">
              {selected.items.map((i) => <li key={i.name} className="flex justify-between py-2"><span>{i.name} × {i.qty}</span><span>{formatPrice(i.price * i.qty)}</span></li>)}
            </ul>
            <div className="flex items-center justify-between border-t border-border pt-3 font-bold"><span>Total</span><span>{formatPrice(selected.total)}</span></div>
            <div className="flex gap-2"><StatusBadge status={selected.status} /><StatusBadge status={selected.payment} /></div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
