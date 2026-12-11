// Yedek dosyası: tek bir tablo dosyası (CSV). Excel'de açılınca harcamalar
// tablo olarak görünür; geri yüklemek için gereken her şey (kategorilerin rengi
// ve emojisi, ayarlar, kimlikler) aynı dosyada, sağdaki ek sütunlarda durur.
//
// Biçim:
// - UTF-8 (başında BOM, Türkçe harfler Excel'de düzgün görünsün), ayraç ";",
//   tutarlar "245,50" gibi virgüllü (Türkçe Excel bunları sayı olarak tanır).
// - Her satırın "Tür"ü var: Harcama, Kategori veya Ayar.
// - Okurken esnek: Excel'de açılıp başka ayraçla kaydedilmiş dosyalar, kimliği
//   olmayan (elle eklenmiş) satırlar ve bilinmeyen kategoriler de kabul edilir.

import type { Category, Expense, Settings } from "./types";
import { newId } from "./format";
import { DEFAULT_SETTINGS } from "./storage";

export type BackupData = { expenses: Expense[]; categories: Category[]; settings: Settings };

const COLS = [
  "Tarih",
  "Tutar",
  "Para birimi",
  "Kategori",
  "Not",
  "Tür",
  "Emoji",
  "Renk",
  "Kimlik",
  "Kategori kimliği",
  "Oluşturma",
  "Son değişiklik",
] as const;
type Col = (typeof COLS)[number];

const T_EXPENSE = "Harcama";
const T_CATEGORY = "Kategori";
const T_SETTING = "Ayar";

// ── Yazma ──

