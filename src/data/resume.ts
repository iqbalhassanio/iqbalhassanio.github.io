export const profile = {
  name: 'Iqbal Hassan',
  role: 'Software Engineer — Frontend',
  location: 'Islamabad, Pakistan',
  phone: '+92 341 0997654',
  email: 'emiqball111@gmail.com',
  linkedin: 'https://www.linkedin.com/in/iqbalhassan/',
  github: 'https://github.com/iqbalhassanio/',
  whatsapp: 'https://wa.me/923410997654?text=' + encodeURIComponent('Hi Iqbal, I saw your portfolio and would like to connect.'),
  summary:
    'Frontend engineer with 4+ years building scalable, high-performance web applications in React, TypeScript, Next.js and Redux. I own frontend delivery end to end — UI architecture, API integration, real-time maps, data visualization and payment flows — for clients across Saudi Arabia, the UAE, Ukraine and West Africa.',
};

export const stats = [
  { value: 4, suffix: '+', label: 'Years shipping production UI', icon: 'calendar' },
  { value: 13, suffix: '+', label: 'Production platforms delivered', icon: 'layers' },
  { value: 4, suffix: '', label: 'Client regions — KSA, UAE, Ukraine, West Africa', icon: 'globe' },
  { value: 50, suffix: '%', label: 'Faster app via caching & pagination', icon: 'zap' },
];

