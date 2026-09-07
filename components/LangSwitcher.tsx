import { useRouter } from 'next/router';

import { langs, translations, useLang, withLang } from '@/config/i18n';

export const LangSwitcher = () => {
  const router = useRouter();
  const currentLang = useLang();
  return (
    <div className="flex items-center mr-3 text-sm font-medium">
      {langs.map((lang, index) => (
        <span key={lang} className="flex items-center">
          {index > 0 && <span className="text-gray-300 mx-1">/</span>}
          {lang === currentLang ? (
            <span className="text-gray-900 dark:text-white">{translations[lang].langName}</span>
          ) : (
            <a
              href={withLang(router.asPath, lang)}
              className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              hrefLang={lang}
            >
              {translations[lang].langName}
            </a>
          )}
        </span>
      ))}
    </div>
  );
};
