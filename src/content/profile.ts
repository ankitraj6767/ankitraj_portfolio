export const profile = {
  name: 'Ankit Raj',
  role: 'Software Engineer',
  employer: 'Blue Yonder',
  location: 'Hyderabad, India',
  email: 'araj803125@gmail.com',
  github: 'https://github.com/ankitraj6767',
  linkedin: 'https://www.linkedin.com/in/ankit-raj-427510216/',
  university: 'National Institute of Technology, Silchar',
  degree: 'B.Tech in Computer Science and Engineering',
  graduation: '2024',
  cgpa: '8.37 / 10',
  summary:
    'Backend-first software engineer building distributed Java services, reliable APIs, and end-to-end products. My work spans data-heavy workflows, performance, automated testing, and cloud delivery.',
} as const;

export const experience = [
  {
    role: 'Software Engineer',
    dates: 'Jul 2024 – Present',
    start: '2024-07',
    team: 'Multi-Dimensional Analytics Platform',
    intro: 'Build and maintain Java services for enterprise analytics, where a single user action can depend on querying, configuration, and durable interaction state.',
    contributions: [
      {
        title: 'Distributed services',
        detail: 'Built and maintained Java 21, Spring Boot, and MongoDB microservices, delivering 90+ tracked enhancements and defect fixes (résumé-reported).',
      },
      {
        title: 'Analytics APIs',
        detail: 'Designed REST APIs and OpenAPI specifications for pivot and chart workflows, including search, sorting, filtering, context management, and session keep-alive.',
      },
      {
        title: 'Persistent workspaces',
        detail: 'Implemented saved pivot views, expanded state, user-specific preferences, and anchor filters, consolidated views, and computed measures.',
      },
      {
        title: 'Spreadsheet workflows',
        detail: 'Extended Excel import and export with Apache POI to handle metadata, grouping, blank-cell updates, and high-volume data.',
      },
      {
        title: 'Reliability and delivery',
        detail: 'Improved API latency by 25% (résumé-reported) through payload and cache optimization, and expanded automated regression testing.',
      },
      {
        title: 'Azure and CI/CD',
        detail: 'Supported deployment, configuration, monitoring, and maintenance across development, test, and production, and automated CI/CD workflows.',
      },
    ],
    stack: ['Java 21', 'Spring Boot', 'Spring Data', 'MongoDB', 'OpenAPI', 'Azure', 'Apache POI', 'Kafka', 'Redis', 'Caffeine', 'JUnit 5', 'Mockito', 'WireMock', 'Playwright', 'Postman', 'Gradle', 'GitHub Actions'],
  },
  {
    role: 'Software Development Engineer Intern',
    dates: 'Jan 2024 – Jun 2024',
    start: '2024-01',
    team: 'MDAP Backend Integration',
    intro: 'Worked with experienced engineers to develop enterprise Java services and understand how configuration and integration boundaries affect downstream behaviour.',
    contributions: [
      {
        title: 'Backend services',
        detail: 'Contributed to Java and Spring services using object-oriented design, REST APIs, and automated tests.',
      },
      {
        title: 'Configuration and metadata',
        detail: 'Maintained JSON and YAML logical model configurations to support dynamic metadata orchestration.',
      },
    ],
    stack: ['Java', 'Spring', 'REST', 'JSON', 'YAML', 'JUnit', 'Postman'],
  },
] as const;

export const professionalImpact = [
  { value: '90+', label: 'Tracked enhancements and defect fixes', note: 'Blue Yonder · résumé' },
  { value: '25%', label: 'API latency improvement', note: 'Résumé-reported result; benchmark details not published' },
] as const;

export const skillGroups = [
  {
    title: 'Backend and APIs', context: 'Professional and projects',
    detail: 'Designing service boundaries, REST contracts, and data-heavy business workflows.',
    tools: ['Java', 'Spring Boot', 'REST APIs', 'OpenAPI', 'Gradle', 'Maven', 'Node.js', 'Express'],
    href: '/experience', link: 'Explore professional experience',
  },
  {
    title: 'Data and distributed systems', context: 'Professional and projects',
    detail: 'Working with persistence, asynchronous flows, and caching with correctness in mind.',
    tools: ['Kafka', 'Redis', 'Caffeine', 'MongoDB', 'PostgreSQL', 'SQL', 'Supabase'],
    href: '/architecture', link: 'Explore architecture patterns',
  },
  {
    title: 'Web product interfaces', context: 'Independent projects',
    detail: 'Turning service capabilities into clear workflows and operational interfaces.',
    tools: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'Tailwind CSS'],
    href: '/projects', link: 'Browse projects',
  },
  {
    title: 'Mobile and local-first', context: 'Independent projects',
    detail: 'Building cross-platform experiences and reasoning about local data and sync boundaries.',
    tools: ['Flutter', 'Dart', 'Riverpod', 'Drift', 'Supabase'],
    href: '/projects', link: 'Browse mobile projects',
  },
  {
    title: 'Testing and delivery', context: 'Professional and projects',
    detail: 'Validating behaviour across service, integration, and browser boundaries.',
    tools: ['JUnit 5', 'Mockito', 'WireMock', 'Postman', 'Playwright', 'Azure', 'Docker', 'GitHub Actions'],
    href: '/experience', link: 'See testing and delivery work',
  },
  {
    title: 'Computer science', context: 'Education and practice',
    detail: 'Applying algorithmic reasoning and making trade-offs around complexity, state, and resource use.',
    tools: ['Data structures', 'Algorithms', 'OOP', 'Operating systems', 'DBMS', 'Computer networks'],
    href: '/achievements', link: 'See competitive programming',
  },
] as const;

export const codingProfiles = [
  {
    platform: 'Codeforces',
    distinction: 'Candidate Master',
    evidence: '2067 maximum rating shown on the public profile.',
    href: 'https://codeforces.com/profile/ankitraj803120',
  },
  {
    platform: 'LeetCode',
    distinction: 'Knight',
    evidence: 'Knight badge shown on the public profile.',
    href: 'https://leetcode.com/u/smartwinner/',
  },
] as const;

export const codingTopics = [
  'Graph algorithms', 'Dynamic programming', 'Trees', 'Binary search',
  'Greedy algorithms', 'Sliding window', 'Advanced data structures', 'String algorithms',
] as const;

export const philosophy = [
  { title: 'Start with correctness.', detail: 'Make ownership, state, and failure modes clear before chasing throughput.' },
  { title: 'Make reliability visible.', detail: 'Use tests, explicit recovery paths, and useful feedback so failures can be understood and handled.' },
  { title: 'Scale what you can measure.', detail: 'Choose simpler components first, then add capacity or boundaries where the evidence gives you a reason.' },
  { title: 'Design for the operator, too.', detail: 'A product is more than its screens. It should be straightforward to test, deploy, observe, and maintain.' },
] as const;
