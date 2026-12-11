// Açılış videosu: mizan logosunun belirdiği kısa video.
// - Her açılışta bir kez (aynı oturumda tekrar gösterilmez)
// - Ekrana dokununca veya "Geç" ile hemen atlanır
// - Biraz hızlandırılmış oynar (4,6 sn → ~3,5 sn); en geç 6 sn'de kendiliğinden kapanır
// - Telefonda "Hareketi azalt" açıksa ya da video oynatılamazsa hiç gösterilmez

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const SEEN_KEY = "keto:acilis-goruldu";
const VIDEO = `${import.meta.env.BASE_URL}acilis.mp4`;

function shouldShow() {
  try {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (sessionStorage.getItem(SEEN_KEY)) return false;
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* önemli değil */
  }
  return true;
}

export function Splash() {
  const [open, setOpen] = useState(shouldShow);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!open) return;
    const v = video.current;
    const close = () => setOpen(false);
    if (v) {
      v.playbackRate = 1.3;
      v.play().catch(close);
    }
    const t = setTimeout(close, 6000);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="keto-root keto-splash"
          onClick={() => setOpen(false)}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
        >
          <video
            ref={video}
            src={VIDEO}
            muted
            playsInline
            autoPlay
            preload="auto"
            onEnded={() => setOpen(false)}
            onError={() => setOpen(false)}
          />
          <button
            type="button"
            className="keto-splash-skip"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
            }}
          >
            Geç
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
