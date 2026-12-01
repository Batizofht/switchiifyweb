import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'OpenSpace',
  description:
    'OpenSpace is Switchiify’s AI automation and monitoring platform: automated supervision and real-time performance tracking for factories, efficiency tracking for schools, home emergency devices and AI security for every camera and sensor.',
  path: '/openspace',
});

export default function OpenSpaceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
