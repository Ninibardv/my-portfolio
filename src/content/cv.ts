// CV page copy. [BRACKETED] text is placeholder copy to be replaced.
// Never ship invented metrics.

export const cvHeader = {
  tab: '04 — CV · FILE NO. 001',
  kicker: 'Personnel file',
  nameLines: ['Nini', 'Bardavelidze'],
  roleBefore: 'Product designer',
  roleAmp: '&',
  roleAfter: 'frontend / iOS developer',
  summary:
    '[2–3 sentence summary: years of experience, the kind of products you work on, and what makes you different — designing and building.]',
  /** Source: images-src/cv/nini.jpg. */
  photo: '/images/cv/nini',
  stamp: ['OPEN TO', 'WORK', '2026'],
};

export interface Job {
  dates: string;
  role: string;
  company: string;
  type: string;
  did: string[];
  tags: string[];
  color: string;
  /** "category/slug" of a related case study. */
  projectSlug?: string;
}

const did = [
  '[What you owned — e.g. led the redesign of X]',
  '[Impact — what changed, with a number if you have one]',
  '[How you worked — team, process, shipping]',
];

export const jobs: Job[] = [
  {
    dates: '[2025 — NOW]',
    color: '#F2B3C3',
    role: '[Product Designer & Frontend Dev]',
    company: '[Company]',
    type: '[Full-time · Tbilisi / Remote]',
    did,
    tags: ['Figma', 'React', 'Design system'],
    projectSlug: 'product-design/design-01',
  },
  {
    dates: '[2023 — 2025]',
    color: '#C3D0DC',
    role: '[iOS Developer]',
    company: '[Company]',
    type: '[Full-time · Tbilisi]',
    did,
    tags: ['SwiftUI', 'UIKit', 'App Store'],
    projectSlug: 'ios/ios-01',
  },
  {
    dates: '[2021 — 2023]',
    color: '#DCD3C3',
    role: '[UI/UX Designer]',
    company: '[Freelance / Company]',
    type: '[Freelance · Remote]',
    did,
    tags: ['UX research', 'Prototyping', 'Branding'],
    projectSlug: 'product-design/design-02',
  },
];

export type SkillGroup = 'DESIGN' | 'FRONTEND' | 'iOS' | 'TOOLBOX';

export interface Skill {
  n: number;
  title: string;
  group: SkillGroup;
  tags: string[];
  description: string;
  years: string;
}

/** How a book looks on the shelf. Widths/offsets are % of the shelf. */
export interface SpineLook {
  bg: string;
  width: string;
  offset: string;
  /** Coloured cap on the right end. */
  capWidth: string;
  capColor?: string;
}

/** A thin sheet lying between books. */
export interface Spacer {
  spacer: true;
  width: string;
  offset: string;
  bandAt: string;
}

const P = 'var(--pink)';
const C = 'var(--paper-light)';
const B = 'var(--beige)';
const K = 'var(--ink-2)';

const book = (
  n: number,
  title: string,
  group: SkillGroup,
  tags: string[],
  look: SpineLook,
): Skill & { look: SpineLook } => ({
  n,
  title,
  group,
  tags,
  look,
  description: `[How you use ${title} — what you build with it, and a project where it mattered.]`,
  years: '[X years · used in Project 01, 03]',
});

export type ShelfItem = (Skill & { look: SpineLook }) | Spacer;

export const shelf: ShelfItem[] = [
  book(1, 'UX Research', 'DESIGN', ['Interviews', 'Usability tests', 'Journey maps'], { bg: P, width: '78%', offset: '6%', capWidth: '0px' }),
  { spacer: true, width: '86%', offset: '2%', bandAt: '72%' },
  book(2, 'UI & Visual Design', 'DESIGN', ['Figma', 'Typography', 'Layout'], { bg: C, width: '82%', offset: '3%', capWidth: '24px', capColor: P }),
  book(3, 'Design Systems', 'DESIGN', ['Tokens', 'Components', 'Docs'], { bg: B, width: '90%', offset: '0%', capWidth: '70px', capColor: C }),
  book(4, 'Prototyping & Motion', 'DESIGN', ['Figma prototypes', 'Micro-interactions'], { bg: P, width: '74%', offset: '10%', capWidth: '18px', capColor: K }),
  { spacer: true, width: '76%', offset: '8%', bandAt: '80%' },
  book(5, 'React + TypeScript', 'FRONTEND', ['React', 'TypeScript', 'Vite'], { bg: C, width: '86%', offset: '2%', capWidth: '0px' }),
  book(6, 'Web Animation', 'FRONTEND', ['Motion', 'GSAP', 'CSS'], { bg: B, width: '72%', offset: '12%', capWidth: '24px', capColor: P }),
  book(7, 'Swift & SwiftUI', 'iOS', ['SwiftUI', 'UIKit', 'App Store'], { bg: P, width: '84%', offset: '4%', capWidth: '70px', capColor: B }),
  book(8, 'Selected Tools', 'TOOLBOX', ['Figma', 'Xcode', 'Git', 'Notion'], { bg: C, width: '96%', offset: '0%', capWidth: '0px' }),
];

export const education = {
  degree: '[Degree / program]',
  school: '[University] · [years]',
  courses: ['[Course] — [provider], [year]', '[Course] — [provider], [year]'],
};

export const languages = {
  rows: [
    ['Georgian', 'Native'],
    ['English', '[level]'],
    ['[Language]', '[level]'],
  ] as [string, string][],
  learning: 'currently learning: [something new]',
};

export const recognition = [
  '[Award / hackathon / feature]',
  '[Open-source or App Store side project]',
  '[Talk, article or community role]',
];

export const cvCta = 'Like what’s in the file?';
