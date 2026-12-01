import Image from 'next/image';
import { PageIntro, SectionHead } from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { inboxes, mailto } from '@/lib/contact';

const assets = [
  {
    name: 'Switchiify mark',
    note: 'Black, transparent background · PNG',
    file: '/officiallogo-mark.png',
    preview: '/officiallogo-mark-white.png',
    width: 480,
    height: 257,
  },
  {
    name: 'Switchiify mark, white',
    note: 'For dark backgrounds · PNG',
    file: '/officiallogo-mark-white.png',
    preview: '/officiallogo-mark-white.png',
    width: 480,
    height: 257,
  },
  {
    name: 'Switchiify badge',
    note: 'High resolution, 3464 px · PNG',
    file: '/switchiify_log_comp_copy_right.png',
    preview: '/switchiify_log_comp_copy_right.png',
    width: 3464,
    height: 3464,
  },
  {
    name: 'Gamingar mark',
    note: 'Colour · PNG',
    file: '/brand/gamingar-mark.png',
    preview: '/brand/gamingar-mark.png',
    width: 256,
    height: 256,
  },
];

const facts = [
  { label: 'Company', value: 'Switchiify Platforms Inc.' },
  { label: 'Headquarters', value: 'Kigali, Rwanda' },
  { label: 'What we do', value: 'Custom software, embedded systems and interactive worlds' },
  { label: 'Products', value: 'Gamingar (HIST), OpenSpace, Neuro AI, Spandbox' },
];

export default function PressPage() {
  return (
    <div className="bg-black">
      <PageIntro
        eyebrow="Press"
        title="For journalists and editors."
        lede="Interview requests, background on what we build, and logo files you are free to use when writing about Switchiify."
      >
        <LinkButton href={mailto('info', 'Press enquiry')}>
          {inboxes.info.address}
        </LinkButton>
      </PageIntro>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="Fact sheet" title="Switchiify at a glance" />
          <div className="grid lg:grid-cols-12 gap-6">
            <dl className="lg:col-span-9 lg:col-start-4 border-b border-line">
              {facts.map((f) => (
                <div key={f.label} className="grid sm:grid-cols-3 gap-2 py-5 border-t border-line">
                  <dt className="text-sm text-zinc-500">{f.label}</dt>
                  <dd className="sm:col-span-2 text-white">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="Brand assets" title="Logos" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ul className="lg:col-span-9 lg:col-start-4 grid sm:grid-cols-2 gap-4">
              {assets.map((a, i) => (
                <Reveal as="li" key={a.name} delay={i * 0.05}>
                  <a href={a.file} download className="group block">
                    <div className="relative aspect-[16/10] rounded-md bg-raised border border-line flex items-center justify-center overflow-hidden group-hover:border-line-strong transition-colors">
                      <Image
                        src={a.preview}
                        alt=""
                        width={a.width}
                        height={a.height}
                        sizes="200px"
                        className="w-auto h-1/3 object-contain"
                      />
                    </div>
                    <div className="flex items-baseline justify-between gap-4 mt-3">
                      <span className="text-white">{a.name}</span>
                      <span className="text-sm text-zinc-500 group-hover:text-white transition-colors">Download</span>
                    </div>
                    <p className="text-sm text-zinc-500 mt-1">{a.note}</p>
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>
          <p className="lg:pl-[25%] mt-10 text-sm text-zinc-500 max-w-2xl">
            Please don&apos;t recolour, stretch or redraw the marks. If you need a format that isn&apos;t here, write to{' '}
            <a href={mailto('info', 'Press assets')} className="text-white underline underline-offset-4 decoration-zinc-600 hover:decoration-white">
              {inboxes.info.address}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
