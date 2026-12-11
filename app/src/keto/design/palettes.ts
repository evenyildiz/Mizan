// Kategoriler ve renkleri.
// Hazır kategori renkleri (karar: 12 Aralık 2026, senin seçtiğin palet):
// Grey Olive, Soft Blush, Watermelon, Dusty Grape, Pastel Petal.
// İlk 5 renk hazır kategoriler için, kalan 3 renk yeni eklenecek kategoriler için.

export const CATEGORY_COLORS = [
  "#E83151", // Yemek: karpuz (Watermelon)
  "#585191", // Ulaşım: tozlu üzüm (Dusty Grape)
  "#969985", // Ev: gri zeytin (Grey Olive)
  "#E3BAC6", // Eğlence: pastel yaprak (Pastel Petal)
  "#FDE8E9", // Diğer: yumuşak allık (Soft Blush)
  "#C48B45", // yeni: pirinç turuncusu
  "#5E8371", // yeni: adaçayı
  "#56738E", // yeni: çelik mavisi
];

/** Önceki sürümlerin hazır renkleri: kayıtlı bir hazır kategori hâlâ bunlardan birini
 *  taşıyorsa yeni rengine geçirilir (elle seçilen renklere dokunulmaz). */
export const OLD_DEFAULT_COLORS: Record<string, string[]> = {
  yemek: ["#F2A66B", "#B86B52"],
  ulasim: ["#7C8DCB", "#56738E"],
  ev: ["#C98BB9", "#5E8371"],
  eglence: ["#E3B04B", "#A5527C"],
  diger: ["#A99AA5", "#857780"],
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
