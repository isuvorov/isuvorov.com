import { EmailIcon } from '@/components/icons/EmailIcon';
import { GithubIcon } from '@/components/icons/GithubIcon';
import { TelegramIcon } from '@/components/icons/TelegramIcon';
import { useT } from '@/config/i18n';

import { AboutCard } from './AboutCard';

type AboutCardWithLinksProps = {
  children?: React.ReactNode;
};

export const AboutCardWithLinks = ({ children }: AboutCardWithLinksProps) => {
  const t = useT();
  return (
    <AboutCard>
      <div>
        <a
          href="mailto:hi@isuvorov.com"
          target="_blank"
          // eslint-disable-next-line max-len
          className="text-gray-900 bg-gray-100 hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:focus:ring-gray-500 mr-2 mb-2"
          rel="noreferrer"
        >
          <EmailIcon className="w-4 h-4 mr-2" />
          {t.email}
        </a>
        <a
          href="https://t.me/isuvorov"
          target="_blank"
          // eslint-disable-next-line max-len
          className="text-white bg-[#1da1f2] hover:bg-[#1da1f2]/90 focus:ring-4 focus:outline-none focus:ring-[#1da1f2]/50 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:focus:ring-[#1da1f2]/55 mr-2 mb-2"
          rel="noreferrer"
        >
          {/* <TwitterIcon className="w-4 h-4 mr-2" /> */}
          <TelegramIcon className="w-4 h-4 mr-2" />
          {t.telegram}
        </a>
        <a
          href="https://github.com/isuvorov"
          target="_blank"
          // eslint-disable-next-line max-len
          className="text-white bg-[#24292F] hover:bg-[#24292F]/90 focus:ring-4 focus:outline-none focus:ring-[#24292F]/50 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:focus:ring-gray-500 dark:hover:bg-[#050708]/30 mr-2 mb-2"
          rel="noreferrer"
        >
          <GithubIcon className="w-4 h-4 mr-2" />
          {t.github}
        </a>
      </div>
      {children}
    </AboutCard>
  );
};
