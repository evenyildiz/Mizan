// Kalıcı kayıt: veriler sadece bu cihazda, tarayıcının kendi kayıt alanında
// (localStorage) durur. İnternete hiçbir şey gönderilmez.
//
// Güvenlik önlemleri (veriler asla kaybolmasın):
// - Kayıt bir "sürüm" numarası taşır; ileride yapı değişirse eski kayıt dönüştürülür.
// - Kayıt okunamazsa (bozulmuşsa) üzerine YAZILMAZ: önce ayrı bir yere yedeklenir.
// - Tarayıcıdan "bu verileri silme" izni istenir (destekleyen tarayıcılarda).

import type { Category, Expense, Settings } from "./types";
import { DEFAULT_CATEGORIES, OLD_DEFAULT_COLORS } from "../design/palettes";

/** Galaksi uygulamasına taşınınca karışmasın diye "keto:" ile başlar */
export const STORAGE_KEY = "keto:data";
const CURRENT_VERSION = 1;

/** settings sonradan eklendi; eski kayıtlarda yoksa varsayılan kullanılır */
export type SavedData = { version: number; expenses: Expense[]; categories: Category[]; settings: Settings };

export const DEFAULT_SETTINGS: Settings = { currency: "TRY" };

function readSettings(v: unknown): Settings {
  const s = isObj(v) ? v : {};
  return { currency: typeof s.currency === "string" && s.currency ? s.currency : DEFAULT_SETTINGS.currency };
}

export type LoadResult =
  | { status: "empty" }
  | { status: "ok"; data: SavedData }
  /** kayıt vardı ama okunamadı; ham hali şu anahtara yedeklendi */
  | { status: "corrupt"; backupKey: string; backedUp: boolean };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;

function validExpense(e: unknown): e is Expense {
  return (
    isObj(e) &&
    typeof e.id === "string" &&
    typeof e.amount === "number" &&
    Number.isFinite(e.amount) &&
    typeof e.categoryId === "string" &&
    typeof e.date === "string"
  );
}

function validCategory(c: unknown): c is Category {
  return isObj(c) && typeof c.id === "string" && typeof c.name === "string" && typeof c.emoji === "string";
}

export function loadData(): LoadResult {
  let raw: string | null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return { status: "empty" };
  }
  if (raw == null) return { status: "empty" };

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isObj(parsed) || !Array.isArray(parsed.expenses) || !Array.isArray(parsed.categories)) {
      throw new Error("beklenmeyen yapı");
    }
    // ileride: parsed.version < CURRENT_VERSION ise burada dönüştürülür
    const now = new Date().toISOString();
    const expenses = parsed.expenses.filter(validExpense).map((e) => ({
      ...e,
      currency: e.currency || "TRY",
      createdAt: e.createdAt || now,
      updatedAt: e.updatedAt || now,
    }));
    // eski hazır renkleri taşıyan kategoriler yeni kimliğin renklerine geçer
    const categories = parsed.categories.filter(validCategory).map((c) => {
      const old = OLD_DEFAULT_COLORS[c.id];
      const i = DEFAULT_CATEGORIES.findIndex((d) => d.id === c.id);
      return old && i >= 0 && old.some((o) => o.toLowerCase() === c.color.toLowerCase())
        ? { ...c, color: DEFAULT_CATEGORIES[i].color }
        : c;
    });
    if (categories.length === 0) throw new Error("kategori yok");
    return { status: "ok", data: { version: CURRENT_VERSION, expenses, categories, settings: readSettings(parsed.settings) } };
  } catch {
    // aynı bozuk kayıt zaten yedeklendiyse tekrar yedekleme
    const existing = Object.keys(localStorage).find(
      (k) => k.startsWith("keto:bozuk-kayit:") && localStorage.getItem(k) === raw,
    );
    if (existing) return { status: "corrupt", backupKey: existing, backedUp: true };
    const backupKey = `keto:bozuk-kayit:${new Date().toISOString()}`;
    let backedUp = false;
    try {
      localStorage.setItem(backupKey, raw);
      backedUp = true;
    } catch {
      /* yedeklenemediyse uygulama ana kaydın üstüne hiç yazmaz (store.tsx) */
    }
    return { status: "corrupt", backupKey, backedUp };
  }
}

/** Kaydeder. Başarısız olursa false döner (ör. cihazda yer kalmadı). */
export function saveData(expenses: Expense[], categories: Category[], settings: Settings): boolean {
  try {
    const data: SavedData = { version: CURRENT_VERSION, expenses, categories, settings };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

/** Tarayıcıdan bu siteye ait verileri kendiliğinden silmemesini ister. */
export function askPersistentStorage() {
  try {
    navigator.storage?.persist?.().catch(() => {});
  } catch {
    /* desteklenmiyor */
  }
}
