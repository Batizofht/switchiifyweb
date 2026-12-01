import { PageIntro } from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { ArrowUpRight } from '@/components/ui/icons';

const team = [
  {
    name: 'Mushinzimana Jean Baptiste',
    title: 'Chairman',
    bio: 'Sets the long-term direction of Switchiify across its services and its products: Gamingar, Neuro AI and OpenSpace.',
  },
  {
    name: 'Jean de Dieu Hatangimana',
    title: 'Managing Director',
    bio: 'Runs day-to-day operations and delivery across every Switchiify team and client project.',
  },
  {
    name: 'Musoni Jules',
    title: 'Head of Spandbox',
    bio: 'Leads Spandbox, the platform behind OpenSpace.',
    link: { label: 'spandbox.com', href: 'https://spandbox.com' },
  },
];

export default function LeadershipPage() {
  return (
    <div className="bg-black">
      <PageIntro
        eyebrow="Leadership"
        title="The people responsible for Switchiify."
        lede="Switchiify is led from Kigali by the people who started it and the people who run its products."
      />

      <section className="shell pb-24 md:pb-32">
        <ul className="border-b border-line">
          {team.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 0.06} className="grid md:grid-cols-12 gap-3 md:gap-6 py-10 border-t border-line">
              <div className="md:col-span-5">
                <h2 className="text-2xl md:text-3xl font-medium tracking-[-0.02em] text-white">{m.name}</h2>
                <p className="text-zinc-500 mt-2">{m.title}</p>
              </div>
              <div className="md:col-span-6 md:col-start-7">
                <p className="text-zinc-400 leading-relaxed">{m.bio}</p>
                {m.link && (
                  <a
                    href={m.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-4 text-sm text-white hover:text-zinc-300 transition-colors"
                  >
                    {m.link.label}
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="border-t border-line">
        <Reveal className="shell py-24 md:py-32 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.05] text-white max-w-2xl">
            Want to work with this team?
          </h2>
          <LinkButton href="/careers">See where we hire</LinkButton>
        </Reveal>
      </section>
    </div>
  );
}
