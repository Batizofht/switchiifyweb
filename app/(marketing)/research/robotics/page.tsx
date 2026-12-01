import { ServiceDetailTemplate } from '@/components/ui/ServiceDetailTemplate';

export default function RoboticsResearchPage() {
  return (
    <ServiceDetailTemplate
      path="/research/robotics"
      parent={{ label: 'Research', href: '/research' }}
      title="Machines that work around people."
      tagline="Control, sensing and safety for robots outside the lab."
      description="Our robotics work covers the parts that decide whether a machine is useful in a real workplace: how it moves, what it senses, and how it stays safe when things go wrong."
      features={[
        { title: 'Motion control', desc: 'Control loops and motor drivers that keep movement smooth and predictable under changing loads.' },
        { title: 'Sensing and feedback', desc: 'Force, position and touch sensing so a machine can tell when a grip is slipping or a path is blocked.' },
        { title: 'Coordination', desc: 'Software that lets several machines share a space and a task without a single point of failure.' },
        { title: 'Safe failure', desc: 'Watchdogs, limits and stop behaviour designed in from the start, not bolted on.' },
      ]}
    />
  );
}
