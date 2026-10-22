import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  value: string;
  growth: number;
  hint: string;
  icon: LucideIcon;
  index?: number;
};

export function StatCard({ label, value, growth, hint, icon: Icon, index = 0 }: Props) {
  const up = growth >= 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35, ease: "easeOut" }}
      className="card-soft group p-5 transition-shadow hover:shadow-[var(--shadow-lift)]"
    >
      <div className="flex items-start justify-between">
        <div className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground transition-transform group-hover:scale-105">
          <Icon className="size-5" />
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold",
            up ? "bg-accent text-accent-foreground" : "bg-destructive/10 text-destructive",
          )}
        >
          {up ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
          {Math.abs(growth)}%
        </span>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    </motion.div>
  );
}
