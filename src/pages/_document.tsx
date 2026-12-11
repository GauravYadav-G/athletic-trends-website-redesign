import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico?v=3" type="image/x-icon" sizes="16x16 32x32 48x48 64x64" />
        <link
          rel="preload"
          href="/fonts/plus-jakarta-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </Head>
      <body><Main /><NextScript /></body>
    </Html>
  );
}
