import { useDocumentMeta } from "@/hooks/use-document-meta";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { Eye, Pencil, Plus, Search, Trash2, Users } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/kit/PageHeader";
import { EmptyState } from "@/components/kit/EmptyState";
import { StatusBadge } from "@/components/kit/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { money, useStore } from "@/lib/store";
import type { Customer } from "@/data/mock";

type FormValues = { name: string; phone: string; email: string; status: "active" | "inactive" };

const PAGE_SIZE = 5;

function CustomersPage() {
  const { t } = useTranslation();
  const { customers, saveCustomer, deleteCustomer } = useStore();

  useDocumentMeta({
    title: `${t("customers.title")} — ${t("common.appName")}`,
    description: t("customers.subtitle", { count: customers.length }),
  });

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Customer | null>(null);
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState<Customer | null>(null);
  const [toDelete, setToDelete] = useState<Customer | null>(null);

  const form = useForm<FormValues>({
    defaultValues: { name: "", phone: "", email: "", status: "active" },
  });

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return customers.filter(
      (c) =>
        (status === "all" || c.status === status) &&
        (c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.phone.includes(q)),
    );
  }, [customers, query, status]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  function openCreate() {
    setEditing(null);
    form.reset({ name: "", phone: "", email: "", status: "active" });
    setOpen(true);
  }

  function openEdit(c: Customer) {
    setEditing(c);
    form.reset({ name: c.name, phone: c.phone, email: c.email, status: c.status });
    setOpen(true);
  }

  function onSubmit(values: FormValues) {
    saveCustomer({
      id: editing?.id ?? `CUS-${Math.floor(1000 + Math.random() * 9000)}`,
      orders: editing?.orders ?? 0,
      totalSpent: editing?.totalSpent ?? 0,
      ...values,
    });
    toast.success(
      editing ? t("customers.customerUpdatedToast") : t("customers.customerAddedToast"),
    );
    setOpen(false);
  }

  return (
    <>
      <PageHeader
        title={t("customers.title")}
        subtitle={t("customers.subtitle", { count: customers.length })}
        actions={
          <Button className="rounded-xl" onClick={openCreate}>
            <Plus className="size-4" /> {t("customers.addCustomer")}
          </Button>
        }
      />

      <div className="card-soft overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder={t("customers.searchPlaceholder")}
              className="h-10 rounded-xl pl-9"
            />
          </div>
          <Select
            value={status}
            onValueChange={(v) => {
              setStatus(v);
              setPage(1);
            }}
          >
            <SelectTrigger className="h-10 w-[160px] rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("customers.allStatuses")}</SelectItem>
              <SelectItem value="active">{t("customers.active")}</SelectItem>
              <SelectItem value="inactive">{t("customers.inactive")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {rows.length === 0 ? (
          <EmptyState
            icon={Users}
            title={t("customers.noCustomersTitle")}
            description={t("customers.noCustomersDesc")}
            action={
              <Button className="rounded-xl" onClick={openCreate}>
                <Plus className="size-4" /> {t("customers.addCustomer")}
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-5 py-3 font-medium">{t("customers.customerCol")}</th>
                  <th className="px-5 py-3 font-medium">{t("customers.phoneCol")}</th>
                  <th className="px-5 py-3 font-medium">{t("customers.emailCol")}</th>
                  <th className="px-5 py-3 font-medium">{t("customers.ordersCol")}</th>
                  <th className="px-5 py-3 font-medium">{t("customers.totalSpentCol")}</th>
                  <th className="px-5 py-3 font-medium">{t("customers.statusCol")}</th>
                  <th className="px-5 py-3 text-right font-medium">{t("customers.actionsCol")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((c) => (
                  <tr
                    key={c.id}
                    className="border-t border-border transition-colors hover:bg-muted/50"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="size-9">
                          <AvatarFallback className="bg-accent text-xs font-semibold text-accent-foreground">
                            {c.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")
                              .slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{c.name}</p>
                          <p className="text-xs text-muted-foreground">{c.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">{c.phone}</td>
                    <td className="px-5 py-3 text-muted-foreground">{c.email}</td>
                    <td className="px-5 py-3">{c.orders}</td>
                    <td className="px-5 py-3 font-medium">{money(c.totalSpent)}</td>
                    <td className="px-5 py-3">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="rounded-lg"
                          onClick={() => setViewing(c)}
                          aria-label={t("common.view")}
                        >
                          <Eye className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="rounded-lg"
                          onClick={() => openEdit(c)}
                          aria-label={t("common.edit")}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="rounded-lg text-destructive hover:text-destructive"
                          onClick={() => setToDelete(c)}
                          aria-label={t("common.delete")}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-border px-5 py-3 text-sm text-muted-foreground">
          <span>{t("customers.paginationInfo", { current, pages, count: filtered.length })}</span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="rounded-lg"
              disabled={current === 1}
              onClick={() => setPage(current - 1)}
            >
              {t("customers.previous")}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="rounded-lg"
              disabled={current === pages}
              onClick={() => setPage(current + 1)}
            >
              {t("customers.next")}
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editing ? t("customers.editCustomer") : t("customers.addCustomer")}
            </DialogTitle>
            <DialogDescription>{t("customers.dialogDesc")}</DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-2">
              <Label htmlFor="name">{t("customers.fullName")}</Label>
              <Input
                id="name"
                className="rounded-xl"
                {...form.register("name", { required: t("customers.nameRequired") })}
              />
              {form.formState.errors.name && (
                <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="phone">{t("customers.phone")}</Label>
                <Input
                  id="phone"
                  className="rounded-xl"
                  {...form.register("phone", { required: t("customers.phoneRequired") })}
                />
                {form.formState.errors.phone && (
                  <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{t("customers.email")}</Label>
                <Input
                  id="email"
                  type="email"
                  className="rounded-xl"
                  {...form.register("email", {
                    required: t("customers.emailRequired"),
                    pattern: { value: /^\S+@\S+\.\S+$/, message: t("customers.emailValid") },
                  })}
                />
                {form.formState.errors.email && (
                  <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <Label>{t("customers.statusCol")}</Label>
              <Select
                value={form.watch("status")}
                onValueChange={(v) => form.setValue("status", v as "active" | "inactive")}
              >
                <SelectTrigger className="rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">{t("customers.active")}</SelectItem>
                  <SelectItem value="inactive">{t("customers.inactive")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                className="rounded-xl"
                onClick={() => setOpen(false)}
              >
                {t("common.cancel")}
              </Button>
              <Button type="submit" className="rounded-xl">
                {t("customers.saveCustomer")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewing} onOpenChange={(o) => !o && setViewing(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{viewing?.name}</DialogTitle>
            <DialogDescription>{viewing?.id}</DialogDescription>
          </DialogHeader>
          {viewing && (
            <div className="space-y-3 text-sm">
              {[
                [t("customers.viewModalPhone"), viewing.phone],
                [t("customers.viewModalEmail"), viewing.email],
                [t("customers.viewModalOrders"), String(viewing.orders)],
                [t("customers.viewModalTotalSpent"), money(viewing.totalSpent)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between rounded-xl bg-muted/60 px-4 py-2.5">
                  <span className="text-muted-foreground">{k}</span>
                  <span className="font-medium">{v}</span>
                </div>
              ))}
              <div className="flex justify-between rounded-xl bg-muted/60 px-4 py-2.5">
                <span className="text-muted-foreground">{t("customers.viewModalStatus")}</span>
                <StatusBadge status={viewing.status} />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("customers.deleteTitle", { name: toDelete?.name })}
            </AlertDialogTitle>
            <AlertDialogDescription>{t("customers.deleteDesc")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              className="rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (toDelete) deleteCustomer(toDelete.id);
                toast.success(t("customers.customerDeletedToast"));
                setToDelete(null);
              }}
            >
              {t("common.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

export default CustomersPage;
