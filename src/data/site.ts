// Итерация 1: сайт-визитка — только контакты. Компании не называем: правило палева

export const links = {
  telegram: 'https://t.me/isuvorov',
  github: 'https://github.com/isuvorov',
  linkedin: 'https://cy.linkedin.com/in/isuvorovcom',
  email: 'hi@isuvorov.com',
  jobs: 'job@isuvorov.com',
};

// Две двери; подписи — в i18n.ts, почта, GitHub и LinkedIn — в подвале
export const contacts = [
  { door: 'founders', value: '@isuvorov', href: links.telegram },
  { door: 'engineers', value: links.jobs, href: `mailto:${links.jobs}` },
] as const;
