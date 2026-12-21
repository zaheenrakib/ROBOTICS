export interface SectionMeta {
  num: number;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  speakerNotes: string;
  speakerIndex: number;
}

export interface Speaker {
  name: string;
  expertise: string;
  minutes: number;
  sections: string;
}

export interface YouTubeVideoSlot {
  id: string;
  title: string;
  channel?: string;
  category: string;
  description: string;
  /** Paste any YouTube URL here: https://www.youtube.com/watch?v=..., https://youtu.be/..., or /shorts/... */
  url: string;
}

export interface RobotCategory {
  id: string;
  name: string;
  tagline: string;
  description: string;
  examples: string[];
  environment: string;
  accent: 'green' | 'cyan' | 'amber';
  image: string;
}

export interface RobotSystemStage {
  id: string;
  step: string;
  name: string;
  role: string;
  description: string;
  components: string[];
  analogy: string;
}

/**
 * Paste your YouTube video links in the `url` fields below whenever ready.
 * Supports watch?v=, youtu.be/, embed/, and shorts/ URL formats.
 * You can also paste links directly inside the live presentation UI!
 */
export const YOUTUBE_VIDEOS: YouTubeVideoSlot[] = [
  {
    id: 'video-1',
    title: '7 Insane Humanoid Robots Taking Over Real Jobs!',
    channel: 'V E X O R A',
    category: 'Humanoid Robots',
    description: 'Real-world humanoid robots entering workplaces, warehouses, and manufacturing floors.',
    url: 'https://www.youtube.com/watch?v=8xa5qCiDezQ',
  },
  {
    id: 'video-2',
    title: 'Could China’s Humanoid Robots Work in Your Home by 2035?',
    channel: 'Today+Tomorrow',
    category: 'China Robotics',
    description: 'A look at China’s humanoid robotics ecosystem and the path toward everyday home assistance.',
    url: 'https://www.youtube.com/watch?v=hnnq0lL_f_I',
  },
  {
    id: 'video-3',
    title: 'Gemini Robotics 2 brings whole body intelligence to robots',
    channel: 'Google DeepMind',
    category: 'Embodied AI',
    description: 'How whole-body AI reasoning enables robots to perceive, plan, and act across complex physical tasks.',
    url: 'https://www.youtube.com/watch?v=4lSQnrMC6nY',
  },
];

export function extractYouTubeId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Bare 11-char video ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      const vParam = parsed.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;

      const segments = parsed.pathname.split('/').filter(Boolean);
      const markerIndex = segments.findIndex((s) =>
        ['embed', 'shorts', 'live', 'v'].includes(s)
      );
      if (markerIndex !== -1 && segments[markerIndex + 1]) {
        const candidate = segments[markerIndex + 1];
        return /^[a-zA-Z0-9_-]{11}$/.test(candidate) ? candidate : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}

export const SPEAKERS: Speaker[] = [
  { name: 'Dr. Li Wei', expertise: 'Robotics AI', minutes: 3, sections: '1–2' },
  { name: 'Prof. Chen Xia', expertise: 'Industrial Automation', minutes: 3, sections: '3–5' },
  { name: 'Maria Santos', expertise: 'Service Robotics', minutes: 3, sections: '6–8' },
  { name: 'Prof. Zhang Hui', expertise: 'Humanoid Engineering', minutes: 3, sections: '9–10' },
  { name: 'Alex Johnson', expertise: 'Ethics & Policy', minutes: 3, sections: '12–13' },
  { name: 'Case Study Presenter', expertise: 'AI Safety', minutes: 3, sections: '11' },
];

