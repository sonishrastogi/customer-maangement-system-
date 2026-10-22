import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { Loader2, LockKeyhole, Mail, ShoppingBasket, Leaf, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCustomerAuth } from "@/lib/auth";
import { useDocumentMeta } from "@/hooks/use-document-meta";

type FormValues = { email: string; password: string };

const DEMO_HINT_EMAIL = "aarav.sharma@mail.com";
const DEMO_PASSWORD = "customer123";

function CustomerLoginPage() {
  const { t } = useTranslation();
  useDocumentMeta({
    title: `${t("customer.loginTitle")} — ${t("common.brand")}`,
    description: t("customer.loginSubtitle"),
  });

  const { loginCustomer } = useCustomerAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const form = useForm<FormValues>({
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 800));

      const result = loginCustomer(values.email, values.password);
      if (result === "ok") {
        toast.success(t("customer.loginWelcomeToast"));
        navigate("/shop");
      } else {
        toast.error(t("customer.loginInvalidToast"));
        form.setError("email", { message: " " });
        form.setError("password", {
          message: t("customer.loginErrorMsg"),
        });
      }
    } finally {
      setLoading(false);
    }
  }

  function fillDemo() {
    form.setValue("email", DEMO_HINT_EMAIL);
    form.setValue("password", DEMO_PASSWORD);
    form.clearErrors();
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* ── Left panel (brand) ─────────────────────────────────────── */}
      <div className="gradient-brand relative hidden flex-col justify-between overflow-hidden p-12 text-primary-foreground lg:flex">
        <div className="absolute -right-20 -top-24 size-80 rounded-full bg-primary-foreground/10 blur-2xl" />
        <div className="absolute -bottom-24 -left-16 size-72 rounded-full bg-primary-foreground/10 blur-2xl" />

        {/* logo */}
        <div className="relative flex items-center gap-3">
          <div className="grid size-11 place-items-center rounded-xl bg-primary-foreground/20 backdrop-blur">
            <ShoppingBasket className="size-6" />
          </div>
          <div>
            <span className="text-lg font-semibold">{t("common.brand")}</span>
            <p className="text-xs opacity-75">{t("customer.heroStoreSubtitle")}</p>
          </div>
        </div>

        {/* hero content */}
        <div className="relative space-y-6">
          <div className="grid grid-cols-4 gap-3">
            {["🥬", "🍞", "🥛", "🍎", "🧃", "🥚", "🍫", "🥦"].map((e, i) => (
              <motion.div
                key={e}
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
                className="grid aspect-square place-items-center rounded-2xl bg-primary-foreground/15 text-3xl backdrop-blur"
              >
                {e}
              </motion.div>
            ))}
          </div>
          <h1 className="max-w-md text-4xl font-semibold leading-tight tracking-tight">
            {t("customer.heroHeading")}
          </h1>
          <p className="max-w-md text-sm opacity-90">{t("customer.heroDescription")}</p>
        </div>

        {/* footer */}
        <div className="relative flex items-center gap-2 text-xs opacity-90">
          <Leaf className="size-4" /> {t("customer.heroTrustBadge")}
        </div>
      </div>

      {/* ── Right panel (form) ────────────────────────────────────── */}
      <div className="flex items-center justify-center bg-surface px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="card-soft w-full max-w-md p-8"
        >
          {/* mobile logo */}
          <div className="mb-6 flex items-center gap-3 lg:hidden">
            <div className="gradient-brand grid size-10 place-items-center rounded-xl text-primary-foreground">
              <ShoppingBasket className="size-5" />
            </div>
            <span className="font-semibold">{t("common.brand")}</span>
          </div>

          {/* customer badge */}
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            <ShoppingBasket className="size-3" /> {t("customer.portalBadge")}
          </div>

          <h2 className="text-2xl font-semibold tracking-tight">{t("customer.loginTitle")}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t("customer.loginSubtitle")}</p>

          <form className="mt-6 space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            {/* email */}
            <div className="space-y-2">
              <Label htmlFor="customer-email">{t("customer.email")}</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="customer-email"
                  type="email"
                  autoComplete="email"
                  className="h-11 rounded-xl pl-9"
                  placeholder={t("customer.loginEmailPlaceholder")}
                  {...form.register("email", {
                    required: t("login.emailRequired"),
                    pattern: { value: /^\S+@\S+\.\S+$/, message: t("login.emailValid") },
                  })}
                />
              </div>
              {form.formState.errors.email?.message?.trim() && (
                <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
              )}
            </div>

            {/* password */}
            <div className="space-y-2">
              <Label htmlFor="customer-password">{t("customer.password")}</Label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="customer-password"
                  type="password"
                  autoComplete="current-password"
                  className="h-11 rounded-xl pl-9"
                  placeholder={t("customer.loginPasswordPlaceholder")}
                  {...form.register("password", {
                    required: t("login.passwordRequired"),
                    minLength: { value: 6, message: t("login.passwordMin") },
                  })}
                />
              </div>
              {form.formState.errors.password && (
                <p className="text-xs text-destructive">{form.formState.errors.password.message}</p>
              )}
            </div>

            <Button
              type="submit"
              id="customer-login-btn"
              className="h-11 w-full rounded-xl"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> {t("customer.loginSigningIn")}
                </>
              ) : (
                <>
                  {t("customer.loginSignIn")} <ArrowRight className="size-4" />
                </>
              )}
            </Button>
          </form>

          {/* demo hint */}
          <div className="mt-6 rounded-xl border border-dashed border-border bg-muted/50 p-4 text-xs text-muted-foreground">
            <p className="mb-2 font-semibold text-foreground">{t("customer.demoCredentials")}</p>
            <p>
              <span className="font-medium">{t("customer.demoEmailLabel")}</span>{" "}
              <code className="rounded bg-muted px-1">{DEMO_HINT_EMAIL}</code>
            </p>
            <p>
              <span className="font-medium">{t("customer.demoPasswordLabel")}</span>{" "}
              <code className="rounded bg-muted px-1">{DEMO_PASSWORD}</code>
            </p>
            <button
              type="button"
              onClick={fillDemo}
              className="mt-2 font-medium text-primary hover:underline"
            >
              {t("customer.autoFillDemo")}
            </button>
          </div>

          {/* admin link */}
          <p className="mt-6 text-center text-xs text-muted-foreground">
            {t("customer.storeStaffPrompt")}{" "}
            <Link to="/admin/login" className="font-medium text-primary hover:underline">
              {t("customer.adminLoginLink")}
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default CustomerLoginPage;
