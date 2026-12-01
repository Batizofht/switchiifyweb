import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'OpenSpace',
  description: 'OpenSpace is a shared workspace for teams and businesses: documents, tasks and conversation together, on any screen. It runs on Spandbox.',
  path: '/openspace',
});

export default function OpenSpaceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
