// Итерация 1: сайт-визитка — только контакты. Компании не называем: правило палева

export const links = {
  telegram: 'https://t.me/isuvorov',
  github: 'https://github.com/isuvorov',
  linkedin: 'https://cy.linkedin.com/in/isuvorovcom',
  email: 'hi@isuvorov.com',
  jobs: 'job@isuvorov.com',
};

// Два адресата блока контактов — две половины слогана, оба ведут в Telegram; тексты — в i18n.ts.
// Почта, GitHub и LinkedIn — в подвале
export const contacts = [
  { door: 'founders', value: '@isuvorov', href: links.telegram, external: true },
  { door: 'builders', value: '@isuvorov', href: links.telegram, external: true },
] as const;
