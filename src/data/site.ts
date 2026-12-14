// Итерация 1: сайт-визитка — только контакты. Компании не называем: правило палева

export const links = {
  telegram: 'https://t.me/isuvorov',
  github: 'https://github.com/isuvorov',
  linkedin: 'https://cy.linkedin.com/in/isuvorovcom',
  email: 'hi@isuvorov.com',
  jobs: 'job@isuvorov.com',
};

export const contactLinks = [
  { href: links.github, label: 'GitHub' },
  { href: links.linkedin, label: 'LinkedIn' },
  { href: links.telegram, label: 'Telegram' },
  { href: `mailto:${links.email}`, label: links.email },
];
