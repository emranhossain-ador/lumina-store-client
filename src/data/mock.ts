import type { Category, Order, Product } from "@/types";
import { img } from "@/lib/utils";

export const seedCategories: Category[] = [
  ["c1", "Electronics"], ["c2", "Fashion"], ["c3", "Home & Living"],
  ["c4", "Beauty"], ["c5", "Sports"], ["c6", "Books"],
].map(([id, name]) => ({
  id, name, slug: name.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, ""),
  image: img(`cat-${id}`), status: "active" as const,
}));

const P = (n: number, name: string, categoryId: string, price: number, discount: number, stock: number, rating: number, sold: number): Product => ({
  id: `p${n}`, name, categoryId, price, discount, stock, rating, sold, image: img(`product-${n}`),
  status: stock > 0 ? "active" : "inactive",
  description: `${name}: thoughtfully designed, built to last and backed by a 30-day return policy.`,
  createdAt: `2026-${String(11 - Math.floor(n / 6)).padStart(2, "0")}-${String(28 - n).padStart(2, "0")}`,
});

export const seedProducts: Product[] = [
  P(1, "Wireless Noise-Cancelling Headphones", "c1", 199, 15, 42, 4.8, 320),
  P(2, "Smart Fitness Watch Series 5", "c1", 249, 10, 30, 4.6, 280),
  P(3, "Minimalist Leather Backpack", "c2", 89, 0, 55, 4.5, 150),
  P(4, "Classic Denim Jacket", "c2", 120, 20, 24, 4.4, 95),
  P(5, "Ceramic Pour-Over Coffee Set", "c3", 54, 0, 70, 4.7, 210),
  P(6, "Scandinavian Table Lamp", "c3", 75, 12, 18, 4.3, 88),
  P(7, "Vitamin C Glow Serum", "c4", 32, 0, 120, 4.9, 540),
  P(8, "Organic Face Moisturizer", "c4", 28, 5, 90, 4.5, 310),
  P(9, "Non-Slip Yoga Mat Pro", "c5", 45, 0, 65, 4.6, 190),
  P(10, "Adjustable Dumbbell Set", "c5", 160, 18, 12, 4.7, 120),
  P(11, "The Design of Everyday Things", "c6", 22, 0, 200, 4.8, 410),
  P(12, "Mechanical Keyboard 75%", "c1", 129, 8, 0, 4.7, 175),
  P(13, "Linen Summer Shirt", "c2", 49, 25, 80, 4.2, 140),
  P(14, "Bamboo Desk Organizer", "c3", 38, 0, 45, 4.4, 76),
];

const o = (n: number, date: string, customer: string, status: Order["status"], payment: Order["payment"], items: Order["items"]): Order => ({
  id: `ORD-${1000 + n}`, date, customer, status, payment, items,
  total: +items.reduce((s, i) => s + i.price * i.qty, 0).toFixed(2),
});

export const mockOrders: Order[] = [
  o(8, "2026-11-24", "Amelia Carter", "Pending", "Unpaid", [{ name: "Smart Fitness Watch Series 5", qty: 1, price: 224.1 }]),
  o(7, "2026-11-20", "Noah Williams", "Processing", "Paid", [{ name: "Vitamin C Glow Serum", qty: 2, price: 32 }, { name: "Organic Face Moisturizer", qty: 1, price: 26.6 }]),
  o(6, "2026-11-15", "Sophia Rivera", "Shipped", "Paid", [{ name: "Wireless Noise-Cancelling Headphones", qty: 1, price: 169.15 }]),
  o(5, "2026-11-09", "Liam Johnson", "Delivered", "Paid", [{ name: "Minimalist Leather Backpack", qty: 1, price: 89 }, { name: "Ceramic Pour-Over Coffee Set", qty: 1, price: 54 }]),
  o(4, "2026-10-28", "Olivia Brown", "Delivered", "Paid", [{ name: "Non-Slip Yoga Mat Pro", qty: 2, price: 45 }]),
  o(3, "2026-10-17", "Ethan Davis", "Cancelled", "Refunded", [{ name: "Classic Denim Jacket", qty: 1, price: 96 }]),
  o(2, "2026-10-05", "Mia Thompson", "Delivered", "Paid", [{ name: "The Design of Everyday Things", qty: 3, price: 22 }]),
  o(1, "2026-09-22", "Lucas Garcia", "Delivered", "Paid", [{ name: "Adjustable Dumbbell Set", qty: 1, price: 131.2 }]),
];

export const customerProfile = {
  name: "Amelia Carter", email: "amelia@example.com", phone: "+1 555 010 2030", address: "221 Maple Street, Brooklyn, NY",
};

const series = (labels: string[], base: number, amp: number) =>
  labels.map((label, i) => ({ label, revenue: Math.round(base + amp * (Math.sin(i * 0.9) + 1.2) + i * (amp / 6)), orders: Math.round((base + i * 40) / 60) }));
export const revenueData = {
  "7d": series(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], 1800, 900),
  "30d": series(["W1", "W2", "W3", "W4"], 9000, 3000),
  "12m": series(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], 22000, 6000),
};
export const activity = [
  { text: "New order ORD-1008 placed by Amelia Carter", time: "5 min ago" },
  { text: "Stock for Mechanical Keyboard 75% reached 0", time: "1 hour ago" },
  { text: "New customer Noah Williams registered", time: "3 hours ago" },
  { text: "Order ORD-1006 marked as Shipped", time: "Yesterday" },
  { text: "Category Beauty updated", time: "2 days ago" },
];
export const dashboardStats = { revenue: 48250, orders: 1284, customers: 862 };
