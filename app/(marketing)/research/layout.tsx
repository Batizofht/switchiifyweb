import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Research',
  description: 'Electronics, robotics and laboratory work behind the embedded systems, devices and products Switchiify delivers.',
  path: '/research',
});

export default function ResearchLayout({ children }: { children: React.ReactNode }) {
  return children;
}
