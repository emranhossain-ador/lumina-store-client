import { CustomerNavbar } from "@/components/layout/customer-navbar";
import { CustomerFooter } from "@/components/layout/customer-footer";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <CustomerNavbar />
      <main className="flex-1">{children}</main>
      <CustomerFooter />
    </div>
  );
}
