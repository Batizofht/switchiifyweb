import { ProductSection } from './ProductSection';
import { media } from '@/lib/media';
import { mailto } from '@/lib/contact';

export function OpenSpaceSection() {
  return (
    <ProductSection
      eyebrow="Switchiify platform"
      name="OpenSpace"
      line="AI automation and monitoring, in real time."
      image={media.assemblyLine.src}
      statement="Eyes on the work, so people can focus on it."
      body="OpenSpace watches factory floors, classrooms, homes and secured sites, and tells the right person when something needs attention. It connects to the cameras, sensors and machines a place already has."
      primary={{ label: 'OpenSpace', href: '/openspace' }}
      secondary={{ label: 'Talk to sales', href: mailto('sales', 'OpenSpace for our organisation') }}
      points={[
        { title: 'Factories', body: 'Automated supervision, real-time performance tracking and safety alerts on every line and shift.' },
        { title: 'Education', body: 'Attendance, teaching time and resource use tracked for schools and training centres.' },
        { title: 'Home emergency', body: 'Devices that detect falls, smoke, gas and intrusions, and alert family straight away.' },
        { title: 'Security', body: 'AI on every camera and sensor: live threat detection, access control and searchable footage.' },
      ]}
    />
  );
}
