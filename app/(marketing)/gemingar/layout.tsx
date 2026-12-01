import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Gemingar',
  description: 'Gemingar is the Switchiify games studio. We build our own engine, tools and worlds. Our first game is HIST.',
  path: '/gemingar',
});

export default function GemingarLayout({ children }: { children: React.ReactNode }) {
  return children;
}
