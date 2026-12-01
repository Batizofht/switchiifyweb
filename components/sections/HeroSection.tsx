'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PinnedHero } from '@/components/ui/PinnedHero';
import { LinkButton } from '@/components/ui/LinkButton';
import { videos } from '@/lib/media';

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <PinnedHero
      video={videos.homeHero}
      statement={
        <div className="max-w-4xl">
          <p className="eyebrow mb-6 text-zinc-400">Switchiify</p>
          <p className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-medium tracking-[-0.02em] leading-[1.1] text-white">
            We design and build systems.{' '}
            <span className="text-zinc-400">
              The software organisations run on, the embedded devices underneath it, and the games of Gemingar.
            </span>
          </p>
        </div>
      }
    >
      <div className="flex flex-col lg:flex-row lg:items-end gap-5 lg:gap-16">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
          aria-hidden="true"
          className="shrink-0 font-black text-white leading-[0.78] tracking-[-0.045em] text-[5.5rem] sm:text-[9rem] lg:text-[12rem] select-none"
        >
          HIST
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className="max-w-md lg:pb-1"
        >
          <p className="text-sm font-medium text-zinc-400 mb-4">
            <Link href="/gemingar" className="inline-flex items-center gap-2 align-middle hover:text-white transition-colors">
              <Image src="/brand/gemingar-mark.png" alt="" width={18} height={18} className="w-[18px] h-[18px]" />
              Gemingar
            </Link>
            <span className="mx-2.5 text-zinc-600">/</span>
            <span className="text-white">HIST</span>
          </p>
          <h1 className="text-[1.75rem] sm:text-4xl md:text-[2.75rem] font-semibold text-white leading-[1.08] tracking-[-0.02em] mb-4">
            A world in the making.
          </h1>
          <p className="text-base md:text-lg text-zinc-300 leading-relaxed mb-7">
            The first game from Gemingar, the Switchiify games studio. We will show more when it is ready.
          </p>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="/gemingar">Gemingar</LinkButton>
            <LinkButton href="/services" variant="secondary">
              What we build
            </LinkButton>
          </div>
        </motion.div>
      </div>
    </PinnedHero>
  );
}
