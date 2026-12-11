// Keto'nun verisi: neyin kaydedildiği.
// Bu yapı ileride başka bir uygulamaya (galaksi) taşınabilsin ve cihazlar arası
// eşitleme eklenebilsin diye her kaydın benzersiz kimliği ve zaman bilgisi var.

export type Category = {
  id: string;
  name: string;
  emoji: string;
  color: string;
};

export type Expense = {
  /** Benzersiz kimlik (eşitleme ve taşıma için) */
  id: string;
  /** Tutar, kuruş cinsinden tam sayı (ör. 245,50 TL = 24550). Küsurat hatası olmasın diye. */
  amount: number;
  /** Para birimi kodu, varsayılan "TRY" */
  currency: string;
  categoryId: string;
  /** Harcama günü, "YYYY-AA-GG" biçiminde (ör. "2026-12-11") */
  date: string;
  note?: string;
  /** Oluşturulma ve son değişiklik zamanı (ISO), eşitleme için */
  createdAt: string;
  updatedAt: string;
};

/** Uygulama ayarları (yedekle birlikte taşınır) */
export type Settings = {
  /** Uygulamanın para birimi, ör. "TRY" */
  currency: string;
};

export type NewExpense = Pick<Expense, "amount" | "categoryId" | "date"> & { note?: string; currency?: string };
