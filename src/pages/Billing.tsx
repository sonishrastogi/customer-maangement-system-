import { useDocumentMeta } from "@/hooks/use-document-meta";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Minus, Plus, Printer, Search, Share2, Trash2, ReceiptText, FileText } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { PageHeader } from "@/components/kit/PageHeader";
import { EmptyState } from "@/components/kit/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { money, useStore } from "@/lib/store";
import { InvoiceDialog, type InvoiceData } from "@/components/kit/InvoiceDialog";

type Line = { id: string; name: string; price: number; image: string; qty: number };

function BillingPage() {
  const { t } = useTranslation();
  useDocumentMeta({
    title: `${t("billing.title")} — ${t("common.appName")}`,
    description: t("billing.subtitle"),
  });
  const { products, customers, addOrder, settings } = useStore();
  const [query, setQuery] = useState("");
  const [customer, setCustomer] = useState(customers[0]?.name ?? "Walk-in Customer");
  const [lines, setLines] = useState<Line[]>([]);
  const [discount, setDiscount] = useState(0);
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);
  const [invoice, setInvoice] = useState<{
    id: string;
    date: string;
    total: number;
    lines: Line[];
  } | null>(null);

  const filtered = useMemo(
    () => products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())),
    [products, query],
  );

  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = Math.max(0, subtotal + gst - discount);

  const currentInvoiceData: InvoiceData = useMemo(() => {
    const selectedCust = customers.find((c) => c.name === customer);
    if (lines.length > 0) {
      return {
        id: invoice?.id || `#INV-${Math.floor(2842 + Math.random() * 100)}`,
        date:
          invoice?.date ||
          new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        customerName: customer === "Walk-in Customer" ? t("billing.walkInCustomer") : customer,
        customerPhone: selectedCust?.phone,
        customerEmail: selectedCust?.email,
        items: lines.map((l) => ({ id: l.id, name: l.name, price: l.price, qty: l.qty })),
        subtotal,
        tax: gst,
        discount,
        total: grandTotal,
      };
    }
    if (invoice) {
      return {
        id: invoice.id,
        date: invoice.date,
        customerName: customer === "Walk-in Customer" ? t("billing.walkInCustomer") : customer,
        customerPhone: selectedCust?.phone,
        customerEmail: selectedCust?.email,
        items: invoice.lines.map((l) => ({ id: l.id, name: l.name, price: l.price, qty: l.qty })),
        total: invoice.total,
      };
    }
    return {
      customerName: customer !== "Walk-in Customer" ? customer : undefined,
      customerPhone: selectedCust?.phone,
      customerEmail: selectedCust?.email,
    };
  }, [lines, invoice, customer, customers, subtotal, gst, discount, grandTotal, t]);

  const add = (p: (typeof products)[number]) =>
    setLines((ls) =>
      ls.some((l) => l.id === p.id)
        ? ls.map((l) => (l.id === p.id ? { ...l, qty: l.qty + 1 } : l))
        : [...ls, { id: p.id, name: p.name, price: p.price, image: p.image, qty: 1 }],
    );

  const setQty = (id: string, delta: number) =>
    setLines((ls) =>
      ls.flatMap((l) =>
        l.id === id ? (l.qty + delta <= 0 ? [] : [{ ...l, qty: l.qty + delta }]) : [l],
      ),
    );

  function generate() {
    if (lines.length === 0) {
      // If cart is empty, open invoice modal with sample data without inventing a completed transaction
      setInvoiceModalOpen(true);
      return;
    }
    const id = `#INV-${Math.floor(2842 + Math.random() * 100)}`;
    const date = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    addOrder({ id, customer, date, amount: grandTotal, status: "paid" });
    setInvoice({ id, date, total: grandTotal, lines });
    setInvoiceModalOpen(true);
    setLines([]);
    setDiscount(0);
    toast.success(t("billing.invoiceGeneratedToast", { id }));
  }

  return (
    <>
      <PageHeader title={t("billing.title")} subtitle={t("billing.subtitle")} />

      <div className="card-soft grid gap-3 p-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label>{t("billing.customerLabel")}</Label>
          <Select value={customer} onValueChange={setCustomer}>
            <SelectTrigger className="h-10 rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Walk-in Customer">{t("billing.walkInCustomer")}</SelectItem>
              {customers.map((c) => (
                <SelectItem key={c.id} value={c.name}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>{t("billing.searchProductsLabel")}</Label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("billing.searchPlaceholder")}
              className="h-10 rounded-xl pl-9"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-3">
          {filtered.map((p) => (
            <motion.button
              key={p.id}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => add(p)}
              className="card-soft flex items-center gap-3 p-3 text-left transition-shadow hover:shadow-[var(--shadow-lift)]"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-muted text-2xl">
                {p.image}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{p.name}</span>
                <span className="block text-sm text-muted-foreground">{money(p.price)}</span>
              </span>
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                <Plus className="size-4" />
              </span>
            </motion.button>
          ))}
        </div>

        <div className="card-soft flex flex-col self-start lg:col-span-2 lg:sticky lg:top-20">
          <div className="border-b border-border px-5 py-4">
            <h2 className="text-base font-semibold">{t("billing.currentInvoice")}</h2>
            <p className="text-xs text-muted-foreground">
              {customer === "Walk-in Customer" ? t("billing.walkInCustomer") : customer}
            </p>
          </div>

          <div className="max-h-[320px] flex-1 overflow-y-auto p-3">
            <AnimatePresence initial={false}>
              {lines.length === 0 ? (
                <EmptyState
                  icon={ReceiptText}
                  title={t("billing.emptyCartTitle")}
                  description={t("billing.emptyCartDesc")}
                />
              ) : (
                lines.map((l) => (
                  <motion.div
                    key={l.id}
                    layout
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    className="mb-2 flex items-center gap-3 rounded-xl border border-border p-3"
                  >
                    <span className="grid size-9 place-items-center rounded-lg bg-muted text-lg">
                      {l.image}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{l.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {money(l.price)} {t("billing.each")}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-7 rounded-lg"
                        onClick={() => setQty(l.id, -1)}
                        aria-label={t("billing.decreaseAria")}
                      >
                        <Minus className="size-3.5" />
                      </Button>
                      <span className="w-6 text-center text-sm font-medium">{l.qty}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-7 rounded-lg"
                        onClick={() => setQty(l.id, 1)}
                        aria-label={t("billing.increaseAria")}
                      >
                        <Plus className="size-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-7 rounded-lg text-destructive hover:text-destructive"
                        onClick={() => setLines((ls) => ls.filter((x) => x.id !== l.id))}
                        aria-label={t("billing.removeAria")}
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          <div className="space-y-2 border-t border-border p-5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t("billing.subtotal")}</span>
              <span>{money(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t("billing.gst")}</span>
              <span>{money(gst)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">{t("billing.discount")}</span>
              <Input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value) || 0)}
                className="h-8 w-24 rounded-lg text-right"
              />
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between text-base font-semibold">
              <span>{t("billing.grandTotal")}</span>
              <span>{money(grandTotal)}</span>
            </div>
            <Button className="mt-3 w-full rounded-xl cursor-pointer" onClick={generate}>
              <FileText className="mr-1.5 size-4" /> {t("billing.createInvoice", "Create Invoice")}
            </Button>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                className="rounded-xl cursor-pointer"
                onClick={() => setInvoiceModalOpen(true)}
              >
                <Printer className="size-4" /> {t("billing.printInvoice", "Print Invoice")}
              </Button>
              <Button
                variant="outline"
                className="rounded-xl cursor-pointer"
                onClick={() => toast.success(t("billing.shareSuccessToast"))}
              >
                <Share2 className="size-4" /> {t("billing.share")}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {invoice && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-soft overflow-hidden"
        >
          <div className="gradient-brand flex flex-wrap items-center justify-between gap-2 px-6 py-5 text-primary-foreground">
            <div>
              <p className="text-lg font-semibold">{settings.storeName}</p>
              <p className="text-xs opacity-90">{settings.address}</p>
              <p className="text-xs opacity-90">GSTIN {settings.gst}</p>
            </div>
            <div className="flex flex-col items-end gap-1.5 text-right">
              <p className="text-sm font-semibold">{invoice.id}</p>
              <p className="text-xs opacity-90">{invoice.date}</p>
              <Button
                size="sm"
                variant="secondary"
                className="mt-1 h-7 rounded-lg text-xs font-medium text-foreground no-print shadow-xs"
                onClick={() => setInvoiceModalOpen(true)}
              >
                <Printer className="mr-1 size-3.5" /> {t("billing.printInvoice", "Print Invoice")}
              </Button>
            </div>
          </div>
          <div className="p-6">
            <p className="text-sm text-muted-foreground">{t("billing.billedTo")}</p>
            <p className="font-medium">
              {customer === "Walk-in Customer" ? t("billing.walkInCustomer") : customer}
            </p>
            <table className="mt-4 w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="py-2 font-medium">{t("billing.item")}</th>
                  <th className="py-2 font-medium">{t("billing.qty")}</th>
                  <th className="py-2 text-right font-medium">{t("billing.amount")}</th>
                </tr>
              </thead>
              <tbody>
                {invoice.lines.map((l) => (
                  <tr key={l.id} className="border-t border-border">
                    <td className="py-2">{l.name}</td>
                    <td className="py-2">{l.qty}</td>
                    <td className="py-2 text-right">{money(l.price * l.qty)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Separator className="my-4" />
            <div className="flex justify-between text-base font-semibold">
              <span>{t("billing.totalPaid")}</span>
              <span>{money(invoice.total)}</span>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">{t("billing.thankYouNote")}</p>
          </div>
        </motion.div>
      )}

      <InvoiceDialog
        open={invoiceModalOpen}
        onOpenChange={setInvoiceModalOpen}
        data={currentInvoiceData}
      />
    </>
  );
}

export default BillingPage;
