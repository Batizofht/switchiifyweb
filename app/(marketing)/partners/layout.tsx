import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Partnership Program',
  description: 'Partner with Switchiify as a technology, delivery or reseller partner. Write to partner@switchiify.com.',
  path: '/partners',
});

export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
