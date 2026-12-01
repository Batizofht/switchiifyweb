import Link from 'next/link';
import { PageIntro, SectionHead } from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { ArrowRight } from '@/components/ui/icons';
import { inboxes, mailto } from '@/lib/contact';

const shortcuts = [
  { label: 'Reset your password', href: '/forgot-password', sub: 'Get a reset link by email' },
  { label: 'Your profile', href: '/myaccount/profile', sub: 'Name, email and account details' },
  { label: 'Billing', href: '/myaccount/billing', sub: 'Plan, invoices and payment method' },
  { label: 'Notification settings', href: '/myaccount/settings', sub: 'Choose which emails you receive' },
];

const questions = [
  {
    q: 'I forgot my password.',
    a: 'Use “Forgot password” on the sign-in page. We will email you a link to set a new one.',
  },
  {
    q: 'How do I change or cancel my plan?',
    a: 'Go to Billing in your account. If you can’t make the change there, write to support and we will do it for you.',
  },
  {
    q: 'I need help with OpenSpace.',
    a: 'OpenSpace accounts are managed on Spandbox. Sign in there for account settings, or write to support with the name of your organisation.',
  },
  {
    q: 'I found a security problem.',
    a: 'Please write to support with “Security” in the subject and don’t share the details publicly. The security page explains what happens next.',
  },
  {
    q: 'I have a problem with a system you built for us.',
    a: 'Write to support with the system’s name and what went wrong. Clients with a support agreement can also use the contact named in it.',
  },
];

export default function HelpCenterPage() {
  return (
    <div className="bg-black">
      <PageIntro
        eyebrow="Help"
        title="How can we help?"
        lede="Most account changes you can make yourself. For anything else, support is answered by the people who build the products."
      >
        <LinkButton href={mailto('support', 'Support request')}>{inboxes.support.address}</LinkButton>
      </PageIntro>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="Your account" title="Do it yourself" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ul className="lg:col-span-9 lg:col-start-4 border-b border-line">
              {shortcuts.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="group flex items-center justify-between gap-6 py-5 border-t border-line">
                    <span className="text-lg text-white">{s.label}</span>
                    <span className="hidden md:block flex-1 text-sm text-zinc-500">{s.sub}</span>
                    <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="Common questions" title="Quick answers" />
          <div className="grid lg:grid-cols-12 gap-6">
            <dl className="lg:col-span-9 lg:col-start-4 border-b border-line">
              {questions.map((item, i) => (
                <Reveal key={item.q} delay={i * 0.04} className="grid md:grid-cols-9 gap-3 md:gap-8 py-7 border-t border-line">
                  <dt className="md:col-span-4 text-white font-medium">{item.q}</dt>
                  <dd className="md:col-span-5 text-zinc-400 leading-relaxed">{item.a}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
