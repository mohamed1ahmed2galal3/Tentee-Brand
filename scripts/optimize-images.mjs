// One-off image optimizer.  Run:  node scripts/optimize-images.mjs
// - backs up your originals to _originals/ (ignored by git)
// - resizes + compresses the images in public/images in place (same file names)
import sharp from "sharp";
import fs from "fs";
import path from "path";

const ROOT = "public/images";
const BACKUP = "_originals";
const EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);

// max width per folder (px)
const maxWidth = (file) =>
  file.includes(`${path.sep}hero${path.sep}`) ? 1800 : 1600;

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (EXT.has(path.extname(e.name).toLowerCase())) yield p;
  }
}

let before = 0,
  after = 0;
for (const file of walk(ROOT)) {
  const size = fs.statSync(file).size;
  const ext = path.extname(file).toLowerCase();

  // back up once
  const bak = path.join(BACKUP, file);
  if (!fs.existsSync(bak)) {
    fs.mkdirSync(path.dirname(bak), { recursive: true });
    fs.copyFileSync(file, bak);
  }

  // always read from the backup so re-running never degrades quality twice
  let img = sharp(bak)
    .rotate()
    .resize({ width: maxWidth(file), withoutEnlargement: true });
  if (ext === ".png") img = img.png({ compressionLevel: 9, palette: false });
  else if (ext === ".webp") img = img.webp({ quality: 80 });
  else img = img.jpeg({ quality: 80, mozjpeg: true });

  const buf = await img.toBuffer();
  if (buf.length < fs.statSync(bak).size) fs.writeFileSync(file, buf);
  else fs.copyFileSync(bak, file);

  const now = fs.statSync(file).size;
  before += fs.statSync(bak).size;
  after += now;
  console.log(
    `${file}  ${(fs.statSync(bak).size / 1048576).toFixed(1)}MB -> ${(now / 1048576).toFixed(2)}MB`,
  );
}
console.log(
  `\nTotal: ${(before / 1048576).toFixed(1)}MB -> ${(after / 1048576).toFixed(1)}MB`,
);
