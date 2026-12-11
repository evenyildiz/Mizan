// Keto'nun logosu: "Mercek".
// Kural: mercek, aynı yarıçaptaki iki dairenin kesişimi. Elle çizilmiş eğri yok.
// İki köşe noktası ve tek bir yarıçap verilir; şekil tamamen bunlardan hesaplanır.

/** Mercek şeklini SVG yolu olarak üretir.
 *  cx, cy: merkez; chord: iki uç arası mesafe; r: dairelerin yarıçapı;
 *  angle: yükselme açısı (derece, sol alttan sağ üste). */
export function lensPath(cx: number, cy: number, chord: number, r: number, angle = 29) {
  const a = (angle * Math.PI) / 180;
  const dx = (Math.cos(a) * chord) / 2;
  const dy = (Math.sin(a) * chord) / 2;
  const x1 = cx - dx, y1 = cy + dy; // sol alt uç
  const x2 = cx + dx, y2 = cy - dy; // sağ üst uç
  const f = (n: number) => n.toFixed(2);
  return `M${f(x1)} ${f(y1)} A${r} ${r} 0 0 1 ${f(x2)} ${f(y2)} A${r} ${r} 0 0 1 ${f(x1)} ${f(y1)} Z`;
}

/** Yazı içinde kullanılan küçük, tek renkli mercek sembolü */
export function LensMark({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={lensPath(12, 12, 20, 13.6)} fill="currentColor" />
    </svg>
  );
}

/** Yazı logo: küçük harf, kalın "keto". withMark: yanında mercek olsun mu */
export function Wordmark({ size = 34, withMark = false }: { size?: number; withMark?: boolean }) {
  return (
    <span className="keto-wordmark" style={{ fontSize: size }}>
      {withMark && <LensMark size={size * 0.78} className="keto-wordmark-mark" />}
      keto
    </span>
  );
}
