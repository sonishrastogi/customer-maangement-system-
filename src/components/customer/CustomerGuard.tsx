import { Navigate } from "react-router-dom";
import { useCustomerAuth } from "@/lib/auth";

/**
 * Route guard for all /shop/* protected pages.
 * Redirects to /shop/login if no valid customer session exists.
 */
export function CustomerGuard({ children }: { children: React.ReactNode }) {
  const { customer } = useCustomerAuth();

  if (!customer) {
    return <Navigate to="/shop/login" replace />;
  }

  return <>{children}</>;
}