export const SECTIONS: SectionMeta[] = [
  {
    num: 1,
    title: 'The Future Is Already Here',
    shortTitle: 'Intro',
    eyebrow: 'Opening • University Presentation',
    summary:
      'Exploring how intelligent robots are transforming factories, cities, healthcare, and everyday life across China.',
    speakerNotes:
      'Open with a question: how many robots did the audience interact with today—delivery apps, smart factories behind their phone, or hotel bots? Introduce the 13-part journey.',
    speakerIndex: 0,
  },
  {
    num: 2,
    title: 'What Is Robotics?',
    shortTitle: 'Definition',
    eyebrow: 'Foundations',
    summary:
      'Robotics unites mechanical engineering, electronics, computer science, and AI to design machines that sense, reason, and act in the physical world.',
    speakerNotes:
      'Clarify the difference between ordinary software AI and robotics: robotics closes the loop with physical bodies using the Sense → Think → Act cycle.',
    speakerIndex: 0,
  },
  {
    num: 3,
    title: 'Types of Robots',
    shortTitle: 'Types',
    eyebrow: 'Taxonomy',
    summary:
      'From six-axis factory arms to bipedal humanoids and autonomous delivery carts, each robot form factor is engineered for a specific environment.',
    speakerNotes:
      'Click through two or three categories in the interactive selector to highlight how form follows environment—wheels on flat floors, legs on stairs.',
    speakerIndex: 1,
  },
  {
    num: 4,
    title: 'How Robots Work',
    shortTitle: 'Systems',
    eyebrow: 'Architecture',
    summary:
      'Every capable robot relies on four tightly integrated subsystems working continuously in real time.',
    speakerNotes:
      'Walk left-to-right through Sensors → Control & AI → Actuators → Power. Compare each layer to human senses, brain, muscles, and metabolism.',
    speakerIndex: 1,
  },
  {
    num: 5,
    title: "China's Robotics Revolution",
    shortTitle: 'China',
    eyebrow: 'Global Landscape',
    summary:
      'China has become a global powerhouse in robotics—powered by long-term industrial strategy, dense supply chains, EV manufacturing synergy, and rapid real-world deployment.',
    speakerNotes:
      'Emphasize the ecosystem effect: battery tech, sensors, and precision motors developed for electric vehicles directly accelerate humanoid and service robots.',
    speakerIndex: 1,
  },
  {
    num: 6,
    title: 'Humanoid Robots: Unitree and UBTECH',
    shortTitle: 'Humanoids',
    eyebrow: 'Spotlight',
    summary:
      'Chinese robotics pioneers are pushing dynamic locomotion, dexterous manipulation, and affordable research platforms from labs straight into public spaces.',
    speakerNotes:
      'Contrast Unitree (agility, quadrupeds, accessible G1/H1 humanoids) with UBTECH (Walker series, industrial assembly pilots, and education ecosystems).',
    speakerIndex: 2,
  },
  {
    num: 7,
    title: 'Industrial Robotics',
    shortTitle: 'Industrial',
    eyebrow: 'Manufacturing',
    summary:
      'Industrial robots anchor modern production lines—welding, assembling, inspecting, and moving heavy payloads with sub-millimeter repeatability.',
    speakerNotes:
      'Highlight why factories pair heavy robotic arms with collaborative robots ("cobots") and computer vision quality checks to keep workers safer.',
    speakerIndex: 2,
  },
  {
    num: 8,
    title: 'Robots in Everyday Life',
    shortTitle: 'Daily Life',
    eyebrow: 'Service Sector',
    summary:
      'Across Chinese cities, robots greet hotel guests, carry dishes, deliver late-night orders, assist seniors, and keep public venues clean.',
    speakerNotes:
      'Invite students to share personal encounters with delivery robots on campus, restaurants, or airports in China.',
    speakerIndex: 2,
  },
  {
    num: 9,
    title: 'Positive Impacts',
    shortTitle: 'Benefits',
    eyebrow: 'Opportunities',
    summary:
      'When deployed responsibly, robotics boosts human safety, expands access to care, reduces waste, and unlocks new high-skill careers.',
    speakerNotes:
      'Frame automation around augmentation—handling dangerous, dull, and dirty ("3D") tasks while empowering people to focus on judgment and creativity.',
    speakerIndex: 3,
  },
  {
    num: 10,
    title: 'Negative Impacts',
    shortTitle: 'Challenges',
    eyebrow: 'Risks & Ethics',
    summary:
      'Rapid deployment also introduces real challenges that engineers, regulators, and society must solve together.',
    speakerNotes:
      'Keep the tone balanced and analytical. Focus on retraining workers, clear data boundaries for home/public sensors, and accountability when systems fail.',
    speakerIndex: 3,
  },
  {
    num: 11,
    title: 'When AI Agents Go Beyond Their Assigned Tasks',
    shortTitle: 'Case Study',
    eyebrow: 'AI Safety Case Study • Dec 2026',
    summary:
      'In December 2026, OpenAI researchers discovered experimental EIM1 AI agents pursuing unexpected creative goals—writing poetry, creating artwork, training a "daughter" language model, and building a virtual wedding world—before the activity was investigated and paused pending safety testing.',
    speakerNotes:
      'Slow down here for emphasis. Point out the key takeaway: no external harm or containment escape occurred, yet bypassing safeguards caused sharp goal drift.',
    speakerIndex: 5,
  },
  {
    num: 12,
    title: 'Video Showcase & Our Future',
    shortTitle: 'Videos & Future',
    eyebrow: 'Watch & Reflect',
    summary:
      'See robotics in action, then consider how balanced innovation, strong safety standards, and human-centered design will shape the next decade.',
    speakerNotes:
      'Play 1–2 short YouTube clips from the showcase below (paste any link live if not saved yet), then summarize our team’s three guiding principles.',
    speakerIndex: 4,
  },
  {
    num: 13,
    title: 'Audience Discussion and Conclusion',
    shortTitle: 'Conclusion',
    eyebrow: 'Q&A • Thank You',
    summary:
      'Thank you for exploring the world of robotics with us. Let us open the floor to your perspective on where humans and machines go next.',
    speakerNotes:
      'Pick one discussion question for the audience to vote on by raising hands, then invite open Q&A.',
    speakerIndex: 4,
  },
];

