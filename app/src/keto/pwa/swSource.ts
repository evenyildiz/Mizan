// Keto'nun "internetsiz çalışma" yardımcısının (service worker) kaynağı.
// Yapım sırasında vite.config.ts bunu sürüm numarası ve dosya listesiyle doldurup
// "sw.js" olarak yayınlar. (Dosya okuma aracı gerekmesin diye metin olarak burada.)

export function swSource(version: string, files: string[]): string {
  return `// Keto'nun "internetsiz çalışma" yardımcısı (service worker).
// Uygulamanın dosyalarını (sayfa, kod, stiller, emoji resimleri, ikonlar) telefona
// kaydeder; internet yokken Keto bu kopyadan açılır. Harcama verilerine DOKUNMAZ
// (onlar zaten cihazın kendi kayıt alanında durur) ve hiçbir yere veri göndermez.
//
// Her yeni sürümde bu dosya değiştiği için telefon güncellemeyi kendiliğinden fark eder.

const VERSION = ${JSON.stringify(version)};
const FILES = ${JSON.stringify(files)};
const CACHE = "keto-" + VERSION;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(["./", ...FILES])),
  );
  // yeni sürüm hemen devreye girsin (güncelleme ancak internet varken gelir;
  // açık sayfanın eksik bir dosyası olursa internetten alınır)
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  // eski sürümlerin kopyalarını temizle (sadece Keto'nunkileri)
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("keto-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  // Açılış videosu parça parça istenir (iPhone); ona karışma, tarayıcı kendisi alsın.
  // İnternet yoksa video açılmaz, açılış ekranı da hemen kapanır.
  if (req.headers.has("range") || new URL(req.url).pathname.endsWith(".mp4")) return;

  // Sayfanın kendisi: önce internetten dene (güncel olsun), olmazsa kayıtlı kopya
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put("./", copy));
          return res;
        })
        .catch(() => caches.match("./", { ignoreVary: true })),
    );
    return;
  }

  // Diğer dosyalar: önce kayıtlı kopya (hızlı), yoksa internetten alıp kaydet
  event.respondWith(
    // ignoreVary: kod dosyaları ufak bir başlık farkıyla istendiğinde de kopya bulunsun
    caches.match(req, { ignoreVary: true }).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
`;
}
