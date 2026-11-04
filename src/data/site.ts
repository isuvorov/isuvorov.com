// Итерация 1: сайт-визитка — только контакты. Компании не называем: правило палева

export const links = {
  telegram: 'https://t.me/isuvorov',
  github: 'https://github.com/isuvorov',
  linkedin: 'https://cy.linkedin.com/in/isuvorovcom',
  email: 'hi@isuvorov.com',
  jobs: 'job@isuvorov.com',
};

// Две двери; почта, GitHub и LinkedIn — в подвале
export const contacts = [
  { label: 'Founders · Telegram', value: '@isuvorov', href: links.telegram },
  { label: 'Engineers · I’m not hiring yet — send what you’ve built', value: links.jobs, href: `mailto:${links.jobs}` },
];
