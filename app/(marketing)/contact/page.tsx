'use client';

import { useState } from 'react';
import { PageIntro } from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowUpRight } from '@/components/ui/icons';
import { inboxes, location, mailto, phone, type InboxId } from '@/lib/contact';

const order: InboxId[] = ['sales', 'support', 'partner', 'info'];

const fieldClass =
  'w-full bg-transparent border-b border-line-strong py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-white transition-colors';

export default function ContactPage() {
  const [topic, setTopic] = useState<InboxId>('sales');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const to = inboxes[topic].address;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = `${inboxes[topic].label}${name ? ` — ${name}` : ''}`;
    const body = message + (name ? `\n\n${name}` : '');
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="bg-black">
      <PageIntro
        eyebrow="Contact"
        title="Write to the people who can help."
        lede="Four inboxes, each read by the team responsible for it. Pick the one that fits and you will hear back from a person, usually within one working day."
      />

      <section className="shell pb-24 md:pb-32">
        <ul className="border-b border-line">
          {order.map((id, i) => {
            const inbox = inboxes[id];
            return (
              <Reveal as="li" key={id} delay={i * 0.05}>
                <a
                  href={mailto(id)}
                  className="group grid md:grid-cols-12 gap-2 md:gap-6 items-baseline py-7 border-t border-line"
                >
                  <span className="md:col-span-3 text-sm text-zinc-500">{inbox.label}</span>
                  <span className="md:col-span-5 text-2xl md:text-3xl font-medium tracking-[-0.02em] text-white group-hover:text-zinc-300 transition-colors break-all">
                    {inbox.address}
                  </span>
                  <span className="md:col-span-4 flex items-start justify-between gap-6 text-zinc-400 leading-relaxed">
                    {inbox.use}
                    <ArrowUpRight className="w-4 h-4 mt-1 shrink-0 text-zinc-600 group-hover:text-white transition-colors" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32 grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow mb-6">Write here instead</p>
            <p className="text-zinc-400 leading-relaxed mb-10 max-w-sm">
              Choose a topic and write your message. Sending opens your email app with it addressed to{' '}
              <span className="text-white">{to}</span>, so you keep a copy and we can reply directly.
            </p>
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="text-zinc-500 mb-1">Phone</dt>
                <dd>
                  <a href={phone.href} className="text-white hover:text-zinc-300 transition-colors">
                    {phone.display}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-zinc-500 mb-1">Office</dt>
                <dd className="text-white">{location}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
            <form onSubmit={handleSubmit} className="space-y-10">
              <fieldset>
                <legend className="text-sm text-zinc-500 mb-4">Topic</legend>
                <div className="flex flex-wrap gap-2">
                  {order.map((id) => (
                    <label key={id} className="cursor-pointer">
                      <input
                        type="radio"
                        name="topic"
                        value={id}
                        checked={topic === id}
                        onChange={() => setTopic(id)}
                        className="peer sr-only"
                      />
                      <span className="inline-flex h-10 items-center px-5 rounded-full border border-line-strong text-sm text-zinc-300 transition-colors peer-checked:bg-white peer-checked:border-white peer-checked:text-black peer-focus-visible:outline-2 peer-focus-visible:outline-white peer-focus-visible:outline-offset-2 hover:border-white/40">
                        {inboxes[id].label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="contact-name" className="text-sm text-zinc-500">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="text-sm text-zinc-500">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What you are working on, and what you need from us."
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-black text-[15px] font-semibold hover:bg-zinc-200 transition-colors"
              >
                Write to {inboxes[topic].label.toLowerCase()}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
