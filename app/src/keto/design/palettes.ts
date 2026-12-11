// Kategoriler ve renkleri.
// Renkler "Summer Ocean Breeze" paletinden türetildi: çelik ve buzlu mavi,
// yanlarına uyumlu sıcak tonlar. Kırmızı yok (uyarılar için), yeşil yok.
// İlk 5 renk hazır kategoriler için, kalan 3 renk yeni eklenecek kategoriler için.

export const CATEGORY_COLORS = [
  "#F4A261", // Yemek: kayısı
  "#457B9D", // Ulaşım: çelik mavisi (paletten)
  "#7FC4C6", // Ev: buzlu mavinin derin hali
  "#D98CA0", // Eğlence: gül
  "#8D99AE", // Diğer: sakin gri mavi
  "#E9C46A", // yeni: kum sarısı
  "#6C7FC4", // yeni: lavanta mavisi
  "#B39CD0", // yeni: leylak
];

// Kategori simgeleri: iOS emojileri, arka plansız.
// iPhone'da Apple'ın kendi emojileri görünür; diğer cihazlarda o cihazın emojileri.
export const DEFAULT_CATEGORIES: { name: string; emoji: string; color: string }[] = [
  { name: "Yemek", emoji: "🍽️", color: CATEGORY_COLORS[0] },
  { name: "Ulaşım", emoji: "🚌", color: CATEGORY_COLORS[1] },
  { name: "Ev", emoji: "🏠", color: CATEGORY_COLORS[2] },
  { name: "Eğlence", emoji: "🎉", color: CATEGORY_COLORS[3] },
  { name: "Diğer", emoji: "📦", color: CATEGORY_COLORS[4] },
];
