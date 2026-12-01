'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { AutoVideo } from './AutoVideo';

/** Static film-grain tile (SVG noise), drawn once; nothing animates. */
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

interface PinnedHeroProps {
  /** Background video clip(s). Several clips play one after another. */
  video?: string | string[];
  /** Background image, used when there is no video. */
  image?: string;
  imageAlt?: string;
  /** CSS object-position for the media, e.g. "40% 50%". */
  imagePosition?: string;
  /** First screen: sits at the bottom of the viewport and scrolls away first. */
  children: React.ReactNode;
  /** Optional second beat: fades in over the darkened media once the first text has gone. */
  statement?: React.ReactNode;
}

/**
 * Full-bleed hero where the media stays pinned while the text scrolls up off it,
 * the way a trailer page holds its video. Only opacity is animated on scroll, so
 * it stays smooth even on slow machines.
 */
export function PinnedHero({
  video,
  image,
  imageAlt = '',
  imagePosition = 'center',
  children,
  statement,
}: PinnedHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const shade = useTransform(scrollYProgress, [0, 0.45], [0, statement ? 0.72 : 0.5]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0]);
  const textLift = useTransform(scrollYProgress, [0, 0.28], reduce ? [0, 0] : [0, -48]);
  const statementOpacity = useTransform(scrollYProgress, [0.32, 0.52], [0, 1]);
  const statementY = useTransform(scrollYProgress, [0.32, 0.52], reduce ? [0, 0] : [32, 0]);

  const clips = video ? (Array.isArray(video) ? video : [video]) : [];

  return (
    <section ref={ref} className={`relative ${statement ? 'h-[230svh]' : 'h-[150svh]'}`}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {clips.length > 0 ? (
          <AutoVideo
            sources={clips}
            eager
            paused={paused}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: imagePosition }}
          />
        ) : image ? (
          <Image
            src={image}
            alt={imageAlt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: imagePosition }}
          />
        ) : null}
        {/* Layered grade: navbar fade, text-side shade, edge vignette, bottom fade, film grain. */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/10 via-50% to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(120% 90% at 50% 40%, transparent 55%, rgb(0 0 0 / 0.55) 100%)' }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black via-black/40 via-30% to-transparent to-65%"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 opacity-[0.07] mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: GRAIN, backgroundSize: '180px 180px' }}
          aria-hidden="true"
        />
        <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-black" aria-hidden="true" />

        {statement && (
          <motion.div
            style={{ opacity: statementOpacity, y: statementY }}
            className="absolute inset-0 flex items-center"
          >
            <div className="shell">{statement}</div>
          </motion.div>
        )}

        {clips.length > 0 && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play background video' : 'Pause background video'}
            className="absolute z-20 top-24 right-5 md:right-10 w-11 h-11 rounded-full bg-white/90 text-black flex items-center justify-center hover:bg-white transition-colors"
          >
            {paused ? (
              <svg className="w-4 h-4 ml-0.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M4 2.5v11l9-5.5z" />
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <rect x="3" y="2" width="3.5" height="12" rx="0.5" />
                <rect x="9.5" y="2" width="3.5" height="12" rx="0.5" />
              </svg>
            )}
          </button>
        )}
      </div>

      <motion.div
        style={{ opacity: textOpacity, y: textLift }}
        className="absolute inset-x-0 top-0 h-svh flex flex-col justify-end"
      >
        <div className="shell pb-10 md:pb-14">{children}</div>
      </motion.div>
    </section>
  );
}
