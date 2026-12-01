import Image from 'next/image';
import { PinnedHero } from '@/components/ui/PinnedHero';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { MediaCaption } from '@/components/ui/MediaCredit';
import { media, videos } from '@/lib/media';

const pillars = [
  {
    title: 'A real place, remembered',
    body: 'The hills of Gasabo and villages like Rugende, rebuilt from geography, architecture and the accounts passed down about them.',
  },
  {
    title: 'Stories before quests',
    body: 'HIST is shaped by tales told across generations — the people in them, the places they happened, and why they were worth retelling.',
  },
  {
    title: 'Rain, dusk and firelight',
    body: 'Weather and night are part of the world: the long rains over the valleys, the dark between villages, the fires that light the way home.',
  },
];

const studio = [
  {
    title: 'Our own engine',
    body: 'Renderer, editor and tools built in-house, so the world can look and behave the way the story needs.',
  },
  {
    title: 'World building',
    body: 'Terrain, vegetation and architecture modelled from reference, then lit for every hour and every season.',
  },
  {
    title: 'Characters and motion',
    body: 'People who move, work and gather the way people in these hills did — animated by the same team.',
  },
];

export default function GamingarPage() {
  return (
    <div className="bg-black">
      <PinnedHero
        video={videos.gamingar}
        statement={
          <p className="max-w-4xl text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-medium tracking-[-0.02em] leading-[1.1] text-white">
            Before HIST had a story, it had a place.{' '}
            <span className="text-zinc-400">The hills, the rain, the reed fences and the firelight. We started there.</span>
          </p>
        }
      >
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-zinc-400 mb-6">Switchiify games studio</p>
          <h1 className="mb-9">
            <span className="sr-only">Gamingar</span>
            <Image
              src="/brand/gamingar-wordmark.png"
              alt=""
              width={1200}
              height={229}
              preload
              sizes="(min-width: 1024px) 640px, 85vw"
              className="w-[min(85vw,640px)] h-auto"
            />
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 leading-relaxed mb-8 max-w-xl">
            We make games from places and stories that are rarely put on screen. We build our own engine to do it — and
            our first world is HIST.
          </p>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="#hist">Discover HIST</LinkButton>
            <LinkButton href="/services/game-dev" variant="secondary">
              Work with the studio
            </LinkButton>
          </div>
        </div>
      </PinnedHero>

      <section id="hist" className="scroll-mt-16 border-t border-line">
        <div className="shell py-24 md:py-36 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-6">Our first game</p>
            <h2 className="font-black text-white tracking-[-0.04em] leading-[0.85] text-7xl md:text-8xl mb-8">HIST</h2>
            <p className="text-xl md:text-2xl text-white leading-snug tracking-tight mb-6">
              An open world set in the hills of Gasabo, centuries ago.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-4">
              You arrive in a land of homesteads and footpaths, of hillsides that turn to rivers in the rainy season.
              The people here have stories about every ridge and valley — and HIST lets you walk into them.
            </p>
            <p className="text-zinc-500 leading-relaxed">HIST is in development.</p>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <div className="relative aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-md bg-raised">
              <Image
                src={media.kingsPalace.src}
                alt={media.kingsPalace.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <MediaCaption asset={media.kingsPalace} className="mt-3" />
          </Reveal>
        </div>

        <div className="shell pb-24 md:pb-36">
          <ol className="grid md:grid-cols-3 gap-x-10">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="border-t border-line pt-6 pb-8">
                <span className="block text-sm text-zinc-600 tabular-nums mb-3">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-xl font-medium text-white mb-3">{p.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative h-[80svh] min-h-[460px] overflow-hidden">
        <Image src={media.rwandaHills.src} alt={media.rwandaHills.alt} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/50" aria-hidden="true" />
        <div className="absolute inset-0 flex items-end">
          <div className="shell pb-10 md:pb-14">
            <Reveal>
              <p className="text-2xl md:text-4xl font-medium tracking-[-0.02em] leading-[1.15] text-white max-w-3xl mb-5">
                A thousand hills, and a story on each of them.
              </p>
            </Reveal>
            <MediaCaption asset={media.rwandaHills} className="text-zinc-400" />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-36">
          <Reveal className="grid lg:grid-cols-12 gap-6 mb-12">
            <p className="eyebrow lg:col-span-3 pt-2">The studio</p>
            <h2 className="lg:col-span-9 text-3xl md:text-5xl font-medium tracking-[-0.02em] leading-[1.1] text-white max-w-3xl">
              Everything in HIST is made in-house.
            </h2>
          </Reveal>
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="hidden lg:block lg:col-span-3" />
            <div className="lg:col-span-9">
              <ol className="grid md:grid-cols-3 gap-x-10">
                {studio.map((s, i) => (
                  <Reveal as="li" key={s.title} delay={i * 0.08} className="border-t border-line pt-6 pb-8">
                    <h3 className="text-lg font-medium text-white mb-2">{s.title}</h3>
                    <p className="text-zinc-400 leading-relaxed">{s.body}</p>
                  </Reveal>
                ))}
              </ol>
              <div className="grid sm:grid-cols-2 gap-x-3 gap-y-6 mt-10">
                {[media.palaceCeiling, media.agaseke].map((asset) => (
                  <figure key={asset.src}>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-raised">
                      <Image src={asset.src} alt={asset.alt} fill sizes="(min-width: 1024px) 37vw, 100vw" className="object-cover" />
                    </div>
                    <figcaption>
                      <MediaCaption asset={asset} className="mt-3" />
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <Reveal className="shell py-24 md:py-32 grid lg:grid-cols-12 gap-10 lg:items-end">
          <h2 className="lg:col-span-7 text-4xl md:text-6xl font-medium tracking-[-0.03em] leading-[1.04] text-white">
            Follow HIST as it is built.
          </h2>
          <div className="lg:col-span-5">
            <p className="text-lg text-zinc-400 leading-relaxed mb-8">
              We share progress on the blog and with the community. Studios and organisations can also hire the team
              behind it.
            </p>
            <div className="flex flex-wrap gap-3">
              <LinkButton href="/blogs">Read development notes</LinkButton>
              <LinkButton href="/community" variant="secondary">
                Join the community
              </LinkButton>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
