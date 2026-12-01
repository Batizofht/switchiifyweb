import { PageIntro, SectionHead } from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { mailto } from '@/lib/contact';

const capabilities = [
  {
    title: 'Behavioural adaptation',
    body: 'Neuro notices how you write, decide and ask for things, and adjusts its answers to match: shorter when you want short, detailed when you dig in.',
  },
  {
    title: 'Predictive assistance',
    body: 'It recognises the work you come back to and brings the relevant notes, files and earlier answers forward before you have to look for them.',
  },
  {
    title: 'Memory that carries over',
    body: 'Context is kept between sessions, so you don’t start every conversation by explaining your project again.',
  },
  {
    title: 'Your data stays yours',
    body: 'What Neuro learns about you is used for you. You can see it, correct it and delete it.',
  },
];

const steps = [
  { step: 'Connect your sources', body: 'Documents, notes, calendars or earlier conversations: only the ones you choose.' },
  { step: 'Work as usual', body: 'Over the first sessions Neuro builds a picture of how you work and what you care about.' },
  { step: 'Explain less', body: 'Answers start arriving with the right context, and follow-up questions get fewer.' },
];

export default function NeuroAIPage() {
  return (
    <div className="bg-black">
      <PageIntro
        eyebrow="Neuro AI"
        title="An assistant that learns how you work."
        lede="Most AI assistants answer everyone the same way. Neuro learns from the person using it, so the longer you work with it, the less you have to explain."
      >
        <LinkButton href="/signup">Get early access</LinkButton>
        <LinkButton href={mailto('sales', 'Neuro AI for our team')} variant="secondary">
          Neuro for your team
        </LinkButton>
      </PageIntro>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="What it does" title="Built around one person, not an average user" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ul className="lg:col-span-9 lg:col-start-4 grid md:grid-cols-2 gap-x-10">
              {capabilities.map((c, i) => (
                <Reveal as="li" key={c.title} delay={i * 0.05} className="border-t border-line py-7">
                  <h3 className="text-lg font-medium text-white mb-2">{c.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{c.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="How it works" title="Three steps" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ol className="lg:col-span-9 lg:col-start-4 grid md:grid-cols-3 gap-x-8">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.step} delay={i * 0.06} className="border-t border-line pt-6 pb-8">
                  <span className="block text-sm text-zinc-600 tabular-nums mb-3">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-lg font-medium text-white mb-2">{s.step}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{s.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <Reveal className="shell py-24 md:py-32 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.05] text-white">
              Want Neuro inside your own product?
            </h2>
            <p className="mt-5 text-zinc-400 leading-relaxed">
              The same work is available as a service: we integrate adaptive AI into your software, devices and processes.
            </p>
          </div>
          <LinkButton href="/services/ai-integration">AI integration</LinkButton>
        </Reveal>
      </section>
    </div>
  );
}
