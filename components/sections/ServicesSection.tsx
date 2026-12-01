import Link from 'next/link';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowRight } from '@/components/ui/icons';
import { gamesServices, systemsServices } from '@/lib/navigation';

export function ServicesSection() {
  return (
    <section className="bg-black border-t border-line py-28 md:py-40">
      <div className="shell">
        <Reveal className="grid lg:grid-cols-12 gap-6 lg:gap-10 mb-14 md:mb-20">
          <p className="eyebrow lg:col-span-3 pt-3">Services</p>
          <div className="lg:col-span-9">
            <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.02em] leading-[1.12] text-white mb-6">
              Start with the system.
            </h2>
            <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
              Most of our work begins with a problem that off-the-shelf software does not fit. We design the system
              around it — the software, the hardware, or both — and we stay to run it once it is live.
            </p>
          </div>
        </Reveal>

        <ul className="border-b border-line">
          {systemsServices.map((s, i) => (
            <Reveal as="li" key={s.href} delay={i * 0.04}>
              <Link
                href={s.href}
                className="group grid grid-cols-[2.5rem_1fr_auto] md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.3fr)_auto] items-baseline gap-x-4 md:gap-x-8 gap-y-2 py-6 md:py-7 border-t border-line"
              >
                <span className="text-sm text-zinc-600 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-xl md:text-2xl font-medium tracking-tight text-white">{s.label}</span>
                <span className="col-start-2 md:col-start-auto row-start-2 md:row-start-auto text-zinc-500 leading-relaxed">
                  {s.description}
                </span>
                <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-white group-hover:translate-x-1 transition-all self-center" />
              </Link>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="text-sm text-zinc-500 leading-relaxed max-w-3xl">
            <span className="text-zinc-300">From the studio: </span>
            {gamesServices.map((s, i) => (
              <span key={s.href}>
                <Link href={s.href} className="hover:text-white underline-offset-4 hover:underline transition-colors">
                  {s.label.toLowerCase()}
                </Link>
                {i < gamesServices.length - 1 ? ', ' : '.'}
              </span>
            ))}
          </p>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-white shrink-0 group"
          >
            All services
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
