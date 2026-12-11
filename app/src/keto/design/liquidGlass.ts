// Sıvı cam (Liquid Glass) kırılması.
// Apple'ın camını "buzlu cam"dan ayıran şey: camın kenarına yaklaştıkça arkadaki
// içerik mercekten bakıyormuş gibi bükülür. Burada her cam parçası için,
// şekline göre (köşe yuvarlaklığı dahil) bir "bükme haritası" çizilir ve
// tarayıcının kendi filtresiyle arkadaki görüntü bu haritaya göre kaydırılır.
//
// Not: Bu kırılmayı sadece Chrome/Edge tabanlı tarayıcılar destekliyor.
// iPhone'daki Safari desteklemediği için orada berrak cam + kenar ışığı görünür.

import { useEffect, type RefObject } from "react";

const ua = typeof navigator === "undefined" ? "" : navigator.userAgent;
export const LIQUID_SUPPORTED = /Chrome\/|Edg\//.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);

const SVG_NS = "http://www.w3.org/2000/svg";
let root: SVGSVGElement | null = null;
let counter = 0;
const mapCache = new Map<string, string>();

function ensureRoot() {
  if (root) return root;
  root = document.createElementNS(SVG_NS, "svg");
  root.setAttribute("aria-hidden", "true");
  root.setAttribute("width", "0");
  root.setAttribute("height", "0");
  root.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
  document.body.appendChild(root);
  return root;
}

/** Yuvarlak köşeli dikdörtgen için kenara uzaklık (içeride pozitif) */
function insideDistance(x: number, y: number, w: number, h: number, r: number) {
  const px = Math.abs(x - w / 2) - (w / 2 - r);
  const py = Math.abs(y - h / 2) - (h / 2 - r);
  const outside = Math.hypot(Math.max(px, 0), Math.max(py, 0)) + Math.min(Math.max(px, py), 0) - r;
  return -outside;
}

/** Bükme haritası: kırmızı = yatay kayma, yeşil = dikey kayma (128 = kayma yok) */
function buildMap(w: number, h: number, r: number, bezel: number) {
  const key = `${w}x${h}r${r}b${bezel}`;
  const cached = mapCache.get(key);
  if (cached) return cached;

  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const cx = x + 0.5, cy = y + 0.5;
      const dist = insideDistance(cx, cy, w, h, r);
      let dx = 0, dy = 0;
      if (dist < bezel && dist > -1) {
        // kenara dik yön (dışarı doğru)
        const gx = insideDistance(cx - 1, cy, w, h, r) - insideDistance(cx + 1, cy, w, h, r);
        const gy = insideDistance(cx, cy - 1, w, h, r) - insideDistance(cx, cy + 1, w, h, r);
        const len = Math.hypot(gx, gy) || 1;
        // kenarda en güçlü, içe doğru yumuşakça sönen mercek eğrisi
        const t = Math.min(1, Math.max(0, 1 - dist / bezel));
        const mag = 1 - Math.sqrt(1 - t * t);
        // görüntüyü içeriden çek: kenarda içerik büyür ve bükülür
        dx = (-gx / len) * mag;
        dy = (-gy / len) * mag;
      }
      const i = (y * w + x) * 4;
      d[i] = Math.round(128 + dx * 127);
      d[i + 1] = Math.round(128 + dy * 127);
      d[i + 2] = 128;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const url = c.toDataURL();
  mapCache.set(key, url);
  return url;
}

function createFilter() {
  const id = `keto-liquid-${++counter}`;
  const filter = document.createElementNS(SVG_NS, "filter");
  filter.setAttribute("id", id);
  filter.setAttribute("filterUnits", "userSpaceOnUse");
  filter.setAttribute("primitiveUnits", "userSpaceOnUse");
  filter.setAttribute("color-interpolation-filters", "sRGB");
  const image = document.createElementNS(SVG_NS, "feImage");
  image.setAttribute("result", "map");
  image.setAttribute("preserveAspectRatio", "none");
  const disp = document.createElementNS(SVG_NS, "feDisplacementMap");
  disp.setAttribute("in", "SourceGraphic");
  disp.setAttribute("in2", "map");
  disp.setAttribute("xChannelSelector", "R");
  disp.setAttribute("yChannelSelector", "G");
  filter.append(image, disp);
  ensureRoot().appendChild(filter);

  return {
    id,
    update(w: number, h: number, r: number) {
      const bezel = Math.max(6, Math.min(26, Math.min(w, h) * 0.32));
      for (const el of [filter, image]) {
        el.setAttribute("x", "0");
        el.setAttribute("y", "0");
        el.setAttribute("width", String(w));
        el.setAttribute("height", String(h));
      }
      image.setAttribute("href", buildMap(w, h, r, Math.round(bezel)));
      disp.setAttribute("scale", String(Math.round(bezel * 1.6)));
    },
    remove() {
      filter.remove();
    },
  };
}

/** Bir cam parçasına sıvı cam kırılması ekler (destekleyen tarayıcılarda). */
export function useLiquidGlass(ref: RefObject<HTMLElement | null>, enabled = true) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || !LIQUID_SUPPORTED) return;
    const f = createFilter();
    el.classList.add("keto-liquid");
    let last = "";
    const apply = () => {
      const w = el.offsetWidth, h = el.offsetHeight;
      if (!w || !h) return;
      const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
      const key = `${w}x${h}r${r}`;
      if (key === last) return;
      last = key;
      f.update(w, h, r);
      el.style.setProperty("--keto-liquid-filter", `url(#${f.id})`);
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => {
      ro.disconnect();
      f.remove();
      el.classList.remove("keto-liquid");
      el.style.removeProperty("--keto-liquid-filter");
    };
  }, [ref, enabled]);
}
