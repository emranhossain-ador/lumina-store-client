import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { Logo } from "./logo";

const cols = [
  { title: "Shop", links: [["All Items", "/items"], ["Electronics", "/items?category=c1"], ["Fashion", "/items?category=c2"], ["Home & Living", "/items?category=c3"]] },
  { title: "Account", links: [["Login", "/login"], ["Register", "/register"], ["My Orders", "/customer/orders"], ["Profile", "/customer/profile"]] },
  { title: "Company", links: [["About us", "/"], ["Careers", "/"], ["Contact", "/"], ["Help center", "/"]] },
];
export function CustomerFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">Thoughtfully curated products, delivered fast. Quality you can feel in every order.</p>
          <div className="flex gap-3 text-muted-foreground">
            {[Facebook, Instagram, Twitter].map((I, i) => <a key={i} href="#" aria-label="Social link" className="rounded-lg p-2 hover:bg-muted hover:text-primary"><I className="h-4 w-4" /></a>)}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="mb-3 text-sm font-semibold">{c.title}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {c.links.map(([l, h]) => <li key={l}><Link href={h} className="hover:text-primary">{l}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">© 2026 Lumina Store. Frontend demo, no real payments.</div>
    </footer>
  );
}
