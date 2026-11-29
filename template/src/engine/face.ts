// Head geometry (rounded "can" head) and decal faces painted on its texture.
// Lathe u=0.5 faces +Z (phiStart = -PI), v is arc length along the profile, so the face texture is
// painted in world units without distortion.
import { staticFile } from "remotion";
import { CanvasTexture, Color, LatheGeometry, MeshStandardMaterial, SRGBColorSpace, Vector2 } from "three";

export const HEAD = { r: 0.66, h: 1.24, cr: 0.3 };

const profile = (() => {
  const { r, h, cr } = HEAD;
  const raw: [number, number][] = [];
  raw.push([0, 0]);
  for (let i = 0; i <= 12; i++) {
    const a = -Math.PI / 2 + (i / 12) * (Math.PI / 2);
    raw.push([r - cr + Math.cos(a) * cr, cr + Math.sin(a) * cr]);
  }
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * (Math.PI / 2);
    raw.push([r - cr + Math.cos(a) * cr, h - cr + Math.sin(a) * cr]);
  }
  raw.push([0, h]);
  // resample uniformly in arc length
  const seg: number[] = [0];
  for (let i = 1; i < raw.length; i++) seg.push(seg[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  const L = seg[seg.length - 1];
  const N = 64;
  const out: Vector2[] = [];
  for (let k = 0; k <= N; k++) {
    const s = (k / N) * L;
    let i = 1;
    while (i < seg.length - 1 && seg[i] < s) i++;
    const f = (s - seg[i - 1]) / Math.max(1e-6, seg[i] - seg[i - 1]);
    out.push(new Vector2(raw[i - 1][0] + (raw[i][0] - raw[i - 1][0]) * f, raw[i - 1][1] + (raw[i][1] - raw[i - 1][1]) * f));
  }
  // arc length from bottom to the side's mid height
  const sMid = r - cr + (Math.PI / 2) * cr + (h / 2 - cr);
  return { pts: out, L, sMid };
})();

let headGeo: LatheGeometry | null = null;
export const headGeometry = () => {
  if (!headGeo) {
    headGeo = new LatheGeometry(profile.pts, 72, -Math.PI, Math.PI * 2);
    headGeo.translate(0, -HEAD.h / 2, 0);
  }
  return headGeo;
};

export type Expr = "neutral" | "smile" | "grin" | "shock" | "determined" | "angry" | "cry" | "calm" | "worried" | "smug" | "think";

const W = 2048;
const H = Math.round((W * profile.L) / (2 * Math.PI * HEAD.r));
const PX = W / (2 * Math.PI * HEAD.r); // pixels per world unit, both axes

const cache = new Map<string, MeshStandardMaterial>();
const faceImgs = new Map<Expr, HTMLImageElement>();
const ALL_EXPRS: Expr[] = ["neutral", "smile", "grin", "shock", "determined", "angry", "cry", "calm", "worried", "smug", "think"];
let facesPromise: Promise<void> | null = null;

/** Preload all modular face PNGs before ThreeCanvas mounts so faceMaterial draws synchronously. */
export const preloadFaces = () =>
  (facesPromise ??= Promise.all(
    ALL_EXPRS.map(
      (expr) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => {
            faceImgs.set(expr, img);
            resolve();
          };
          img.onerror = () => resolve();
          img.src = staticFile(`faces/${expr}.png`);
        }),
    ),
  ).then(() => undefined));

/** Head material with the face painted on. `dy` = face centre offset from head centre (world units). */
export const faceMaterial = (skin: string, expr: Expr) => {
  const key = skin + expr;
  const hit = cache.get(key);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  g.fillStyle = skin;
  g.fillRect(0, 0, W, H);
  // face centre (canvas): u = 0.5, v = arc length at mid side, slightly lower
  const cx = W / 2;
  const cy = H - (profile.sMid - 0.02) * PX;
  const u = (n: number) => n * PX;
  const img = faceImgs.get(expr);
  if (img) {
    const size = u(1.05);
    g.drawImage(img, cx - size / 2, cy - size / 2, size, size);
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 8;
  const m = new MeshStandardMaterial({ map: tex, color: new Color("#ffffff"), roughness: 0.5, metalness: 0 });
  cache.set(key, m);
  return m;
};
