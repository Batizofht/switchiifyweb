import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Enterprise',
  description: 'Switchiify designs, builds and maintains custom software and embedded systems for companies and institutions — one accountable team from scoping to production.',
  path: '/enterprise',
});

export default function EnterpriseLayout({ children }: { children: React.ReactNode }) {
  return children;
}
