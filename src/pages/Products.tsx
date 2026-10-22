import { useDocumentMeta } from "@/hooks/use-document-meta";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { LayoutGrid, List, Pencil, Plus, Search, Trash2, ImagePlus, Package } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { PageHeader } from "@/components/kit/PageHeader";
import { EmptyState } from "@/components/kit/EmptyState";
import { StatusBadge } from "@/components/kit/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { categories, type Product } from "@/data/mock";

type FormValues = {
  name: string;
  category: string;
  price: number;
  mrp: number;
  stock: number;
  sku: string;
  description: string;
  image: string;
};

const stockStatus = (stock: number) =>
  stock === 0 ? "out of stock" : stock <= 20 ? "low stock" : "in stock";

function ProductsPage() {
  const { t } = useTranslation();
  const { products, saveProduct, deleteProduct } = useStore();

  useDocumentMeta({
    title: `${t("products.title")} — ${t("common.appName")}`,
    description: t("products.subtitle", {
      productsCount: products.length,
      catCount: categories.length,
    }),
  });

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("name");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [toDelete, setToDelete] = useState<Product | null>(null);

  const form = useForm<FormValues>({
    defaultValues: {
      name: "",
      category: categories[0] ?? "",
      price: 0,
      mrp: 0,
      stock: 0,
      sku: "",
      description: "",
      image: "🛒",
    },
  });
  const preview = form.watch("image");

  const list = useMemo(() => {
    const q = query.toLowerCase();
    const out = products.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)),
    );
    return out.sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "stock") return a.stock - b.stock;
      return a.name.localeCompare(b.name);
    });
  }, [products, query, category, sort]);

  function openCreate() {
    setEditing(null);
    form.reset({
      name: "",
      category: categories[0] ?? "",
      price: 0,
      mrp: 0,
      stock: 0,
      sku: "",
      description: "",
      image: "🛒",
    });
    setOpen(true);
  }

  function openEdit(p: Product) {
    setEditing(p);
    form.reset({ ...p, description: p.description ?? "" });
    setOpen(true);
  }

  function onSubmit(values: FormValues) {
    saveProduct({
      id: editing?.id ?? `PRD-${Math.floor(10 + Math.random() * 89)}`,
      ...values,
      price: Number(values.price),
      mrp: Number(values.mrp),
      stock: Number(values.stock),
    });
    toast.success(editing ? t("products.productUpdatedToast") : t("products.productAddedToast"));
    setOpen(false);
  }

  return (
    <>
      <PageHeader
        title={t("products.title")}
        subtitle={t("products.subtitle", {
          productsCount: products.length,
          catCount: categories.length,
        })}
        actions={
          <Button className="rounded-xl" onClick={openCreate}>
            <Plus className="size-4" /> {t("products.addProduct")}
          </Button>
        }
      />

      <div className="card-soft flex flex-wrap items-center gap-3 p-4">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("products.searchPlaceholder")}
            className="h-10 rounded-xl pl-9"
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="h-10 w-[190px] rounded-xl">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("products.allCategories")}</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c} value={c}>
                {t(`categories.${c}`, c)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger className="h-10 w-[170px] rounded-xl">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">{t("products.sortName")}</SelectItem>
            <SelectItem value="price-asc">{t("products.sortPriceAsc")}</SelectItem>
            <SelectItem value="price-desc">{t("products.sortPriceDesc")}</SelectItem>
            <SelectItem value="stock">{t("products.sortStock")}</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex rounded-xl border border-border p-1">
          <Button
            variant={view === "grid" ? "secondary" : "ghost"}
            size="icon"
            className="size-8 rounded-lg"
            onClick={() => setView("grid")}
            aria-label={t("products.gridView")}
          >
            <LayoutGrid className="size-4" />
          </Button>
          <Button
            variant={view === "table" ? "secondary" : "ghost"}
            size="icon"
            className="size-8 rounded-lg"
            onClick={() => setView("table")}
            aria-label={t("products.tableView")}
          >
            <List className="size-4" />
          </Button>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="card-soft">
          <EmptyState
            icon={Package}
            title={t("products.noMatchTitle")}
            description={t("products.noMatchDesc")}
          />
        </div>
      ) : view === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ y: -4 }}
              className="card-soft group flex flex-col overflow-hidden transition-shadow hover:shadow-[var(--shadow-lift)]"
            >
              <div className="grid h-32 place-items-center bg-muted/70 text-5xl transition-transform duration-300 group-hover:scale-105">
                {p.image}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs text-muted-foreground">
                  {t(`categories.${p.category}`, p.category)}
                </p>
                <p className="mt-0.5 line-clamp-2 text-sm font-semibold">{p.name}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-base font-semibold">{money(p.price)}</span>
                  <span className="text-xs text-muted-foreground line-through">{money(p.mrp)}</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <StatusBadge status={stockStatus(p.stock)} />
                  <span className="text-xs text-muted-foreground">
                    {t("products.leftInStock", { count: p.stock })}
                  </span>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 rounded-xl"
                    onClick={() => openEdit(p)}
                  >
                    <Pencil className="size-3.5" /> {t("common.edit")}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-xl text-destructive hover:text-destructive"
                    onClick={() => setToDelete(p)}
                    aria-label={t("common.delete")}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="card-soft overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-medium">{t("products.productCol")}</th>
                <th className="px-5 py-3 font-medium">{t("products.categoryCol")}</th>
                <th className="px-5 py-3 font-medium">{t("products.priceCol")}</th>
                <th className="px-5 py-3 font-medium">{t("products.mrpCol")}</th>
                <th className="px-5 py-3 font-medium">{t("products.stockCol")}</th>
                <th className="px-5 py-3 font-medium">{t("products.statusCol")}</th>
                <th className="px-5 py-3 text-right font-medium">{t("products.actionsCol")}</th>
              </tr>
            </thead>
            <tbody>
              {list.map((p) => (
                <tr
                  key={p.id}
                  className="border-t border-border transition-colors hover:bg-muted/50"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="grid size-9 place-items-center rounded-lg bg-muted text-lg">
                        {p.image}
                      </span>
                      <div>
                        <p className="font-medium">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">
                    {t(`categories.${p.category}`, p.category)}
                  </td>
                  <td className="px-5 py-3 font-medium">{money(p.price)}</td>
                  <td className="px-5 py-3 text-muted-foreground line-through">{money(p.mrp)}</td>
                  <td className="px-5 py-3">{p.stock}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={stockStatus(p.stock)} />
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-lg"
                        onClick={() => openEdit(p)}
                        aria-label={t("common.edit")}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-lg text-destructive hover:text-destructive"
                        onClick={() => setToDelete(p)}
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

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editing ? t("products.editProduct") : t("products.addProduct")}
            </DialogTitle>
            <DialogDescription>{t("products.dialogDesc")}</DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="flex items-center gap-4">
              <div className="grid size-20 place-items-center rounded-2xl border border-dashed border-border bg-muted text-4xl">
                {preview || <ImagePlus className="size-6 text-muted-foreground" />}
              </div>
              <div className="flex-1 space-y-2">
                <Label htmlFor="image">{t("products.imagePreview")}</Label>
                <Input
                  id="image"
                  className="rounded-xl"
                  placeholder="🥦"
                  {...form.register("image")}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="pname">{t("products.productName")}</Label>
              <Input
                id="pname"
                className="rounded-xl"
                {...form.register("name", { required: t("products.nameRequired") })}
              />
              {form.formState.errors.name && (
                <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>{t("products.category")}</Label>
                <Select
                  value={form.watch("category")}
                  onValueChange={(v) => form.setValue("category", v)}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {t(`categories.${c}`, c)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="sku">{t("products.sku")}</Label>
                <Input
                  id="sku"
                  className="rounded-xl"
                  {...form.register("sku", { required: t("products.skuRequired") })}
                />
                {form.formState.errors.sku && (
                  <p className="text-xs text-destructive">{form.formState.errors.sku.message}</p>
                )}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="price">{t("products.sellingPrice")}</Label>
                <Input
                  id="price"
                  type="number"
                  className="rounded-xl"
                  {...form.register("price", {
                    required: t("products.priceRequired"),
                    min: { value: 1, message: t("products.priceMin") },
                  })}
                />
                {form.formState.errors.price && (
                  <p className="text-xs text-destructive">{form.formState.errors.price.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="mrp">{t("products.mrpCol")}</Label>
                <Input
                  id="mrp"
                  type="number"
                  className="rounded-xl"
                  {...form.register("mrp", {
                    required: t("products.mrpRequired"),
                    min: { value: 1, message: t("products.mrpMin") },
                  })}
                />
                {form.formState.errors.mrp && (
                  <p className="text-xs text-destructive">{form.formState.errors.mrp.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="stock">{t("products.quantity")}</Label>
                <Input
                  id="stock"
                  type="number"
                  className="rounded-xl"
                  {...form.register("stock", {
                    required: t("products.stockRequired"),
                    min: { value: 0, message: t("products.stockMin") },
                  })}
                />
                {form.formState.errors.stock && (
                  <p className="text-xs text-destructive">{form.formState.errors.stock.message}</p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="desc">{t("products.description")}</Label>
              <Textarea
                id="desc"
                rows={3}
                className="rounded-xl"
                {...form.register("description")}
              />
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
                {t("products.saveProduct")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("products.deleteTitle", { name: toDelete?.name })}
            </AlertDialogTitle>
            <AlertDialogDescription>{t("products.deleteDesc")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              className="rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (toDelete) deleteProduct(toDelete.id);
                toast.success(t("products.productDeletedToast"));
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

export default ProductsPage;
