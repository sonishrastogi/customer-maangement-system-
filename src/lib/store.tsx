import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  customers as seedCustomers,
  products as seedProducts,
  orders as seedOrders,
  type Customer,
  type Order,
  type Product,
} from "@/data/mock";
import i18n, { LANGUAGE_STORAGE_KEY, toLanguageCode, toLanguageName } from "@/i18n";

export type StoreSettings = {
  storeName: string;
  ownerName: string;
  gst: string;
  phone: string;
  email: string;
  address: string;
  language: string;
  currency: string;
  logo?: string;
};

type StoreState = {
  customers: Customer[];
  products: Product[];
  orders: Order[];
  settings: StoreSettings;
  dark: boolean;
  toggleDark: () => void;
  saveCustomer: (c: Customer) => void;
  deleteCustomer: (id: string) => void;
  saveProduct: (p: Product) => void;
  deleteProduct: (id: string) => void;
  addOrder: (o: Order) => void;
  updateSettings: (s: Partial<StoreSettings>) => void;
};

const Ctx = createContext<StoreState | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [customers, setCustomers] = useState<Customer[]>(seedCustomers);
  const [products, setProducts] = useState<Product[]>(seedProducts);
  const [orders, setOrders] = useState<Order[]>(seedOrders);
  const [dark, setDark] = useState(false);
  const [settings, setSettings] = useState<StoreSettings>(() => {
    const savedLang =
      typeof window !== "undefined" ? localStorage.getItem(LANGUAGE_STORAGE_KEY) : null;
    return {
      storeName: "FreshCart Supermarket",
      ownerName: "Aarav Sharma",
      gst: "27AAECF1234H1ZV",
      phone: "+91 98200 11223",
      email: "hello@freshcart.store",
      address: "12 Linking Road, Bandra West, Mumbai 400050",
      language: savedLang ? toLanguageName(savedLang) : "English",
      currency: "INR (₹)",
    };
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const onLangChange = (lng: string) => {
      const name = toLanguageName(lng);
      setSettings((prev) => (prev.language === name ? prev : { ...prev, language: name }));
    };
    i18n.on("languageChanged", onLangChange);
    return () => {
      i18n.off("languageChanged", onLangChange);
    };
  }, []);

  const value = useMemo<StoreState>(
    () => ({
      customers,
      products,
      orders,
      settings,
      dark,
      toggleDark: () => setDark((d) => !d),
      saveCustomer: (c) =>
        setCustomers((list) =>
          list.some((x) => x.id === c.id) ? list.map((x) => (x.id === c.id ? c : x)) : [c, ...list],
        ),
      deleteCustomer: (id) => setCustomers((list) => list.filter((x) => x.id !== id)),
      saveProduct: (p) =>
        setProducts((list) =>
          list.some((x) => x.id === p.id) ? list.map((x) => (x.id === p.id ? p : x)) : [p, ...list],
        ),
      deleteProduct: (id) => setProducts((list) => list.filter((x) => x.id !== id)),
      addOrder: (o) => setOrders((list) => [o, ...list]),
      updateSettings: (s) => {
        if (s.language) {
          const code = toLanguageCode(s.language);
          if (i18n.language !== code) {
            i18n.changeLanguage(code);
          }
          localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
        }
        setSettings((prev) => ({ ...prev, ...s }));
      },
    }),
    [customers, products, orders, settings, dark],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

export const money = (n: number) => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
