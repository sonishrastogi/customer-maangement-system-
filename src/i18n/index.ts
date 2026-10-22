import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { en } from "./locales/en";
import { hi } from "./locales/hi";
import { ta } from "./locales/ta";

export const LANGUAGE_STORAGE_KEY = "freshcart_language";

export type LanguageCode = "en" | "hi" | "ta";
export type LanguageName = "English" | "हिन्दी" | "தமிழ்";

export const SUPPORTED_LANGUAGES: LanguageName[] = ["English", "हिन्दी", "தமிழ்"];

export function toLanguageCode(val: string): LanguageCode {
  const normalized = val.trim().toLowerCase();
  if (normalized === "hi" || normalized === "हिन्दी" || normalized === "hindi") {
    return "hi";
  }
  if (normalized === "ta" || normalized === "தமிழ்" || normalized === "tamil") {
    return "ta";
  }
  return "en";
}

export function toLanguageName(code: string): LanguageName {
  const c = toLanguageCode(code);
  if (c === "hi") return "हिन्दी";
  if (c === "ta") return "தமிழ்";
  return "English";
}

function getInitialLanguage(): LanguageCode {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved) {
      return toLanguageCode(saved);
    }
  }
  return "en";
}

const initialLng = getInitialLanguage();

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
    ta: { translation: ta },
  },
  lng: initialLng,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false, // React already escapes values
  },
  react: {
    useSuspense: false,
  },
});

// Update <html lang="..."> attribute on init and change
if (typeof document !== "undefined") {
  document.documentElement.lang = initialLng;
  i18n.on("languageChanged", (lng) => {
    document.documentElement.lang = lng;
  });
}

export default i18n;
