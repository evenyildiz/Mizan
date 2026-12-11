// Aylık özet: bir ayın toplamı, günlük ortalaması ve kategorilere göre dağılımı.
// Ekranlar bu hesabı buradan alır; böylece ana ekran, kategori detayı ve
// ileride geçmiş ekranı aynı sonucu gösterir.

import type { Category, Expense } from "./types";
import { todayISO } from "./format";

/** Ay anahtarı: "YYYY-AA" (ör. "2026-12") */
export type MonthKey = string;

export const MONTHS_SHORT = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];

export const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

export const monthOf = (iso: string): MonthKey => iso.slice(0, 7);

/** Ayı ileri/geri kaydır: ("2026-01", -1) → "2025-12" */
export function shiftMonth(ym: MonthKey, delta: number): MonthKey {
  const [y, m] = ym.split("-").map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

/** "Aralık"; bu yıl değilse "Aralık 2025" */
export function monthName(ym: MonthKey, today = todayISO()) {
  const [y, m] = ym.split("-").map(Number);
  const name = MONTHS[m - 1];
  return String(y) === today.slice(0, 4) ? name : `${name} ${y}`;
}

export type CategoryShare = {
  category: Category;
  /** kuruş */
  amount: number;
  count: number;
  /** 0..1 arası pay */
  share: number;
};

export type MonthSummary = {
  ym: MonthKey;
  isCurrent: boolean;
  total: number;
  count: number;
  /** günlük ortalama (kuruş): bu ay için bugüne kadarki gün sayısına, geçmiş aylar için ayın gün sayısına bölünür */
  avg: number;
  /** en çok harcanandan en aza; harcama olmayan kategoriler en sonda, kendi sıralarında */
  shares: CategoryShare[];
  /** en yüksek kategori tutarı (çubukları buna göre oranlarız), en az 1 */
  max: number;
  expenses: Expense[];
};

export function summarizeMonth(expenses: Expense[], categories: Category[], ym: MonthKey, today = todayISO()): MonthSummary {
  const list = expenses.filter((e) => e.date.startsWith(ym));
  const total = list.reduce((s, e) => s + e.amount, 0);
  const known = new Set(categories.map((c) => c.id));
  const fallback = categories[categories.length - 1];

  const byId = new Map<string, { amount: number; count: number }>();
  for (const e of list) {
    const id = known.has(e.categoryId) ? e.categoryId : fallback?.id;
    if (!id) continue;
    const cur = byId.get(id) ?? { amount: 0, count: 0 };
    cur.amount += e.amount;
    cur.count += 1;
    byId.set(id, cur);
  }

  const shares = categories
    .map((category, i) => {
      const v = byId.get(category.id) ?? { amount: 0, count: 0 };
      return { category, ...v, share: total ? v.amount / total : 0, i };
    })
    .sort((a, b) => b.amount - a.amount || a.i - b.i)
    .map(({ i: _i, ...rest }) => rest);

  const isCurrent = ym === monthOf(today);
  const [y, m] = ym.split("-").map(Number);
  const days = isCurrent ? Number(today.slice(8, 10)) : new Date(y, m, 0).getDate();

  return {
    ym,
    isCurrent,
    total,
    count: list.length,
    avg: Math.round(total / Math.max(1, days)),
    shares,
    max: Math.max(1, ...shares.map((s) => s.amount)),
    expenses: list,
  };
}

/** Yüzde yazısı: "%38"; çok küçük paylar "<%1" */
export function percentLabel(share: number) {
  if (share <= 0) return "%0";
  const p = Math.round(share * 100);
  return p === 0 ? "<%1" : `%${p}`;
}
