export interface NavLink {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface NavGroup {
  title: string;
  links: NavLink[];
}

/* ── Services ─────────────────────────────────────────────────────────────
   Ordered on purpose: systems and custom software come first, because that
   is the core of what Switchiify sells. */
export const systemsServices: NavLink[] = [
  {
    label: 'Custom software',
    href: '/services/software',
    description: 'Web, desktop and mobile systems designed around how your organisation works.',
  },
  {
    label: 'Embedded systems',
    href: '/services/embedded',
    description: 'Firmware, electronics and connected devices, from prototype board to production.',
  },
  {
    label: 'Business automation',
    href: '/services/automation',
    description: 'Connect the tools you already use and remove repetitive manual work.',
  },
  {
    label: 'AI integration',
    href: '/services/ai-integration',
    description: 'Put trained models to work inside your products, devices and processes.',
  },
  {
    label: 'Monitoring systems',
    href: '/services/monitoring',
    description: 'Sensors, dashboards and alerting for infrastructure and physical sites.',
  },
  {
    label: 'Emergency response systems',
    href: '/services/emergency',
    description: 'Dispatch, alerting and coordination software for when every minute counts.',
  },
];

export const gamesServices: NavLink[] = [
  {
    label: 'Game development',
    href: '/services/game-dev',
    description: 'Design, engineering and production for games of any size.',
  },
  {
    label: 'Open-world production',
    href: '/services/aaa-games',
    description: 'Large, persistent worlds for studios and publishers.',
  },
  {
    label: '3D world design',
    href: '/services/3d-design',
    description: 'Terrain, architecture and environments from concept to final asset.',
  },
  {
    label: 'Motion & animation',
    href: '/services/animation',
    description: 'Character animation, cinematics and simulation.',
  },
  {
    label: 'Engine & graphics',
    href: '/services/game-engine',
    description: 'Rendering, tools and engine work for real-time 3D.',
  },
];

export const platforms: NavLink[] = [
  { label: 'OpenSpace', href: '/openspace', description: 'AI automation and monitoring for factories, schools, homes and sites.' },
  { label: 'Neuro AI', href: '/neuroai', description: 'Assistive AI that adapts to the person using it.' },
  {
    label: 'Spandbox',
    href: 'https://spandbox.com',
    external: true,
    description: 'Self-expanding system solutions.',
  },
];

export const companyGroups: NavGroup[] = [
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
      { label: 'Press', href: '/press' },
      { label: 'Partners', href: '/partners' },
      { label: 'Help', href: '/help' },
    ],
  },
  {
    title: 'Research',
    links: [
      { label: 'Overview', href: '/research' },
      { label: 'Electronics', href: '/research/electronics' },
      { label: 'Robotics', href: '/research/robotics' },
      { label: 'Laboratory', href: '/research/laboratory' },
    ],
  },
];

export const serviceGroups: NavGroup[] = [
  { title: 'Systems & software', links: systemsServices },
  { title: 'Games & worlds', links: gamesServices },
  { title: 'Platforms', links: platforms },
];
