import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html className={"h-full"}>
      <Head>
        <script async src="https://conjure-cp.github.io/rtd-goatcounter.js" />
      </Head>
      <body className={"h-full bg-slate-900 text-white"}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
