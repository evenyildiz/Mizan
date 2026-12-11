// Genel uygulama paleti için adaylar ve her birinin uygulamaya nasıl
// yerleşeceğine dair 3 seçenek. Seçim yapılınca kazanan tokens.css'e
// taşınacak, bu dosya silinecek.

export type AppPalette = {
  id: string;
  name: string;
  colors: { name: string; hex: string }[];
  /** Renklerin uygulamadaki görevleri */
  roles: {
    deep: string;       // en koyu sıcak renk (geçişlerde, uyarılarda)
    red: string;        // canlı kırmızı
    light: string;      // açık zemin rengi
    dark: string;       // ana koyu renk (lacivert)
    darkAccent: string; // koyu temada vurgu (açık mavi)
  };
};

export const APP_PALETTES: AppPalette[] = [
  {
    id: "fiery",
    name: "Fiery Ocean",
    colors: [
      { name: "Lav", hex: "#780000" },
      { name: "Kırmızı", hex: "#C1121F" },
      { name: "Krem", hex: "#FDF0D5" },
      { name: "Lacivert", hex: "#003049" },
      { name: "Gök mavisi", hex: "#669BBC" },
    ],
    roles: { deep: "#780000", red: "#C1121F", light: "#FDF0D5", dark: "#003049", darkAccent: "#669BBC" },
  },
  {
    id: "summer",
    name: "Summer Ocean Breeze",
    colors: [
      { name: "Çilek kırmızısı", hex: "#E63946" },
      { name: "Köpük", hex: "#F1FAEE" },
      { name: "Buzlu mavi", hex: "#A8DADC" },
      { name: "Çelik mavisi", hex: "#457B9D" },
      { name: "Gece mavisi", hex: "#1D3557" },
    ],
    roles: { deep: "#E63946", red: "#E63946", light: "#F1FAEE", dark: "#1D3557", darkAccent: "#A8DADC" },
  },
];

export type SchemeVars = {
  bg: string; card: string; label: string; label2: string; accent: string;
  hero: string; heroText: string; add: string; onAdd: string; warn: string;
};

export type Scheme = { id: string; name: string; note: string; light: SchemeVars; dark: SchemeVars };

// Küçük renk yardımcıları: iki rengi karıştırma ve saydamlık verme
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => {
  const A = rgb(a), B = rgb(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
};
const alpha = (h: string, a: number) => `rgba(${rgb(h).join(",")},${a})`;

/** Bir paletten 3 kullanım seçeneği üretir */
export function makeSchemes(p: AppPalette): Scheme[] {
  const { deep, red, light, dark, darkAccent } = p.roles;
  const lightCard = mix(light, "#ffffff", 0.6);
  const ink = mix(dark, "#000000", 0.55);
  const nightBg = mix(dark, "#000000", 0.82);
  const nightCard = mix(dark, "#000000", 0.45);
  const onDarkAccent = mix(dark, "#000000", 0.5);
  const gradient = `linear-gradient(135deg, ${dark} 0%, ${mix(dark, deep, 0.25)} 55%, ${deep} 130%)`;

  return [
    {
      id: "krem",
      name: "1 · Açık zemin ve lacivert",
      note: "Zemin paletin açık rengi, her şey lacivert. Kırmızı sadece silme ve uyarılarda. En sakin olanı.",
      light: { bg: light, card: lightCard, label: ink, label2: alpha(dark, 0.55), accent: dark,
        hero: lightCard, heroText: dark, add: dark, onAdd: light, warn: red },
      dark: { bg: nightBg, card: nightCard, label: light, label2: alpha(light, 0.55), accent: darkAccent,
        hero: nightCard, heroText: light, add: darkAccent, onAdd: onDarkAccent, warn: red },
    },
    {
      id: "kirmizi",
      name: "2 · Kırmızı vurgulu",
      note: "iPhone'un gri zemini, lacivert 'bu ay' kartı, kırmızı + butonu. Daha cesur, daha dikkat çekici.",
      light: { bg: "#F2F2F7", card: "#FFFFFF", label: "#000000", label2: "rgba(60,60,67,.6)", accent: dark,
        hero: dark, heroText: light, add: red, onAdd: "#FFFFFF", warn: deep },
      dark: { bg: "#000000", card: "#1C1C1E", label: "#FFFFFF", label2: "rgba(235,235,245,.6)", accent: darkAccent,
        hero: dark, heroText: light, add: red, onAdd: "#FFFFFF", warn: deep },
    },
    {
      id: "ates",
      name: "3 · Kırmızıya geçen kart",
      note: "Açık zemin, 'bu ay' kartında lacivertten kırmızıya geçiş. Kırmızı sadece o kartta, dramatik.",
      light: { bg: light, card: lightCard, label: ink, label2: alpha(dark, 0.55), accent: dark,
        hero: gradient, heroText: light, add: dark, onAdd: light, warn: red },
      dark: { bg: "#000000", card: mix(dark, "#000000", 0.7), label: light, label2: alpha(light, 0.55), accent: darkAccent,
        hero: gradient, heroText: light, add: darkAccent, onAdd: onDarkAccent, warn: red },
    },
  ];
}
