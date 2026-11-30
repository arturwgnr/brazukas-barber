// Photos: drop a file named <slug>.jpg|png|webp into /imgs/team and it shows up automatically.
// Bios and specialties live in i18n (team.members.<slug>).
// Optional `photo: { scale, focus }` frames a portrait so every face sits at the same height.
// They become --scale / --focus on the .photo (never a fixed transform, so the hover still works).
// --focus is also the zoom anchor: '50% 100%' + scale lifts a low face, '50% 0%' lowers a high one.
export const TEAM = [
  { slug: 'caio', name: 'Caio Cesar', since: 2015 },
  { slug: 'guilherme', name: 'Guilherme', years: 7 },
  { slug: 'cristiano', name: 'Cristiano Silva', since: 2023, photo: { scale: 1.16, focus: '50% 100%' } },
  { slug: 'vinicius', name: 'Vinicius Boito', since: 2023, photo: { scale: 1.12, focus: '50% 0%' } },
  { slug: 'kaique', name: 'Kaique', photo: { scale: 1.22, focus: '50% 100%' } },
];
