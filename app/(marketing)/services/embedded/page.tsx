import type { Metadata } from 'next';
import { ServiceDetailTemplate } from '@/components/ui/ServiceDetailTemplate';
import { buildPageMetadata } from '@/lib/seo';
import { media } from '@/lib/media';

const description =
  'Firmware, electronics and connected devices — designed, prototyped and brought to production by the same team that builds the software they talk to.';

export const metadata: Metadata = buildPageMetadata({
  title: 'Embedded Systems',
  description,
  path: '/services/embedded',
});

export default function EmbeddedSystemsPage() {
  return (
    <ServiceDetailTemplate
      path="/services/embedded"
      title="Embedded systems"
      tagline="The hardware and firmware underneath the system."
      description={description}
      image={media.soldering}
      features={[
        {
          title: 'Firmware development',
          desc: 'Reliable firmware for microcontrollers and embedded Linux, written to run unattended for years.',
        },
        {
          title: 'Electronics and prototyping',
          desc: 'Circuit design, board bring-up and working prototypes you can put in front of users early.',
        },
        {
          title: 'Connected devices',
          desc: 'Sensors and controllers that report to your software over the networks available on site.',
        },
        {
          title: 'From prototype to production',
          desc: 'Testing, certification preparation and support for manufacturing in volume.',
        },
      ]}
      deliverables={[
        'Hardware and firmware specification',
        'Working prototypes',
        'Firmware source and build tooling',
        'Device management and update path',
        'Test reports',
        'Manufacturing hand-off package',
      ]}
    />
  );
}
