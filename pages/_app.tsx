import '@/styles/globals.css';

import type { AppProps } from 'next/app';
import Head from 'next/head';

import { useT } from '@/config/i18n';

export default function App({ Component, pageProps }: AppProps) {
  const t = useT();
  return (
    <>
      <Head>
        <title>{t.siteTitle}</title>
        <meta name="description" content={t.siteDescription} />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
