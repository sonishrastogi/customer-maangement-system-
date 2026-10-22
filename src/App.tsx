import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { ErrorBoundary } from "@/components/ErrorBoundary";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Toaster } from "@/components/ui/sonner";
import { StoreProvider } from "@/lib/store";
import { CustomerAuthProvider } from "@/lib/auth";
import { CartProvider } from "@/lib/cart";

// Admin pages (unchanged)
import AppLayout from "@/pages/AppLayout";
import Billing from "@/pages/Billing";
import Customers from "@/pages/Customers";
import Dashboard from "@/pages/Dashboard";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";
import Products from "@/pages/Products";
import Settings from "@/pages/Settings";

// Customer pages (new)
import CustomerLogin from "@/pages/customer/CustomerLogin";
import CustomerLayout from "@/pages/customer/CustomerLayout";
import ShopHome from "@/pages/customer/ShopHome";
import CartPage from "@/pages/customer/CartPage";
import CustomerNotFound from "@/pages/customer/CustomerNotFound";

const queryClient = new QueryClient();

export function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <StoreProvider>
          {/* CustomerAuthProvider wraps only — does not affect admin state or layout */}
          <CustomerAuthProvider>
            <CartProvider>
              <BrowserRouter>
                <ScrollToTop />
                <Routes>
                  {/* ── Root redirect: Default to Customer Shop ──────── */}
                  <Route path="/" element={<Navigate to="/shop" replace />} />

                  {/* ── Admin routes ──────────────────────────────────── */}
                  <Route path="/admin" element={<Login />} />
                  <Route path="/admin/login" element={<Login />} />
                  <Route element={<AppLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/customers" element={<Customers />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/billing" element={<Billing />} />
                    <Route path="/settings" element={<Settings />} />
                  </Route>

                  {/* ── Customer routes (new) ────────────────────────── */}
                  <Route path="/shop/login" element={<CustomerLogin />} />
                  <Route element={<CustomerLayout />}>
                    <Route path="/shop" element={<ShopHome />} />
                    <Route path="/shop/cart" element={<CartPage />} />
                  </Route>
                  <Route path="/shop/*" element={<CustomerNotFound />} />

                  {/* ── Global 404 ───────────────────────────────────── */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </BrowserRouter>
              <Toaster richColors position="top-right" />
            </CartProvider>
          </CustomerAuthProvider>
        </StoreProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
