import { Reveal } from '@/components/ui/Reveal';

interface PageIntroProps {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
}

/** Opening block for inner pages: label, large heading, one paragraph, optional actions. */
export function PageIntro({ eyebrow, title, lede, children }: PageIntroProps) {
  return (
    <section className="shell pt-36 md:pt-44 pb-16 md:pb-24">
      <Reveal>
        <p className="eyebrow mb-8">{eyebrow}</p>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold tracking-[-0.035em] leading-[1.02] text-white max-w-5xl">
          {title}
        </h1>
        {lede && <p className="mt-8 text-lg md:text-xl text-zinc-400 leading-relaxed max-w-2xl">{lede}</p>}
        {children && <div className="mt-10 flex flex-wrap gap-3">{children}</div>}
      </Reveal>
    </section>
  );
}

interface SectionHeadProps {
  eyebrow: string;
  title: React.ReactNode;
}

/** Section heading on the 12-column grid used across the site. */
export function SectionHead({ eyebrow, title }: SectionHeadProps) {
  return (
    <Reveal className="grid lg:grid-cols-12 gap-6 mb-12">
      <p className="eyebrow lg:col-span-3 pt-2">{eyebrow}</p>
      <h2 className="lg:col-span-9 text-3xl md:text-4xl font-medium tracking-[-0.02em] text-white">{title}</h2>
    </Reveal>
  );
}
