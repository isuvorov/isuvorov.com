// Копия из коммита e7cf2be (полная версия сайта до итерации 1) — только для Storybook (Legacy/*)
// Тексты сайта — финал v4 из docs/site-copy.md. Компании не называем: правило палева

export const links = {
  telegram: 'https://t.me/isuvorov',
  github: 'https://github.com/isuvorov',
  linkedin: 'https://cy.linkedin.com/in/isuvorovcom',
  email: 'hi@isuvorov.com',
  jobs: 'job@isuvorov.com',
};

export const projects = [
  {
    title: 'LSK.js',
    text: 'A Node.js and React framework used in production for years. Its 168-package monorepo gets 3.0M npm downloads a year.',
    href: 'https://github.com/lskjs/lskjs',
  },
  {
    title: 'awesome-things',
    text: 'Things 3 as an MCP server, CLI and HTTP API. My agents use it to manage my real task list every day.',
    href: 'https://github.com/isuvorov/awesome-things',
  },
  {
    title: 'claude-skills',
    text: 'My engineering standards packaged as installable Claude Code skills.',
    href: 'https://github.com/isuvorov/claude-skills',
  },
];

export const timeline = [
  { year: '2008', title: 'Competitive programming', text: 'ACM ICPC university team, until 2011.' },
  { year: '2009', title: 'First paid code', text: 'Freelance PHP and web development.' },
  { year: '2012', title: 'First team lead role', text: 'Led a development team for the first time.' },
  { year: '2016', title: 'LSK.js', text: 'Started the open-source framework.' },
  { year: '2017', title: 'Product engineering', text: 'Joined a product company as a developer; team lead in 2018.' },
  { year: '2020', title: 'CTO', text: 'Built and led its engineering function.' },
  { year: 'Now', title: 'The next company', text: 'Choosing the problem and niche. The company will run largely on AI agents.' },
];

export const principles = [
  {
    title: 'Standards should execute.',
    text: 'If a rule matters, it should be part of the workflow — not a wiki page.',
  },
  {
    title: 'Agents belong in the workflow.',
    text: 'My tasks, notes and engineering standards run through agents I use every day — not demos.',
  },
];

export const offers = [
  {
    icon: 'presentation',
    title: 'Business → AI agents',
    text: 'I review the operation, its systems and the decisions it depends on. You get a straight recommendation on what should move to agents and the architecture it needs.',
  },
  {
    icon: 'board',
    title: 'AI agents → business',
    text: 'I work outward from the agent capability: the problem it solves, the product around it, the architecture and the operating model.',
  },
  {
    icon: 'cap',
    title: 'Technical partnership',
    text: 'Start with a focused review. Continue with part-time consulting or advisory. For an unusually ambitious company, I’m open to equity or co-founding.',
  },
] as const;

export const faq = [
  { q: 'Are you available for a salaried role?', a: 'No.' },
  {
    q: 'Can you build my app?',
    a: 'I’m not an agency. If the question is how agents change the architecture or operation, that may be a fit.',
  },
  {
    q: 'Are you hiring?',
    a: 'Not yet. Senior TypeScript/Node generalists who want ownership: send what you’ve built to job@isuvorov.com.',
  },
];
