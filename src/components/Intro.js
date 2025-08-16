// src/components/Intro.jsx
import React from "react";
import client from "../../src/sanityClient";

import { PortableText } from "@portabletext/react";

// Stable defaults so we can paint immediately
const FALLBACK = {
  title: "Indic Start–Up Kit 2.0",
  description:
    "The StartUp Kit is an all-inclusive solution designed to take your startup from concept to market in a",
  highlightedText: "streamlined, efficient, and cost-effective manner.",
};

const CACHE_KEY = "introContent:v2";

function readCachedIntro() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeCachedIntro(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {}
}

// Utility: check if a value looks like Portable Text (array of blocks)
const isBlocks = (val) => Array.isArray(val) && val.length > 0 && typeof val[0] === "object" && "_type" in val[0];

// Optional: simple shallow compare to avoid useless re-renders
const sameIntro = (a, b) => {
  try {
    return JSON.stringify(a) === JSON.stringify(b);
  } catch {
    return false;
  }
};

export default function Intro() {
  const [introContent, setIntroContent] = React.useState(() => readCachedIntro() || FALLBACK);

  React.useEffect(() => {
    const controller = new AbortController();

    client
      .fetch(
        `*[_type == "intro"][0]{
          title,
          description,       // may be string or Portable Text
          highlightedText    // may be string or Portable Text
        }`,
        {},
        { signal: controller.signal }
      )
      .then((data) => {
        if (!data) return;

        // Merge with previous to keep fallback for missing fields
        const merged = {
          title: data.title ?? introContent.title ?? FALLBACK.title,
          description: data.description ?? introContent.description ?? FALLBACK.description,
          highlightedText: data.highlightedText ?? introContent.highlightedText ?? FALLBACK.highlightedText,
        };

        if (!sameIntro(introContent, merged)) {
          writeCachedIntro(merged);
          setIntroContent(merged);
        }
      })
      .catch(() => {
        // swallow — we already painted from cache/fallback
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once

  // Render helpers (support string *or* Portable Text)
  const Desc = () =>
    isBlocks(introContent.description) ? (
      <PortableText value={introContent.description} />
    ) : (
      <>{introContent.description}</>
    );

  const Highlight = () =>
    isBlocks(introContent.highlightedText) ? (
      <PortableText value={introContent.highlightedText} />
    ) : (
      <>{introContent.highlightedText}</>
    );

  return (
    <div className="container mx-auto px-4 flex flex-col items-center">
      <h1
        className="font-albert font-bold text-center bg-clip-text text-transparent
                   bg-gradient-to-l from-[#A275DA] via-[#A275DA] to-[#4141FA]
                   text-3xl sm:text-4xl md:text-6xl lg:text-7xl"
        style={{ minHeight: "1.2em" }} // keep line height stable, reduces CLS
      >
        {introContent.title || FALLBACK.title}
      </h1>

      <p
        className="mt-1 text-center font-albert font-medium text-black
                   text-xs sm:text-sm md:text-base lg:text-xl"
        style={{ minHeight: "3.2em" }} // reserve approx two lines
      >
        <Desc />
        <br />
        <span className="text-[#6927D2]">
          <Highlight />
        </span>
      </p>
    </div>
  );
}
