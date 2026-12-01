import Link from 'next/link';
import Image from 'next/image';
import { PageIntro, SectionHead } from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { ArrowRight } from '@/components/ui/icons';
import { MediaCaption } from '@/components/ui/MediaCredit';
import { media } from '@/lib/media';

const work = [
  {
    name: 'Systems & software',
    body: 'Custom software, embedded systems, automation and AI integration for companies and institutions.',
    href: '/services',
  },
  {
    name: 'Gamingar',
    body: 'Our games studio. We are building HIST, an open world rooted in Rwandan history and stories.',
    href: '/gamingar',
  },
  {
    name: 'OpenSpace',
    body: 'A shared workspace for teams and businesses, run on Spandbox.',
    href: '/openspace',
  },
  {
    name: 'Neuro AI',
    body: 'An assistant that adapts to the person using it.',
    href: '/neuroai',
  },
];

const principles = [
  {
    title: 'Say what we will do, then do it',
    body: 'What we promise in a proposal is what ends up in the system. If something is not a good fit, we say so early.',
  },
  {
    title: 'Build to last',
    body: 'Documentation, tests and maintenance are part of the work. Systems we deliver should outlive the project that made them.',
  },
  {
    title: 'One team across disciplines',
    body: 'Software, electronics and 3D people work side by side. The best ideas here come from those conversations.',
  },
  {
    title: 'Made in Kigali',
    body: 'We build in Rwanda for clients and players at home and abroad, and we take our own history seriously in the work.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-black">
      <PageIntro
        eyebrow="About"
        title="An engineering company from Kigali."
        lede="Switchiify designs and builds custom software, embedded systems and interactive worlds. We do it for clients, and for products of our own."
      />

      <Reveal className="shell">
        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-md bg-raised">
          <Image src={media.rwandaHills.src} alt={media.rwandaHills.alt} fill sizes="100vw" className="object-cover" />
        </div>
        <MediaCaption asset={media.rwandaHills} className="mt-3" />
      </Reveal>

      <section className="shell py-24 md:py-32 grid lg:grid-cols-12 gap-6">
        <p className="eyebrow lg:col-span-3 pt-2">What we do</p>
        <ul className="lg:col-span-9 border-b border-line">
          {work.map((w) => (
            <li key={w.href}>
              <Link href={w.href} className="group grid md:grid-cols-9 gap-2 md:gap-8 items-baseline py-7 border-t border-line">
                <span className="md:col-span-3 text-2xl font-medium tracking-[-0.02em] text-white">{w.name}</span>
                <span className="md:col-span-5 text-zinc-400 leading-relaxed">{w.body}</span>
                <ArrowRight className="hidden md:block w-4 h-4 justify-self-end text-zinc-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="How we work" title="Four things we hold ourselves to" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ul className="lg:col-span-9 lg:col-start-4 grid md:grid-cols-2 gap-x-10">
              {principles.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.05} className="border-t border-line py-7">
                  <h3 className="text-lg font-medium text-white mb-2">{p.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{p.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <Reveal className="shell py-24 md:py-32 grid lg:grid-cols-12 gap-10 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">Leadership</p>
            <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.05] text-white">
              Led by Mushinzimana Jean Baptiste, Jean de Dieu Hatangimana and Musoni Jules.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-3">
            <LinkButton href="/leadership">Leadership</LinkButton>
            <LinkButton href="/careers" variant="secondary">
              Careers
            </LinkButton>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
