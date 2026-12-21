// Contact page copy. [BRACKETED] text is placeholder copy to be replaced.

export const contactHero = {
  intro: "ok, you've opened every folder —",
  titleBefore: "let's make",
  titleAccent: 'something.',
  stamp: ['AVAILABLE', 'FROM', '[DATE]'],
  facts: ['Tbilisi, Georgia · GMT+4', 'Replies within [2 days]', 'Remote / on-site [?]'],
};

export const flyer = {
  label: 'Available for work',
  titleBefore: 'designer',
  titleAmp: '&',
  titleAfter: 'developer',
  body: 'Apps, websites and design systems — designed and built by one person. Take my number with you.',
};

export interface ContactTab {
  kind: string;
  value: string;
  action: 'copy' | 'open';
  /** Text to copy (defaults to `value`) or URL to open. */
  href?: string;
  toast: [title: string, note: string];
}

export const contactTabs: ContactTab[] = [
  { kind: 'EMAIL', value: '[you@email.com]', action: 'copy', toast: ['Email copied', "it's in your pocket now"] },
  { kind: 'PHONE', value: '[+995 5XX XX XX XX]', action: 'copy', toast: ['Number copied', 'call me maybe?'] },
  { kind: 'TELEGRAM', value: '@[you]', action: 'open', href: 'https://t.me/[you]', toast: ['Opening Telegram…', 'say hi there'] },
  { kind: 'LINKEDIN', value: '/in/[you]', action: 'open', href: 'https://www.linkedin.com/in/[you]', toast: ['Opening LinkedIn…', "let's connect"] },
  { kind: 'GITHUB', value: '@[you]', action: 'open', href: 'https://github.com/[you]', toast: ['Opening GitHub…', 'peek at the code'] },
  { kind: 'BEHANCE', value: '/[you]', action: 'open', href: 'https://www.behance.net/[you]', toast: ['Opening Behance…', 'more work inside'] },
];

export interface Topic {
  label: string;
  prompt: string;
}

export const topics: Topic[] = [
  { label: 'Full-time role', prompt: "Tell me about the role, the team and what you're building…" },
  { label: 'Freelance project', prompt: "What's the project, the timeline and the budget range?" },
  { label: 'iOS app', prompt: 'What should the app do, and who is it for?' },
  { label: 'Website', prompt: "What's the site for, and do you have a brand already?" },
  { label: 'Collab', prompt: 'What are you making — and where do I come in?' },
  { label: 'Just hi', prompt: 'Hi! …' },
];

export const defaultTopic = 'Freelance project';

export const letter = {
  greeting: 'dear Nini,',
  namePlaceholder: 'Nino from Studio X',
  emailPlaceholder: 'nino@studio.com',
  sentTitle: "Letter's in the mail.",
  sentNote: "thanks — I'll write back soon.",
};

/**
 * Formspree form ID (the part after /f/ in the endpoint), from .env.local:
 *   VITE_FORMSPREE_ID=abcdwxyz
 * Without it the letter opens the visitor's mail app instead.
 */
export const formspreeId = import.meta.env.VITE_FORMSPREE_ID as string | undefined;
