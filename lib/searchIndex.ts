import { blogPosts } from '@/lib/blogData';
import { gamesServices, platforms, systemsServices } from '@/lib/navigation';

export interface SearchEntry {
  kind: 'page' | 'blog';
  title: string;
  description: string;
  href: string;
  /** Extra words that should match but are not shown. */
  keywords?: string;
  external?: boolean;
  /** Pre-lowercased text used for matching. */
  haystack: string;
  titleLower: string;
}

type RawEntry = Omit<SearchEntry, 'haystack' | 'titleLower'>;

const pages: RawEntry[] = [
  { kind: 'page', title: 'Home', description: 'Switchiify — systems, software and worlds.', href: '/' },
  { kind: 'page', title: 'Services', description: 'Everything we design and build for clients.', href: '/services' },
  ...[...systemsServices, ...gamesServices].map<RawEntry>((s) => ({
    kind: 'page',
    title: s.label,
    description: s.description ?? '',
    href: s.href,
    keywords: 'service',
  })),
  {
    kind: 'page',
    title: 'Gamingar',
    description: 'The Switchiify games studio.',
    href: '/gamingar',
    keywords: 'games studio gemingar engine',
  },
  {
    kind: 'page',
    title: 'HIST',
    description: 'Our first game — an open world set in the hills of Gasabo.',
    href: '/gamingar#hist',
    keywords: 'game open world gasabo rugende story history',
  },
  ...platforms.map<RawEntry>((p) => ({
    kind: 'page',
    title: p.label,
    description: p.description ?? '',
    href: p.href,
    external: p.external,
    keywords: 'platform product',
  })),
  {
    kind: 'page',
    title: 'Enterprise',
    description: 'Custom systems for companies and institutions.',
    href: '/enterprise',
    keywords: 'business government institution sales',
  },
  { kind: 'page', title: 'About', description: 'Who we are and how we work.', href: '/about', keywords: 'company mission' },
  { kind: 'page', title: 'Leadership', description: 'The people leading Switchiify.', href: '/leadership', keywords: 'team founders' },
  { kind: 'page', title: 'Careers', description: 'Areas we hire in and how to apply.', href: '/careers', keywords: 'jobs hiring work apply cv info@switchiify.com' },
  { kind: 'page', title: 'Investors', description: 'Investor information.', href: '/investors', keywords: 'investment funding' },
  { kind: 'page', title: 'Partners', description: 'Technology, delivery and reseller partnerships.', href: '/partners', keywords: 'partnership resell partner@switchiify.com' },
  { kind: 'page', title: 'Press', description: 'Press contact, fact sheet and logos.', href: '/press', keywords: 'media news logo brand assets' },
  { kind: 'page', title: 'Blog', description: 'Articles and development notes.', href: '/blogs', keywords: 'news articles posts' },
  { kind: 'page', title: 'Community', description: 'Talk with our team on Discord.', href: '/community', keywords: 'forum discord' },
  { kind: 'page', title: 'Research', description: 'Electronics, robotics and laboratory work.', href: '/research' },
  { kind: 'page', title: 'Electronics research', description: 'Circuit and sensor design.', href: '/research/electronics', keywords: 'hardware pcb' },
  { kind: 'page', title: 'Robotics research', description: 'Robotics at Switchiify.', href: '/research/robotics', keywords: 'robots' },
  { kind: 'page', title: 'Laboratory', description: 'Our research laboratory.', href: '/research/laboratory', keywords: 'lab' },
  { kind: 'page', title: 'Contact', description: 'Start a project or ask a question.', href: '/contact', keywords: 'email support sales partner info@switchiify.com sales@switchiify.com support@switchiify.com partner@switchiify.com' },
  { kind: 'page', title: 'Help', description: 'Account help and quick answers.', href: '/help', keywords: 'support faq password billing support@switchiify.com' },
  { kind: 'page', title: 'Security', description: 'How we protect systems and data.', href: '/security' },
  { kind: 'page', title: 'Privacy', description: 'Privacy and legal information.', href: '/legal', keywords: 'legal policy' },
  { kind: 'page', title: 'Terms', description: 'Terms and conditions.', href: '/terms' },
  { kind: 'page', title: 'Sign in', description: 'Sign in to your Switchiify account.', href: '/signin', keywords: 'login account' },
  { kind: 'page', title: 'My account', description: 'Profile, billing and settings.', href: '/myaccount', keywords: 'profile billing settings account' },
];

const stripHtml = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

const posts: RawEntry[] = blogPosts.map((p) => ({
  kind: 'blog',
  title: p.title,
  description: `${p.category} · ${p.date}`,
  href: `/blogs/${p.slug}`,
  keywords: `${p.excerpt} ${p.category} ${p.author} ${stripHtml(p.content)}`,
}));

export const searchIndex: SearchEntry[] = [...pages, ...posts].map((e) => ({
  ...e,
  titleLower: e.title.toLowerCase(),
  haystack: `${e.title} ${e.description} ${e.keywords ?? ''}`.toLowerCase(),
}));

export const suggestedHrefs = ['/services/software', '/services/embedded', '/gamingar#hist', '/enterprise', '/contact'];

/** Every word in the query must appear; titles that match rank first. */
export function searchSite(query: string, limit = 8): { pages: SearchEntry[]; posts: SearchEntry[] } {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return { pages: [], posts: [] };

  const scored = searchIndex
    .filter((e) => terms.every((t) => e.haystack.includes(t)))
    .map((e) => {
      let score = 0;
      for (const t of terms) {
        if (e.titleLower.startsWith(t)) score += 6;
        else if (e.titleLower.includes(t)) score += 4;
        else score += 1;
      }
      return { e, score };
    })
    .sort((a, b) => b.score - a.score)
    .map(({ e }) => e);

  return {
    pages: scored.filter((e) => e.kind === 'page').slice(0, limit),
    posts: scored.filter((e) => e.kind === 'blog').slice(0, limit),
  };
}