export const skills = [
  { group: 'Languages', icon: 'code', items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'] },
  { group: 'Frameworks', icon: 'box', items: ['React.js', 'Next.js', 'Redux', 'Redux Toolkit', 'Zustand', 'React Query', 'React Hooks'] },
  { group: 'UI & Styling', icon: 'palette', items: ['Tailwind CSS', 'Bootstrap', 'React-Bootstrap', 'Ant Design', 'Chakra UI', 'Responsive Design'] },
  { group: 'Maps & Data Viz', icon: 'map', items: ['Leaflet.js', 'D3.js', 'Sankey Diagrams', 'Real-time Dashboards'] },
  { group: 'Integrations', icon: 'plug', items: ['REST APIs', 'Stripe Payments', 'Firebase', 'Event Streaming', 'Real-time Updates'] },
  { group: 'Backend & Databases', icon: 'box', items: ['Node.js', 'NestJS', 'MongoDB', 'REST APIs', 'Document Data Modeling'] },
  { group: 'DevOps & Cloud', icon: 'cloud', items: ['AWS', 'Azure', 'Git', 'GitHub', 'Bitbucket', 'GitHub Actions', 'CI/CD', 'Automated Deployments', 'Docker Fundamentals (Learning)'] },
  { group: 'AI-Assisted Development', icon: 'code', items: ['Claude', 'Cursor', 'OpenAI Codex', 'OpenCode', 'Google Antigravity', 'AI-Assisted Coding', 'Refactoring & Testing'] },
  { group: 'Practices', icon: 'check', items: ['Performance Optimization', 'Caching', 'Pagination', 'Code Review', 'Agile'] },
];

export type Project = {
  name: string;
  tagline: string;
  domain: string;
  points: string[];
  link?: string;
  status?: string;
  stack?: string[];
};

export const experience: {
  role: string;
  company: string;
  period: string;
  location: string;
  blurb: string;
  projects: Project[];
}[] = [
  {
    role: 'Frontend Engineer',
    company: 'En Route Technologies',
    period: 'Jan 2024 — Present',
    location: 'Islamabad, Pakistan',
    blurb: 'SIRA-approved provider of GPS tracking, telematics and fleet management solutions across the GCC.',
    projects: [
      {
        name: 'Flotilla FMS',
        tagline: 'Fleet management platform',
        domain: 'Fleet & IoT',
        link: 'https://fms.flotillaiot.com/',
        stack: ['React', 'Dashboards', 'Live tracking'],
        points: [
          'Built frontend features for a telematics platform automating fleet tracking and asset management.',
          'Improved operational visibility with integrated dashboards and live tracking views.',
        ],
      },
      {
        name: 'FleetOS',
        tagline: 'Fintech IoT fleet management',
        domain: 'Fintech',
        stack: ['React', 'Leaflet.js', 'Telemetry'],
        points: [
          'Developed the frontend for an IoT fleet-tracking and fintech platform for a Dubai-based client.',
          'Built real-time vehicle tracking, telemetry dashboards and financial reporting views.',
          'Delivered responsive, reusable UI components for fast feature rollout.',
        ],
      },
      {
        name: 'Sianty WMS',
        tagline: 'Workshop management SaaS',
        domain: 'SaaS',
        stack: ['Multi-step forms', 'Data tables', 'Invoicing'],
        points: [
          'Built the frontend for a SaaS covering the full fintech life cycle of workshops and garages.',
          'Delivered onboarding, customer, vehicle, technician, work order, job card and invoicing modules.',
          'Designed multi-step forms and data-heavy tables for daily workshop operations.',
        ],
      },
      {
        name: 'Vacancies',
        tagline: 'End-to-end recruitment platform',
        domain: 'HR Tech',
        stack: ['Search', 'Filtering', 'Pipelines'],
        points: [
          'Developed a hiring platform covering job postings, company profiles, applications and pipelines.',
          'Built employer and candidate workflows with search, filtering and status tracking.',
        ],
      },
      {
        name: 'RiyadhAir',
        tagline: 'Passenger booking & last-mile delivery',
        domain: 'Aviation',
        stack: ['REST APIs', 'Live maps', 'Role-based UI'],
        points: [
          'Owned the complete frontend of a booking and last-mile delivery system for Riyadh Air staff.',
          'Built booking, trip scheduling, delivery order and tracking modules with role-based dashboards.',
          'Integrated REST APIs and live map views for real-time trip and delivery status.',
        ],
      },
      {
        name: 'Premium Deliveries',
        tagline: 'Delivery management platform',
        domain: 'Logistics',
        status: 'In progress',
        stack: ['Maps', 'Routing', 'Dispatch'],
        points: [
          'Developing a delivery platform with real-time order tracking, driver assignment and routing.',
          'Built a map-based interface for location selection and order entry, improving dispatch efficiency.',
        ],
      },
      {
        name: 'NTSC',
        tagline: 'Multi-modal mobility platform',
        domain: 'Logistics',
        link: 'https://p23.ntsc.app',
        stack: ['Fleet ops', 'Integrations'],
        points: [
          'Developed frontend modules for a platform moving people, goods and services.',
          'Delivered fleet operation screens and integrations across transport modes.',
        ],
      },
    ],
  },
  {
    role: 'Frontend Engineer',
    company: 'K2X Technologies',
    period: 'Jun 2022 — Dec 2023',
    location: 'Peshawar, Pakistan',
    blurb: 'Delivered large-scale web apps in cross-functional teams, focused on performance and code quality.',
    projects: [
      {
        name: 'PMP Ukraine',
        tagline: 'Funds management platform',
        domain: 'Fintech',
        link: 'https://pmp-backend.cloud-squarex.com/',
        stack: ['React', 'Performance'],
        points: [
          'Built and optimized frontend modules for a funds management platform, improving UI performance.',
          'Implemented scalable solutions that contributed to significant platform revenue.',
        ],
      },
      {
        name: 'ECOWAS',
        tagline: 'Energy flow visualization',
        domain: 'Data Viz',
        link: 'https://sankey.ecowas.int/public/',
        stack: ['D3.js', 'Sankey', 'Real-time APIs'],
        points: [
          'Led development of D3.js Sankey visualizations of energy flows across 16 ECOWAS countries.',
          'Integrated real-time data APIs and optimized rendering for large datasets.',
        ],
      },
      {
        name: 'GeniHunt',
        tagline: 'B2B company search',
        domain: 'SaaS',
        link: 'http://genihunt-build.s3-website-eu-west-1.amazonaws.com/',
        stack: ['Stripe', 'Caching', 'Event streaming'],
        points: [
          'Improved application performance by 50% through caching and pagination.',
          'Integrated Stripe payments and event streaming for analytics.',
        ],
      },
      {
        name: 'NTU',
        tagline: 'Project management platform',
        domain: 'SaaS',
        link: 'https://pmp.ntu.eu/',
        stack: ['RBAC', 'Admin'],
        points: [
          'Built secure user administration and role management on the frontend.',
          'Kept strong client relationships through proactive communication and on-time delivery.',
        ],
      },
      {
        name: 'AEDMS',
        tagline: 'Aviation emissions data management',
        domain: 'Aviation',
        link: 'http://54.195.9.195:3000/signin/',
        stack: ['Forms', 'Compliance'],
        points: [
          'Developed a web app to streamline aviation emissions reporting under ICAO CORSIA.',
          'Built intuitive data-entry interfaces aligned with regulatory compliance standards.',
        ],
      },
    ],
  },
];

export const sideProjects = [
  { name: '2K Unity', desc: 'Client web app with user management, real-time chat and live updates.', link: 'https://github.com/iqbalhassanio/2k-unity', label: 'Source' },
  { name: 'Shopping App', desc: 'E-commerce platform with an optimized Stripe checkout.', link: 'https://github.com/iqbalhassanio/shopping-app', label: 'Source' },
  { name: 'Game Hub', desc: 'Game discovery app built with custom hooks, public APIs and Chakra UI.', link: 'https://game-hub-web-app.vercel.app/', label: 'Live' },
];

export const education = {
  degree: 'BS Computer Science',
  // school: 'Islamia College University, Peshawar',
  year: 'Nov 2021',
  coursework: ['Data Structures & Algorithms', 'Database Management Systems', 'Web Engineering'],
};
