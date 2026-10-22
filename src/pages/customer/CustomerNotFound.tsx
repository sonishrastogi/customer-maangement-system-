import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ShoppingBasket } from "lucide-react";
import { useDocumentMeta } from "@/hooks/use-document-meta";

function CustomerNotFound() {
  const { t } = useTranslation();
  useDocumentMeta({
    title: `${t("notFound.title")} — ${t("common.brand")}`,
    description: t("notFound.customerDescription"),
  });

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
      <div className="gradient-brand grid size-20 place-items-center rounded-3xl text-4xl text-primary-foreground shadow-[var(--shadow-lift)]">
        <ShoppingBasket className="size-10" />
      </div>
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">{t("notFound.code")}</h1>
        <p className="text-lg font-semibold">{t("notFound.title")}</p>
        <p className="text-sm text-muted-foreground">{t("notFound.customerDescription")}</p>
      </div>
      <Link
        to="/shop"
        className="gradient-brand rounded-xl px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-opacity hover:opacity-90"
      >
        {t("notFound.backToShop")}
      </Link>
    </div>
  );
}

export default CustomerNotFound;
