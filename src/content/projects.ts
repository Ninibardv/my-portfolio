// Projects shown in the work grids and case studies.
// Everything in [BRACKETS] is placeholder copy — replace it with real content.
// Never ship invented metrics.

import type { Category } from './categories';

/** Used by the filter pills on the work grid. */
export type ProjectKind = 'mobile' | 'web' | 'system' | 'concept';

export interface Project {
  slug: string;
  category: Category;
  kind: ProjectKind;
  number: string;
  title: string;
  /** Italic one-liner under the card. */
  tagline: string;
  /** "Mobile app · 2026" */
  meta: string;
  year: number;
  /** Yellow sticky note peeking out of the card. */
  note: string;
  colors: [back: string, front: string];

  // Case study
  summary: string;
  role: string;
  timeline: string;
  platform: string;
  team: string;
  tools: string[];
  /** Image paths; empty string shows the striped placeholder. */
  cover: string;
  problemOneLiner: string;
  overview: string;
  owned: string[];
  problem: string;
  goals: string[];
  research: { methods: string[]; insights: string[] };
  process: { title: string; image: string }[];
  screens: { title: string; image: string; why: string; beforeAfter?: string }[];
  designSystem: { intro: string; swatches: string[]; type: string };
  results: { value: string; label: string }[];
  reflection: string;
}

/** Six pastel back/front pairs from the mockup, cycled per category. */
const palette: [string, string][] = [
  ['#F7C9D4', '#F2B3C3'],
  ['#8FB3A4', '#A9C6B9'],
  ['#F3B26B', '#F7CB93'],
  ['#EFC85C', '#F4D98A'],
  ['#D9A3E8', '#E8BEF2'],
  ['#8CC9E8', '#B4DEF2'],
];

/** Shared placeholder body for a case study, until real content is written. */
function placeholderCase(): Omit<
  Project,
  'slug' | 'category' | 'kind' | 'number' | 'title' | 'tagline' | 'meta' | 'year' | 'note' | 'colors'
> {
  return {
    summary: "[One line: what it is, who it's for, and what changed because of it.]",
    role: 'Product designer + frontend',
    timeline: '[3 months, 2026]',
    platform: '[iOS · Web]',
    team: '[1 PM, 2 devs, me]',
    tools: ['Figma', 'FigJam', 'React', 'Motion', 'SwiftUI'],
    cover: '',
    problemOneLiner: 'the problem in one line: [what was broken, honestly]',
    overview:
      '[Who the client or company is, who the users are, and what situation the product was in when you joined. 3–4 sentences.]',
    owned: [
      'User research & interviews',
      'UX flows & information architecture',
      'UI design & design system',
      'Interactive prototypes',
      'Frontend build (React)',
    ],
    problem:
      '[The problem statement — what users struggled with and what it cost the business. Use their words if you have them.]',
    goals: [
      '[Goal — e.g. make sign-up faster]',
      '[Goal — e.g. reduce support tickets]',
      '[Goal — e.g. a system the team can scale]',
    ],
    research: {
      methods: ['[8] interviews', 'Competitor audit', 'Analytics'],
      insights: [
        '"[a real quote from a user]"',
        '[pattern you saw across interviews]',
        '[surprising finding that changed the plan]',
      ],
    },
    process: [
      { title: 'research & mapping', image: '' },
      { title: 'wireframes & flows', image: '' },
      { title: 'UI & prototype', image: '' },
      { title: 'built it in code', image: '' },
    ],
    screens: [
      {
        title: '[Screen name — e.g. Onboarding]',
        image: '',
        why: '[What this screen does, the decision you made, and the alternative you rejected — with why.]',
        beforeAfter: '[before → after detail]',
      },
      {
        title: '[Screen name — e.g. Home]',
        image: '',
        why: '[What this screen does, the decision you made, and the alternative you rejected — with why.]',
        beforeAfter: '[before → after detail]',
      },
    ],
    designSystem: {
      intro: '[Tokens, components, and how you handed off to developers — or built it yourself.]',
      swatches: ['#1E1C1A', '#F2A7C3', '#C3D0DC', '#DCD3C3', '#FBF7F1'],
      type: '[Display font] · [Text font] · [8pt grid]',
    },
    results: [
      { value: '[+X%]', label: '[metric — e.g. completed onboarding]' },
      { value: '[−X%]', label: '[metric — e.g. support tickets]' },
      { value: '[X.X★]', label: '[App Store rating / feedback]' },
    ],
    reflection: "[An honest lesson — what you'd test earlier, cut, or push harder on next time.]",
  };
}

type CardSeed = [kind: ProjectKind, meta: string, year: number, note: string];

function seed(category: Category, prefix: string, cards: CardSeed[]): Project[] {
  return cards.map(([kind, meta, year, note], i) => ({
    slug: `${prefix}-${String(i + 1).padStart(2, '0')}`,
    category,
    kind,
    number: String(i + 1).padStart(2, '0'),
    title: '[Project name]',
    tagline: '[one-line outcome]',
    meta,
    year,
    note,
    colors: palette[i % palette.length],
    ...placeholderCase(),
  }));
}

export const projects: Project[] = [
  ...seed('product-design', 'design', [
    ['mobile', 'Mobile app · 2026', 2026, '[sticky: what made it special]'],
    ['web', 'Web app · 2025', 2025, '[sticky note]'],
    ['system', 'Design system · 2025', 2025, '[sticky note]'],
    ['mobile', 'iOS app · 2025', 2025, 'designed + built by me'],
    ['web', 'Website · 2024', 2024, '[sticky note]'],
    ['concept', 'Concept · 2024', 2024, '[sticky note]'],
  ]),
  ...seed('frontend', 'frontend', [
    ['web', 'Website · 2026', 2026, '[sticky note]'],
    ['web', 'Web app · 2025', 2025, '[sticky note]'],
    ['system', 'Component library · 2025', 2025, '[sticky note]'],
  ]),
  ...seed('ios', 'ios', [
    ['mobile', 'iOS app · 2026', 2026, 'designed + built by me'],
    ['mobile', 'iOS app · 2025', 2025, '[sticky note]'],
  ]),
];

export const projectsIn = (category: Category) => projects.filter((p) => p.category === category);

export const getProject = (category: string | undefined, slug: string | undefined) =>
  projects.find((p) => p.category === category && p.slug === slug);

/** Filter pills on the work grid. */
export const filters: { key: 'all' | ProjectKind; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'mobile', label: 'Mobile apps' },
  { key: 'web', label: 'Web' },
  { key: 'system', label: 'Design systems' },
];
