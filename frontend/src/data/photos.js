// Real photos are read straight from the /imgs folder at the project root.
// Drop images into the subfolders and they appear on the site; no code changes needed.

// Per-photo framing for the gallery, keyed by file name without extension
// (e.g. `1` for 1.jpg once the files are renamed). scale: light zoom (1.06-1.10) to trim
// a border; focus: object-position. Applied as --scale / --focus, so hover zoom still works.
export const GALLERY_TWEAKS = {
  // #1: dark band on its left edge (scale trims it); focus on the haircut. Becomes `1` after the rename.
  'WhatsApp Image 2026-11-27 at 17.02.40 (1)': { scale: 1.08, focus: '50% 35%' },
  'WhatsApp Image 2026-11-27 at 17.02.40 (2)': { focus: '50% 40%' },
  'WhatsApp Image 2026-11-27 at 17.02.40': { focus: '50% 42%' },
  'WhatsApp Image 2026-11-27 at 17.02.41': { focus: '50% 38%' },
};

const baseName = (path) => path.split('/').pop().replace(/\.[^.]+$/, '');

const toList = (modules, tweaks = {}) =>
  Object.keys(modules)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((path) => ({ src: modules[path], name: path.split('/').pop(), ...tweaks[baseName(path)] }));

const hero = import.meta.glob('../../../imgs/hero/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });
const interior = import.meta.glob('../../../imgs/interior/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });
const exterior = import.meta.glob('../../../imgs/exterior/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });
const gallery = import.meta.glob('../../../imgs/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });
// Portfolio: the first 16 photos of the shop's Booksy portfolio (01.jpeg ... 16.jpeg)
const portfolio = import.meta.glob('../../../imgs/portfolio/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });
const team = import.meta.glob('../../../imgs/team/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });

export const PHOTOS = {
  hero: toList(hero),
  interior: toList(interior),
  exterior: toList(exterior),
  gallery: toList(gallery, GALLERY_TWEAKS),
  portfolio: toList(portfolio, GALLERY_TWEAKS),
};

// Photos with a fixed place on the site, by path inside /imgs.
// They never depend on the alphabetical order of the folder.
// `focus` is optional: the object-position used to frame the subject.
export const FEATURED = {
  heroCard: { file: 'hero/brazukas-store.jpeg' },
  experienceMain: { file: 'hero/brazukas-cut.jpg', focus: '50% 30%' },
  experienceSmall: { file: 'hero/brazukas-ps5.jpeg' },
};

const allImgs = { ...hero, ...interior, ...exterior, ...gallery, ...team };

// Returns { src, focus } for a FEATURED key, ready to spread on <Photo>.
// src is null (placeholder) if the file is missing.
export function featured(key) {
  const entry = FEATURED[key];
  if (!entry) return { src: null };
  const rel = entry.file.toLowerCase();
  const path = Object.keys(allImgs).find((p) => p.toLowerCase().endsWith(`/imgs/${rel}`));
  return { src: path ? allImgs[path] : null, focus: entry.focus };
}

export function teamPhoto(slug) {
  const match = toList(team).find((p) => p.name.toLowerCase().startsWith(`${slug}.`));
  return match ? match.src : null;
}

// Returns the n-th photo of a group, falling back to other groups, or null for a placeholder.
export function pick(group, index = 0, ...fallbacks) {
  const lists = [PHOTOS[group], ...fallbacks.map((g) => PHOTOS[g])];
  for (const list of lists) {
    if (list && list[index]) return list[index].src;
  }
  for (const list of lists) {
    if (list && list.length) return list[list.length - 1].src;
  }
  return null;
}
