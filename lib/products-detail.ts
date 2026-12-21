export interface ProductDetailData {
  slug: string;
  tag: string;
  sectionTag: string;
  title: string;
  operationalTitle: string;
  heroDesc: string;
  ogDesc: string;
  highlightLeft: { title: string; text: string };
  highlightsRight: { title: string; text: string }[];
  operationalIntro: string;
  capabilities: string[];
  properties: { title: string; desc: string }[];
  img: string;
  video?: string;
  poster?: string;
  /** Heading of the card grid; defaults to "Available Expertise". */
  propertiesHeading?: [string, string];
  /** Button under the hero text, e.g. "Request a Demo". */
  primaryCta?: { label: string; href: string };
}

export const PRODUCT_DETAILS: ProductDetailData[] = [
  {
    slug: 'edge-ai',
    tag: 'AI',
    sectionTag: 'INTELLIGENCE SYSTEMS',
    title: 'Edge AI',
    operationalTitle: 'Machine Learning Engineering',
    heroDesc: 'On-device artificial intelligence infrastructure delivering real-time inference, model orchestration and analytics at the edge for industrial and enterprise environments.',
    ogDesc: 'Advanced artificial intelligence solutions for edge computing environments.',
    highlightLeft: { title: 'Real-Time Inference', text: 'Built for low-latency decision making directly on devices, without reliance on central cloud round-trips.' },
    highlightsRight: [
      { title: 'Model Orchestration', text: 'Deploy, version and monitor models across distributed edge fleets.' },
      { title: 'Industrial Ready', text: 'Designed for factories, robotics and field equipment in constrained environments.' },
    ],
    operationalIntro: 'Helping organizations in scaling specialized AI teams, our senior engineers assist in executing custom neural topologies, multi-agent frameworks, and production inference.',
    capabilities: ['Model Training', 'Inference Acceleration', 'Predictive Modeling', 'Foundational Model Tuning', 'Mutli-Agent Workflow Orchestration', 'Autonomous Agent Orchestration'],
    properties: [
      { title: 'Senior Machine Learning Engineer', desc: 'Expertise in architecting distributed training clusters, optimizing parameter throughput, and scaling low-latency inference.' },
      { title: 'Machine Learning Engineer', desc: 'Proven engineers skilled in building feature pipelines, containerizing models, and ensuring reliable operational deployment.' },
      { title: 'Senior Deep Learning Engineer', desc: 'Specialists in parallelized multi-GPU model workloads, dense neural networks and accelerated edge deployment.' },
      { title: 'Data Scientist', desc: 'Experts discovering latent variables, executing multi-variate statistical modeling, and driving predictive intelligence.' },
      { title: 'Agentic AI Engineer', desc: 'Experts at orchestrating autonomous agentic workflows, integrating tool-calling protocols, and managing multi-agent environments.' },
      { title: 'Head of AI', desc: 'Executives empowering teams to deploy foundational models, integrate multi-agent intelligence frameworks, and execute long-range research roadmaps.' },
    ],
    img: '/104.png',
  },
  {
    slug: 'firmware-engineering',
    tag: 'Firmware',
    sectionTag: 'Embedded',
    title: 'Firmware Engineering',
    operationalTitle: 'Firmware Engineering',
    heroDesc: 'End-to-end firmware development for embedded systems and IoT devices — from board support and RTOS integration to secure over-the-air update infrastructure.',
    ogDesc: 'Custom firmware development for embedded systems and IoT devices.',
    highlightLeft: { title: 'Board-Level Expertise', text: 'From bring-up to production: BSPs, drivers and RTOS integration across ARM, RISC-V and DSP targets.' },
    highlightsRight: [
      { title: 'Secure OTA Updates', text: 'Signed, delta-update pipelines keep deployed fleets current and protected.' },
      { title: 'Safety & Compliance', text: 'Development workflows aligned with IEC 61508 and ISO 26262 practices.' },
    ],
    operationalIntro: 'Built for hardware teams that need reliable, maintainable and secure firmware across long product lifecycles.',
    capabilities: ['BSP & driver development', 'RTOS integration', 'Secure boot chains', 'OTA update infrastructure', 'Power optimisation', 'Hardware-in-loop testing'],
    properties: [
      { title: 'Reliable Foundations', desc: 'Deterministic, well-tested firmware built for years of continuous field operation.' },
      { title: 'Secure by Design', desc: 'Secure boot, encrypted storage and hardened update channels from day one.' },
      { title: 'Field Updatable', desc: 'Delta OTA pipelines keep deployed devices current without physical access.' },
      { title: 'Power Efficient', desc: 'Optimised sleep, scheduling and radio usage extend battery-powered life.' },
      { title: 'Verified Quality', desc: 'Hardware-in-the-loop and unit test coverage across every supported board.' },
      { title: 'Long-Term Support', desc: 'Maintained BSPs and dependency chains across the full product lifecycle.' },
    ],
    img: '/102.png',
  },
  {
    slug: 'software-engineering',
    tag: 'Software',
    sectionTag: ' Systems & Infrastructure',
    title: 'Software Engineering',
    operationalTitle: 'Software Engineering',
    heroDesc: 'Custom software engineering for web, cloud and enterprise platforms — delivered by senior teams embedded directly in your workflows and tooling.',
    ogDesc: 'Custom software development for a wide range of applications and use cases.',
    highlightLeft: { title: 'Senior Delivery Teams', text: 'Experienced engineers integrate directly with your product organisation and cadence.' },
    highlightsRight: [
      { title: 'Cloud-Native Builds', text: 'Scalable architectures on modern cloud and Kubernetes infrastructure.' },
      { title: 'Quality First', text: 'CI/CD, automated testing and code review baked into every engagement.' },
    ],
    operationalIntro: 'Helping organizations scale with our elite engineers skilled in low-latency backends,modern design systems, and resilient cloud architectures.',
    capabilities: ['SYSTEMS ARCHITECTS', 'FRONTEND SPECIALISTS', 'BACKEND ENGINEERS', 'DEVOPS EXPERTS', 'DATABASE LEADS', 'SOFTWARE DIRECTORS'],
    properties: [
      { title: 'Senior Software Engineer', desc: 'Infrastructure architects capable of designing distributed systems, optimizing dev bottlenecks, and maintaining execution latency.' },
      { title: 'Software Engineer', desc: 'Dependable builders skilled in writing maintainable code, implementing robust API endpoints, and executing reliable unit tests.' },
      { title: 'Frontend Engineer', desc: 'Interface specialists specialized in building responsive web applications, optimizing DOM rendering cycles, and managing complex architectures.' },
      { title: 'Backend Engineer', desc: 'Core systems developers adept at managing databases, schema migrations, RESTful services, and constructing resilient infrastructure.' },
      { title: 'DevOps Engineer', desc: 'Automation experts skilled in orchestrating CI/CD pipelines, managing cluster health, and maintaining infrastructure configurations.' },
      { title: 'Head of Software Engineering', desc: 'Experts in establishing technical execution standards, streamline architectural velocity, and govern cross-functional engineering teams' },
    ],
    img: '/105.png',
  },
  {
    slug: 'robotics-engineering',
    tag: 'Robotics',
    sectionTag: 'INTELLIGENCE SYSTEMS',
    title: 'Robotics Engineering',
    operationalTitle: 'Machine Learning Engineering',
    heroDesc: 'Advanced robotics solutions for industrial and commercial automation — perception, control and fleet software that brings machines into coordinated operation.',
    ogDesc: 'Advanced robotics solutions for industrial and commercial applications.',
    highlightLeft: { title: 'Perception & Control', text: 'Vision, sensor fusion and real-time control stacks for precise autonomous operation.' },
    highlightsRight: [
      { title: 'Fleet Coordination', text: 'Orchestrate mixed robot fleets with centralised mission management.' },
      { title: 'Safety Systems', text: 'Functional safety design for human-robot collaboration environments.' },
    ],
    operationalIntro: 'Helping organizations via delivering elite engineers skilled in low-latency backends,modern design systems, and resilient cloud architectures.',
    capabilities: ['SYSTEMS ARCHITECTS', ' FRONTEND SPECIALISTS', 'BACKEND ENGINEERS', 'DEVOPS EXPERTS', 'DATABASE LEADS', 'SOFTWARE DIRECTORS'],
    properties: [
      { title: 'MES INTEGRATION ENGINEERS', desc: 'Industrial strategists adept at bridging SCADA telemetry, optimizingshop-floor execution, and streamlining enterprise data flows' },
      { title: 'ROBOTICS CONTROL ENGINEERS', desc: 'Specialists skilled in modeling non-linear plants, tuning servo loops, and real-time stability boundaries.' },
      { title: 'COMPUTER VISION ENGINEERS', desc: 'Computer vision experts building real-time environment mapping, spatial awareness, and autonomous tracking systems.' },
      { title: 'FIRMWARE ENGINEERS', desc: 'Embedded systems specialists engineering low-level hardware interfaces, device drivers, and real-time execution environments.' },
      { title: 'SOFTWARE ENGINEERS', desc: 'Dependable builders skilled in writing maintainable code, implementing robust API endpoints, and executing reliable unit tests.' },
      { title: 'HEADS OF ROBOTICS & AUTOMATION', desc: 'Executive directors governing hardware safety, industrial compliance, and cross-disciplinary deployment teams.' },
    ],
    img: '/103.png',
  },
  {
    slug: 'industrial-system-engineering',
    tag: 'Industrial',
    sectionTag: 'Systems',
    title: 'Industrial System Engineering',
    operationalTitle: 'Industrial System Engineering',
    heroDesc: 'Comprehensive engineering for industrial systems — SCADA integration, digital twins and predictive maintenance pipelines that connect OT with modern data platforms.',
    ogDesc: 'Comprehensive engineering solutions for industrial systems and processes.',
    highlightLeft: { title: 'OT/IT Convergence', text: 'Bridge operational technology with enterprise systems securely and reliably.' },
    highlightsRight: [
      { title: 'Predictive Maintenance', text: 'Sensor-driven analytics that forecast failures before they stop production.' },
      { title: 'Digital Twins', text: 'Live virtual models of plants, lines and assets for simulation and optimisation.' },
    ],
    operationalIntro: 'Built for plants and utilities that need operational technology connected, monitored and optimised without disrupting production.',
    capabilities: ['SCADA & PLC integration', 'Digital twin modelling', 'Predictive analytics', 'Industrial IoT gateways', 'Energy monitoring', 'Compliance reporting'],
    properties: [
      { title: 'OT/IT Bridge', desc: 'Secure connectivity between operational technology and enterprise platforms.' },
      { title: 'Live Visibility', desc: 'Real-time dashboards across lines, plants and utility systems.' },
      { title: 'Predictive Insight', desc: 'Sensor analytics forecast failures before they stop production.' },
      { title: 'Digital Twins', desc: 'Virtual models simulate and optimise assets without touching operation.' },
      { title: 'Energy Aware', desc: 'Continuous monitoring reveals consumption and savings opportunities.' },
      { title: 'Compliance Ready', desc: 'Automated reporting aligned with industrial regulation and audit needs.' },
    ],
    img: '/101.png',
  },
  {
    slug: 'artifex-research',
    tag: 'Research',
    sectionTag: 'RESEARCH INTELLIGENCE',
    title: 'Artifex Research',
    operationalTitle: 'Intelligence for Research & Development',
    heroDesc: 'An enterprise AI platform that connects research teams with internal knowledge and external intelligence to accelerate research, discovery and innovation.',
    ogDesc: 'AI-powered research intelligence connecting enterprise knowledge, external intelligence and R&D workflows.',
    highlightLeft: { title: 'Enterprise Research Intelligence', text: 'AI for Research & Development.' },
    highlightsRight: [
      { title: 'Internal & External Intelligence', text: 'Connects enterprise knowledge with external sources in one research view.' },
      { title: 'Multi-Agent Research', text: 'Specialised AI agents investigate, analyse and validate findings together.' },
    ],
    operationalIntro: 'A network of specialised AI agents that continuously monitors, connects and analyses information across enterprise systems and external sources, supporting researchers throughout the R&D lifecycle.',
    capabilities: ['Internal & External Intelligence', 'Continuous Research Monitoring', 'Multi-Agent Research', 'Opportunity Discovery', 'Technical Feasibility Analysis', 'Research Collaboration'],
    properties: [
      { title: 'Enterprise Knowledge', desc: 'Connect internal documents, databases, communications and historical research.' },
      { title: 'External Intelligence', desc: 'Monitor scientific literature, patents, competitors, regulatory developments and emerging technologies.' },
      { title: 'Research Agent Swarm', desc: 'Coordinate specialised AI agents to investigate, analyse and validate research findings.' },
      { title: 'Opportunity Discovery', desc: 'Identify emerging opportunities, research gaps and connections across disciplines.' },
      { title: 'Research Workflows', desc: 'Manage research projects, evidence, collaboration and decision-making across the R&D lifecycle.' },
      { title: 'Enterprise Governance', desc: 'Support controlled data access, research traceability and organisational data protection.' },
    ],
    img: '/artifex-research.png',
    propertiesHeading: ['Platform', 'Capabilities'],
    primaryCta: { label: 'Request a Demo', href: '/contact' },
  },
];

export function getProductDetail(slug: string) {
  return PRODUCT_DETAILS.find((p) => p.slug === slug);
}