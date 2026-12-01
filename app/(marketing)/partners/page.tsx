import { PageIntro, SectionHead } from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { inboxes, mailto } from '@/lib/contact';

const kinds = [
  {
    name: 'Technology partners',
    body: 'Companies whose hardware, software or data our systems connect to. We build and maintain the integration together and point clients to each other where it fits.',
    examples: ['Device and sensor makers', 'Cloud and hosting providers', 'Payment and messaging services'],
  },
  {
    name: 'Delivery partners',
    body: 'Agencies and integrators who bring us in for the embedded, systems or 3D parts of a client project, or who take on local roll-out and support for systems we build.',
    examples: ['Software agencies', 'Systems integrators', 'Hardware installers'],
  },
  {
    name: 'Product resellers',
    body: 'Businesses that offer OpenSpace or our other products to their own customers, with training and direct access to our team.',
    examples: ['IT service providers', 'Consultancies', 'Regional distributors'],
  },
];

const steps = [
  { step: 'Write to us', body: 'Tell us who you are, who your clients are and what you would like to do together.' },
  { step: 'First call', body: 'An hour with the people who would work with you, to see whether there is a real fit.' },
  { step: 'Pilot', body: 'One shared project or integration, small enough to finish quickly.' },
  { step: 'Agreement', body: 'Terms written around what the pilot showed, not a standard tier.' },
];

export default function PartnersPage() {
  return (
    <div className="bg-black">
      <PageIntro
        eyebrow="Partners"
        title="Work with us on the projects neither of us could do alone."
        lede="We partner with companies that build, sell or support technology, where our engineering and theirs add up to something better for the client."
      >
        <LinkButton href={mailto('partner', 'Partnership enquiry')}>{inboxes.partner.address}</LinkButton>
      </PageIntro>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="Who we partner with" title="Three ways to work together" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ol className="lg:col-span-9 lg:col-start-4 border-b border-line">
              {kinds.map((k, i) => (
                <Reveal as="li" key={k.name} delay={i * 0.05} className="grid md:grid-cols-9 gap-4 md:gap-8 py-8 border-t border-line">
                  <h3 className="md:col-span-3 text-lg font-medium text-white">{k.name}</h3>
                  <div className="md:col-span-6">
                    <p className="text-zinc-400 leading-relaxed mb-4">{k.body}</p>
                    <p className="text-sm text-zinc-500">{k.examples.join(' · ')}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="How it starts" title="From first message to agreement" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ol className="lg:col-span-9 lg:col-start-4 grid sm:grid-cols-2 xl:grid-cols-4 gap-x-8">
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
    </div>
  );
}
