export type Role = "customer" | "admin";
export type Status = "active" | "inactive";
export type OrderStatus = "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
export type PaymentStatus = "Paid" | "Unpaid" | "Refunded";

export interface Category { id: string; name: string; slug: string; image: string; status: Status }
export interface Product {
  id: string; name: string; categoryId: string; price: number; discount: number; stock: number;
  rating: number; sold: number; image: string; status: Status; description: string; createdAt: string;
}
export interface CartItem { productId: string; qty: number }
export interface CartLine { product: Product; qty: number }
export interface OrderItem { name: string; qty: number; price: number }
export interface Order {
  id: string; date: string; customer: string; total: number;
  payment: PaymentStatus; status: OrderStatus; items: OrderItem[];
}