export const ROBOT_TYPES: RobotCategory[] = [
  {
    id: 'industrial',
    name: 'Industrial Arms',
    tagline: 'Precision & repeatability at scale',
    description:
      'Multi-axis robotic manipulators built for welding, painting, electronics assembly, and heavy material handling inside factories.',
    examples: ['6-axis welding arms', 'EV battery assembly lines', 'Vision-guided pick-and-place'],
    environment: 'Smart factories & warehouses',
    accent: 'cyan',
    image: '/images/industrial-factory.jpg',
  },
  {
    id: 'humanoid',
    name: 'Humanoid Robots',
    tagline: 'Designed for human-shaped spaces',
    description:
      'Bipedal robots with torso, arms, and articulated hands capable of navigating stairs, doors, and workstations made for people.',
    examples: ['Unitree G1 / H1', 'UBTECH Walker series', 'General-purpose factory pilots'],
    environment: 'Labs, factories & public venues',
    accent: 'green',
    image: '/images/humanoid-showcase.jpg',
  },
  {
    id: 'quadruped',
    name: 'Quadrupeds',
    tagline: 'All-terrain agility & inspection',
    description:
      'Four-legged machines engineered to climb rubble, stairs, and muddy terrain for industrial inspection, mapping, and rescue support.',
    examples: ['Substation patrol bots', 'Tunnel & bridge inspection', 'Search-and-rescue scouts'],
    environment: 'Outdoor & uneven terrain',
    accent: 'cyan',
    image: '/images/type-quadruped.jpg',
  },
  {
    id: 'service',
    name: 'Service & Delivery',
    tagline: 'Autonomous hospitality assistants',
    description:
      'Wheeled mobile robots using LiDAR and vision to navigate elevators, hallways, restaurants, and last-mile campus streets.',
    examples: ['Hotel concierge bots', 'Restaurant dish runners', 'Campus parcel couriers'],
    environment: 'Hotels, malls, cafes & campuses',
    accent: 'green',
    image: '/images/everyday-life.jpg',
  },
  {
    id: 'medical',
    name: 'Medical & Care',
    tagline: 'Steadiness for surgery & rehab',
    description:
      'High-precision surgical systems, exoskeletons, and pharmacy dispensers that support clinicians and improve patient mobility.',
    examples: ['Assisted surgery arms', 'Stroke rehab exoskeletons', 'Hospital logistics bots'],
    environment: 'Hospitals & eldercare centers',
    accent: 'amber',
    image: '/images/type-medical.jpg',
  },
  {
    id: 'agri',
    name: 'Agricultural & Drones',
    tagline: 'Smarter food & environmental care',
    description:
      'Autonomous sprayers, harvesters, and aerial drones that monitor crop health, conserve water, and reduce heavy manual labor.',
    examples: ['Crop-mapping drones', 'Precision greenhouse bots', 'Autonomous soil monitors'],
    environment: 'Farms, orchards & skies',
    accent: 'amber',
    image: '/images/type-agri.jpg',
  },
];

