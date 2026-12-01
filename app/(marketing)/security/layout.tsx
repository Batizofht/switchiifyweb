import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Security',
  description: 'How Switchiify protects its products and client systems, and how to report a vulnerability to support@switchiify.com.',
  path: '/security',
});

export default function SecurityLayout({ children }: { children: React.ReactNode }) {
  return children;
}
