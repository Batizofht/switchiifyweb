import type { Metadata } from 'next';
import { ServiceDetailTemplate } from '@/components/ui/ServiceDetailTemplate';
import { buildPageMetadata } from '@/lib/seo';

const description =
  'We design and build web, desktop and mobile systems around the way your organisation actually works — internal tools, customer platforms, and the integrations that hold them together.';

export const metadata: Metadata = buildPageMetadata({
  title: 'Custom Software',
  description,
  path: '/services/software',
});

export default function CustomSoftwarePage() {
  return (
    <ServiceDetailTemplate
      path="/services/software"
      title="Custom software"
      tagline="Software shaped around your process, not the other way round."
      description={description}
      features={[
        {
          title: 'Systems design',
          desc: 'We map how information moves through your organisation, then design the data model, services and interfaces to match it.',
        },
        {
          title: 'Web and mobile applications',
          desc: 'Customer-facing platforms and internal tools, built for the devices and connections your people actually use.',
        },
        {
          title: 'Integration and data',
          desc: 'APIs and connectors that tie new software to the systems you already run, so nobody types the same thing twice.',
        },
        {
          title: 'Legacy modernisation',
          desc: 'Replace ageing systems in stages, keeping the business running while the old one is retired.',
        },
      ]}
      deliverables={[
        'Written architecture and delivery plan',
        'Source code and documentation',
        'Automated tests and deployment pipeline',
        'Hosting on your infrastructure or ours',
        'Training for the people who will use it',
        'Ongoing maintenance, if you want it',
      ]}
    />
  );
}
