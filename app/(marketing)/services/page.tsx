import Link from 'next/link';
import Image from 'next/image';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';
import { processSteps } from '@/components/ui/ServiceDetailTemplate';
import { gamesServices, platforms, systemsServices, type NavLink } from '@/lib/navigation';
import { media, type MediaAsset } from '@/lib/media';
import { MediaCaption } from '@/components/ui/MediaCredit';

const groups: {
  index: string;
  title: string;
  intro: string;
  links: NavLink[];
  image?: MediaAsset;
}[] = [
  {
    index: '01',
    title: 'Systems & custom software',
    intro:
      'Both sides of the system: the software people use every day, and the embedded hardware and firmware underneath it. This is the core of what we do for clients.',
    links: systemsServices,
    image: media.chip,
  },
  {
    index: '02',
    title: 'Games & interactive worlds',
    intro:
      'The craft behind Gamingar and HIST, available to other studios and organisations — from a single 3D environment to a full production.',
    links: gamesServices,
    image: media.palaceCeiling,
  },
  {
    index: '03',
    title: 'Platforms',
    intro: 'Products we build and run ourselves, ready to use without a custom project.',
    links: platforms,
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-black">
      <section className="shell pt-36 md:pt-44 pb-20 md:pb-28">
        <Reveal>
          <p className="eyebrow mb-8">Services</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold tracking-[-0.035em] leading-[1.02] text-white max-w-5xl mb-8">
            We design and build the systems you run on.
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-2xl">
            Custom software, embedded devices and real-time 3D. One team takes the work from the first conversation to
            a system in production — and keeps it running.
          </p>
        </Reveal>
      </section>

      {groups.map((group) => (
        <section key={group.title} className="border-t border-line">
          <div className="shell py-20 md:py-28 grid lg:grid-cols-12 gap-10 lg:gap-12">
            <Reveal className="lg:col-span-4">
              <span className="block text-sm text-zinc-600 tabular-nums mb-4">{group.index}</span>
              <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.02em] text-white mb-5">{group.title}</h2>
              <p className="text-zinc-400 leading-relaxed mb-8">{group.intro}</p>
              {group.image && (
                <div className="hidden lg:block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-raised">
                    <Image src={group.image.src} alt={group.image.alt} fill sizes="33vw" className="object-cover" />
                  </div>
                  <MediaCaption asset={group.image} className="mt-3" />
                </div>
              )}
            </Reveal>

            <ul className="lg:col-span-8 border-b border-line self-start">
              {group.links.map((s, i) => {
                const row = (
                  <>
                    <span className="text-xl md:text-2xl font-medium tracking-tight text-white">{s.label}</span>
                    <span className="col-start-1 md:col-start-auto row-start-2 md:row-start-auto text-zinc-500 leading-relaxed">
                      {s.description}
                    </span>
                    {s.external ? (
                      <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors self-center" />
                    ) : (
                      <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-white group-hover:translate-x-1 transition-all self-center" />
                    )}
                  </>
                );
                const cls =
                  'group grid grid-cols-[1fr_auto] md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto] items-baseline gap-x-8 gap-y-2 py-6 border-t border-line';
                return (
                  <Reveal as="li" key={s.href} delay={i * 0.04}>
                    {s.external ? (
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className={cls}>
                        {row}
                      </a>
                    ) : (
                      <Link href={s.href} className={cls}>
                        {row}
                      </Link>
                    )}
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>
      ))}

      <section className="border-t border-line">
        <div className="shell py-20 md:py-28 grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-4">How we work</p>
            <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.02em] text-white">Four steps, every project.</h2>
          </Reveal>
          <ol className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10">
            {processSteps.map((p, i) => (
              <Reveal as="li" key={p.step} delay={i * 0.06} className="border-t border-line pt-6 pb-10">
                <span className="block text-sm text-zinc-600 tabular-nums mb-3">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-lg font-medium text-white mb-2">{p.step}</h3>
                <p className="text-zinc-400 leading-relaxed">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line">
        <Reveal className="shell py-24 md:py-32 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.05] text-white max-w-2xl">
            Not sure which of these you need? Describe the problem.
          </h2>
          <LinkButton href="/contact">Start a project</LinkButton>
        </Reveal>
      </section>
    </div>
  );
}
