// Kategori renkleri için seçenekler.
// Kurallar: lacivertle uyumlu, birbirinden kolay ayırt edilen, sakin tonlar.
// Kırmızı ve yeşil YOK (onları ileride uyarılar için saklıyoruz).
// Her sette ilk 5 renk hazır kategoriler için, kalan 3 renk yeni eklenecek kategoriler için.

export type Palette = {
  id: string;
  name: string;
  note: string;
  colors: string[]; // 8 renk
};

// Kategori simgeleri: iOS emojileri, arka plansız.
// iPhone'da Apple'ın kendi emojileri görünür; diğer cihazlarda o cihazın emojileri.
export const DEFAULT_CATEGORIES: { name: string; emoji: string }[] = [
  { name: "Yemek", emoji: "🍽️" },
  { name: "Ulaşım", emoji: "🚌" },
  { name: "Ev", emoji: "🏠" },
  { name: "Eğlence", emoji: "🎉" },
  { name: "Diğer", emoji: "📦" },
];

export const PALETTES: Palette[] = [
  {
    id: "okyanus",
    name: "A · Okyanus",
    note: "Mavi ağırlıklı, içine sıcak bir kum rengi. En sakin, en 'Keto' olan.",
    colors: ["#E0A458", "#3D8EC9", "#7B88D9", "#B08BBB", "#8E9AAF", "#5FB4C9", "#D9A5B3", "#C2B280"],
  },
  {
    id: "gunbatimi",
    name: "B · Gün batımında deniz",
    note: "Biraz daha sıcak ve canlı; kategoriler birbirinden daha kolay ayrılıyor.",
    colors: ["#F0A35E", "#2F7FB0", "#C9A46A", "#9C84D4", "#7F8A9E", "#E58FA8", "#5AA9C8", "#B7A0D6"],
  },
  {
    id: "gece",
    name: "C · Derin gece",
    note: "Neredeyse tek renk: lacivertin tonları ve bir altın sarısı. En şık ama ayırt etmesi biraz daha zor.",
    colors: ["#E7B75F", "#1F6A99", "#4E9BCB", "#93C4E2", "#6E7F94", "#3A5A80", "#B9D7EA", "#A89A7A"],
  },
];