function cell(v: string) {
  // ayraç, tırnak, satır sonu varsa veya formül gibi başlıyorsa tırnak içine al
  let s = v;
  if (/^[=+\-@]/.test(s)) s = "'" + s; // Excel'in bunu formül sanmaması için
  return /[";\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** kuruş → "245,50" (binlik ayraçsız, Excel sayı olarak okusun) */
function amountText(kurus: number) {
  const neg = kurus < 0 ? "-" : "";
  const a = Math.abs(kurus);
  return `${neg}${Math.floor(a / 100)},${String(a % 100).padStart(2, "0")}`;
}

export function toBackupCsv({ expenses, categories, settings }: BackupData): string {
  const byId = new Map(categories.map((c) => [c.id, c]));
  const rows: string[][] = [[...COLS]];
  const row = (v: Partial<Record<Col, string>>) => rows.push(COLS.map((c) => v[c] ?? ""));

  const sorted = [...expenses].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
  for (const e of sorted) {
    const c = byId.get(e.categoryId);
    row({
      Tarih: e.date,
      Tutar: amountText(e.amount),
      "Para birimi": e.currency,
      Kategori: c?.name ?? "",
      Not: e.note ?? "",
      Tür: T_EXPENSE,
      Kimlik: e.id,
      "Kategori kimliği": e.categoryId,
      Oluşturma: e.createdAt,
      "Son değişiklik": e.updatedAt,
    });
  }
  for (const c of categories) {
    row({ Kategori: c.name, Tür: T_CATEGORY, Emoji: c.emoji, Renk: c.color, Kimlik: c.id });
  }
  row({ "Para birimi": settings.currency, Tür: T_SETTING });

  return "﻿" + rows.map((r) => r.map(cell).join(";")).join("\r\n") + "\r\n";
}

export function backupFileName(d = new Date()) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `mizan-yedek-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}.csv`;
}

// ── Okuma ──

/** Basit ama sağlam CSV okuyucu: tırnaklı hücreler, hücre içinde satır sonu */
function parseCsv(text: string, sep: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cur = "";
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cur += '"';
          i++;
        } else q = false;
      } else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === sep) {
      row.push(cur);
      cur = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cur);
      rows.push(row);
      row = [];
      cur = "";
    } else cur += ch;
  }
  if (cur !== "" || row.length) {
    row.push(cur);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

/** "245,50", "1.234,50", "1,234.50", "245.5", "₺245,50" → kuruş; okunamazsa null */
export function parseAmountText(raw: string): number | null {
  let s = raw.replace(/[^\d.,-]/g, "");
  if (!s || !/\d/.test(s)) return null;
  const lastComma = s.lastIndexOf(",");
  const lastDot = s.lastIndexOf(".");
  let dec = -1;
  if (lastComma >= 0 && lastDot >= 0) dec = Math.max(lastComma, lastDot);
  else if (lastComma >= 0) dec = lastComma;
  else if (lastDot >= 0 && s.length - lastDot - 1 <= 2 && s.indexOf(".") === lastDot) dec = lastDot;
  let int = dec >= 0 ? s.slice(0, dec) : s;
  const frac = dec >= 0 ? s.slice(dec + 1) : "";
  const neg = int.startsWith("-");
  int = int.replace(/[^\d]/g, "");
  const kurus = Number(int || "0") * 100 + Number((frac.replace(/\D/g, "") + "00").slice(0, 2));
  return Number.isFinite(kurus) ? (neg ? -kurus : kurus) : null;
}

/** "2026-12-10", "10.12.2026", "10/12/2026" → "2026-12-10"; okunamazsa null */
function parseDate(raw: string): string | null {
  const s = raw.trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
  m = s.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})/);
  if (m) return `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  return null;
}

export type ParseResult = { ok: true; data: BackupData; skipped: number } | { ok: false; reason: string };

export function parseBackup(text: string, fallbackColor: (i: number) => string): ParseResult {
  const clean = text.replace(/^﻿/, "");
  const firstLine = clean.slice(0, clean.search(/\r?\n|$/));
  const sep = [";", ",", "\t"].sort((a, b) => firstLine.split(b).length - firstLine.split(a).length)[0];
  const rows = parseCsv(clean, sep);
  if (rows.length < 2) return { ok: false, reason: "Dosya boş ya da okunamadı." };

  const head = rows[0].map((h) => h.trim().toLocaleLowerCase("tr"));
  const idx = (c: Col) => head.indexOf(c.toLocaleLowerCase("tr"));
  if (idx("Tür") < 0 || idx("Tutar") < 0 || idx("Kategori") < 0) {
    return { ok: false, reason: "Bu dosya bir mizan yedeği gibi görünmüyor." };
  }
  const get = (r: string[], c: Col) => {
    const i = idx(c);
    return i >= 0 ? (r[i] ?? "").trim().replace(/^'(?=[=+\-@])/, "") : "";
  };

  const now = new Date().toISOString();
  const categories: Category[] = [];
  const catById = new Map<string, Category>();
  const catByName = new Map<string, Category>();
  let settings: Settings = { ...DEFAULT_SETTINGS };
  const addCat = (c: Category) => {
    categories.push(c);
    catById.set(c.id, c);
    catByName.set(c.name.toLocaleLowerCase("tr"), c);
  };

  // önce kategoriler ve ayarlar (harcamalar onlara bağlanacak)
  for (const r of rows.slice(1)) {
    const type = get(r, "Tür");
    if (type === T_CATEGORY) {
      const name = get(r, "Kategori");
      if (!name) continue;
      const id = get(r, "Kimlik") || newId();
      if (catById.has(id)) continue;
      addCat({ id, name, emoji: get(r, "Emoji") || "📦", color: get(r, "Renk") || fallbackColor(categories.length) });
    } else if (type === T_SETTING) {
      const cur = get(r, "Para birimi");
      if (cur) settings = { ...settings, currency: cur };
    }
  }

  const expenses: Expense[] = [];
  const seen = new Set<string>();
  let skipped = 0;
  for (const r of rows.slice(1)) {
    const type = get(r, "Tür");
    if (type && type !== T_EXPENSE) continue;
    const amount = parseAmountText(get(r, "Tutar"));
    const date = parseDate(get(r, "Tarih"));
    if (amount == null || amount === 0 || !date) {
      skipped++;
      continue;
    }
    // kategori: kimlikle, yoksa adıyla; hiç yoksa yeni kategori aç
    const catName = get(r, "Kategori") || "Diğer";
    let cat = catById.get(get(r, "Kategori kimliği")) ?? catByName.get(catName.toLocaleLowerCase("tr"));
    if (!cat) {
      cat = { id: newId(), name: catName, emoji: "📦", color: fallbackColor(categories.length) };
      addCat(cat);
    }
    let id = get(r, "Kimlik") || newId();
    if (seen.has(id)) id = newId();
    seen.add(id);
    const note = get(r, "Not");
    expenses.push({
      id,
      amount,
      currency: get(r, "Para birimi") || settings.currency,
      categoryId: cat.id,
      date,
      ...(note ? { note } : {}),
      createdAt: get(r, "Oluşturma") || now,
      updatedAt: get(r, "Son değişiklik") || now,
    });
  }

  if (categories.length === 0) return { ok: false, reason: "Yedekte hiç kategori bulunamadı." };
  return { ok: true, data: { expenses, categories, settings }, skipped };
}

// ── Birleştirme ──

/** Mevcut verilere yedektekileri ekler: aynı kimlikli harcama/kategori tekrar
 *  eklenmez, hiçbir şey silinmez. Aynı adlı kategori varsa ona bağlanır. */
export function mergeBackup(current: BackupData, incoming: BackupData): { data: BackupData; added: number } {
  const categories = [...current.categories];
  const catIds = new Set(categories.map((c) => c.id));
  const byName = new Map(categories.map((c) => [c.name.toLocaleLowerCase("tr"), c.id]));
  const remap = new Map<string, string>();
  for (const c of incoming.categories) {
    if (catIds.has(c.id)) continue;
    const same = byName.get(c.name.toLocaleLowerCase("tr"));
    if (same) {
      remap.set(c.id, same);
      continue;
    }
    categories.push(c);
    catIds.add(c.id);
    byName.set(c.name.toLocaleLowerCase("tr"), c.id);
  }
  const have = new Set(current.expenses.map((e) => e.id));
  const fresh = incoming.expenses
    .filter((e) => !have.has(e.id))
    .map((e) => (remap.has(e.categoryId) ? { ...e, categoryId: remap.get(e.categoryId)! } : e));
  return {
    data: { expenses: [...fresh, ...current.expenses], categories, settings: current.settings },
    added: fresh.length,
  };
}
