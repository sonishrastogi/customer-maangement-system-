import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  IndianRupee,
  Package,
  ShoppingCart,
  Users,
  Plus,
  FileText,
  AlertTriangle,
} from "lucide-react";
import { motion } from "motion/react";
import { StatCard } from "@/components/kit/StatCard";
import { PageHeader } from "@/components/kit/PageHeader";
import { StatusBadge } from "@/components/kit/StatusBadge";
import { Button } from "@/components/ui/button";
import { money, useStore } from "@/lib/store";
import { revenueByCategory, salesData, type Order } from "@/data/mock";
import { InvoiceDialog } from "@/components/kit/InvoiceDialog";

function ChartCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card-soft p-5">
      <div className="mb-4">
        <h2 className="text-base font-semibold">{title}</h2>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
      <div className="h-[280px] w-full">{children}</div>
    </div>
  );
}

function DashboardPage() {
  const { t } = useTranslation();
  useDocumentMeta({
    title: `${t("dashboard.title")} — ${t("common.appName")}`,
    description: t("dashboard.subtitle"),
  });
  const { products, customers, orders } = useStore();
  const lowStock = products.filter((p) => p.stock <= 20);
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  return (
    <>
      <PageHeader
        title={t("dashboard.title")}
        subtitle={t("dashboard.subtitle")}
        actions={
          <>
            <Button asChild variant="outline" className="rounded-xl">
              <Link to="/customers">
                <Users className="size-4" /> {t("dashboard.addCustomer")}
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-xl">
              <Link to="/products">
                <Plus className="size-4" /> {t("dashboard.addProduct")}
              </Link>
            </Button>
            <Button
              className="rounded-xl cursor-pointer"
              onClick={() => {
                setSelectedOrder(null);
                setInvoiceOpen(true);
              }}
            >
              <FileText className="size-4" /> {t("dashboard.createInvoice")}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          index={0}
          label={t("dashboard.todaysSales")}
          value={money(35800)}
          growth={12.4}
          hint={t("dashboard.ordersBilledToday")}
          icon={ShoppingCart}
        />
        <StatCard
          index={1}
          label={t("dashboard.monthlyRevenue")}
          value={money(742300)}
          growth={8.1}
          hint={t("dashboard.vsLastMonth")}
          icon={IndianRupee}
        />
        <StatCard
          index={2}
          label={t("dashboard.productsStat")}
          value={String(products.length)}
          growth={-2.3}
          hint={t("dashboard.needRestocking", { count: lowStock.length })}
          icon={Package}
        />
        <StatCard
          index={3}
          label={t("dashboard.customersStat")}
          value={String(customers.length)}
          growth={5.6}
          hint={t("dashboard.newThisWeek")}
          icon={Users}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ChartCard title={t("dashboard.salesOverview")} subtitle={t("dashboard.salesSubtitle")}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ left: 4, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="4 4"
                  stroke="var(--color-border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  fontSize={12}
                  stroke="var(--color-muted-foreground)"
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  fontSize={12}
                  stroke="var(--color-muted-foreground)"
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid var(--color-border)",
                    background: "var(--color-card)",
                    color: "var(--color-card-foreground)",
                  }}
                  formatter={(v: number) => [money(v), t("dashboard.sales")]}
                />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="var(--color-primary)"
                  strokeWidth={2.5}
                  fill="url(#salesFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
        <div className="lg:col-span-2">
          <ChartCard
            title={t("dashboard.revenueByCategory")}
            subtitle={t("dashboard.revenueSubtitle")}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueByCategory} margin={{ left: 4, right: 8, top: 8 }}>
                <CartesianGrid
                  strokeDasharray="4 4"
                  stroke="var(--color-border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="category"
                  tickLine={false}
                  axisLine={false}
                  fontSize={11}
                  stroke="var(--color-muted-foreground)"
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  fontSize={12}
                  stroke="var(--color-muted-foreground)"
                />
                <Tooltip
                  cursor={{ fill: "var(--color-muted)" }}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid var(--color-border)",
                    background: "var(--color-card)",
                    color: "var(--color-card-foreground)",
                  }}
                  formatter={(v: number) => [money(v), t("dashboard.revenue")]}
                />
                <Bar
                  dataKey="revenue"
                  fill="var(--color-primary)"
                  radius={[8, 8, 0, 0]}
                  barSize={28}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="card-soft overflow-hidden lg:col-span-3">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h2 className="text-base font-semibold">{t("dashboard.recentOrders")}</h2>
              <p className="text-xs text-muted-foreground">{t("dashboard.recentOrdersSubtitle")}</p>
            </div>
            <Button asChild variant="ghost" size="sm" className="rounded-xl">
              <Link to="/billing">{t("dashboard.viewAll")}</Link>
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-5 py-3 font-medium">{t("dashboard.orderId")}</th>
                  <th className="px-5 py-3 font-medium">{t("dashboard.customer")}</th>
                  <th className="px-5 py-3 font-medium">{t("dashboard.date")}</th>
                  <th className="px-5 py-3 font-medium">{t("dashboard.amount")}</th>
                  <th className="px-5 py-3 font-medium">{t("dashboard.status")}</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 6).map((o) => (
                  <tr
                    key={o.id}
                    className="border-t border-border transition-colors hover:bg-muted/50 cursor-pointer"
                    onClick={() => {
                      setSelectedOrder(o);
                      setInvoiceOpen(true);
                    }}
                    title="Click to view & print invoice"
                  >
                    <td className="px-5 py-3 font-medium">{o.id}</td>
                    <td className="px-5 py-3 text-muted-foreground">{o.customer}</td>
                    <td className="px-5 py-3 text-muted-foreground">{o.date}</td>
                    <td className="px-5 py-3 font-medium">{money(o.amount)}</td>
                    <td className="px-5 py-3">
                      <StatusBadge status={o.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-soft p-5 lg:col-span-2"
        >
          <div className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-xl bg-warning/15 text-warning">
              <AlertTriangle className="size-4" />
            </span>
            <div>
              <h2 className="text-base font-semibold">{t("dashboard.lowStock")}</h2>
              <p className="text-xs text-muted-foreground">
                {t("dashboard.itemsBelowThreshold", { count: lowStock.length })}
              </p>
            </div>
          </div>
          <ul className="mt-4 space-y-2">
            {lowStock.map((p) => (
              <li
                key={p.id}
                className="flex items-center gap-3 rounded-xl border border-border p-3"
              >
                <span className="grid size-9 place-items-center rounded-lg bg-muted text-lg">
                  {p.image}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {t(`categories.${p.category}`, p.category)}
                  </p>
                </div>
                <StatusBadge status={p.stock === 0 ? "out of stock" : "low stock"} />
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" className="mt-4 w-full rounded-xl">
            <Link to="/products">{t("dashboard.manageInventory")}</Link>
          </Button>
        </motion.div>
      </div>

      <InvoiceDialog
        open={invoiceOpen}
        onOpenChange={setInvoiceOpen}
        data={
          selectedOrder
            ? {
                id: selectedOrder.id,
                date: selectedOrder.date,
                customerName: selectedOrder.customer,
                total: selectedOrder.amount,
              }
            : null
        }
      />
    </>
  );
}

export default DashboardPage;
