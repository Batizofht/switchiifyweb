import Image from 'next/image';
import { AutoVideo } from '@/components/ui/AutoVideo';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';

interface Point {
  title: string;
  body: string;
}

interface ProductSectionProps {
  eyebrow: string;
  name: React.ReactNode;
  line: string;
  /** Background: a video clip or an image path. */
  video?: string;
  image?: string;
  statement: string;
  body: string;
  primary: { label: string; href: string; external?: boolean };
  secondary?: { label: string; href: string; external?: boolean };
  points: Point[];
}

/**
 * Home-page product block: the media stays pinned for one screen under a large
 * title, then the details scroll up over black.
 */
export function ProductSection({
  eyebrow,
  name,
  line,
  video,
  image,
  statement,
  body,
  primary,
  secondary,
  points,
}: ProductSectionProps) {
  return (
    <section className="relative">
      <div className="sticky top-0 h-dvh w-full overflow-hidden">
        {video ? (
          <AutoVideo sources={[video]} className="absolute inset-0 w-full h-full object-cover" />
        ) : image ? (
          <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
        ) : null}
        <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 via-35% to-transparent" aria-hidden="true" />
      </div>

      <div className="-mt-screen relative z-10">
        <div className="h-dvh flex flex-col justify-end">
          <div className="shell pb-16 md:pb-20">
            <p className="eyebrow mb-5 text-zinc-300">{eyebrow}</p>
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-[-0.04em]">
              {name}
            </h2>
            <p className="mt-5 text-lg md:text-xl text-zinc-300 max-w-md">{line}</p>
          </div>
        </div>

        <div className="bg-black border-t border-line">
          <div className="shell py-24 md:py-32 grid lg:grid-cols-12 gap-12 lg:gap-6">
            <Reveal className="lg:col-span-5">
              <p className="text-2xl md:text-3xl font-medium tracking-[-0.02em] leading-[1.2] text-white mb-6">
                {statement}
              </p>
              <p className="text-zinc-400 leading-relaxed mb-8 max-w-md">{body}</p>
              <div className="flex flex-wrap gap-3">
                <LinkButton href={primary.href} external={primary.external}>
                  {primary.label}
                </LinkButton>
                {secondary && (
                  <LinkButton href={secondary.href} external={secondary.external} variant="secondary">
                    {secondary.label}
                  </LinkButton>
                )}
              </div>
            </Reveal>
            <ul className="lg:col-span-6 lg:col-start-7 border-b border-line">
              {points.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.06} className="py-6 border-t border-line">
                  <h3 className="text-lg font-medium text-white mb-1.5">{p.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{p.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
