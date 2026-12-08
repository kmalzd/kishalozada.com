// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file and the site updates.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Kisha Lozada',
  handle: 'kisha',
  title: 'Software Engineer',
  location: 'Bronx, NY',
  // One short line under your title in the left panel.
  tagline: 'I turn complex ideas into simple web experiences.',
  summary:
    'Software engineer with 5+ years building and improving web applications, from early-stage startups to platforms serving 150K+ daily users. I work across frontend development, API integration, and testing to turn ideas into reliable, intuitive products. I enjoy simplifying complex problems, collaborating across teams, and helping other engineers grow.',
  // Email is split so it is assembled in the browser (light anti-scraping).
  emailUser: 'kmalozada',
  emailDomain: 'gmail.com',
  links: {
    github: 'https://github.com/kmalzd',
    linkedin: 'https://www.linkedin.com/in/kishalozada',
    resume: '/resume.pdf',
  },
  // Shown in the About tab as "currently → …".
  currently: 'Open to Work',
  openTo: 'Open to Frontend / Software Engineer roles — remote, hybrid or NYC',
};

export type Role = {
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  summary: string;
  bullets: string[];
  tech: string[];
};

export const experience: Role[] = [
  {
    title: 'Software Engineer',
    company: 'Red Ventures',
    location: 'Remote',
    start: 'Mar 2023',
    end: 'Dec 2026',
    summary:
      'Building and modernizing high-traffic consumer web apps serving 150K+ daily users — reusable UI components, API workflows, state management and responsive customer experiences.',
    bullets: [
      'Built reusable React components from Figma designs with 98% design fidelity, cutting UI revision cycles by 30% and standardizing customer-facing UI patterns.',
      'Architected and modernized a complex customer-facing platform with Next.js, SSR, React Query and Redux, integrating API workflows including identity verification.',
      'Spearheaded the migration of a legacy frontend to Vue 3 and Vite, reducing page load times by 40%.',
      'Developed and optimized responsive interfaces with Vue.js, JavaScript, HTML5, Sass and Vite, improving performance, accessibility and code quality.',
    ],
    tech: ['TypeScript', 'React', 'Next.js', 'Vue.js', 'TanStack Query', 'Redux', 'SSR', 'Vite', 'GitHub Actions', 'AWS'],
  },
  {
    title: 'Associate Software Engineer',
    company: 'Red Ventures',
    location: 'Remote',
    start: 'Jan 2022',
    end: 'Mar 2023',
    summary:
      'Shared UI components, authentication, automated testing and engineering quality across customer-facing applications.',
    bullets: [
      'Built reusable Vue.js components documented in Storybook, improving UI consistency and reliability with Jest and Vitest.',
      'Mentored a junior engineer through code reviews and 1:1 coaching, supporting independent delivery of production features.',
      'Integrated Auth0 authentication into a Vue.js SPA inside a WordPress environment, strengthening security and simplifying access.',
      'Partnered with product and design on A/B tests, using experiment insights to increase click-through rates by 20%.',
    ],
    tech: ['Vue.js', 'JavaScript', 'Storybook', 'Jest', 'Vitest', 'Auth0', 'WordPress', 'A/B Testing'],
  },
  {
    title: 'Junior Software Engineer',
    company: 'Unthread',
    location: 'New York, NY',
    start: 'Jun 2021',
    end: 'Sep 2021',
    summary:
      'Shipped integrations and product features at an early-stage startup under tight deadlines and shifting priorities.',
    bullets: [
      'Developed a Slack integration letting authorized users post events directly within Slack, streamlining communication workflows.',
      'Contributed to end-to-end feature delivery, adapting quickly to changing requirements and technical constraints.',
    ],
    tech: ['JavaScript', 'REST APIs', 'Slack Integrations', 'Git'],
  },
  {
    title: 'Full Stack Developer',
    company: 'Trellis Web Development, Inc.',
    location: 'New York, NY',
    start: 'Nov 2020',
    end: 'May 2021',
    summary: 'Developed web and mobile product features while integrating with existing systems.',
    bullets: [
      'Contributed to web applications built with Angular and Next.js, integrating new functionality with existing systems.',
      'Developed new features in a Flutter mobile app, improving usability and performance.',
    ],
    tech: ['Next.js', 'Angular', 'JavaScript', 'Flutter'],
  },
];

