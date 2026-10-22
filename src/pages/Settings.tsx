import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { useForm } from "react-hook-form";
import { Store, Upload } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/kit/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useStore, type StoreSettings } from "@/lib/store";
import i18n, { LANGUAGE_STORAGE_KEY, SUPPORTED_LANGUAGES, toLanguageCode } from "@/i18n";

function SettingsPage() {
  const { t } = useTranslation();
  useDocumentMeta({
    title: `${t("settings.title")} — ${t("common.appName")}`,
    description: t("settings.subtitle"),
  });
  const { settings, updateSettings, dark, toggleDark } = useStore();
  const form = useForm<StoreSettings>({ defaultValues: settings });

  useEffect(() => {
    form.setValue("language", settings.language);
  }, [settings.language, form]);

  function handleLanguageChange(lang: string) {
    form.setValue("language", lang);
    const code = toLanguageCode(lang);
    i18n.changeLanguage(code);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
    updateSettings({ language: lang });
  }

  function onSubmit(values: StoreSettings) {
    updateSettings(values);
    toast.success(t("settings.savedToast"));
  }

  return (
    <>
      <PageHeader title={t("settings.title")} subtitle={t("settings.subtitle")} />

      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 lg:grid-cols-3">
        <div className="card-soft space-y-4 p-6 lg:col-span-2">
          <div>
            <h2 className="text-base font-semibold">{t("settings.storeInfo")}</h2>
            <p className="text-xs text-muted-foreground">{t("settings.storeInfoDesc")}</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="gradient-brand grid size-16 place-items-center rounded-2xl text-primary-foreground">
              <Store className="size-7" />
            </div>
            <Button
              type="button"
              variant="outline"
              className="rounded-xl"
              onClick={() => toast.info(t("settings.logoUploadToast"))}
            >
              <Upload className="size-4" /> {t("settings.uploadLogo")}
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="storeName">{t("settings.storeName")}</Label>
              <Input
                id="storeName"
                className="rounded-xl"
                {...form.register("storeName", { required: t("settings.storeNameRequired") })}
              />
              {form.formState.errors.storeName && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.storeName.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="ownerName">{t("settings.ownerName")}</Label>
              <Input
                id="ownerName"
                className="rounded-xl"
                {...form.register("ownerName", { required: t("settings.ownerNameRequired") })}
              />
              {form.formState.errors.ownerName && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.ownerName.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="gst">{t("settings.gstNumber")}</Label>
              <Input id="gst" className="rounded-xl" {...form.register("gst")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">{t("settings.phone")}</Label>
              <Input id="phone" className="rounded-xl" {...form.register("phone")} />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="semail">{t("settings.email")}</Label>
              <Input
                id="semail"
                type="email"
                className="rounded-xl"
                {...form.register("email", {
                  pattern: { value: /^\S+@\S+\.\S+$/, message: t("settings.emailValid") },
                })}
              />
              {form.formState.errors.email && (
                <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
              )}
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="address">{t("settings.address")}</Label>
              <Textarea
                id="address"
                rows={3}
                className="rounded-xl"
                {...form.register("address")}
              />
            </div>
          </div>
        </div>

        <div className="card-soft h-fit space-y-5 p-6">
          <div>
            <h2 className="text-base font-semibold">{t("settings.preferences")}</h2>
            <p className="text-xs text-muted-foreground">{t("settings.preferencesDesc")}</p>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-border p-3">
            <div>
              <p className="text-sm font-medium">{t("settings.darkMode")}</p>
              <p className="text-xs text-muted-foreground">{t("settings.darkModeDesc")}</p>
            </div>
            <Switch checked={dark} onCheckedChange={toggleDark} />
          </div>

          <div className="space-y-2">
            <Label>{t("settings.language")}</Label>
            <Select value={form.watch("language")} onValueChange={handleLanguageChange}>
              <SelectTrigger className="rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SUPPORTED_LANGUAGES.map((l) => (
                  <SelectItem key={l} value={l}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" className="w-full rounded-xl">
            {t("settings.saveChanges")}
          </Button>
        </div>
      </form>
    </>
  );
}

export default SettingsPage;
