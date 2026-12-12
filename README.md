# Lumina Store: eCommerce Frontend (Next.js App Router)

A complete, frontend-only eCommerce storefront and admin dashboard. All data is mock data, persisted in `localStorage`.

**Stack:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Lucide icons, React Hook Form + Zod, Recharts, Sonner (toasts).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
```

## Demo roles
Use the **Customer / Admin** switcher in the navbar (or admin header). Logging in with any email containing `admin` also signs in as Admin. Admin routes show an "Admin access only" screen for customers.

## Pages
`/` · `/items` · `/login` · `/register` · `/checkout` · `/customer/orders` · `/customer/profile` · `/admin` · `/admin/categories` · `/admin/items`

## Structure
```
src/app/(store)/*   customer pages (shared navbar/footer layout)
src/app/admin/*     admin pages (sidebar/header layout)
src/components/     ui · common · layout · products · categories · customer · admin
src/data/mock.ts    all mock data     src/types/  shared types
src/components/providers.tsx   single store (cart, role, products, categories)
```

## Backend later
Replace the functions in `providers.tsx` (`saveProduct`, `deleteCategory`, …) and the imports from `src/data/mock.ts` with API calls; UI components don't need to change.

## Notes
- UI primitives in `components/ui` are small shadcn-style components (Button, Input, Dialog, Sheet…) written by hand so the project needs no CLI step. You can swap in the official shadcn/ui components later with `npx shadcn@latest init`.
- Images come from picsum.photos (needs internet). Uploaded images are stored as data URLs (500 KB limit).
- Clear site data (localStorage) to reset the demo.
