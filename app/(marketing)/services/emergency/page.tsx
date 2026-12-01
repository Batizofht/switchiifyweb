import type { Metadata } from 'next';
import { ServiceDetailTemplate } from '@/components/ui/ServiceDetailTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Emergency Response AI',
  description: "Mission-critical AI systems engineered for emergency response scenarios — designed to perform under load, under pressure, and under scrutiny.",
  path: '/services/emergency',
});

export default function EmergencyPage() {
  return (
    <ServiceDetailTemplate
      path="/services/emergency"
      title="Emergency Response AI"
      tagline="Systems built for the moments that can't wait."
      description="Mission-critical AI systems engineered for emergency response scenarios — designed to perform under load, under pressure, and under scrutiny."
      features={[
        { title: 'Rapid Triage Models', desc: "AI classification systems that prioritize the most urgent cases first." },
        { title: 'Redundant Infrastructure', desc: "Multi-region failover so the system never goes dark when it matters most." },
        { title: 'Human-in-the-Loop', desc: "Every automated decision stays reviewable and overridable by a person." }
      ]}
    />
  );
}
