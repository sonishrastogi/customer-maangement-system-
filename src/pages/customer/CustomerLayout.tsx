import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import {
  ShoppingBasket,
  Search,
  User,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Moon,
  Sun,
  ShoppingCart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CustomerGuard } from "@/components/customer/CustomerGuard";
import { useCustomerAuth } from "@/lib/auth";
import { useStore } from "@/lib/store";
import { useCart } from "@/lib/cart";
import { CartSheet } from "@/components/customer/CartSheet";
import { categories } from "@/data/mock";
import { toast } from "sonner";

const NAV_CATEGORIES = ["All", ...categories];

function CustomerNavbar({
  onCategoryChange,
  activeCategory,
  searchQuery,
  onSearchChange,
}: {
  onCategoryChange: (cat: string) => void;
  activeCategory: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}) {
  const { t } = useTranslation();
  const { customer, logoutCustomer } = useCustomerAuth();
  const { dark, toggleDark } = useStore();
  const { totalItems, openCart } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function handleLogout() {
    logoutCustomer();
    toast.success(t("customer.signOutToast"));
    navigate("/shop/login");
  }

  const initials = customer?.name
    ? customer.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "?";

  return (
    <header className="glass sticky top-0 z-30 border-b border-border">
      {/* ── Main bar ──────────────────────────────────────────────── */}
      <div className="flex h-16 items-center gap-3 px-4 md:px-6">
        {/* Logo */}
        <Link to="/shop" className="flex items-center gap-2.5 shrink-0">
          <div className="gradient-brand grid size-9 place-items-center rounded-xl text-primary-foreground shadow-[var(--shadow-soft)]">
            <ShoppingBasket className="size-5" />
          </div>
          <span className="hidden font-semibold sm:block">{t("common.brand")}</span>
        </Link>

        {/* Search */}
        <div className="relative hidden max-w-sm flex-1 sm:block mx-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="shop-search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t("customer.searchPlaceholder")}
            className="h-10 rounded-xl pl-9"
          />
        </div>

        <div className="ml-auto flex items-center gap-1.5">
          {/* Shopping Cart button */}
          <Button
            id="customer-cart-btn"
            variant="ghost"
            size="icon"
            className="relative rounded-xl"
            onClick={openCart}
            aria-label="View shopping cart"
          >
            <ShoppingCart className="size-[18px]" />
            {totalItems > 0 && (
              <span className="gradient-brand absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full text-[10px] font-bold text-primary-foreground shadow-sm">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </Button>

          {/* Dark mode toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl"
            onClick={toggleDark}
            aria-label={t("nav.toggleDarkMode")}
          >
            {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
          </Button>

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                id="customer-user-menu"
                className="flex items-center gap-2 rounded-xl p-1 pr-2 transition-colors hover:bg-muted"
              >
                <Avatar className="size-8">
                  <AvatarFallback className="bg-accent text-xs font-semibold text-accent-foreground">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden text-left md:block">
                  <p className="text-xs font-semibold leading-tight">{customer?.name}</p>
                  <p className="text-[11px] leading-tight text-muted-foreground">
                    {t("customer.myAccount")}
                  </p>
                </div>
                <ChevronDown className="hidden size-4 text-muted-foreground md:block" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuLabel className="flex flex-col gap-0.5">
                <span>{customer?.name}</span>
                <span className="text-xs font-normal text-muted-foreground">{customer?.email}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onSelect={() => toast.info(t("customer.profileToast"))}
                className="gap-2"
              >
                <User className="size-4" /> {t("customer.myProfile")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                id="customer-logout-btn"
                onSelect={handleLogout}
                className="gap-2 text-destructive focus:text-destructive"
              >
                <LogOut className="size-4" /> {t("customer.signOut")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile hamburger */}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl lg:hidden"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={t("customer.toggleMobileMenu")}
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {/* ── Category pills (desktop) ──────────────────────────────── */}
      <div className="hidden overflow-x-auto border-t border-border lg:block">
        <div className="flex h-11 items-center gap-1 px-6">
          {NAV_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={[
                "h-8 shrink-0 rounded-lg px-3 text-sm font-medium transition-colors",
                activeCategory === cat
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              ].join(" ")}
            >
              {cat === "All" ? t("customer.all") : t(`categories.${cat}`, cat)}
            </button>
          ))}
        </div>
      </div>

      {/* ── Mobile search + category dropdown ────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border lg:hidden"
          >
            <div className="space-y-3 p-4">
              {/* Mobile search */}
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={t("customer.searchPlaceholder")}
                  className="h-10 rounded-xl pl-9"
                />
              </div>
              {/* Mobile cart quick button */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openCart();
                }}
                className="flex w-full items-center justify-between rounded-xl border border-border bg-card p-3 text-sm font-semibold transition-colors hover:bg-muted"
              >
                <span className="flex items-center gap-2">
                  <ShoppingCart className="size-4 text-primary" />
                  Shopping Cart
                </span>
                <span className="gradient-brand rounded-full px-2.5 py-0.5 text-xs text-primary-foreground font-bold">
                  {totalItems} {totalItems === 1 ? "item" : "items"}
                </span>
              </button>

              {/* Mobile categories */}
              <div className="flex flex-wrap gap-2">
                {NAV_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      onCategoryChange(cat);
                      setMobileMenuOpen(false);
                    }}
                    className={[
                      "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                      activeCategory === cat
                        ? "bg-accent text-accent-foreground"
                        : "bg-muted text-muted-foreground hover:text-foreground",
                    ].join(" ")}
                  >
                    {cat === "All" ? t("customer.all") : t(`categories.${cat}`, cat)}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function CustomerLayout() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <CustomerGuard>
      <div className="flex min-h-screen flex-col bg-surface">
        <CustomerNavbar
          onCategoryChange={setActiveCategory}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Global Cart Slide-out Drawer */}
        <CartSheet />

        <main className="flex-1 px-4 py-6 md:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="mx-auto w-full max-w-7xl"
            >
              {/* Pass category + search filter down via Outlet context */}
              <Outlet context={{ activeCategory, searchQuery }} />
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="border-t border-border bg-card px-6 py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 sm:flex-row sm:justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBasket className="size-4 text-primary" />
              <span className="text-sm font-semibold">{t("common.brand")}</span>
            </div>
            <p className="text-center text-xs text-muted-foreground">{t("customer.footerText")}</p>
          </div>
        </footer>
      </div>
    </CustomerGuard>
  );
}

export default CustomerLayout;
