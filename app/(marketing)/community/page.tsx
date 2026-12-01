import { PageIntro, SectionHead } from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';

const DISCORD = 'https://discord.gg/switchiify';

const topics = [
  { title: 'HIST and Gemingar', body: 'Follow the game as it is built, see work in progress and tell us what you want from the world.' },
  { title: 'OpenSpace and Neuro AI', body: 'Questions, ideas and feedback on our products, answered by the people who make them.' },
  { title: 'Building things', body: 'Software, electronics, 3D and game development: share what you are working on and get honest feedback.' },
  { title: 'Learning', body: 'For students and self-taught builders. Ask the questions you would be embarrassed to ask anywhere else.' },
];

const rules = [
  'Be useful. Answer the question that was asked.',
  'Credit other people’s work.',
  'No spam, no recruiting without permission, no selling.',
  'Our team is there to listen, not to make promises about release dates.',
];

export default function CommunityPage() {
  return (
    <div className="bg-black">
      <PageIntro
        eyebrow="Community"
        title="Talk to the people building Switchiify."
        lede="Our community lives on Discord. It is where we share progress on HIST and our products, and where players, developers and students talk with our team and each other."
      >
        <LinkButton href={DISCORD} external>
          Join on Discord
        </LinkButton>
      </PageIntro>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="What we talk about" title="Channels for the things we build" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ul className="lg:col-span-9 lg:col-start-4 grid md:grid-cols-2 gap-x-10">
              {topics.map((t, i) => (
                <Reveal as="li" key={t.title} delay={i * 0.05} className="border-t border-line py-7">
                  <h3 className="text-lg font-medium text-white mb-2">{t.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{t.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="House rules" title="Keep it worth reading" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ol className="lg:col-span-9 lg:col-start-4 border-b border-line">
              {rules.map((r, i) => (
                <li key={r} className="flex gap-6 py-5 border-t border-line">
                  <span className="text-sm text-zinc-600 tabular-nums pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-zinc-300">{r}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
