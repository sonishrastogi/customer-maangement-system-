import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  Users,
  Package,
  ReceiptText,
  Settings,
  LogOut,
  ShoppingBasket,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const navItems = [
  { key: "dashboard", url: "/dashboard", icon: LayoutDashboard },
  { key: "customers", url: "/customers", icon: Users },
  { key: "products", url: "/products", icon: Package },
  { key: "billing", url: "/billing", icon: ReceiptText },
  { key: "settings", url: "/settings", icon: Settings },
] as const;

type Props = {
  collapsed: boolean;
  onToggle?: () => void;
  onNavigate?: () => void;
  storeName: string;
};

export function Sidebar({ collapsed, onToggle, onNavigate, storeName }: Props) {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-300 ease-out",
        collapsed ? "w-[76px]" : "w-64",
      )}
    >
      <div className="flex h-16 items-center gap-3 px-4">
        <div className="gradient-brand grid size-10 shrink-0 place-items-center rounded-xl text-primary-foreground shadow-[var(--shadow-soft)]">
          <ShoppingBasket className="size-5" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-sidebar-foreground">{storeName}</p>
            <p className="text-[11px] text-muted-foreground">{t("common.storeManager")}</p>
          </div>
        )}
      </div>

      <nav className="mt-2 flex flex-1 flex-col gap-1 px-3">
        {navItems.map((item) => {
          const active = pathname === item.url;
          const title = t(`nav.${item.key}`);
          return (
            <Link
              key={item.url}
              to={item.url}
              onClick={onNavigate}
              title={collapsed ? title : undefined}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-[var(--shadow-soft)]"
                  : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
              )}
            >
              <item.icon
                className={cn("size-[18px] shrink-0 transition-transform group-hover:scale-110")}
              />
              {!collapsed && <span className="truncate">{title}</span>}
              {active && !collapsed && (
                <span className="ml-auto size-1.5 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-1 p-3">
        {onToggle && (
          <button
            onClick={onToggle}
            className="hidden w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-foreground lg:flex"
          >
            {collapsed ? (
              <PanelLeftOpen className="size-[18px]" />
            ) : (
              <PanelLeftClose className="size-[18px]" />
            )}
            {!collapsed && <span>{t("nav.collapse")}</span>}
          </button>
        )}
        <Link
          to="/admin/login"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="size-[18px]" />
          {!collapsed && <span>{t("nav.logout")}</span>}
        </Link>
      </div>
    </aside>
  );
}
