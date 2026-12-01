import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Gamingar',
  description: "Gamingar is the Switchiify games studio. Our first game is HIST, an open world set in the hills of Gasabo, centuries ago.",
  path: '/gamingar',
});

export default function GamingarLayout({ children }: { children: React.ReactNode }) {
  return children;
}
