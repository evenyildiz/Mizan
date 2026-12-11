// Kategoriler ve renkleri.
// Renkler "Blush" paletiyle uyumlu, birbirinden kolay ayırt edilen sakin tonlar.
// Kırmızı yok (uyarılar için), yeşil yok.
// İlk 5 renk hazır kategoriler için, kalan 3 renk yeni eklenecek kategoriler için.

export const CATEGORY_COLORS = [
  "#F2A66B", // Yemek: şeftali
  "#7C8DCB", // Ulaşım: çivit mavisi
  "#C98BB9", // Ev: leylak (orkidenin derin hali)
  "#E3B04B", // Eğlence: bal sarısı
  "#A99AA5", // Diğer: gri leylak
  "#8BB8C9", // yeni: tozlu mavi
  "#B4708F", // yeni: dut
  "#D99B7B", // yeni: kiremit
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
