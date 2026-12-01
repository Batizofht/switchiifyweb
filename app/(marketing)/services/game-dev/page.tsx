import type { Metadata } from 'next';
import { ServiceDetailTemplate } from '@/components/ui/ServiceDetailTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Game Development',
  description: 'From prototype to launch, our studio builds games on the same engine and tooling that powers Gemingar — cinematic, adaptive, and built to scale.',
  path: '/services/game-dev',
});

export default function GameDevPage() {
  return (
    <ServiceDetailTemplate
      path="/services/game-dev"
      title="Game Development"
      tagline="End-to-end development powered by the Gemingar engine."
      description="From prototype to launch, our studio builds games on the same engine and tooling that powers Gemingar — cinematic, adaptive, and built to scale."
      features={[
        { title: 'Full Production Pipeline', desc: "Concept, prototyping, production, and live-ops under one roof." },
        { title: 'Gemingar Engine Access', desc: "Build directly on the same adaptive-input engine that powers Gemingar." },
        { title: 'Cross-Platform Ship', desc: "One codebase, deployed across console, PC, and mobile." }
      ]}
    />
  );
}
