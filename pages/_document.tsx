import NextDocument, { type DocumentContext, Head, Html, Main, NextScript } from 'next/document';

import { defaultLang, getLang, type Lang } from '@/config/i18n';

export default function Document({ lang }: { lang: Lang }) {
  return (
    <Html lang={lang}>
      <Head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

Document.getInitialProps = async (ctx: DocumentContext) => {
  const initialProps = await NextDocument.getInitialProps(ctx);
  return { ...initialProps, lang: getLang(ctx.pathname ?? defaultLang) };
};
