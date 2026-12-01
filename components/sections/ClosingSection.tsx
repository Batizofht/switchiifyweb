import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';

export function ClosingSection() {
  return (
    <section className="bg-black border-t border-line">
      <Reveal className="shell py-28 md:py-40 grid lg:grid-cols-12 gap-10 lg:items-end">
        <h2 className="lg:col-span-7 text-4xl md:text-6xl font-medium tracking-[-0.03em] leading-[1.04] text-white">
          Tell us what needs building.
        </h2>
        <div className="lg:col-span-5">
          <p className="text-lg text-zinc-400 leading-relaxed mb-8">
            A device, a platform, a process or a world. Send us the problem and we will come back with how we would
            build it.
          </p>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="/contact">Start a project</LinkButton>
            <LinkButton href="/enterprise" variant="secondary">
              Enterprise
            </LinkButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
