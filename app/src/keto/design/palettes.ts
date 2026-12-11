// Kategoriler ve renkleri.
// Renkler "mizan" kimliğine uygun, mat ve toprak tonları.
// İlk 5 renk hazır kategoriler için, kalan 3 renk yeni eklenecek kategoriler için.

export const CATEGORY_COLORS = [
  "#B86B52", // Yemek: kiremit
  "#56738E", // Ulaşım: çelik mavisi
  "#5E8371", // Ev: adaçayı
  "#A5527C", // Eğlence: gül kurusu
  "#857780", // Diğer: kül leylak
  "#C48B45", // yeni: pirinç turuncusu
  "#6E5A8A", // yeni: mor
  "#7E8B5A", // yeni: zeytin
];

/** Eski ("Blush") hazır kategori renkleri: kayıtlı bir kategori hâlâ bu rengi
 *  taşıyorsa yeni kimlikteki karşılığına geçirilir (elle seçilen renklere dokunulmaz). */
export const OLD_DEFAULT_COLORS: Record<string, string> = {
  yemek: "#F2A66B",
  ulasim: "#7C8DCB",
  ev: "#C98BB9",
  eglence: "#E3B04B",
  diger: "#A99AA5",
};

/** Yeni kategoride seçilebilecek renkler: yukarıdakiler + birkaç sakin ton daha.
 *  (Bunların dışında istenen her renk "+" ile seçilebilir.) */
export const COLOR_CHOICES = [
  ...CATEGORY_COLORS,
  "#8E6A9E", // leylak
  "#4F6F6B", // çam
  "#3E5470", // gece mavisi
  "#C27A8C", // gül
  "#B79A74", // kum
  "#7A6555", // toprak
];

// Kategori simgeleri: emojiler, arka plansız. Her cihazda aynı görünsün diye
// resim olarak gösterilir (bkz. Emoji.tsx).
export const DEFAULT_CATEGORIES: { id: string; name: string; emoji: string; color: string }[] = [
  { id: "yemek", name: "Yemek", emoji: "🍽️", color: CATEGORY_COLORS[0] },
  { id: "ulasim", name: "Ulaşım", emoji: "🚌", color: CATEGORY_COLORS[1] },
  { id: "ev", name: "Ev", emoji: "🏠", color: CATEGORY_COLORS[2] },
  { id: "eglence", name: "Eğlence", emoji: "🎉", color: CATEGORY_COLORS[3] },
  { id: "diger", name: "Diğer", emoji: "📦", color: CATEGORY_COLORS[4] },
];
