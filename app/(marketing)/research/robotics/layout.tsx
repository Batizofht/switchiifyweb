import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Robotics research',
  description: 'Motion control, sensing, coordination and safe failure for robots that work around people.',
  path: '/research/robotics',
});

export default function RoboticsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
