// Home page copy: folder stack, about folder, contact teaser.
// [BRACKETED] text is placeholder copy to be replaced.

export type Category = 'product-design' | 'frontend' | 'ios';

export interface PeekPhoto {
  caption: string;
  width: number;
  height: number;
  rotate: number;
}

export interface WorkFolder {
  category: Category;
  tab: string;
  title: string;
  description: string;
  color: string;
  /** Tab position along the top edge. */
  tabAt: 'left' | 'right' | string;
  /** Where the peeking photos sit; never over this folder's own tab. */
  peekAt: { right: number } | { left: string };
  photos: [PeekPhoto, PeekPhoto];
  label: { lines: [string, string]; rotate: number };
}

export const folders: WorkFolder[] = [
  {
    category: 'product-design',
    tab: '01 — PRODUCT DESIGN',
    title: 'UI / UX',
    description: 'Research, flows, design systems and pixel-level interfaces.',
    color: 'var(--beige)',
    tabAt: 'left',
    peekAt: { right: 48 },
    photos: [
      { caption: '[project 01]', width: 150, height: 112, rotate: -6 },
      { caption: '[project 02]', width: 150, height: 112, rotate: 4 },
    ],
    label: { lines: ['[6] PROJECTS', 'OPEN →'], rotate: -3 },
  },
  {
    category: 'frontend',
    tab: '02 — FRONTEND',
    title: 'React & the web',
    description: 'Interactive sites, motion and component libraries — built from my own designs.',
    color: 'var(--pink-soft)',
    tabAt: '26%',
    peekAt: { right: 48 },
    photos: [
      { caption: '[site 01]', width: 150, height: 112, rotate: 5 },
      { caption: '[site 02]', width: 150, height: 112, rotate: -4 },
    ],
    label: { lines: ['REACT · MOTION', 'OPEN →'], rotate: 3 },
  },
  {
    category: 'ios',
    tab: '03 — iOS',
    title: 'Native apps',
    description: 'SwiftUI apps designed and shipped end-to-end. [App names / App Store links]',
    color: 'var(--blue)',
    tabAt: 'right',
    peekAt: { left: '46%' },
    photos: [
      { caption: '[app 01]', width: 96, height: 150, rotate: -5 },
      { caption: '[app 02]', width: 96, height: 150, rotate: 4 },
    ],
    label: { lines: ['SWIFTUI', 'OPEN →'], rotate: -2 },
  },
];

export const about = {
  tab: '04 — ABOUT & CV',
  tabAt: '18%',
  headline: 'the little kid who drew interfaces',
  headlineAccent: 'grew up to build them.',
  story: "[Your short story — where you started, what you love making, what you're looking for next.]",
  file: {
    number: 'FILE NO. 001',
    kind: 'CV',
    rows: [
      ['EXPERIENCE', '[years]'],
      ['TOOLS', 'Figma, React, TS, SwiftUI'],
      ['EDUCATION', '[school]'],
      ['LANGUAGES', 'KA · EN · [—]'],
    ] as [string, string][],
  },
};

export const stackIntro = {
  title: 'Pick a',
  titleAccent: 'folder',
  hint: 'HOVER TO PEEK · CLICK TO OPEN',
  hintTouch: 'TAP A FOLDER TO OPEN',
};

export const teaser = {
  title: "and that's",
  titleAccent: 'a wrap.',
  note: "thanks for opening my folders! let's make something together",
  link: 'write me a letter →',
};

export const footerLinks = [
  { label: 'Contact', href: '/contact' },
  { label: 'GitHub', href: '[https://github.com/you]' },
  { label: 'LinkedIn', href: '[https://linkedin.com/in/you]' },
];

/** "How I work" — one card drawn at four fidelities. */
export const howIWork = {
  kicker: 'HOW I WORK',
  title: 'From sketch',
  titleAccent: 'to shipped',
  note: "no hand-off gap — it's all me ✶",
  steps: [
    { step: '01 — SKETCH', title: 'Understand', text: 'Talk to people, find the real problem, sketch fast.' },
    { step: '02 — WIREFRAME', title: 'Structure', text: 'Flows and layout in Figma, tested before any colour.' },
    { step: '03 — UI', title: 'Design', text: 'Type, colour and motion — one system, every state.' },
    { step: '04 — CODE', title: 'Build & ship', text: 'The same card in React or SwiftUI — then measure, iterate.' },
  ],
  /** The sample card shown in the UI and code frames. */
  card: {
    name: 'Hi, Mari',
    role: 'Product designer · Tbilisi',
    text: 'Three projects shipped this year. Open to a coffee and a new folder.',
    button: 'Say hello',
    file: 'HelloCard.tsx',
  },
};

/** "Right now" — the desk collage. */
export const rightNow = {
  kicker: 'CURRENTLY ON MY DESK',
  title: 'Right',
  titleAccent: 'now.',
  text: "What I'm learning, building, reading and playing on repeat — the things that end up in the next folder.",
  updated: 'UPDATED [MONTH 2026]',
  learning: ['[ e.g. visionOS ]', '[ e.g. shaders ]', '[ e.g. motion design ]'],
  building: '[ side project ]',
  reading: {
    title: 'East of Eden',
    image: '/images/east-of-eden-quote',
    alt: 'A line from East of Eden stitched over a blue watercolour sky',
  },
  playing: { song: '[song]', artist: '[artist]', side: 'SIDE A · 33⅓ RPM' },
  game: { note: 'fav game lately —', title: '[game title]' },
};
