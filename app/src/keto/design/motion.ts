// Keto'nun hareket kuralları. Tüm animasyonlar bu yayları kullanır,
// böylece her şey aynı fiziksel "his"te hareket eder (iOS'taki spring'ler gibi).

/** Dokunma tepkileri: hızlı, hafif esneyen */
export const springPress = { type: "spring", stiffness: 600, damping: 30, mass: 0.6 } as const;

/** Genel hareketler: kartlar, seçim göstergeleri */
export const springMove = { type: "spring", stiffness: 420, damping: 34, mass: 0.9 } as const;

/** Açılan paneller: aşağıdan yaylanarak gelir */
export const springSheet = { type: "spring", stiffness: 340, damping: 34, mass: 1 } as const;

/** Yumuşak dolma (grafik çubukları gibi) */
export const springFill = { type: "spring", stiffness: 120, damping: 22, mass: 1 } as const;

/** Basınca: normal butonlar içeri çöker, cam büyüyüp parlar */
export const pressIn = { scale: 0.95 };
export const glassPress = { scale: 1.06 };
