// Языки сайта Игоря: английский в корне, остальные под префиксом /ru, /el.
// Переведён первый экран (hero); подписи контактов — английские.
export const langs = ['en', 'ru', 'el'] as const;
export type Lang = (typeof langs)[number];

export const langNames: Record<Lang, string> = { en: 'EN', ru: 'RU', el: 'EL' };

/** Язык по адресу страницы: /ru/… → ru, всё остальное → en */
export function langFromUrl(url: URL): Lang {
  // При сборке в файлы адрес страницы — /ru.html, поэтому расширение отрезаем
  const segment = url.pathname.split('/')[1].replace(/\.html$/, '');
  return (langs as readonly string[]).includes(segment) ? (segment as Lang) : 'en';
}

export const langPrefix = (lang: Lang) => (lang === 'en' ? '' : `/${lang}`);

/** Внутренняя ссылка с префиксом языка: /contact → /ru/contact. Внешние и якорные не трогаем */
export function localize(lang: Lang, href: string): string {
  if (lang === 'en' || !href.startsWith('/') || href.startsWith(`/${lang}/`) || href === `/${lang}`) return href;
  return href === '/' ? `/${lang}` : `/${lang}${href}`;
}

/** Та же страница на другом языке */
export function switchLang(url: URL, to: Lang): string {
  const from = langFromUrl(url);
  const rest = from === 'en' ? url.pathname : url.pathname.slice(from.length + 1) || '/';
  return localize(to, rest.replace(/\.html$/, '').replace(/(^|\/)index$/, '') || '/');
}

// Дверь: кому, вопрос посетителю, что написать, кнопка.
// Два адресата блока контактов = две половины слогана: бизнес → агенты (founders), агенты → бизнес (builders)
type Audience = { label: string; title: string; text: string; cta: string };

type Texts = {
  /** <title> и описание для поисковиков; в RU и EL латинское имя — чтобы находились по «Igor Suvorov» */
  title: string;
  description: string;
  name: string;
  tagline: string;
  lead: [string, string];
  primary: string;
  secondary: string;
  /** intro после hero: заголовок в две строки и строка под ним */
  intro: { title: [string, string]; lead: string };
  /** позиция — одна крупная фраза между hero и контактами */
  position: string;
  /** заголовок блока контактов (в вариантах Cards и List) */
  contactsTitle: string;
  founders: Audience;
  builders: Audience;
};

// Тексты RU и EL вычитаны Codex (лайф-менеджер: projects/personal-brand/files/copy-duet/cycle7-head/)
export const hero: Record<Lang, Texts> = {
  en: {
    title: 'Igor Suvorov — Programmer & Entrepreneur',
    description: 'Igor Suvorov — programmer and entrepreneur. Convert your business into AI agents — and AI agents into business.',
    name: 'Igor Suvorov',
    tagline: 'Programmer & Entrepreneur',
    lead: ['Convert your business into AI agents —', 'and AI agents into business.'],
    primary: 'Message me on Telegram',
    secondary: 'All contacts',
    intro: {
      title: ['Built from zero.', 'Through two acquisitions.'],
      lead: 'As CTO, I owned hiring, processes and technical risk. The technology kept working.',
    },
    position: 'The point isn’t to add AI. It’s to change what the business can run without you.',
    contactsTitle: 'Two doors.',
    founders: {
      label: 'For founders',
      title: 'Moving your business onto AI\u00a0agents?',
      text: 'Tell me on Telegram what your business does and what your team spends most of its time on.',
      cta: 'Write on Telegram',
    },
    builders: {
      label: 'For builders',
      title: 'Got a bot? Let’s turn it into a cash\u00a0machine.',
      text: 'Tell me what your agent does and who already uses it.',
      cta: 'Write on Telegram',
    },
  },
  ru: {
    title: 'Игорь Суворов (Igor Suvorov) — программист-предприниматель',
    description: 'Игорь Суворов — программист-предприниматель. Превращаю бизнес в ИИ-агентов — а ИИ-агентов в бизнесы.',
    name: 'Игорь Суворов',
    tagline: 'Программист-предприниматель',
    lead: ['Превращаю бизнес в ИИ-агентов —', 'а ИИ-агентов в бизнесы.'],
    primary: 'Написать в Telegram',
    secondary: 'Все контакты',
    intro: {
      title: ['Построил с нуля.', 'Провёл через два поглощения.'],
      lead: 'Как CTO я отвечал за найм, процессы и технические риски. Технология продолжала работать.',
    },
    position: 'Смысл не в том, чтобы добавить ИИ. А в том, чтобы всё больше в бизнесе работало без вас.',
    contactsTitle: 'Две двери.',
    founders: {
      label: 'Фаундерам',
      title: 'Переводите бизнес на ИИ\u2011агентов?',
      text: 'Напишите в Telegram, чем занимается ваш бизнес и на что ваша команда тратит больше всего времени.',
      cta: 'Написать в Telegram',
    },
    builders: {
      label: 'Авторам ботов',
      title: 'Давайте сделаем из вашего бота кеш\u2011машину.',
      text: 'Напишите, что умеет ваш агент и кто им уже пользуется.',
      cta: 'Написать в Telegram',
    },
  },
  el: {
    title: 'Ίγκορ Σουβόροφ (Igor Suvorov) — προγραμματιστής και επιχειρηματίας',
    description: 'Ίγκορ Σουβόροφ — προγραμματιστής και επιχειρηματίας. Μετατρέψτε την επιχείρησή σας σε AI agents — και τους AI agents σε επιχείρηση.',
    name: 'Ίγκορ Σουβόροφ',
    tagline: 'Προγραμματιστής & Επιχειρηματίας',
    lead: ['Μετατρέψτε την επιχείρησή σας σε AI agents —', 'και τους AI agents σε επιχείρηση.'],
    primary: 'Μήνυμα στο Telegram',
    secondary: 'Όλες οι επαφές',
    intro: {
      title: ['Το έχτισα από το μηδέν.', 'Πέρασε από δύο εξαγορές.'],
      lead: 'Ως CTO, είχα την ευθύνη για τις προσλήψεις, τις διαδικασίες και το τεχνικό ρίσκο. Η τεχνολογία συνέχισε να λειτουργεί.',
    },
    position: 'Το θέμα δεν είναι να βάλεις AI. Είναι να μπορεί η επιχείρηση να κάνει περισσότερα χωρίς εσένα.',
    contactsTitle: 'Δύο πόρτες.',
    founders: {
      label: 'Για ιδρυτές',
      title: 'Μεταφέρετε την επιχείρησή σας σε AI\u00a0agents;',
      text: 'Γράψτε μου στο Telegram τι κάνει η επιχείρησή σας και σε τι αφιερώνει η ομάδα σας τον περισσότερο χρόνο.',
      cta: 'Γράψτε μου στο Telegram',
    },
    builders: {
      label: 'Για όσους δημιουργούν bots',
      title: 'Ας κάνουμε το bot σας μηχανή που βγάζει λεφτά.',
      text: 'Γράψτε μου τι κάνει ο agent σας και ποιος τον χρησιμοποιεί ήδη.',
      cta: 'Γράψτε μου στο Telegram',
    },
  },
};
