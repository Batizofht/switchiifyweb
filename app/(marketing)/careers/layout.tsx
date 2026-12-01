import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Careers',
  description: 'We hire engineers, artists and designers in Kigali for software, embedded systems, games and product design. Apply at info@switchiify.com.',
  path: '/careers',
});

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
