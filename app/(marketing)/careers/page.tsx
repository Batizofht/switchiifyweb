import { PageIntro, SectionHead } from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { inboxes, mailto } from '@/lib/contact';

const disciplines = [
  { title: 'Software engineering', team: 'Systems & software', body: 'Web, mobile and backend systems for clients and for our own products.' },
  { title: 'Embedded & electronics', team: 'Systems & software', body: 'Firmware, circuit design and the devices our systems run on.' },
  { title: 'Rendering & engine', team: 'Gamingar', body: 'Real-time 3D, tools and engine work for HIST.' },
  { title: '3D art & animation', team: 'Gamingar', body: 'Environments, characters and motion for the worlds we build.' },
  { title: 'Product design', team: 'Products', body: 'Interfaces for OpenSpace, Neuro AI and client systems.' },
  { title: 'Delivery & client work', team: 'Business', body: 'Scoping projects with clients and seeing them through to launch.' },
];

const ways = [
  { title: 'Small teams that own the work', body: 'The people who design a system also build it, ship it and support it.' },
  { title: 'Short cycles', body: 'Working releases every few weeks, so decisions get tested early.' },
  { title: 'Based in Kigali', body: 'Our team works from Kigali, with remote roles where the work allows it.' },
];

export default function CareersPage() {
  return (
    <div className="bg-black">
      <PageIntro
        eyebrow="Careers"
        title="Build real systems, devices and worlds."
        lede="We hire engineers, artists and designers as our projects grow. If your work fits one of the areas below, send us your CV and something you have made, even if nothing is advertised."
      >
        <LinkButton href={mailto('info', 'Application')}>Apply at {inboxes.info.address}</LinkButton>
      </PageIntro>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="Who we hire" title="Areas we hire in" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ul className="lg:col-span-9 lg:col-start-4 border-b border-line">
              {disciplines.map((d, i) => (
                <Reveal as="li" key={d.title} delay={i * 0.04}>
                  <a
                    href={mailto('info', `Application: ${d.title}`)}
                    className="group grid md:grid-cols-9 gap-2 md:gap-8 py-6 border-t border-line"
                  >
                    <span className="md:col-span-3 text-lg text-white group-hover:text-zinc-300 transition-colors">{d.title}</span>
                    <span className="md:col-span-4 text-zinc-400 leading-relaxed">{d.body}</span>
                    <span className="md:col-span-2 text-sm text-zinc-500 md:text-right">{d.team}</span>
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="How we work" title="What it is like here" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ul className="lg:col-span-9 lg:col-start-4 grid md:grid-cols-3 gap-x-8">
              {ways.map((w, i) => (
                <Reveal as="li" key={w.title} delay={i * 0.06} className="border-t border-line pt-6 pb-8">
                  <h3 className="text-lg font-medium text-white mb-2">{w.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{w.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
