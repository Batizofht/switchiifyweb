import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Neuro AI',
  description: 'Neuro AI is an assistant that adapts to the person using it, learning how they work so it needs less explaining over time.',
  path: '/neuroai',
});

export default function NeuroAiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
