import type { NavLink } from '@/lib/navigation';

export const footerData: { title: string; links: NavLink[] }[] = [
  {
    title: 'Services',
    links: [
      { label: 'Custom software', href: '/services/software' },
      { label: 'Embedded systems', href: '/services/embedded' },
      { label: 'Automation', href: '/services/automation' },
      { label: 'AI integration', href: '/services/ai-integration' },
      { label: 'Game development', href: '/services/game-dev' },
      { label: 'All services', href: '/services' },
    ],
  },
  {
    title: 'Products',
    links: [
      { label: 'Gamingar', href: '/gamingar' },
      { label: 'HIST', href: '/gamingar#hist' },
      { label: 'OpenSpace', href: '/openspace' },
      { label: 'Neuro AI', href: '/neuroai' },
      { label: 'Spandbox', href: 'https://spandbox.com', external: true },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Enterprise', href: '/enterprise' },
      { label: 'Leadership', href: '/leadership' },
      { label: 'Careers', href: '/careers' },
      { label: 'Investors', href: '/investors' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blogs' },
      { label: 'Community', href: '/community' },
      { label: 'Research', href: '/research' },
      { label: 'Press', href: '/press' },
      { label: 'Help', href: '/help' },
    ],
  },
];
