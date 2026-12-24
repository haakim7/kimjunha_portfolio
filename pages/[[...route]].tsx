import Head from "next/head";
import Script from "next/script";
import { useEffect } from "react";
import { readFileSync } from "node:fs";

export function getStaticPaths() {
  return {
    paths: [
      "/",
      "/projects/axcellent",
      "/projects/basisi",
      "/projects/runbuddy",
    ],
    fallback: false,
  };
}
export function getStaticProps() {
  return {
    props: {
      markup: readFileSync("content.html", "utf8"),
      styles: readFileSync("style.css", "utf8"),
    },
  };
}
export default function Portfolio({
  markup,
  styles,
}: {
  markup: string;
  styles: string;
}) {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/portfolio.js";
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);
  return (
    <>
      <Head>
        <title>김준하 · AX Engineer</title>
        <link rel="icon" href="/favicon.ico?v=3" sizes="16x16 32x32 48x48 64x64 128x128 256x256" />
        <link rel="icon" type="image/png" href="/penguin-favicon.png?v=3" sizes="180x180" />
        <link rel="apple-touch-icon" href="/penguin-favicon.png?v=3" sizes="180x180" />
      </Head>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <Script src="/hero-signals.js" strategy="afterInteractive" />
      <div dangerouslySetInnerHTML={{ __html: markup }} />
    </>
  );
}
