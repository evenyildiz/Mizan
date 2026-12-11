// İnternetsiz çalışma yardımcısını (sw.js) başlatır. Sadece yayınlanan sürümde;
// geliştirme sırasında kapalı (yoksa değişiklikler eski kopyanın arkasında kalır).

export function registerOffline() {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      /* desteklenmiyorsa Keto yine internetle çalışır */
    });
  });
}
