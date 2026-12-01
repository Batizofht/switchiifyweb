import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Press & Media',
  description: 'Press contact, company facts and downloadable Switchiify logos for journalists and editors.',
  path: '/press',
});

export default function PressLayout({ children }: { children: React.ReactNode }) {
  return children;
}
