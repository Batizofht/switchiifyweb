import Image from 'next/image';
import { PageIntro, SectionHead } from '@/components/ui/PageIntro';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/LinkButton';
import { MediaCaption } from '@/components/ui/MediaCredit';
import { media } from '@/lib/media';
import { mailto } from '@/lib/contact';

const REGISTER = 'https://app.spandbox.com/register';

const fields = [
  {
    id: 'factories',
    eyebrow: 'Factories',
    title: 'Automated supervision for the production floor',
    body: 'OpenSpace watches a production line the way a good supervisor would, on every station and every shift at once. It connects to cameras, machine signals and the systems a factory already runs, and turns them into one live picture of how the floor is performing.',
    capabilities: [
      { title: 'Real-time performance tracking', body: 'Output, cycle times and idle time for each line, station and team, updated as work happens instead of at the end of the week.' },
      { title: 'AI supervision', body: 'Models trained on your own floor learn what normal work looks like and flag stoppages, slowdowns and bottlenecks the moment they start.' },
      { title: 'Safety on the line', body: 'Detects missing protective equipment, people entering restricted areas and unsafe movement around machines, and alerts the supervisor on duty.' },
      { title: 'Shift reports, written for you', body: 'Each shift closes with a plain summary of what was made, what stopped and why, ready for the next team and for management.' },
    ],
  },
  {
    id: 'education',
    eyebrow: 'Education',
    title: 'Efficiency tracking for schools and training centres',
    body: 'Schools lose time in ways nobody sees: lessons that start late, rooms that sit empty, resources that never reach the classes that need them. OpenSpace makes that visible so administrators can fix it.',
    capabilities: [
      { title: 'Attendance and punctuality', body: 'Automatic attendance for students and staff, with patterns of absence and lateness surfaced early instead of discovered at the end of a term.' },
      { title: 'Teaching time actually used', body: 'How much scheduled class time turns into teaching, per class, subject and week, so timetables can be built around real numbers.' },
      { title: 'Rooms and resources', body: 'Which rooms, labs and equipment are used, by whom and how often, so spending goes where it makes a difference.' },
      { title: 'Reports for administrators', body: 'Clear weekly and termly reports for heads of school, owners and education authorities, without anyone compiling spreadsheets by hand.' },
    ],
  },
  {
    id: 'home',
    eyebrow: 'Home emergency',
    title: 'Devices that call for help when it matters',
    body: 'OpenSpace home devices sit quietly in a house and act when something goes wrong. They are built for families, older people living alone and anyone who wants to know their home is looked after while they are away.',
    capabilities: [
      { title: 'Fall and inactivity detection', body: 'Recognises a fall, or an unusual lack of movement, and alerts family members or carers straight away.' },
      { title: 'Fire, smoke and gas', body: 'Sensors that do more than sound an alarm: they notify the people you choose, wherever they are.' },
      { title: 'One-press emergency call', body: 'A simple button or voice command that reaches family and emergency contacts with the home’s location.' },
      { title: 'Intrusion alerts', body: 'Doors, windows and cameras that tell you, not just a siren, when someone enters who should not.' },
    ],
  },
  {
    id: 'security',
    eyebrow: 'Security',
    title: 'AI on every camera and sensor you already own',
    body: 'Most security cameras record hours of footage that nobody watches. OpenSpace watches it for you, across offices, warehouses, campuses and public sites, and brings a person in only when there is something to see.',
    capabilities: [
      { title: 'Live threat detection', body: 'Spots intrusions, loitering, abandoned objects and crowding in real time, and sends the clip to the guard who needs to act.' },
      { title: 'Access control', body: 'Knows who is allowed where and when, and flags entries that do not match, at doors, gates and restricted zones.' },
      { title: 'Search instead of rewind', body: 'Find an event by describing it, such as a red truck at gate two after 8pm, instead of scrubbing through hours of video.' },
      { title: 'One view of every site', body: 'Many buildings and many cameras in a single control room, on a desk screen or on a phone.' },
    ],
  },
];

const steps = [
  { label: 'Connect', body: 'OpenSpace plugs into the cameras, sensors, machines and software a place already has, and adds our own devices where there are gaps. Nothing has to be ripped out first.' },
  { label: 'Learn', body: 'Its AI learns what normal looks like for that specific factory, school, home or site, so alerts are about real problems rather than every movement.' },
  { label: 'Act', body: 'The right person gets told, on a screen or a phone, with the evidence attached. Routine responses, such as stopping a machine or locking a door, can run automatically.' },
  { label: 'Report', body: 'Everything that happened is summarised into reports people actually read, so decisions are made on what is happening rather than on guesses.' },
];

