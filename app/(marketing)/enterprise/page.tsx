import Link from 'next/link';
import Image from 'next/image';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { ArrowRight } from '@/components/ui/icons';
import { media } from '@/lib/media';
import { MediaCaption } from '@/components/ui/MediaCredit';

const areas = [
  {
    title: 'Operational platforms',
    body: 'The systems your staff use every day — case management, logistics, scheduling, records and reporting — designed around how your organisation actually works.',
  },
  {
    title: 'Devices in the field',
    body: 'Embedded hardware, sensors and controllers, connected to the software that manages them and maintained over their whole life.',
  },
  {
    title: 'Integration and automation',
    body: 'Joining the systems you already own, and automating the work that moves between them, without a full rebuild.',
  },
  {
    title: 'Simulation and 3D',
    body: 'Real-time 3D from our games engine, applied to training, planning and visualisation.',
  },
];

const engagement = [
  {
    step: 'Scoping',
    body: 'A working session with the people who own the problem. We agree what the system must do, what it must not break, and how success is measured.',
  },
  {
    step: 'Proposal',
    body: 'A written architecture, delivery plan and cost — a technical document your own engineers can check, not a slide deck.',
  },
  {
    step: 'Delivery',
    body: 'Working releases every few weeks, reviewed by your team, so there are no surprises at the end.',
  },
  {
    step: 'Operation',
    body: 'Hand-over, training and a support agreement sized to the system — or we run it for you.',
  },
];

const principles = [
  {
    title: 'One team, start to finish',
    body: 'The people who design your system are the people who build and support it.',
  },
  {
    title: 'Built to be maintained',
    body: 'Documentation, tests and deployment tooling are part of the work, not extras.',
  },
  {
    title: 'Your infrastructure, if you need it',
    body: 'We deploy to your servers or cloud accounts when data has to stay where you control it.',
  },
  {
    title: 'Plain answers',
    body: 'If something is not a good fit for custom software, we will say so before you spend money on it.',
  },
];

const contacts = [
  { label: 'Enterprise projects', sub: 'sales@switchiify.com · scoping, proposals and pricing', href: 'mailto:sales@switchiify.com' },
  { label: 'Partnerships', sub: 'partner@switchiify.com · co-building, licensing and resale', href: 'mailto:partner@switchiify.com' },
  { label: 'Press', sub: 'Interviews and media requests', href: '/press' },
];

export default function EnterprisePage() {
  return (
    <div className="bg-black">
      <section className="shell pt-36 md:pt-44 pb-16 md:pb-20">
        <Reveal>
          <p className="eyebrow mb-8">Enterprise</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold tracking-[-0.035em] leading-[1.02] text-white max-w-5xl mb-10">
            Systems built for the way your organisation runs.
          </h1>
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <p className="lg:col-span-7 text-lg md:text-xl text-zinc-400 leading-relaxed">
              Switchiify designs, builds and maintains custom software and embedded systems for companies, public
              institutions and other organisations. One accountable team, from the first workshop to the system in
              production.
            </p>
            <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
              <LinkButton href="mailto:sales@switchiify.com">Talk to our team</LinkButton>
              <LinkButton href="/services" variant="secondary">
                See services
              </LinkButton>
            </div>
          </div>
        </Reveal>
      </section>

      <Reveal className="shell">
        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-md bg-raised">
          <Image
            src={media.soldering.src}
            alt={media.soldering.alt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <MediaCaption asset={media.soldering} className="mt-3" />
      </Reveal>

      <section className="shell py-24 md:py-32">
        <Reveal className="grid lg:grid-cols-12 gap-6 mb-12">
          <p className="eyebrow lg:col-span-3 pt-2">What we take on</p>
          <h2 className="lg:col-span-9 text-3xl md:text-5xl font-medium tracking-[-0.02em] leading-[1.1] text-white max-w-3xl">
            Four kinds of system, often in the same project.
          </h2>
        </Reveal>
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="hidden lg:block lg:col-span-3" />
          <ol className="lg:col-span-9 grid md:grid-cols-2 gap-x-10">
            {areas.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.06} className="border-t border-line py-8">
                <span className="block text-sm text-zinc-600 tabular-nums mb-3">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-xl font-medium text-white mb-3">{a.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{a.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>


      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <Reveal className="grid lg:grid-cols-12 gap-6 mb-12">
            <p className="eyebrow lg:col-span-3 pt-2">How an engagement works</p>
            <h2 className="lg:col-span-9 text-3xl md:text-5xl font-medium tracking-[-0.02em] leading-[1.1] text-white max-w-3xl">
              From first conversation to a system in production.
            </h2>
          </Reveal>
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="hidden lg:block lg:col-span-3" />
            <ol className="lg:col-span-9 grid sm:grid-cols-2 xl:grid-cols-4 gap-x-8">
              {engagement.map((e, i) => (
                <Reveal as="li" key={e.step} delay={i * 0.06} className="border-t border-line pt-6 pb-10">
                  <span className="block text-sm text-zinc-600 tabular-nums mb-3">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-lg font-medium text-white mb-2">{e.step}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{e.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32 grid lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow pt-2">What to expect</p>
          </Reveal>
          <dl className="lg:col-span-9 border-b border-line">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="grid md:grid-cols-2 gap-x-10 gap-y-2 py-7 border-t border-line">
                <dt className="text-xl font-medium text-white">{p.title}</dt>
                <dd className="text-zinc-400 leading-relaxed">{p.body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32 grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-5">
            <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.05] text-white mb-6">
              Talk to us.
            </h2>
            <p className="text-zinc-400 leading-relaxed max-w-md">
              Tell us about the system you need. We will reply with questions, or with a time to talk it through.
            </p>
          </Reveal>
          <ul className="lg:col-span-7 border-b border-line self-end">
            {contacts.map((c) => (
              <li key={c.label}>
                <Link href={c.href} className="group flex items-center justify-between gap-6 py-6 border-t border-line">
                  <span>
                    <span className="block text-lg font-medium text-white">{c.label}</span>
                    <span className="block text-sm text-zinc-500 mt-1">{c.sub}</span>
                  </span>
                  <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
