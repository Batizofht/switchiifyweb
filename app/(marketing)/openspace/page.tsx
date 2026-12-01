import { PageIntro, SectionHead } from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { mailto } from '@/lib/contact';

const REGISTER = 'https://app.spandbox.com/register';

const features = [
  { title: 'Shared workspaces', body: 'Documents, tasks and discussion for a team in one place, with changes appearing for everyone as they happen.' },
  { title: 'Built for small screens too', body: 'The full workspace works on a phone, for teams that spend their day away from a desk.' },
  { title: 'Roles and access', body: 'Decide who can see and change each workspace, and remove access in one step when someone leaves.' },
  { title: 'Connects to your tools', body: 'Bring in the systems your business already uses. Where a connection doesn’t exist yet, we can build it.' },
];

const teams = [
  { title: 'Businesses', body: 'Operations, sales and management teams running daily work and decisions in one place.' },
  { title: 'Studios and agencies', body: 'Client projects, feedback and files shared between your team and the people you work for.' },
  { title: 'Research groups', body: 'Notes, data and progress shared across a lab or a project without losing track of who did what.' },
];

export default function OpenSpacePage() {
  return (
    <div className="bg-black">
      <PageIntro
        eyebrow="OpenSpace"
        title="One place for a team’s work."
        lede="OpenSpace is a shared workspace for teams and businesses: documents, tasks and conversation together, on any screen. It runs on Spandbox."
      >
        <LinkButton href={REGISTER} external>
          Join OpenSpace
        </LinkButton>
        <LinkButton href={mailto('sales', 'OpenSpace for our organisation')} variant="secondary">
          Talk to sales
        </LinkButton>
      </PageIntro>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="What it does" title="The basics, done properly" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ul className="lg:col-span-9 lg:col-start-4 grid md:grid-cols-2 gap-x-10">
              {features.map((f, i) => (
                <Reveal as="li" key={f.title} delay={i * 0.05} className="border-t border-line py-7">
                  <h3 className="text-lg font-medium text-white mb-2">{f.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{f.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="Who uses it" title="Made for teams that share work every day" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ul className="lg:col-span-9 lg:col-start-4 grid md:grid-cols-3 gap-x-8">
              {teams.map((t, i) => (
                <Reveal as="li" key={t.title} delay={i * 0.06} className="border-t border-line pt-6 pb-8">
                  <h3 className="text-lg font-medium text-white mb-2">{t.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{t.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <Reveal className="shell py-24 md:py-32 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.05] text-white max-w-2xl">
            Setting up OpenSpace for a whole organisation?
          </h2>
          <LinkButton href={mailto('sales', 'OpenSpace for our organisation')}>sales@switchiify.com</LinkButton>
        </Reveal>
      </section>
    </div>
  );
}
