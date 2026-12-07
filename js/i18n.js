import { en } from "./locales/en.js?v=4";
import { es } from "./locales/es.js?v=4";
import { ru } from "./locales/ru.js?v=4";

export const SUPPORTED_LOCALES = ["en", "es", "ru"];
export const READY_LOCALES = new Set(["en", "ru"]);

const DICTS = { en, es, ru };

function deepMerge(base, override) {
  if (!override || typeof override !== "object") return base;
  if (Array.isArray(base)) return Array.isArray(override) && override.length ? override : base;
  const out = { ...base };
  for (const key of Object.keys(override)) {
    const val = override[key];
    if (val === undefined || val === null || val === "") continue;
    if (typeof val === "object" && !Array.isArray(val) && typeof base[key] === "object" && !Array.isArray(base[key])) {
      out[key] = deepMerge(base[key], val);
    } else {
      out[key] = val;
    }
  }
  return out;
}

export function getInitialLocale() {
  const params = new URLSearchParams(window.location.search);
  const urlLang = (params.get("lang") || "").toLowerCase();
  if (SUPPORTED_LOCALES.includes(urlLang)) return urlLang;

  const saved = (localStorage.getItem("yurami_lang") || "").toLowerCase();
  if (SUPPORTED_LOCALES.includes(saved)) return saved;

  return "en";
}

export function setLocale(lang) {
  if (!SUPPORTED_LOCALES.includes(lang)) return;
  localStorage.setItem("yurami_lang", lang);
  document.documentElement.lang = lang;
}

export function getDict(lang) {
  if (lang === "en" || !DICTS[lang]) return en;
  return deepMerge(en, DICTS[lang]);
}
