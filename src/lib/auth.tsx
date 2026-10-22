/**
 * Customer Authentication Context (Mock / Frontend-only)
 *
 * This is a SIMULATED authentication layer. There is no backend.
 * - Valid emails: any email from the `customers` array in src/data/mock.ts
 * - Password: "customer123" for all accounts
 * - Session is stored in sessionStorage under "fc_customer_session"
 *   (clears when the browser tab/window is closed)
 *
 * The admin login at "/" is completely separate and remains untouched.
 */

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { customers as mockCustomers } from "@/data/mock";

// ─── Types ────────────────────────────────────────────────────────────────────

export type CustomerSession = {
  id: string;
  name: string;
  email: string;
  phone: string;
};

type AuthState = {
  customer: CustomerSession | null;
  loginCustomer: (email: string, password: string) => "ok" | "invalid_credentials";
  logoutCustomer: () => void;
};

// ─── Session helpers ──────────────────────────────────────────────────────────

const SESSION_KEY = "fc_customer_session";

function readSession(): CustomerSession | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as CustomerSession) : null;
  } catch {
    return null;
  }
}

function writeSession(session: CustomerSession) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthCtx = createContext<AuthState | null>(null);

export function CustomerAuthProvider({ children }: { children: ReactNode }) {
  const [customer, setCustomer] = useState<CustomerSession | null>(readSession);

  // NOTE: loginCustomer is intentionally synchronous (no async delay).
  // The simulated "network" delay is handled in the UI (CustomerLogin.tsx)
  // so that writeSession + setCustomer always run synchronously on the live
  // provider instance. An async await here caused a stale-closure bug in
  // React StrictMode: the callback captured a stale setCustomer from the
  // unmounted first-mount while the remounted instance re-initialised from
  // the previous sessionStorage value, always showing the wrong customer.
  const loginCustomer = useCallback(
    (email: string, password: string): "ok" | "invalid_credentials" => {
      const DEMO_PASSWORD = "customer123";

      if (password !== DEMO_PASSWORD) return "invalid_credentials";

      const match = mockCustomers.find((c) => c.email.toLowerCase() === email.trim().toLowerCase());

      if (!match) return "invalid_credentials";

      const session: CustomerSession = {
        id: match.id,
        name: match.name,
        email: match.email,
        phone: match.phone,
      };

      writeSession(session);
      setCustomer(session);
      return "ok";
    },
    [],
  );

  const logoutCustomer = useCallback(() => {
    clearSession();
    setCustomer(null);
  }, []);

  const value = useMemo<AuthState>(
    () => ({ customer, loginCustomer, logoutCustomer }),
    [customer, loginCustomer, logoutCustomer],
  );

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useCustomerAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useCustomerAuth must be used within CustomerAuthProvider");
  return ctx;
}
