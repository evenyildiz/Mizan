// Cam (Liquid Glass) ve arka plandaki hareketli renk lekeleri.

import { useRef, type ComponentProps, type PointerEvent } from "react";
import { motion } from "motion/react";
import { glassPress, springPress } from "./motion";

/** Cam ancak arkasında bir şey varsa güzel görünür: arka planda yavaş
 *  hareket eden lacivert tonlarında renk lekeleri. */
export function Backdrop() {
  return (
    <div className="keto-backdrop" aria-hidden="true">
      <span className="keto-blob keto-blob-1" />
      <span className="keto-blob keto-blob-2" />
      <span className="keto-blob keto-blob-3" />
    </div>
  );
}

type GlassProps = ComponentProps<typeof motion.div> & {
  /** Dokununca büyüyüp parlasın mı */
  interactive?: boolean;
};

/** Cam yüzey. interactive verilirse dokununca hafifçe büyür ve
 *  parmağın değdiği yerden parlar (iOS 26'daki gibi). */
export function Glass({ interactive, className = "", children, ...rest }: GlassProps) {
  const glow = useGlow<HTMLDivElement>();
  return (
    <motion.div
      ref={glow.ref}
      className={`keto-glass ${className}`}
      {...(interactive
        ? { whileTap: glassPress, transition: springPress, onPointerDown: glow.onPointerDown, "data-interactive": true }
        : {})}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Basılabilir her şeyin ortak davranışı: parmağın yerini parlama için kaydeder */
export function useGlow<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const onPointerDown = (e: PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--gx", `${e.clientX - r.left}px`);
    el.style.setProperty("--gy", `${e.clientY - r.top}px`);
  };
  return { ref, onPointerDown };
}
