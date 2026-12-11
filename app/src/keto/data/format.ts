// Tutar ve tarih biçimlendirme yardımcıları (Türkçe).

// ── Para birimi ──
// Keto tek para birimiyle çalışır (Ayarlar'dan seçilir). Tüm tutarlar buradan
// biçimlenir; seçim değişince store.tsx setDisplayCurrency'yi çağırır.
// Not: her harcama kendi para birimini ayrıca kaydeder; ileride harcama başına
// para birimi gerekirse veri hazır.

export const CURRENCIES = [
  { code: "TRY", name: "Türk lirası", symbol: "₺" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "USD", name: "ABD doları", symbol: "$" },
  { code: "GBP", name: "İngiliz sterlini", symbol: "£" },
] as const;

let currency = "TRY";
let money = new Intl.NumberFormat("tr-TR", { style: "currency", currency });

export function setDisplayCurrency(code: string) {
  if (code === currency) return;
  try {
    money = new Intl.NumberFormat("tr-TR", { style: "currency", currency: code });
    currency = code;
  } catch {
    /* bilinmeyen kod: değiştirme */
  }
}
export const displayCurrency = () => currency;
export const currencySymbol = () => CURRENCIES.find((c) => c.code === currency)?.symbol ?? currency;

/** Tam birimden ("1234.5") → "₺1.234,50" */
export const formatMoney = (value: number) => money.format(value);

const group = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });

/** Kuruştan "₺1.234,50" */
export const formatKurus = (kurus: number) => money.format(kurus / 100);

/** Klavyeyle yazılan tutar metni ("1234,5") → kuruş (123450). Geçersizse 0. */
export function parseAmountInput(text: string): number {
  if (!text) return 0;
  const [int = "0", frac = ""] = text.split(",");
  const kurus = Number(int || "0") * 100 + Number((frac + "00").slice(0, 2));
  return Number.isFinite(kurus) ? kurus : 0;
}

/** Yazılan metni ekranda gösterilecek hale getirir: "12345,5" → "12.345,5" */
export function displayAmountInput(text: string): string {
  if (!text) return "0";
  const [int, frac] = text.split(",");
  const intPart = group.format(Number(int || "0"));
  return frac === undefined ? intPart : `${intPart},${frac}`;
}

/** Klavyeden bir tuş: rakam, virgül veya silme. Kurallar: en fazla 2 kuruş hanesi,
 *  en fazla 9 hane, baştaki gereksiz sıfırlar atılır. */
export function pressAmountKey(text: string, key: string): string {
  if (key === "⌫") return text.slice(0, -1);
  if (key === ",") {
    if (text.includes(",")) return text;
    return (text || "0") + ",";
  }
  if (!/^\d$/.test(key)) return text;
  const [int, frac] = text.split(",");
  if (frac !== undefined) return frac.length >= 2 ? text : text + key;
  if (int.replace(/^0+/, "").length >= 9) return text;
  const next = (int + key).replace(/^0+(?=\d)/, "");
  return next;
}

/** Bugünün tarihi "YYYY-AA-GG" (cihazın saat dilimine göre) */
export function todayISO(d = new Date()) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

const dayMonth = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short" });

/** "2026-12-11" → "Bugün", "Dün" veya "8 Ara" */
export function dateLabel(iso: string, today = todayISO()) {
  if (iso === today) return "Bugün";
  const [y, m, d] = today.split("-").map(Number);
  if (iso === todayISO(new Date(y, m - 1, d - 1))) return "Dün";
  const [yy, mm, dd] = iso.split("-").map(Number);
  return dayMonth.format(new Date(yy, mm - 1, dd)).replace(".", "");
}

/** Benzersiz kimlik. (Bazı ortamlarda crypto.randomUUID olmayabilir.) */
export function newId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return "id-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}

const dayLong = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", weekday: "long" });

/** Gün başlığı: "Bugün", "Dün" veya "8 Aralık Pazartesi" */
export function dayHeading(iso: string, today = todayISO()) {
  const short = dateLabel(iso, today);
  if (short === "Bugün" || short === "Dün") return short;
  const [y, m, d] = iso.split("-").map(Number);
  return dayLong.format(new Date(y, m - 1, d));
}

const whole = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });
/** Kısa tutar (kuruşsuz): "₺1.930" */
export const formatKurusShort = (kurus: number) => currencySymbol() + whole.format(Math.round(kurus / 100));
