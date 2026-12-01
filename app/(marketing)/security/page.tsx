import { PageIntro, SectionHead } from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { inboxes, mailto } from '@/lib/contact';

const practices = [
  { title: 'Encryption', body: 'Traffic to our products is encrypted in transit, and stored data is encrypted at rest.' },
  { title: 'Least access', body: 'People and services get only the access their work needs, and it is removed when it stops being needed.' },
  { title: 'Monitoring', body: 'Our infrastructure is watched with the same monitoring tools we build for clients, with alerts going to the engineers on call.' },
  { title: 'Data you control', body: 'For client systems that must keep data in-house, we deploy to your own servers or cloud accounts.' },
  { title: 'Collect less', body: 'We avoid storing personal data a feature doesn’t need. What we don’t keep can’t leak.' },
  { title: 'Security in delivery', body: 'Dependency updates, code review and access reviews are part of every project, not an add-on.' },
];

const disclosure = [
  {
    step: 'Report privately',
    body: `Email ${inboxes.support.address} with “Security” in the subject. Include what you found and how to reproduce it. Please don’t disclose it publicly before we have fixed it.`,
  },
  { step: 'We confirm', body: 'You get a reply from an engineer, usually within a few working days, while we reproduce and assess the issue.' },
  { step: 'We fix and tell you', body: 'Once it is resolved we tell you what changed and, if you would like, credit you for the report.' },
];

export default function SecurityPage() {
  return (
    <div className="bg-black">
      <PageIntro
        eyebrow="Security"
        title="How we protect the systems we run."
        lede="What we do to keep our products and our clients’ systems safe, and how to tell us if you find a problem."
      >
        <LinkButton href={mailto('support', 'Security report')}>Report a vulnerability</LinkButton>
      </PageIntro>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="Practices" title="What we do by default" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ul className="lg:col-span-9 lg:col-start-4 grid md:grid-cols-2 gap-x-10">
              {practices.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.04} className="border-t border-line py-7">
                  <h3 className="text-lg font-medium text-white mb-2">{p.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{p.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="Responsible disclosure" title="Found a vulnerability?" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ol className="lg:col-span-9 lg:col-start-4 grid md:grid-cols-3 gap-x-8">
              {disclosure.map((s, i) => (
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
    </div>
  );
}
