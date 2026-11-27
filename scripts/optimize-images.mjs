/**
 * Builds the site's photos and portraits into small, self-hosted WebP files.
 *
 *   npm run images
 *
 * Photos: each source (an Unsplash id, or a file in assets/photos) is cut to
 * a few widths in public/photos/<name>-<width>.webp, plus a ~24px blurred
 * preview that is inlined into src/components/ui/photo-data.ts. The page
 * paints that preview at once and fades the real photo in only when it has
 * fully decoded, so a fast scroll never shows a half-drawn image.
 *
 * Portraits: one 128px face crop per person in public/people/<name>.webp,
 * sharp at every avatar size up to 56px on a 2x screen.
 *
 * Next's image optimizer is off for this project (the Vercel quota is used
 * up), so everything is sized here once instead of on every request.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");

/** Unsplash photo ids (free Unsplash License), or `file:` a local source. */
const photos = {
  macMini: "1738834909158-970e8853052c",
  nightDesk: "1542315192-1f61a1792f33",
  warmDesk: "1650169075825-1ee9efe6e66a",
  studio: "1738834886517-77efc7c659df",
  macbook: "1629317422263-9317e911014a",
  rig: "1616440537338-1d04df3987f7",
  rack: "1762163516269-3c143e04175c",
  aisle: "1584169417032-d34e8d805e8b",
  owner: "1773332585788-9104ec6f38ef",
  display: "1682939634610-5187eb7f9619",
  dedicated: "file:assets/photos/dedicated.jpg",
  officeDusk: "1660496247667-3fb697c396af",
  valley: "1685013642075-9ace79a53c26",
  deskMacs: "file:assets/photos/deskMacs.jpg",
};

const people = {
  // humans
  Ana: "1567532939604-b6b5b0db2604",
  Theo: "1599566150163-29194dcaad36",
  Seb: "1500648767791-00dcc994a43e",
  Owen: "1570295999919-56ceb5ecca61",
  Maya: "1531123897727-8f129e1688ce",
  Rodrigo: "1527980965255-d3b416303d12",
  // agents
  Iris: "1546961329-78bef0414d7c",
  Apex: "1507003211169-0a1dd7228f2d",
  Nova: "1544005313-94ddf0286df2",
  Juno: "1607746882042-944635dfe10e",
  Rick: "1472099645785-5658abf4ff4e",
  Echo: "1438761681033-6461ffad8d80",
  Atlas: "1506794778202-cad84cf45f1d",
  Max: "1492562080023-ab3db95bfbce",
  Saul: "1542909168-82c3e7fdca5c",
  Quinn: "1580489944761-15a19d654956",
  Lena: "1524504388940-b1c1722653e1",
  Rhys: "1535713875002-d1d0cf377fde",
};

/**
 * Cut-outs: art on a transparent background (the v6 cyborg head). Trimmed to
 * their visible edges and kept transparent, with no blurred preview, since
 * they sit straight on the page instead of filling a frame.
 */
const cutouts = {
  cyborgHead: "file:assets/photos/cyborg-head.png",
};
const CUTOUT_WIDTHS = [640, 1000, 1400];

// 96 is for the round thumbnails in list rows
const WIDTHS = [96, 480, 800, 1200, 1920];

/** Photos that fill the whole screen get one more width, for wide 2x displays. */
const FULL_BLEED = { nightDesk: 2560, officeDusk: 2560, valley: 2560 };

