import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Loader2, LockKeyhole, Mail, ShoppingBasket, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

type FormValues = { email: string; password: string; remember: boolean };

function LoginPage() {
  const { t } = useTranslation();
  useDocumentMeta({
    title: `${t("login.welcomeBack")} — ${t("common.appName")}`,
    description: t("login.subtitle"),
  });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const form = useForm<FormValues>({
    defaultValues: { email: "owner@freshcart.store", password: "freshcart", remember: true },
  });

  function onSubmit() {
    setLoading(true);
    setTimeout(() => {
      toast.success(t("login.welcomeToast"));
      navigate("/dashboard");
    }, 1100);
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="gradient-brand relative hidden flex-col justify-between overflow-hidden p-12 text-primary-foreground lg:flex">
        <div className="absolute -right-20 -top-24 size-80 rounded-full bg-primary-foreground/10 blur-2xl" />
        <div className="absolute -bottom-24 -left-16 size-72 rounded-full bg-primary-foreground/10 blur-2xl" />
        <div className="relative flex items-center gap-3">
          <div className="grid size-11 place-items-center rounded-xl bg-primary-foreground/20 backdrop-blur">
            <ShoppingBasket className="size-6" />
          </div>
          <span className="text-lg font-semibold">{t("common.brand")}</span>
        </div>

        <div className="relative space-y-6">
          <div className="grid grid-cols-4 gap-3">
            {["🥬", "🍞", "🥛", "🍎", "🧃", "🥚", "🧀", "🍫"].map((e, i) => (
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
            {t("login.heroTitle")}
          </h1>
          <p className="max-w-md text-sm opacity-90">{t("login.heroSubtitle")}</p>
        </div>

        <div className="relative flex items-center gap-2 text-xs opacity-90">
          <Sparkles className="size-4" /> {t("login.heroBadge")}
        </div>
      </div>

      <div className="flex items-center justify-center bg-surface px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="card-soft w-full max-w-md p-8"
        >
          <div className="mb-6 flex items-center gap-3 lg:hidden">
            <div className="gradient-brand grid size-10 place-items-center rounded-xl text-primary-foreground">
              <ShoppingBasket className="size-5" />
            </div>
            <span className="font-semibold">{t("common.brand")}</span>
          </div>

          <h2 className="text-2xl font-semibold tracking-tight">{t("login.welcomeBack")}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t("login.subtitle")}</p>

          <form className="mt-6 space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-2">
              <Label htmlFor="email">{t("login.email")}</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  className="h-11 rounded-xl pl-9"
                  {...form.register("email", {
                    required: t("login.emailRequired"),
                    pattern: { value: /^\S+@\S+\.\S+$/, message: t("login.emailValid") },
                  })}
                />
              </div>
              {form.formState.errors.email && (
                <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{t("login.password")}</Label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  className="h-11 rounded-xl pl-9"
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

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <Checkbox
                  checked={form.watch("remember")}
                  onCheckedChange={(v) => form.setValue("remember", v === true)}
                />
                {t("login.rememberMe")}
              </label>
              <button
                type="button"
                className="text-sm font-medium text-primary hover:underline"
                onClick={() => toast.info(t("login.forgotPasswordToast"))}
              >
                {t("login.forgotPassword")}
              </button>
            </div>

            <Button type="submit" className="h-11 w-full rounded-xl" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> {t("login.signingIn")}
                </>
              ) : (
                t("login.signIn")
              )}
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            {t("login.customerPrompt")}{" "}
            <Link to="/shop/login" className="font-medium text-primary hover:underline">
              {t("login.customerLink")}
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default LoginPage;