// Case studies are not shown on the site right now. Kept here so they're easy
// to bring back (restore CaseStudies.astro + the case-studies page from git).
export type CaseStudy = {
  slug: string;
  title: string;
  company: string;
  metric: { value: string; label: string };
  blurb: string;
  problem: string;
  approach: string[];
  impact: string[];
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'vue3-vite-migration',
    title: 'Legacy frontend → Vue 3 + Vite',
    company: 'Red Ventures (MYMOVE)',
    metric: { value: '−40%', label: 'page load time' },
    blurb: 'Led the migration of a legacy consumer frontend to Vue 3 and Vite without pausing feature work.',
    problem:
      'A high-traffic consumer frontend was running on an aging build setup and legacy framework version. Pages were slow to load, builds were slow to iterate on, and the codebase was getting harder to maintain and extend.',
    approach: [
      'Planned an incremental migration path to Vue 3 and Vite so the team could keep shipping features alongside the upgrade.',
      'Rebuilt shared pieces as modern, reusable Vue 3 components and moved build tooling to Vite.',
      'Optimized responsive interfaces with Sass and modern JavaScript, with an eye on accessibility and code quality.',
    ],
    impact: [
      'Reduced page load times by 40%.',
      'Faster local dev and build feedback loops with Vite.',
      'A more scalable, maintainable codebase for future work.',
    ],
    stack: ['Vue 3', 'Vite', 'JavaScript', 'Sass', 'HTML5'],
  },
  {
    slug: 'nextjs-platform',
    title: 'Next.js platform with identity verification',
    company: 'Red Ventures (MYMOVE)',
    metric: { value: '150K+', label: 'daily users' },
    blurb: 'Architected a customer-facing Next.js platform with SSR and multi-step API workflows.',
    problem:
      'A complex customer-facing flow needed to handle multi-step API workflows — including identity verification — at scale, while staying fast and maintainable for a growing team.',
    approach: [
      'Architected the platform on Next.js with server-side rendering for fast first loads and SEO.',
      'Used React Query for server state and caching, and Redux for complex client-side flow state.',
      'Integrated API workflows including identity verification into a clear, resilient user journey.',
    ],
    impact: [
      'Serves a consumer audience of 150K+ daily users.',
      'Improved scalability and maintainability of a business-critical flow.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'SSR', 'React Query', 'Redux', 'AWS'],
  },
  {
    slug: 'figma-to-react-components',
    title: 'Figma → React component library',
    company: 'Red Ventures (MYMOVE)',
    metric: { value: '98%', label: 'design fidelity' },
    blurb: 'Turned Figma designs into a reusable React component set that sped up feature delivery.',
    problem:
      'Customer-facing pages were built with inconsistent, one-off UI, leading to repeated design review cycles and slower feature delivery.',
    approach: [
      'Worked directly with design to translate Figma specs into reusable, typed React components.',
      'Standardized customer-facing UI patterns so teams could compose new pages from shared building blocks.',
    ],
    impact: [
      '98% design fidelity against Figma.',
      'UI revision cycles reduced by 30%.',
      'Faster, more consistent feature delivery across teams.',
    ],
    stack: ['React', 'TypeScript', 'Figma', 'CSS/SCSS'],
  },
  {
    slug: 'auth0-and-ab-testing',
    title: 'Auth0 SPA in WordPress + A/B testing',
    company: 'Red Ventures (MYMOVE)',
    metric: { value: '+20%', label: 'click-through rate' },
    blurb: 'Secured a Vue SPA embedded in WordPress with Auth0, and ran experiments that lifted CTR.',
    problem:
      'A Vue.js single-page app living inside a WordPress site needed secure, simple user authentication, and the team wanted data — not opinions — to drive UI decisions.',
    approach: [
      'Integrated Auth0 into the Vue SPA within the WordPress environment.',
      'Built Storybook-documented Vue components covered by Jest and Vitest tests.',
      'Partnered with product and design to run A/B tests and iterate on the winning variants.',
    ],
    impact: [
      'Click-through rates increased by 20%.',
      'Stronger security and simpler user access.',
      'More consistent, reliable UI through shared tested components.',
    ],
    stack: ['Vue.js', 'Auth0', 'WordPress', 'Storybook', 'Jest', 'Vitest'],
  },
];

export const skills: Record<string, string[]> = {
  languages: ['TypeScript', 'JavaScript', 'Java', 'PHP'],
  frontend: ['React', 'Next.js', 'Vue.js', 'HTML5', 'CSS/SCSS', 'TanStack Query', 'Redux', 'Vuex', 'Pinia', 'Vite', 'Webpack'],
  backend: ['Node.js', 'Express', 'REST APIs', 'Auth0', 'MongoDB', 'MySQL', 'AWS'],
  testing: ['Jest', 'Vitest', 'Playwright', 'Storybook'],
  practices: ['Accessibility', 'Performance', 'Responsive Design', 'Code Reviews', 'A/B Testing', 'Agile/Scrum', 'GitHub Actions', 'Figma'],
};

export const education = [
  { school: 'Central Philippine University', detail: 'B.S. Software Engineering', location: 'Iloilo City, Philippines' },
  { school: 'Columbia University', detail: 'Full Stack Web Development Bootcamp', location: 'New York, NY' },
];
