/**
 * Company inboxes. Every page that shows an email address reads it from here,
 * so each kind of message lands in the right place.
 */
export const inboxes = {
  info: {
    address: 'info@switchiify.com',
    label: 'General',
    use: 'Questions about Switchiify, careers, press and anything else.',
  },
  sales: {
    address: 'sales@switchiify.com',
    label: 'Projects & sales',
    use: 'New projects, quotes, enterprise work and pricing.',
  },
  support: {
    address: 'support@switchiify.com',
    label: 'Support',
    use: 'Help with your account, billing or one of our products, and security reports.',
  },
  partner: {
    address: 'partner@switchiify.com',
    label: 'Partnerships',
    use: 'Co-building, licensing, resale and investment.',
  },
} as const;

export type InboxId = keyof typeof inboxes;

export const phone = { display: '+250 782 097 108', href: 'tel:+250782097108' };
export const location = 'Kigali, Rwanda';

export function mailto(id: InboxId, subject?: string) {
  const base = `mailto:${inboxes[id].address}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}
