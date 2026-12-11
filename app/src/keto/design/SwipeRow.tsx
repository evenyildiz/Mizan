// Sola kaydırarak silme (iOS'taki gibi). Satır parmağı izler; arkasından
// kırmızı zemin ve çöp kutusu belirir. Yeterince kaydırılırsa (veya hızlıca
// fırlatılırsa) satır sola kayıp gider ve silinir; az kaydırılırsa yaylanarak
// yerine döner. Kaydırma bittikten hemen sonraki dokunuş "aç" sayılmaz.

import { useRef, type ReactNode } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { Icon } from "./Icon";
import { springMove } from "./motion";

export function SwipeRow({ onDelete, children }: { onDelete: () => void; children: ReactNode }) {
  const x = useMotionValue(0);
  const wrap = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  // çöp kutusu kaydırdıkça belirir ve sınıra gelince büyür
  const iconOpacity = useTransform(x, [-90, -30, 0], [1, 0.4, 0]);
  const iconScale = useTransform(x, [-130, -110, -40], [1.2, 1, 0.6]);
  // kırmızı zemin sadece satırın açtığı boşluk kadar (cam kartın arkası görünmeye devam eder)
  const bgWidth = useTransform(x, (v) => Math.max(0, -v));

  return (
    <div ref={wrap} className="keto-swipe">
      <motion.div className="keto-swipe-bg" aria-hidden="true" style={{ width: bgWidth }}>
        <motion.span style={{ opacity: iconOpacity, scale: iconScale }}>
          <Icon name="trash" size={22} weight={2} />
        </motion.span>
      </motion.div>
      <motion.div
        className="keto-swipe-fg"
        style={{ x }}
        drag="x"
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: 1, right: 0.05 }}
        dragSnapToOrigin={false}
        onDragStart={() => (dragged.current = true)}
        onDragEnd={(_, info) => {
          setTimeout(() => (dragged.current = false), 50);
          const w = wrap.current?.offsetWidth ?? 360;
          if (info.offset.x < -110 || info.velocity.x < -650) {
            animate(x, -w, { ...springMove, velocity: info.velocity.x }).then(onDelete);
          } else {
            animate(x, 0, springMove);
          }
        }}
        onClickCapture={(e) => {
          if (dragged.current) {
            e.stopPropagation();
            e.preventDefault();
          }
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
