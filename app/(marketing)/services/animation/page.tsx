import type { Metadata } from 'next';
import { ServiceDetailTemplate } from '@/components/ui/ServiceDetailTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Motion, Animation & Simulation',
  description: 'From character motion capture to physics-driven simulation, our animation team brings Gemingar-grade motion fidelity to any production.',
  path: '/services/animation',
});

export default function AnimationPage() {
  return (
    <ServiceDetailTemplate
      path="/services/animation"
      title="Motion, Animation & Simulation"
      tagline="Cinematic animation, simulation, and motion graphics."
      description="From character motion capture to physics-driven simulation, our animation team brings Gemingar-grade motion fidelity to any production."
      features={[
        { title: 'Motion Capture', desc: "Full-body and facial mocap pipelines tuned for cinematic realism." },
        { title: 'Physics Simulation', desc: "Cloth, hair, and rigid-body systems that react believably in real time." },
        { title: 'Procedural Animation', desc: "Adaptive motion systems that respond to gameplay, not just triggers." }
      ]}
    />
  );
}
