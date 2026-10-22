import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  active: "bg-accent text-accent-foreground",
  paid: "bg-accent text-accent-foreground",
  "in stock": "bg-accent text-accent-foreground",
  pending: "bg-warning/15 text-warning",
  "low stock": "bg-warning/15 text-warning",
  inactive: "bg-muted text-muted-foreground",
  refunded: "bg-destructive/10 text-destructive",
  "out of stock": "bg-destructive/10 text-destructive",
};

const statusKeyMap: Record<string, string> = {
  active: "common.active",
  inactive: "common.inactive",
  paid: "common.paid",
  pending: "common.pending",
  refunded: "common.refunded",
  "in stock": "common.inStock",
  "low stock": "common.lowStock",
  "out of stock": "common.outOfStock",
};

export function StatusBadge({ status }: { status: string }) {
  const { t } = useTranslation();
  const norm = status.toLowerCase();
  const label = statusKeyMap[norm] ? t(statusKeyMap[norm]) : status;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium capitalize",
        tones[norm] ?? "bg-muted text-muted-foreground",
      )}
    >
      <span className="size-1.5 rounded-full bg-current opacity-70" />
      {label}
    </span>
  );
}
