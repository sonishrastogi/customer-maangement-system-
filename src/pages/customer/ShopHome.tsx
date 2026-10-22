import { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { motion } from "motion/react";
import { ShoppingBasket, Tag, ShoppingCart, Plus, Minus } from "lucide-react";
import { useStore, money } from "@/lib/store";
import { useCart } from "@/lib/cart";
import { categories } from "@/data/mock";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { useCustomerAuth } from "@/lib/auth";

// ─── Context from CustomerLayout ──────────────────────────────────────────────

type ShopContext = {
  activeCategory: string;
  searchQuery: string;
};

// ─── Stock helpers ────────────────────────────────────────────────────────────

function getStockLabel(stock: number, t: (k: string) => string) {
  if (stock === 0)
    return { label: t("customer.outOfStock"), color: "text-destructive bg-destructive/10" };
  if (stock <= 20) return { label: t("customer.lowStock"), color: "text-warning bg-warning/10" };
  return { label: t("customer.inStock"), color: "text-success bg-success/10" };
}

function discountPct(price: number, mrp: number) {
  if (mrp <= price) return null;
  return Math.round(((mrp - price) / mrp) * 100);
}

// ─── Category emoji map ───────────────────────────────────────────────────────

const categoryEmoji: Record<string, string> = {
  "Fruits & Vegetables": "🥬",
  "Dairy & Eggs": "🥛",
  Bakery: "🍞",
  Beverages: "🧃",
  Snacks: "🍪",
  Household: "🧴",
};

// ─── Component ────────────────────────────────────────────────────────────────

function ShopHome() {
  const { t } = useTranslation();
  useDocumentMeta({
    title: `${t("customer.allProducts")} — ${t("common.brand")}`,
    description: t("customer.heroDescription"),
  });

  const { customer } = useCustomerAuth();
  const { products } = useStore();
  const { addToCart, updateQuantity, getItemQuantity } = useCart();
  const { activeCategory, searchQuery } = useOutletContext<ShopContext>();

  // Filter & sort products from the SAME store used by admin
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const matchQ = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [products, activeCategory, searchQuery]);

  const inStockCount = filteredProducts.filter((p) => p.stock > 0).length;

  return (
    <div className="space-y-6">
      {/* ── Welcome banner ─────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="gradient-brand overflow-hidden rounded-2xl p-6 text-primary-foreground shadow-[var(--shadow-lift)]"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium opacity-85">
              {t("customer.welcomeGreeting", { name: customer?.name?.split(" ")[0] || "" })}
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">
              {t("customer.heroQuestion")}
            </h1>
            <p className="mt-1 text-sm opacity-80">
              {t("customer.heroNotice", { count: inStockCount })}
            </p>
          </div>
          <div className="mt-4 hidden sm:mt-0 sm:flex sm:gap-3">
            {["🥬", "🍞", "🥛"].map((e, i) => (
              <motion.div
                key={e}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="grid size-14 place-items-center rounded-2xl bg-primary-foreground/15 text-3xl backdrop-blur"
              >
                {e}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Category stats row ─────────────────────────────────────── */}
      {activeCategory === "All" && searchQuery === "" && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat && p.stock > 0).length;
            return (
              <div
                key={cat}
                className="card-soft flex min-w-[140px] flex-col items-center gap-2 p-4 text-center"
              >
                <span className="text-3xl">{categoryEmoji[cat] ?? "🛒"}</span>
                <p className="text-xs font-medium leading-tight">{t(`categories.${cat}`, cat)}</p>
                <p className="text-xs text-muted-foreground">
                  {t("customer.itemsCount", { count })}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Results heading ────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          {activeCategory === "All" && !searchQuery
            ? t("customer.allProducts")
            : activeCategory !== "All"
              ? t(`categories.${activeCategory}`, activeCategory)
              : t("customer.resultsFor", { query: searchQuery })}
        </h2>
        <span className="text-sm text-muted-foreground">
          {filteredProducts.length === 1
            ? t("customer.productsCount_one", { count: 1 })
            : t("customer.productsCount_other", { count: filteredProducts.length })}
        </span>
      </div>

      {/* ── Product grid ───────────────────────────────────────────── */}
      {filteredProducts.length === 0 ? (
        <div className="card-soft flex flex-col items-center justify-center gap-4 py-16 text-center">
          <ShoppingBasket className="size-12 text-muted-foreground/40" />
          <div>
            <p className="font-semibold">{t("customer.noProductsTitle")}</p>
            <p className="mt-1 text-sm text-muted-foreground">{t("customer.noProductsDesc")}</p>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product, i) => {
            const { label: stockLbl, color: stockColor } = getStockLabel(product.stock, t);
            const discount = discountPct(product.price, product.mrp);
            const outOfStock = product.stock === 0;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.025, duration: 0.3 }}
                whileHover={outOfStock ? {} : { y: -4 }}
                className={[
                  "card-soft group flex flex-col overflow-hidden transition-shadow",
                  outOfStock ? "opacity-60" : "hover:shadow-[var(--shadow-lift)]",
                ].join(" ")}
              >
                {/* Product image area */}
                <div className="relative grid h-36 place-items-center bg-muted/60 text-5xl transition-transform duration-300 group-hover:scale-105">
                  <span>{product.image}</span>

                  {/* Discount badge */}
                  {discount && !outOfStock && (
                    <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
                      <Tag className="size-2.5" />
                      {discount}% {t("customer.off")}
                    </div>
                  )}

                  {/* Out of stock overlay */}
                  {outOfStock && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-[2px]">
                      <span className="rounded-lg bg-background/90 px-3 py-1 text-xs font-semibold text-muted-foreground shadow">
                        {t("customer.outOfStock")}
                      </span>
                    </div>
                  )}
                </div>

                {/* Product info */}
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    {t(`categories.${product.category}`, product.category)}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm font-semibold leading-snug">
                    {product.name}
                  </p>

                  {product.description && (
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {product.description}
                    </p>
                  )}

                  <div className="mt-3 flex items-end justify-between">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-base font-bold">{money(product.price)}</span>
                      {product.mrp > product.price && (
                        <span className="text-xs text-muted-foreground line-through">
                          {money(product.mrp)}
                        </span>
                      )}
                    </div>
                    {/* Stock badge */}
                    <span
                      className={[
                        "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                        stockColor,
                      ].join(" ")}
                    >
                      {stockLbl}
                    </span>
                  </div>

                  {/* Add to cart / Quantity controls */}
                  {(() => {
                    const qtyInCart = getItemQuantity(product.id);
                    if (qtyInCart > 0 && !outOfStock) {
                      return (
                        <div className="mt-4 flex h-9 items-center justify-between rounded-xl border border-primary/40 bg-primary/5 p-1">
                          <button
                            id={`decrease-cart-${product.id}`}
                            onClick={() => updateQuantity(product.id, qtyInCart - 1)}
                            className="grid size-7 place-items-center rounded-lg bg-card text-foreground shadow-sm hover:bg-muted active:scale-95 transition-all"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="text-xs font-bold text-foreground">
                            {qtyInCart} in cart
                          </span>
                          <button
                            id={`increase-cart-${product.id}`}
                            onClick={() => updateQuantity(product.id, qtyInCart + 1)}
                            disabled={qtyInCart >= product.stock}
                            className="grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 transition-all"
                            aria-label="Increase quantity"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                      );
                    }

                    return (
                      <button
                        id={`add-to-cart-${product.id}`}
                        disabled={outOfStock}
                        className={[
                          "mt-4 w-full h-9 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2",
                          outOfStock
                            ? "cursor-not-allowed bg-muted text-muted-foreground"
                            : "gradient-brand text-primary-foreground shadow-[var(--shadow-soft)] hover:opacity-90 active:scale-[0.98]",
                        ].join(" ")}
                        onClick={() => {
                          if (!outOfStock) {
                            addToCart(product);
                          }
                        }}
                      >
                        <ShoppingCart className="size-4" />
                        {outOfStock ? t("customer.unavailable") : t("customer.addToCart")}
                      </button>
                    );
                  })()}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ShopHome;
