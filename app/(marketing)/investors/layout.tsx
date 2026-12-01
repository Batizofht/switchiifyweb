import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Investors',
  description: 'Switchiify earns from engineering work for clients and invests in its own products. Investor enquiries: partner@switchiify.com.',
  path: '/investors',
});

export default function InvestorsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
