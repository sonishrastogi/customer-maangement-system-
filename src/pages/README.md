# Pages

This app is a client-side SPA using `react-router-dom`. Routes are declared
explicitly in `src/App.tsx`; there is no file-based routing and no generated
route tree.

| Component       | URL                                                          |
| --------------- | ------------------------------------------------------------ |
| `Login.tsx`     | `/`                                                          |
| `AppLayout.tsx` | layout route wrapping the pages below (renders `<Outlet />`) |
| `Dashboard.tsx` | `/dashboard`                                                 |
| `Customers.tsx` | `/customers`                                                 |
| `Products.tsx`  | `/products`                                                  |
| `Billing.tsx`   | `/billing`                                                   |
| `Settings.tsx`  | `/settings`                                                  |
| `NotFound.tsx`  | `*`                                                          |

To add a page, create a component here with a default export and register it in
the `<Routes>` table in `src/App.tsx`. Per-page `<title>`/meta is set with the
`useDocumentMeta` hook in `src/hooks/use-document-meta.ts`.
