"use client";
import Image from "next/image";
import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { DollarSign, Package, ShoppingCart, Users } from "lucide-react";
import { Card } from "@/components/ui/misc";
import { FilterDropdown } from "@/components/common/filter-dropdown";
import { DataTable, type Column } from "@/components/common/data-table";
import { StatusBadge } from "@/components/common/status-badge";
import { PageHeader } from "@/components/admin/page-header";
import { useStore } from "@/components/providers";
import { activity, dashboardStats, mockOrders, revenueData } from "@/data/mock";
import { finalPrice, formatDate, formatPrice } from "@/lib/utils";
import type { Order } from "@/types";

type Range = keyof typeof revenueData;

export default function AdminDashboard() {
  const { products } = useStore();
  const [range, setRange] = useState<Range>("7d");
  const top = [...products].sort((a, b) => b.sold - a.sold).slice(0, 5);
  const stats = [
    { label: "Total Revenue", value: formatPrice(dashboardStats.revenue), icon: DollarSign },
    { label: "Total Orders", value: dashboardStats.orders.toLocaleString("en-US"), icon: ShoppingCart },
    { label: "Total Products", value: String(products.length), icon: Package },
    { label: "Total Customers", value: dashboardStats.customers.toLocaleString("en-US"), icon: Users },
  ];
  const columns: Column<Order>[] = [
    { key: "id", header: "Order", cell: (o) => <span className="font-medium">{o.id}</span> },
    { key: "c", header: "Customer", cell: (o) => o.customer },
    { key: "d", header: "Date", cell: (o) => formatDate(o.date) },
    { key: "t", header: "Total", cell: (o) => formatPrice(o.total) },
    { key: "s", header: "Status", cell: (o) => <StatusBadge status={o.status} /> },
  ];
  return (
    <>
      <PageHeader title="Dashboard" description="Overview of your store performance." action={
        <FilterDropdown label="Date range" value={range} onChange={(v) => setRange(v as Range)} className="sm:w-44" options={[{ label: "Last 7 days", value: "7d" }, { label: "Last 30 days", value: "30d" }, { label: "Last 12 months", value: "12m" }]} />
      } />
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map(({ label, value, icon: I }) => (
          <Card key={label} className="p-5"><div className="flex items-center justify-between"><p className="text-sm text-muted-foreground">{label}</p><div className="rounded-lg bg-primary/10 p-2 text-primary"><I className="h-4 w-4" /></div></div><p className="mt-3 text-2xl font-bold">{value}</p></Card>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <h2 className="mb-4 font-semibold">Revenue analytics</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData[range]}>
                <defs><linearGradient id="rev" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="rgb(37 99 235)" stopOpacity={0.3} /><stop offset="100%" stopColor="rgb(37 99 235)" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(226 232 240)" vertical={false} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} width={48} tickFormatter={(v: number) => `$${v / 1000}k`} />
                <Tooltip formatter={(v: number) => formatPrice(v)} />
                <Area type="monotone" dataKey="revenue" stroke="rgb(37 99 235)" strokeWidth={2} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="mb-4 font-semibold">Top-selling products</h2>
          <ul className="space-y-3">
            {top.map((p) => (
              <li key={p.id} className="flex items-center gap-3">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-muted"><Image src={p.image} alt={p.name} fill unoptimized sizes="44px" className="object-cover" /></div>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{p.name}</p><p className="text-xs text-muted-foreground">{p.sold} sold</p></div>
                <span className="text-sm font-semibold">{formatPrice(finalPrice(p))}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2"><h2 className="mb-3 font-semibold">Recent orders</h2><DataTable columns={columns} rows={mockOrders.slice(0, 5)} rowKey={(o) => o.id} /></div>
        <Card className="p-5">
          <h2 className="mb-4 font-semibold">Recent activity</h2>
          <ul className="space-y-4">
            {activity.map((a) => <li key={a.text} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" /><div><p className="text-sm">{a.text}</p><p className="text-xs text-muted-foreground">{a.time}</p></div></li>)}
          </ul>
        </Card>
      </div>
    </>
  );
}
