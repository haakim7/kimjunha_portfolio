import Head from "next/head";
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
        <title>김준하 · AX Engineer | kimjunha_portfolio</title>
      </Head>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div dangerouslySetInnerHTML={{ __html: markup }} />
    </>
  );
}