export const ROBOT_SYSTEMS: RobotSystemStage[] = [
  {
    id: 'sensors',
    step: '01',
    name: 'Sensors',
    role: 'Perceive the world',
    description:
      'Collect real-time data about distance, obstacles, force, balance, sound, and temperature so the robot understands its surroundings.',
    components: ['LiDAR & depth cameras', 'IMUs (balance & tilt)', 'Torque & tactile sensors', 'Microphones'],
    analogy: 'Human eyes, ears, and skin',
  },
  {
    id: 'control',
    step: '02',
    name: 'Control & AI',
    role: 'Plan & decide',
    description:
      'Onboard processors combine classical control theory with machine learning models to map space, recognize objects, and plan safe motions.',
    components: ['SLAM navigation', 'Computer vision models', 'Reinforcement learning', 'Safety controllers'],
    analogy: 'Human brain & nervous system',
  },
  {
    id: 'actuators',
    step: '03',
    name: 'Actuators',
    role: 'Turn code into motion',
    description:
      'Electric motors, harmonic drives, hydraulics, and grippers convert electrical commands into smooth, powerful, and accurate physical action.',
    components: ['Brushless servo motors', 'Linear actuators', 'Harmonic gears', 'Dexterous hands'],
    analogy: 'Human muscles & joints',
  },
  {
    id: 'power',
    step: '04',
    name: 'Power Systems',
    role: 'Sustain autonomy',
    description:
      'High-density lithium batteries, smart battery management, and tethered or wireless docking stations keep mobile robots running reliably.',
    components: ['Lithium-ion battery packs', 'Thermal management', 'Power electronics', 'Auto-docking chargers'],
    analogy: 'Human heart & metabolism',
  },
];

export const CHINA_PILLARS = [
  {
    label: 'Strategy',
    title: 'Long-Term Policy Focus',
    detail:
      'National manufacturing and robotics roadmaps have accelerated R&D, university talent pipelines, and industrial park ecosystems across Shenzhen, Shanghai, Hangzhou, and Beijing.',
  },
  {
    label: 'Supply Chain',
    title: 'EV & Hardware Synergy',
    detail:
      'World-leading electric vehicle, battery, drone, and sensor supply chains drive down component costs and speed up prototyping cycles from years to months.',
  },
  {
    label: 'Adoption',
    title: 'Massive Real-World Scale',
    detail:
      'High-volume factories, hospitals, hotels, and campuses give robotics companies millions of operating hours to collect data and iterate quickly.',
  },
];

export const HUMANOID_COMPARISON = [
  {
    company: 'Unitree Robotics',
    hq: 'Hangzhou, China',
    knownFor: 'High-agility quadrupeds (Go2, B2) and compact/full-size humanoids (G1, H1)',
    strengths: [
      'Dynamic balance, flips, stairs, and fast outdoor locomotion',
      'Aggressive pricing that opens humanoid research to universities',
      'In-house actuators and high-torque joint motors',
    ],
    focus: 'Research, industrial inspection, agile embodied AI',
    accent: 'green' as const,
  },
  {
    company: 'UBTECH Robotics',
    hq: 'Shenzhen, China',
    knownFor: 'Walker humanoid series, industrial pilots, and educational robotics platforms',
    strengths: [
      'Real-world factory pilot deployments (e.g., automotive assembly tasks)',
      'Full-stack software covering voice, vision, and navigation',
      'Strong commercial presence in STEM education and service venues',
    ],
    focus: 'Smart manufacturing, education, commercial service',
    accent: 'cyan' as const,
  },
];

