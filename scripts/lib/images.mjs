// Talk thumbnails: preview.webp, .jpg, .jpeg or .png at any size becomes a 5:3 WebP (900 × 540, or smaller if the
// source is smaller; images are never enlarged), cropped from the centre. Needs the sharp package (npm install).
import fs from 'node:fs';
export const THUMB = { width: 900, height: 540 };
let sharp;
try { sharp = (await import('sharp')).default; } catch { sharp = null; }
export async function writeThumbnail(source, target) {
  if (!sharp) {
    if (/\.webp$/i.test(source)) { fs.copyFileSync(source, target); return; }
    throw new Error(`Converting ${source} needs the sharp package. Run npm install, then build again.`);
  }
  const image = sharp(source).rotate();
  const meta = await image.metadata();
  const { width, height } = meta.autoOrient || meta;
  const scale = Math.min(1, width / THUMB.width, height / THUMB.height);
  await image.resize(Math.round(THUMB.width * scale), Math.round(THUMB.height * scale), { fit: 'cover', position: 'centre' }).webp({ quality: 82 }).toFile(target);
}
