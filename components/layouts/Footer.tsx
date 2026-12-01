import Link from 'next/link';
import Image from 'next/image';
import { footerData } from './footerData';
import { ArrowUpRight } from '@/components/ui/icons';
import { inboxes, mailto } from '@/lib/contact';

export function Footer() {
  return (
    <footer className="bg-black border-t border-line">
      <div className="shell pt-20 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-x-8 gap-y-12 mb-20">
          <div className="col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5">
              <Image src="/officiallogo-mark-white.png" alt="" width={28} height={15} className="object-contain" />
              <span className="text-[15px] font-semibold tracking-tight text-white">Switchiify</span>
            </Link>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
              We design and build custom software, embedded systems and interactive worlds.
            </p>
            <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2.5 text-sm">
              {(['sales', 'support', 'partner', 'info'] as const).map((id) => (
                <div key={id} className="contents">
                  <dt className="text-zinc-600">{inboxes[id].label}</dt>
                  <dd>
                    <a href={mailto(id)} className="text-zinc-300 hover:text-white transition-colors">
                      {inboxes[id].address}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {footerData.map((section) => (
            <div key={section.title}>
              <p className="eyebrow mb-5">{section.title}</p>
              <ul className="space-y-3">
                {section.links.map((link) =>
                  link.external ? (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-white transition-colors"
                      >
                        {link.label}
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </li>
                  ) : (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm text-zinc-400 hover:text-white transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-line pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">© {new Date().getFullYear()} Switchiify Platforms Inc.</p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="text-xs text-zinc-600 hover:text-zinc-300 transition-colors">
              Terms
            </Link>
            <Link href="/legal" className="text-xs text-zinc-600 hover:text-zinc-300 transition-colors">
              Privacy
            </Link>
            <Link href="/security" className="text-xs text-zinc-600 hover:text-zinc-300 transition-colors">
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
