import type { Category } from './home';

export type { Category };

export interface CategoryInfo {
  slug: Category;
  number: string;
  /** Upper-case label used on tabs and breadcrumbs. */
  label: string;
  /** Short name used in "my ___ folder" and "All ___ projects". */
  short: string;
  /** Folder colour (tab + back-to-folder card). */
  color: string;
  intro: string;
}

export const categories: CategoryInfo[] = [
  {
    slug: 'product-design',
    number: '01',
    label: 'PRODUCT DESIGN',
    short: 'UI/UX',
    color: 'var(--beige)',
    intro: 'Each folder is one project. Hover to peek inside, click to open the full case study.',
  },
  {
    slug: 'frontend',
    number: '02',
    label: 'FRONTEND',
    short: 'Frontend',
    color: 'var(--pink-soft)',
    intro: 'Each folder is one project. Hover to peek inside, click to open the full case study.',
  },
  {
    slug: 'ios',
    number: '03',
    label: 'iOS',
    short: 'iOS',
    color: 'var(--blue)',
    intro: 'Each folder is one project. Hover to peek inside, click to open the full case study.',
  },
];

export const getCategory = (slug: string | undefined) => categories.find((c) => c.slug === slug);
