// Emojiler: her cihazda aynı görünsün diye Microsoft'un 3 boyutlu
// "Fluent Emoji" setinden resimler (MIT lisanslı, assets/emoji/LICENSE.txt).
// Resmi olmayan bir emoji gelirse cihazın kendi emojisi gösterilir.

import plate from "../assets/emoji/fork_and_knife_with_plate_3d.png";
import bus from "../assets/emoji/bus_3d.png";
import house from "../assets/emoji/house_3d.png";
import party from "../assets/emoji/party_popper_3d.png";
import box from "../assets/emoji/package_3d.png";

// Görünmez "emoji biçimi" işaretini (U+FE0F) yok sayarak eşleştir
const key = (e: string) => e.replace(/️/g, "");

const IMAGES: Record<string, string> = {
  [key("🍽️")]: plate,
  [key("🚌")]: bus,
  [key("🏠")]: house,
  [key("🎉")]: party,
  [key("📦")]: box,
};

export function Emoji({ char, size = 28, className = "" }: { char: string; size?: number; className?: string }) {
  const src = IMAGES[key(char)];
  if (!src) {
    return (
      <span className={`keto-emoji ${className}`} style={{ fontSize: size * 0.86, width: size, height: size }} role="img" aria-label={char}>
        {char}
      </span>
    );
  }
  return (
    <img
      className={`keto-emoji ${className}`}
      src={src}
      width={size}
      height={size}
      alt={char}
      draggable={false}
      decoding="async"
    />
  );
}
