// Genel uygulama paleti: "Fiery Ocean"
// Bu paletin uygulamaya nasıl yerleşeceği için 3 seçenek.
// Seçim yapılınca kazanan seçenek tokens.css'e taşınacak, bu dosya silinecek.

export const FIERY_OCEAN = {
  lava: "#780000",
  red: "#C1121F",
  cream: "#FDF0D5",
  navy: "#003049",
  sky: "#669BBC",
};

export type SchemeVars = {
  bg: string;       // sayfa zemini
  card: string;     // kartlar
  label: string;    // ana yazı
  label2: string;   // ikincil yazı
  accent: string;   // logo, başlık vurgusu
  hero: string;     // "bu ay" kartının zemini
  heroText: string;
  add: string;      // büyük + butonu
  onAdd: string;
  warn: string;     // sil / uyarı
};

export type Scheme = {
  id: string;
  name: string;
  note: string;
  light: SchemeVars;
  dark: SchemeVars;
};

const F = FIERY_OCEAN;

export const SCHEMES: Scheme[] = [
  {
    id: "krem",
    name: "1 · Krem ve lacivert",
    note: "Zemin krem, her şey lacivert. Kırmızılar sadece silme ve uyarılarda. En sakin olanı.",
    light: {
      bg: F.cream, card: "#FFF9EE", label: "#0B1F2A", label2: "rgba(0,48,73,.55)",
      accent: F.navy, hero: "#FFF9EE", heroText: F.navy, add: F.navy, onAdd: F.cream, warn: F.red,
    },
    dark: {
      bg: "#000C13", card: "#0A2230", label: F.cream, label2: "rgba(253,240,213,.55)",
      accent: F.sky, hero: "#0A2230", heroText: F.cream, add: F.sky, onAdd: "#001826", warn: F.red,
    },
  },
  {
    id: "kirmizi",
    name: "2 · Kırmızı vurgulu",
    note: "iPhone'un gri zemini, lacivert 'bu ay' kartı, kırmızı + butonu. Daha cesur, daha dikkat çekici.",
    light: {
      bg: "#F2F2F7", card: "#FFFFFF", label: "#000000", label2: "rgba(60,60,67,.6)",
      accent: F.navy, hero: F.navy, heroText: F.cream, add: F.red, onAdd: "#FFFFFF", warn: F.lava,
    },
    dark: {
      bg: "#000000", card: "#1C1C1E", label: "#FFFFFF", label2: "rgba(235,235,245,.6)",
      accent: F.sky, hero: F.navy, heroText: F.cream, add: F.red, onAdd: "#FFFFFF", warn: F.lava,
    },
  },
  {
    id: "ates",
    name: "3 · Ateşli okyanus",
    note: "Krem zemin, 'bu ay' kartında lacivertten koyu kırmızıya geçiş. Paletin adındaki gibi dramatik.",
    light: {
      bg: F.cream, card: "#FFF9EE", label: "#0B1F2A", label2: "rgba(0,48,73,.55)",
      accent: F.navy, hero: `linear-gradient(135deg, ${F.navy} 0%, #1a2a3f 55%, ${F.lava} 130%)`,
      heroText: F.cream, add: F.navy, onAdd: F.cream, warn: F.red,
    },
    dark: {
      bg: "#000000", card: "#14181C", label: F.cream, label2: "rgba(253,240,213,.55)",
      accent: F.sky, hero: `linear-gradient(135deg, ${F.navy} 0%, #1a2a3f 55%, ${F.lava} 130%)`,
      heroText: F.cream, add: F.sky, onAdd: "#001826", warn: F.red,
    },
  },
];