async function fetchBuffer(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

async function source(ref, w = 2400) {
  if (ref.startsWith("file:")) return readFile(path.join(root, ref.slice(5)));
  return fetchBuffer(`https://images.unsplash.com/photo-${ref}?w=${w}&q=90&fm=jpg`);
}

async function buildPhoto(name, ref) {
  const top = FULL_BLEED[name] ?? WIDTHS.at(-1);
  const input = sharp(await source(ref, Math.max(2400, top))).rotate();
  const { width, height } = await input.metadata();
  const widths = [...WIDTHS, top].filter((w, i, all) => w < width && all.indexOf(w) === i);
  if (!widths.length || widths.at(-1) < Math.min(width, top)) widths.push(Math.min(width, top));

  let bytes = 0;
  for (const w of widths) {
    const out = await input.clone().resize({ width: w }).webp({ quality: 74, effort: 6 }).toBuffer();
    bytes += out.length;
    await writeFile(path.join(root, "public/photos", `${name}-${w}.webp`), out);
  }
  console.log(`  ${name.padEnd(10)} ${width}x${height} → ${widths.join(", ")} (${Math.round(bytes / 1024)} KB total)`);
  return { width, height, widths, blur: await preview(input, width, height) };
}

/**
 * A 24px-wide copy, wrapped in an SVG that blurs it, so it scales up into a
 * smooth wash of the photo's colours instead of visible blocks. The alpha
 * step keeps the blurred edges opaque. Under 1 KB per photo.
 */
async function preview(input, width, height) {
  const w = 24;
  const h = Math.round((w * height) / width);
  const tiny = await input.clone().resize(w, h).webp({ quality: 50 }).toBuffer();
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' preserveAspectRatio='none'>` +
    `<filter id='b' color-interpolation-filters='sRGB'><feGaussianBlur stdDeviation='1.2'/>` +
    `<feComponentTransfer><feFuncA type='discrete' tableValues='1 1'/></feComponentTransfer></filter>` +
    `<image width='100%' height='100%' preserveAspectRatio='none' filter='url(#b)' href='data:image/webp;base64,${tiny.toString("base64")}'/>` +
    `</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

async function buildCutout(name, ref) {
  const { data, info } = await sharp(await source(ref)).trim().png().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const widths = CUTOUT_WIDTHS.filter((w) => w < width);
  if (!widths.length || widths.at(-1) < Math.min(width, 1400)) widths.push(Math.min(width, 1400));
  let bytes = 0;
  for (const w of widths) {
    const out = await sharp(data).resize({ width: w }).webp({ quality: 84, alphaQuality: 90, effort: 6 }).toBuffer();
    bytes += out.length;
    await writeFile(path.join(root, "public/cutouts", `${name}-${w}.webp`), out);
  }
  console.log(`  ${name.padEnd(10)} ${width}x${height} → ${widths.join(", ")} (${Math.round(bytes / 1024)} KB total)`);
  return { width, height, widths };
}

async function buildPerson(name, id) {
  const buf = await fetchBuffer(`https://images.unsplash.com/photo-${id}?fit=facearea&facepad=2&w=256&h=256&q=90&fm=jpg`);
  const out = await sharp(buf).resize(128, 128).webp({ quality: 80, effort: 6 }).toBuffer();
  await writeFile(path.join(root, "public/people", `${name}.webp`), out);
  return out.length;
}

await mkdir(path.join(root, "public/photos"), { recursive: true });
await mkdir(path.join(root, "public/people"), { recursive: true });
await mkdir(path.join(root, "public/cutouts"), { recursive: true });

console.log("photos");
const data = {};
for (const [name, ref] of Object.entries(photos)) data[name] = await buildPhoto(name, ref);

console.log("people");
let total = 0;
for (const [name, id] of Object.entries(people)) total += await buildPerson(name, id);
console.log(`  ${Object.keys(people).length} portraits (${Math.round(total / 1024)} KB total)`);

console.log("cut-outs");
const cut = {};
for (const [name, ref] of Object.entries(cutouts)) cut[name] = await buildCutout(name, ref);

const ts = `// Generated by scripts/optimize-images.mjs. Run \`npm run images\` instead of editing.

export const photoData = ${JSON.stringify(data, null, 2)} as const;

export const people = ${JSON.stringify(Object.keys(people))} as const;

export const cutoutData = ${JSON.stringify(cut, null, 2)} as const;
`;
await writeFile(path.join(root, "src/components/ui/photo-data.ts"), ts);
console.log("wrote src/components/ui/photo-data.ts");
