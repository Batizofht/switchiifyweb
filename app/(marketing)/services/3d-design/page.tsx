import type { Metadata } from 'next';
import { ServiceDetailTemplate } from '@/components/ui/ServiceDetailTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: '3D World Design',
  description: "Our world design team builds environments, props, and lighting systems that hold up under Gemingar's cinematic rendering pipeline.",
  path: '/services/3d-design',
});

export default function ThreeDDesignPage() {
  return (
    <ServiceDetailTemplate
      path="/services/3d-design"
      title="3D World Design"
      tagline="Custom 3D world creation from concept to final asset."
      description="Our world design team builds environments, props, and lighting systems that hold up under Gemingar's cinematic rendering pipeline."
      features={[
        { title: 'Environment Art', desc: "Full-scale world-building from blockout to final lighting pass." },
        { title: 'Procedural Tooling', desc: "Custom tools that let small teams build large, detailed worlds." },
        { title: 'Optimization Pipeline', desc: "Assets built to hold visual fidelity at real-time frame rates." }
      ]}
    />
  );
}
