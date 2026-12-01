'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { companyGroups, serviceGroups, type NavGroup } from '@/lib/navigation';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';
import { media } from '@/lib/media';
import { MediaCaption } from '@/components/ui/MediaCredit';

export type MenuPanel = 'services' | 'company';

const panels: Record<
  MenuPanel,
  { groups: NavGroup[]; feature: { href: string; image: string; kicker: string; title: string } }
> = {
  services: {
    groups: serviceGroups,
    feature: {
      href: '/services',
      image: media.chip.src,
      kicker: 'Services',
      title: 'From firmware to the platform your team logs into.',
    },
  },
  company: {
    groups: companyGroups,
    feature: {
      href: '/gamingar',
      image: '/brand/gamingar-wordmark.png',
      kicker: 'Gamingar',
      title: 'HIST — our first world, in development.',
    },
  },
};

interface MegaMenuProps {
  panel: MenuPanel | null;
  onNavigate: () => void;
}

export function MegaMenu({ panel, onNavigate }: MegaMenuProps) {
  return (
    <AnimatePresence>
      {panel && (
        <motion.div
          key="mega"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="absolute top-full inset-x-0 bg-black border-b border-line"
        >
          <motion.div
            key={panel}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="shell py-10 grid grid-cols-[1fr_1fr_1fr_300px] gap-10"
          >
            {panels[panel].groups.map((group) => (
              <div key={group.title}>
                <p className="eyebrow mb-5">{group.title}</p>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={onNavigate}
                          className="inline-flex items-center gap-1.5 text-[15px] text-zinc-300 hover:text-white transition-colors"
                        >
                          {link.label}
                          <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          onClick={onNavigate}
                          className="text-[15px] text-zinc-300 hover:text-white transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <Link href={panels[panel].feature.href} onClick={onNavigate} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-raised">
                <Image
                  src={panels[panel].feature.image}
                  alt=""
                  fill
                  sizes="300px"
                  className={
                    panels[panel].feature.image.startsWith('/brand/')
                      ? 'object-contain p-10 transition-transform duration-700 ease-out group-hover:scale-[1.03]'
                      : 'object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]'
                  }
                />
              </div>
              <p className="eyebrow mt-4 mb-1.5">{panels[panel].feature.kicker}</p>
              <p className="text-sm text-white leading-snug flex items-start gap-2">
                <span>{panels[panel].feature.title}</span>
                <ArrowRight className="w-4 h-4 shrink-0 mt-0.5 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
              </p>
            </Link>
            {panel === 'services' && <MediaCaption asset={media.chip} className="-mt-6 col-start-4 text-[11px]" />}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
