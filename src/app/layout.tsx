import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { StoreProvider } from "@/components/providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const metadata: Metadata = { title: "Lumina Store", description: "Modern eCommerce storefront and admin dashboard (frontend demo)" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans"><StoreProvider>{children}</StoreProvider></body>
    </html>
  );
}