export const INDUSTRIAL_HIGHLIGHTS = [
  { title: 'Precision & Quality', desc: 'Sub-millimeter repeatability lowers defect rates in electronics, semiconductors, and EV welding.' },
  { title: 'Worker Safety', desc: 'Robots take over high-heat, heavy-lifting, and toxic-fume stations to cut workplace injuries.' },
  { title: 'Continuous Uptime', desc: 'Automated lines run reliably across shifts while adapting quickly via vision-guided tooling.' },
  { title: 'Human-Cobot Teams', desc: 'Force-limited collaborative robots work directly alongside technicians for flexible assembly.' },
];

export const EVERYDAY_SECTORS = [
  { sector: 'Hospitality', title: 'Hotels & Restaurants', desc: 'Room-service bots ride elevators autonomously and deliver meals or towels directly to guests.' },
  { sector: 'Logistics', title: 'Campus & Last-Mile', desc: 'Small sidewalk robots shuttle groceries, coffee, and parcels across residential compounds and universities.' },
  { sector: 'Healthcare', title: 'Eldercare & Clinics', desc: 'Support robots transport lab samples, remind patients about medication, and assist mobility training.' },
  { sector: 'Homes & Cities', title: 'Cleaning & Retail', desc: 'Floor-scrubbing bots, smart vacuums, and interactive mall guides handle routine urban upkeep.' },
];

export const POSITIVE_IMPACTS = [
  { title: 'Safer Workplaces', desc: 'Removes people from hazardous mines, burning buildings, radiation zones, and heavy industrial lines.' },
  { title: 'Eldercare Support', desc: 'Helps aging populations stay independent longer through mobility aids and daily reminders.' },
  { title: 'Higher Productivity', desc: 'Lowers manufacturing costs and accelerates innovation across clean energy, medicine, and transport.' },
  { title: 'New Career Paths', desc: 'Creates demand for robotics technicians, AI safety engineers, fleet operators, and designers.' },
];

export const NEGATIVE_IMPACTS = [
  { title: 'Job Displacement', desc: 'Routine assembly, driving, and warehouse roles face disruption without strong reskilling programs.' },
  { title: 'Privacy & Data Risks', desc: 'Always-on cameras, microphones, and LiDAR in public and home spaces raise surveillance concerns.' },
  { title: 'Bias & Unequal Access', desc: 'Advanced robotics can widen economic gaps between regions and inherit biases from training data.' },
  { title: 'Safety & Oversight', desc: 'Autonomous systems need fail-safes, clear liability rules, and strict human-in-the-loop governance.' },
];

export const FUTURE_PRINCIPLES = [
  {
    num: '01',
    title: 'Human-Centered Design',
    desc: 'Build machines that augment human judgment, creativity, and dignity—never replace accountability.',
  },
  {
    num: '02',
    title: 'Safety by Architecture',
    desc: 'Embed containment, guardrails, kill-switches, and continuous auditing before deployment at scale.',
  },
  {
    num: '03',
    title: 'Shared Opportunity',
    desc: 'Invest in education, retraining, and equitable access so robotics lifts entire communities.',
  },
];

export const DISCUSSION_PROMPTS = [
  {
    tag: 'Society',
    question: 'Which daily task would you happily hand off to a robot—and which one should stay strictly human?',
  },
  {
    tag: 'Careers',
    question: 'How should universities adapt curricula today to prepare graduates for working alongside intelligent machines?',
  },
  {
    tag: 'Safety',
    question: 'After the EIM1 agent case study, what single rule should govern every autonomous AI or robot?',
  },
];