const principles = [
  { title: 'People know it is there', body: 'We set OpenSpace up so the people being monitored are told what is tracked and why. Hidden monitoring is not something we build.' },
  { title: 'Processes before people', body: 'Performance tracking is designed to find broken processes, missing tools and unsafe conditions, not to punish individuals.' },
  { title: 'Access by role', body: 'Each person sees only what their job needs. Footage and personal data stay with the organisation that owns them.' },
  { title: 'A person decides', body: 'The AI raises what it sees. Decisions that affect someone’s job, schooling or safety stay with a human.' },
];

export default function OpenSpacePage() {
  return (
    <div className="bg-black">
      <PageIntro
        eyebrow="OpenSpace"
        title="Eyes on the work, so people can focus on it."
        lede="OpenSpace is Switchiify’s AI automation and monitoring platform. It watches factories, classrooms, homes and secured sites in real time, and tells the right person when something needs attention."
      >
        <LinkButton href={mailto('sales', 'OpenSpace for our organisation')}>Talk to sales</LinkButton>
        <LinkButton href={REGISTER} external variant="secondary">
          Join OpenSpace
        </LinkButton>
      </PageIntro>

      <Reveal className="shell">
        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-md bg-raised">
          <Image src={media.assemblyLine.src} alt={media.assemblyLine.alt} fill priority sizes="100vw" className="object-cover" />
        </div>
        <MediaCaption asset={media.assemblyLine} className="mt-3" />
      </Reveal>

      <section className="shell py-24 md:py-32 grid lg:grid-cols-12 gap-6">
        <p className="eyebrow lg:col-span-3 pt-2">Where it works</p>
        <div className="lg:col-span-9">
          <p className="text-2xl md:text-3xl font-medium tracking-[-0.02em] leading-[1.3] text-white max-w-3xl">
            One platform, four places where missing something costs a lot: a stopped production line, a lost school week,
            a fall at home, an open gate at night.
          </p>
          <ul className="mt-12 grid sm:grid-cols-2 md:grid-cols-4 gap-x-8 border-b border-line">
            {fields.map((f) => (
              <li key={f.id} className="border-t border-line py-5">
                <a href={`#${f.id}`} className="text-white hover:text-zinc-300 transition-colors">
                  {f.eyebrow}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {fields.map((f) => (
        <section key={f.id} id={f.id} className="border-t border-line scroll-mt-24">
          <div className="shell py-24 md:py-32">
            <SectionHead eyebrow={f.eyebrow} title={f.title} />
            <div className="grid lg:grid-cols-12 gap-6">
              <Reveal className="lg:col-span-9 lg:col-start-4">
                <p className="text-lg text-zinc-300 leading-relaxed max-w-3xl mb-12">{f.body}</p>
              </Reveal>
              <ul className="lg:col-span-9 lg:col-start-4 grid md:grid-cols-2 gap-x-10">
                {f.capabilities.map((c, i) => (
                  <Reveal as="li" key={c.title} delay={i * 0.05} className="border-t border-line py-7">
                    <h3 className="text-lg font-medium text-white mb-2">{c.title}</h3>
                    <p className="text-zinc-400 leading-relaxed">{c.body}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="How it works" title="From cameras and sensors to decisions" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ul className="lg:col-span-9 lg:col-start-4 grid md:grid-cols-2 gap-x-10">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.label} delay={i * 0.05} className="border-t border-line py-7">
                  <h3 className="text-lg font-medium text-white mb-2">{s.label}</h3>
                  <p className="text-zinc-400 leading-relaxed">{s.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Reveal className="shell">
        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-md bg-raised">
          <Image src={media.controlRoom.src} alt={media.controlRoom.alt} fill sizes="100vw" className="object-cover" />
        </div>
        <MediaCaption asset={media.controlRoom} className="mt-3" />
      </Reveal>

      <section className="mt-24 md:mt-32 border-t border-line">
        <div className="shell py-24 md:py-32">
          <SectionHead eyebrow="Responsible monitoring" title="Watching closely means being careful about how" />
          <div className="grid lg:grid-cols-12 gap-6">
            <ul className="lg:col-span-9 lg:col-start-4 grid md:grid-cols-2 gap-x-10">
              {principles.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.05} className="border-t border-line py-7">
                  <h3 className="text-lg font-medium text-white mb-2">{p.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{p.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <Reveal className="shell py-24 md:py-32 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.05] text-white">
              Bringing OpenSpace to a factory, school or site?
            </h2>
            <p className="mt-6 text-zinc-400 leading-relaxed">
              Tell us what you want to see and where. We will look at what you already have and propose a pilot. OpenSpace
              accounts run on Spandbox.
            </p>
          </div>
          <LinkButton href={mailto('sales', 'OpenSpace for our organisation')}>sales@switchiify.com</LinkButton>
        </Reveal>
      </section>
    </div>
  );
}
