import Link from 'next/link';
import { PageIntro, SectionHead } from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { ArrowRight } from '@/components/ui/icons';
import { inboxes, mailto } from '@/lib/contact';

const model = [
  {
    title: 'Services that pay today',
    body: 'Custom software, embedded systems and automation for organisations. Client work funds the company and keeps our engineering close to real problems.',
  },
  {
    title: 'Products that compound',
    body: 'Gemingar, OpenSpace and Neuro AI are built on the same skills and tools as our services, so each client project strengthens the products and the reverse.',
  },
  {
    title: 'Built in Kigali',
    body: 'An engineering team in Rwanda, building for clients and players at home and abroad.',
  },
];

const products = [
  { name: 'Gemingar', body: 'Our games studio, with its own engine and tools. Its first game is HIST.', href: '/gemingar' },
  { name: 'OpenSpace', body: 'AI automation and monitoring for factories, schools, homes and secured sites.', href: '/openspace' },
  { name: 'Neuro AI', body: 'An assistant that adapts to the person using it.', href: '/neuroai' },
  { name: 'Services', body: 'Custom software, embedded systems, automation and AI integration.', href: '/services' },
];

export default function InvestorsPage() {
  return (
    <div className="bg-black">
      <PageIntro
        eyebrow="Investors"
        title="A services business building its own products."
        lede="Switchiify earns from engineering work for clients and invests in products of its own. If you would like to know more, we are glad to talk."
      >
        <LinkButton href={mailto('partner', 'Investor enquiry')}>{inboxes.partner.address}</LinkButton>
      </PageIntro>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="How we grow" title="Two halves of one company" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ul className="lg:col-span-9 lg:col-start-4 grid md:grid-cols-3 gap-x-8">
              {model.map((m, i) => (
                <Reveal as="li" key={m.title} delay={i * 0.06} className="border-t border-line pt-6 pb-8">
                  <h3 className="text-lg font-medium text-white mb-2">{m.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{m.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32 grid lg:grid-cols-12 gap-6">
          <p className="eyebrow lg:col-span-3 pt-2">What we build</p>
          <ul className="lg:col-span-9 border-b border-line">
            {products.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="group flex items-center justify-between gap-6 py-5 border-t border-line">
                  <span className="text-lg text-white w-40 shrink-0">{p.name}</span>
                  <span className="flex-1 text-zinc-400">{p.body}</span>
                  <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
