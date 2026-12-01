import type { Metadata } from 'next';
import { ServiceDetailTemplate } from '@/components/ui/ServiceDetailTemplate';
import { buildPageMetadata } from '@/lib/seo';
import { media } from '@/lib/media';

export const metadata: Metadata = buildPageMetadata({
  title: 'AAA Open-World Games',
  description: 'We partner with studios and publishers to deliver open-world titles at AAA scale — from world systems to live-service infrastructure.',
  path: '/services/aaa-games',
});

export default function AaaGamesPage() {
  return (
    <ServiceDetailTemplate
      path="/services/aaa-games"
      image={media.rwandaHills}
      title="AAA Open-World Games"
      tagline="Full production services for large-scale open-world titles."
      description="We partner with studios and publishers to deliver open-world titles at AAA scale — from world systems to live-service infrastructure."
      features={[
        { title: 'Open-World Systems', desc: "Streaming, LOD, and world-state architecture built for massive scale." },
        { title: 'Live-Service Infrastructure', desc: "Backend systems for seasons, economies, and always-on content." },
        { title: 'Co-Development', desc: "Embedded teams that plug directly into your existing studio pipeline." }
      ]}
    />
  );
}
