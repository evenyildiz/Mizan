// "mizan nedir, nasıl çalışır?" sayfası: çevrendekilere tek tek anlatmak yerine
// gösterilebilecek kısa bir tanıtım. Ayarlar'dan açılır, sağdan kayarak gelir.
// Altta "mizan'ı paylaş": telefonun paylaş penceresi (yoksa adres panoya kopyalanır).

import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Glass } from "../../design/Glass";
import { Icon, type IconName } from "../../design/Icon";
import { BRAND, LogoMark } from "../../design/Logo";
import { IconButton } from "../../design/parts";
import { springSheet } from "../../design/motion";
import type { ToastData } from "../../design/Toast";

/** Yayındaki adres (geliştirme sırasında paylaşılırsa bu kullanılır) */
const PUBLIC_URL = "https://evenyildiz.github.io/Mizan/";

function appUrl() {
  const { hostname, origin, pathname } = location;
  return hostname === "localhost" || hostname === "127.0.0.1" ? PUBLIC_URL : origin + pathname;
}

/** Paylaşım mesajı (onaylı metin, 12 Aralık 2026). Adres en sonda, metnin içinde:
 *  böylece her uygulamada (WhatsApp, Mesajlar, kopyala) aynı sırayla görünür. */
export function shareMessage(url = appUrl()) {
  return [
    `${BRAND.name} — ${BRAND.slogan}`,
    "Harcamalarını birkaç saniyede gir, paranın nereye gittiğini gör. Hesap açmak yok, verilerin sadece senin telefonunda kalır.",
    "",
    "📱 Telefona eklemek için:",
    "• iPhone: Bağlantıyı Safari'de aç → alttaki Paylaş düğmesi → \"Ana Ekrana Ekle\"",
    "• Android: Bağlantıyı Chrome'da aç → sağ üstteki ⋮ menü → \"Ana ekrana ekle\"",
    "",
    "Sonra ana ekrandan uygulama gibi açılır, internetsiz de çalışır.",
    "",
    url,
  ].join("\n");
}

/** mizan'ı paylaş: paylaş penceresi, olmazsa mesajın tamamını kopyala */
export async function shareApp(onToast: (t: ToastData) => void) {
  const text = shareMessage();
  if (navigator.share) {
    try {
      await navigator.share({ title: `${BRAND.name} — ${BRAND.slogan}`, text });
      return;
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return; // vazgeçildi
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    onToast({ id: "paylas-" + Date.now(), text: "Mesaj kopyalandı, istediğin yere yapıştır" });
  } catch {
    onToast({ id: "paylas-" + Date.now(), text: appUrl() });
  }
}

export function AboutPage({ open, onClose, onToast }: { open: boolean; onClose: () => void; onToast: (t: ToastData) => void }) {
  const host = (typeof document !== "undefined" && document.querySelector(".keto-root")) || null;
  const tree = (
    <AnimatePresence>
      {open && (
        <motion.div
          className="about"
          role="dialog"
          aria-label="Mizan nedir, nasıl çalışır?"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={springSheet}
        >
          <div className="about-in">
            <div className="about-bar">
              <IconButton icon="back" label="Geri" onClick={onClose} />
            </div>

            <header className="about-hero">
              <LogoMark size={96} />
              <h1 className="about-name">{BRAND.name}</h1>
              <p className="about-slogan">{BRAND.slogan}</p>
              <p className="about-lead">
                Harcamalarını birkaç saniyede gir, ay sonunda paranın nereye gittiğini bir bakışta gör. Sade bir
                harcama defteri.
              </p>
            </header>

            <Card icon="lock" title="Verilerin sende">
              <p>
                Harcamaların sadece bu telefonda saklanır. Hesap açmak yok, sunucu yok; kimse göremez, uygulamayı yapan
                da dahil. İnternete hiçbir veri gönderilmez.
              </p>
            </Card>

            <Card icon="offline" title="İnternetsiz çalışır">
              <p>
                Bir kez açtıktan sonra internet olmadan da açılır ve çalışır. İnternet varken açtığında yeni sürümü
                kendiliğinden alır.
              </p>
            </Card>

            <Card icon="phone" title="Telefona ekle">
              <ul>
                <li>
                  <b>iPhone:</b> adresi Safari'de aç → alttaki <b>Paylaş</b> düğmesi → <b>Ana Ekrana Ekle</b>.
                </li>
                <li>
                  <b>Android:</b> adresi Chrome'da aç → sağ üstteki <b>⋮</b> menü → <b>Ana ekrana ekle</b>.
                </li>
              </ul>
              <p>Artık ana ekranda bir uygulama gibi tam ekran açılır.</p>
            </Card>

            <Card icon="shield" title="Verilerini koru">
              <p>Veriler sadece telefonunda durduğu için şunlara dikkat et:</p>
              <ul>
                <li>
                  Ara ara <b>Ayarlar → Yedek al</b> ile yedek al, dosyayı iCloud Drive'a ya da Dosyalar'a kaydet. Yedek
                  Excel'de de açılır.
                </li>
                <li>mizan'ı ana ekrandan silersen içindeki veriler de silinir.</li>
                <li>Safari'de "Geçmişi ve Web Sitesi Verilerini Temizle" verileri silebilir.</li>
                <li>
                  Yeni telefona geçerken eskisinde yedek al, yenisinde <b>Yedekten geri yükle</b>.
                </li>
              </ul>
            </Card>

            <button type="button" className="keto-btn keto-btn-filled about-share" onClick={() => shareApp(onToast)}>
              <Icon name="export" size={20} weight={2} />
              Mizan'ı paylaş
            </button>

            <p className="about-foot">
              {BRAND.name} · {BRAND.slogan}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
  return host ? createPortal(tree, host) : tree;
}

function Card({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <Glass className="about-card keto-glass-card">
      <div className="about-card-head">
        <span className="about-card-icon">
          <Icon name={icon} size={20} weight={1.8} />
        </span>
        <h2>{title}</h2>
      </div>
      <div className="about-card-body">{children}</div>
    </Glass>
  );
}
