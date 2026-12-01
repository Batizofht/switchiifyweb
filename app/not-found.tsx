import { LinkButton } from '@/components/ui/LinkButton';

export default function NotFound() {
  return (
    <div className="min-h-screen shell flex flex-col justify-center bg-black">
      <p className="eyebrow mb-8">404</p>
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold tracking-[-0.035em] leading-[1.02] text-white">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-6 text-lg text-zinc-400 max-w-md">It may have moved, or the link may be wrong.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <LinkButton href="/">Home</LinkButton>
        <LinkButton href="/contact" variant="secondary">
          Contact
        </LinkButton>
      </div>
    </div>
  );
}
