import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Printer, ShoppingBag } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { money, useStore } from "@/lib/store";

export type InvoiceItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
};

export type InvoiceData = {
  id?: string | undefined;
  date?: string | undefined;
  customerName?: string | undefined;
  customerPhone?: string | undefined;
  customerEmail?: string | undefined;
  items?: InvoiceItem[] | undefined;
  subtotal?: number | undefined;
  tax?: number | undefined;
  discount?: number | undefined;
  total?: number | undefined;
};

type InvoiceDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data?: InvoiceData | null;
};

export function InvoiceDialog({ open, onOpenChange, data }: InvoiceDialogProps) {
  const { t } = useTranslation();
  const { settings, customers, products } = useStore();

  useEffect(() => {
    if (!open) return;
    const handleBeforePrint = () => {
      document.body.classList.add("printing-invoice");
    };
    const handleAfterPrint = () => {
      document.body.classList.remove("printing-invoice");
    };
    window.addEventListener("beforeprint", handleBeforePrint);
    window.addEventListener("afterprint", handleAfterPrint);
    return () => {
      window.removeEventListener("beforeprint", handleBeforePrint);
      window.removeEventListener("afterprint", handleAfterPrint);
      document.body.classList.remove("printing-invoice");
    };
  }, [open]);

  // Use available sample data when actual transaction items are not provided
  const sampleCustomer = customers[0] ?? {
    name: "Aarav Sharma",
    phone: "+91 98200 11223",
    email: "aarav.sharma@mail.com",
  };

  const sampleItems: InvoiceItem[] = [
    {
      id: products[0]?.id ?? "PRD-01",
      name: products[0]?.name ?? "Organic Baby Spinach",
      price: products[0]?.price ?? 65,
      qty: 2,
    },
    {
      id: products[1]?.id ?? "PRD-02",
      name: products[1]?.name ?? "Alphonso Mangoes (1kg)",
      price: products[1]?.price ?? 349,
      qty: 1,
    },
    {
      id: products[2]?.id ?? "PRD-03",
      name: products[2]?.name ?? "Farm Fresh Milk 1L",
      price: products[2]?.price ?? 62,
      qty: 2,
    },
    {
      id: products[3]?.id ?? "PRD-04",
      name: products[3]?.name ?? "Free Range Eggs (12)",
      price: products[3]?.price ?? 129,
      qty: 1,
    },
  ];

  const items = data?.items && data.items.length > 0 ? data.items : sampleItems;
  const customerName = data?.customerName || sampleCustomer.name;
  const matchedCustomer = customers.find(
    (c) => c.name.toLowerCase() === customerName.toLowerCase(),
  );
  const customerPhone = data?.customerPhone || matchedCustomer?.phone || sampleCustomer.phone;
  const customerEmail = data?.customerEmail || matchedCustomer?.email || sampleCustomer.email;
  const invoiceId = data?.id || "#INV-2842";
  const invoiceDate =
    data?.date ||
    new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const subtotal = data?.subtotal ?? items.reduce((s, it) => s + it.price * it.qty, 0);
  const tax = data?.tax ?? Math.round(subtotal * 0.05);
  const discount = data?.discount ?? 0;
  const grandTotal = data?.total ?? Math.max(0, subtotal + tax - discount);

  const handlePrint = () => {
    window.print();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-2xl overflow-y-auto p-0 sm:rounded-2xl">
        <DialogHeader className="no-print border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-base font-semibold">
                {t("billing.title")} — {t("dashboard.createInvoice")}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                {t("billing.subtitle")}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Printable Invoice Container */}
        <div className="printable-invoice p-6 text-foreground sm:p-8">
          {/* Store Info & Invoice Meta */}
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-start">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <div className="gradient-brand grid size-9 place-items-center rounded-xl text-primary-foreground shadow-sm">
                  <ShoppingBag className="size-5" />
                </div>
                <div>
                  <h1 className="text-lg font-bold leading-none tracking-tight">
                    {settings.storeName}
                  </h1>
                  <p className="text-xs text-muted-foreground">{settings.address}</p>
                </div>
              </div>
              <div className="pt-2 text-xs text-muted-foreground">
                <p>
                  GSTIN: <span className="font-medium text-foreground">{settings.gst}</span>
                </p>
                <p>
                  Phone: {settings.phone} · Email: {settings.email}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-muted/50 p-3 sm:text-right">
              <span className="inline-block rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Tax Invoice
              </span>
              <p className="mt-1 text-base font-bold text-foreground">{invoiceId}</p>
              <p className="text-xs text-muted-foreground">{invoiceDate}</p>
              <p className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                Status: PAID
              </p>
            </div>
          </div>

          {/* Customer Details */}
          <div className="grid grid-cols-1 gap-4 border-b border-border py-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t("billing.billedTo")}
              </p>
              <p className="mt-1 text-sm font-bold text-foreground">{customerName}</p>
              {customerPhone && (
                <p className="text-xs text-muted-foreground">Phone: {customerPhone}</p>
              )}
              {customerEmail && (
                <p className="text-xs text-muted-foreground">Email: {customerEmail}</p>
              )}
            </div>
            <div className="sm:text-right">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Store Manager
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">{settings.ownerName}</p>
              <p className="text-xs text-muted-foreground">Point of Sale Counter</p>
            </div>
          </div>

          {/* Product Items Table */}
          <div className="py-4">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="py-2.5 font-semibold">{t("billing.item")}</th>
                  <th className="py-2.5 text-center font-semibold">{t("billing.qty")}</th>
                  <th className="py-2.5 text-right font-semibold">{t("products.priceCol")}</th>
                  <th className="py-2.5 text-right font-semibold">{t("billing.amount")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {items.map((item, idx) => (
                  <tr key={item.id || idx}>
                    <td className="py-2.5">
                      <p className="font-medium text-foreground">{item.name}</p>
                    </td>
                    <td className="py-2.5 text-center text-muted-foreground">{item.qty}</td>
                    <td className="py-2.5 text-right text-muted-foreground">
                      {money(item.price)}
                    </td>
                    <td className="py-2.5 text-right font-medium text-foreground">
                      {money(item.price * item.qty)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals & Notes */}
          <div className="flex flex-col justify-between gap-4 border-t border-border pt-4 sm:flex-row sm:items-start">
            <div className="max-w-xs text-xs text-muted-foreground">
              <p className="font-medium text-foreground">Note:</p>
              <p className="mt-0.5">{t("billing.thankYouNote")}</p>
            </div>

            <div className="w-full space-y-1.5 text-sm sm:w-60">
              <div className="flex justify-between text-muted-foreground">
                <span>{t("billing.subtotal")}</span>
                <span>{money(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>{t("billing.gst")}</span>
                <span>{money(tax)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <span>{t("billing.discount")}</span>
                  <span>-{money(discount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-border pt-2 text-base font-bold text-foreground">
                <span>{t("billing.grandTotal")}</span>
                <span>{money(grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons (Hidden when printing) */}
        <div className="no-print flex items-center justify-end gap-2 border-t border-border bg-muted/30 px-6 py-4">
          <Button
            type="button"
            variant="outline"
            className="rounded-xl"
            onClick={() => onOpenChange(false)}
          >
            {t("common.close", "Close")}
          </Button>
          <Button type="button" className="rounded-xl shadow-sm" onClick={handlePrint}>
            <Printer className="size-4" />
            {t("billing.printInvoice", "Print Invoice")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
