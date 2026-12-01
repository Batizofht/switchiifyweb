import Link from 'next/link';
import Image from 'next/image';
import { PageIntro } from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { ArrowRight } from '@/components/ui/icons';
import { MediaCaption } from '@/components/ui/MediaCredit';
import { media } from '@/lib/media';
import { mailto } from '@/lib/contact';

const divisions = [
  {
    name: 'Electronics',
    href: '/research/electronics',
    body: 'Sensor boards, control electronics and low-power circuits for the devices in our products and client systems.',
  },
  {
    name: 'Robotics',
    href: '/research/robotics',
    body: 'Motion control, sensing and the software that lets machines work safely around people.',
  },
  {
    name: 'Laboratory',
    href: '/research/laboratory',
    body: 'Where prototypes are built, measured and tested before they go anywhere near a client.',
  },
];

export default function ResearchIndexPage() {
  return (
    <div className="bg-black">
      <PageIntro
        eyebrow="Research"
        title="The work behind what we ship."
        lede="Our research is practical: hardware and control work that ends up inside the embedded systems, devices and products we deliver."
      />

      <Reveal className="shell">
        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-md bg-raised">
          <Image src={media.soldering.src} alt={media.soldering.alt} fill sizes="100vw" className="object-cover" />
        </div>
        <MediaCaption asset={media.soldering} className="mt-3" />
      </Reveal>

      <section className="shell py-24 md:py-32 grid lg:grid-cols-12 gap-6">
        <p className="eyebrow lg:col-span-3 pt-2">Divisions</p>
        <ul className="lg:col-span-9 border-b border-line">
          {divisions.map((d) => (
            <li key={d.href}>
              <Link href={d.href} className="group grid md:grid-cols-9 gap-2 md:gap-8 items-baseline py-7 border-t border-line">
                <span className="md:col-span-3 text-2xl font-medium tracking-[-0.02em] text-white">{d.name}</span>
                <span className="md:col-span-5 text-zinc-400 leading-relaxed">{d.body}</span>
                <ArrowRight className="hidden md:block w-4 h-4 justify-self-end text-zinc-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line">
        <Reveal className="shell py-24 md:py-32 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.05] text-white max-w-2xl">
            Working on something close to this?
          </h2>
          <LinkButton href={mailto('partner', 'Research collaboration')}>Talk to us</LinkButton>
        </Reveal>
      </section>
    </div>
  );
}
