import Link from 'next/link';
import Image from 'next/image';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { ArrowRight } from '@/components/ui/icons';
import { serviceGroups } from '@/lib/navigation';
import { MediaCaption } from '@/components/ui/MediaCredit';
import type { MediaAsset } from '@/lib/media';

interface Feature {
  title: string;
  desc: string;
}

interface ServiceDetailTemplateProps {
  /** Route of this page, used to find its group and related services. */
  path: string;
  title: string;
  tagline: string;
  description: string;
  features: Feature[];
  /** Concrete things a client receives. */
  deliverables?: string[];
  image?: MediaAsset;
  /** Breadcrumb parent. Defaults to Services. */
  parent?: { label: string; href: string };
}

export const processSteps = [
  { step: 'Discover', body: 'We learn how the work happens today and agree what the system must do.' },
  { step: 'Design', body: 'Architecture, interfaces and a written plan with costs and milestones.' },
  { step: 'Build', body: 'Short cycles with working releases you can test as we go.' },
  { step: 'Run', body: 'Deployment, monitoring and maintenance once it is live.' },
];

export function ServiceDetailTemplate({
  path,
  title,
  tagline,
  description,
  features,
  deliverables,
  image,
  parent = { label: 'Services', href: '/services' },
}: ServiceDetailTemplateProps) {
  const group = serviceGroups.find((g) => g.links.some((l) => l.href === path));
  const related = group?.links.filter((l) => l.href !== path && !l.external).slice(0, 4) ?? [];

  return (
    <div className="bg-black">
      <section className="shell pt-36 md:pt-44 pb-20 md:pb-28">
        <Reveal>
          <p className="text-sm font-medium text-zinc-500 mb-8">
            <Link href={parent.href} className="hover:text-white transition-colors">
              {parent.label}
            </Link>
            {group && (
              <>
                <span className="mx-2.5 text-zinc-700">/</span>
                <span className="text-zinc-300">{group.title}</span>
              </>
            )}
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold tracking-[-0.035em] leading-[1.02] text-white mb-8 max-w-4xl">
            {title}
          </h1>
          <div className="grid lg:grid-cols-12 gap-8">
            <p className="lg:col-span-7 text-xl md:text-2xl text-zinc-300 leading-snug tracking-tight">{tagline}</p>
            <div className="lg:col-span-5">
              <p className="text-zinc-400 leading-relaxed mb-8">{description}</p>
              <div className="flex flex-wrap gap-3">
                <LinkButton href="/contact">Start a project</LinkButton>
                <LinkButton href="/services" variant="secondary">
                  All services
                </LinkButton>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {image && (
        <Reveal className="shell">
          <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-md bg-raised">
            <Image src={image.src} alt={image.alt} fill preload sizes="100vw" className="object-cover" />
          </div>
          <MediaCaption asset={image} className="mt-3" />
        </Reveal>
      )}

      <section className="shell py-24 md:py-32">
        <Reveal className="grid lg:grid-cols-12 gap-6 mb-12">
          <p className="eyebrow lg:col-span-3 pt-2">What we do</p>
          <h2 className="lg:col-span-9 text-3xl md:text-4xl font-medium tracking-[-0.02em] text-white">
            What&apos;s included
          </h2>
        </Reveal>
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="hidden lg:block lg:col-span-3" />
          <ol className="lg:col-span-9 grid md:grid-cols-2 gap-x-10">
            {features.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 0.06} className="border-t border-line py-7">
                <span className="block text-sm text-zinc-600 tabular-nums mb-3">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-lg font-medium text-white mb-2">{f.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{f.desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        {deliverables && deliverables.length > 0 && (
          <div className="grid lg:grid-cols-12 gap-6 mt-20">
            <p className="eyebrow lg:col-span-3 pt-2">You receive</p>
            <ul className="lg:col-span-9 grid sm:grid-cols-2 gap-x-10">
              {deliverables.map((d) => (
                <li key={d} className="border-t border-line py-4 text-zinc-300">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <Reveal className="grid lg:grid-cols-12 gap-6 mb-12">
            <p className="eyebrow lg:col-span-3 pt-2">How we work</p>
            <h2 className="lg:col-span-9 text-3xl md:text-4xl font-medium tracking-[-0.02em] text-white">
              The same four steps on every project.
            </h2>
          </Reveal>
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="hidden lg:block lg:col-span-3" />
            <ol className="lg:col-span-9 grid sm:grid-cols-2 xl:grid-cols-4 gap-x-8">
              {processSteps.map((p, i) => (
                <Reveal as="li" key={p.step} delay={i * 0.06} className="border-t border-line pt-6 pb-8">
                  <span className="block text-sm text-zinc-600 tabular-nums mb-3">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-lg font-medium text-white mb-2">{p.step}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{p.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line">
          <div className="shell py-20 md:py-24 grid lg:grid-cols-12 gap-6">
            <p className="eyebrow lg:col-span-3 pt-2">Related</p>
            <ul className="lg:col-span-9 border-b border-line">
              {related.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="group flex items-center justify-between gap-6 py-5 border-t border-line"
                  >
                    <span className="text-lg text-white">{r.label}</span>
                    <span className="hidden md:block flex-1 text-sm text-zinc-500 truncate">{r.description}</span>
                    <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="border-t border-line">
        <Reveal className="shell py-24 md:py-32 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.05] text-white max-w-2xl">
            Have a project like this?
          </h2>
          <LinkButton href="/contact">Talk to us</LinkButton>
        </Reveal>
      </section>
    </div>
  );
}
