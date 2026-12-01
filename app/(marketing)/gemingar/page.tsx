import Image from 'next/image';
import { PinnedHero } from '@/components/ui/PinnedHero';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { SectionHead } from '@/components/ui/PageIntro';
import { videos } from '@/lib/media';

const studio = [
  {
    title: 'Our own engine',
    body: 'Renderer, editor and tools built in-house, so a world can look and behave exactly the way its story needs.',
  },
  {
    title: 'World building',
    body: 'Terrain, vegetation, architecture and light, modelled and tuned by the same team from first sketch to final frame.',
  },
  {
    title: 'Characters and motion',
    body: 'People and creatures that move with weight and intent, animated and directed in-house.',
  },
];

export default function GemingarPage() {
  return (
    <div className="bg-black">
      <PinnedHero
        video={videos.gemingar}
        statement={
          <p className="max-w-4xl text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-medium tracking-[-0.02em] leading-[1.1] text-white">
            Our own engine, our own tools, our own worlds.{' '}
            <span className="text-zinc-400">Every part of a Gemingar game is made by the people who play it first.</span>
          </p>
        }
      >
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-zinc-400 mb-6">Switchiify games studio</p>
          <h1 className="mb-9">
            <span className="sr-only">Gemingar</span>
            <Image
              src="/brand/gemingar-wordmark.png"
              alt=""
              width={1200}
              height={229}
              preload
              sizes="(min-width: 1024px) 640px, 85vw"
              className="w-[min(85vw,640px)] h-auto"
            />
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 leading-relaxed mb-8 max-w-xl">
            We make games from places and stories that are rarely put on screen, on an engine we build ourselves.
          </p>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="#hist">Our first game</LinkButton>
            <LinkButton href="/services/game-dev" variant="secondary">
              Work with the studio
            </LinkButton>
          </div>
        </div>
      </PinnedHero>

      <section id="hist" className="scroll-mt-16 border-t border-line">
        <div className="shell py-24 md:py-36">
          <Reveal>
            <div className="relative aspect-[4/5] sm:aspect-[16/10] md:aspect-[21/9] overflow-hidden rounded-md bg-surface border border-line">
              <Image
                src="/brand/gemingar-mark.png"
                alt=""
                width={256}
                height={256}
                className="absolute top-6 right-6 md:top-12 md:right-12 w-10 h-10 md:w-12 md:h-12"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12">
                <p className="eyebrow mb-5 text-zinc-400">Our first game</p>
                <h2 className="font-black text-white tracking-[-0.045em] leading-[0.8] text-[5.5rem] sm:text-8xl md:text-[10rem]">
                  HIST
                </h2>
                <p className="mt-6 text-lg md:text-xl text-zinc-300 max-w-md">
                  The first world from Gemingar. We will show more when it is ready.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-36">
          <SectionHead eyebrow="The studio" title="Everything is made in-house." />
          <div className="grid lg:grid-cols-12 gap-6">
            <ol className="lg:col-span-9 lg:col-start-4 grid md:grid-cols-3 gap-x-10">
              {studio.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.08} className="border-t border-line pt-6 pb-8">
                  <span className="block text-sm text-zinc-600 tabular-nums mb-3">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-lg font-medium text-white mb-2">{s.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{s.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <Reveal className="shell py-24 md:py-32 grid lg:grid-cols-12 gap-10 lg:items-end">
          <h2 className="lg:col-span-7 text-4xl md:text-6xl font-medium tracking-[-0.03em] leading-[1.04] text-white">
            Be there for the first look.
          </h2>
          <div className="lg:col-span-5">
            <p className="text-lg text-zinc-400 leading-relaxed mb-8">
              We share news with the community first. Studios and organisations can also hire the team behind it.
            </p>
            <div className="flex flex-wrap gap-3">
              <LinkButton href="/community">Join the community</LinkButton>
              <LinkButton href="/services/game-dev" variant="secondary">
                Work with us
              </LinkButton>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
