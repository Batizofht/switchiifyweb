import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Community',
  description: 'The Switchiify community: talk with our team and other builders about our products, games and the systems we make.',
  path: '/community',
});

export default function CommunityLayout({ children }: { children: React.ReactNode }) {
  return children;
}
