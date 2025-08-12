// src/pages/caseStudy/CaseStudyDetailPage.jsx
import React, { useEffect, useMemo, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import client from "../../sanityClient";
import imageUrlBuilder from "@sanity/image-url";
import { PortableText } from "@portabletext/react";
import CaseStudyShowcase from "./CaseStudyShowcase";
import DynamicImageSlider from "./DynamicImageSlider";

const builder = imageUrlBuilder(client);
const urlFor = (src) => (src ? builder.image(src) : null);

const DETAIL_QUERY = `
*[_type=="caseStudy" && slug.current==$slug][0]{
  _id,
  title,
  summary,
  "slug": slug.current,
  client,
  turnaround,
  status,
  country{ name, flag, countryCode },
  techStack[]{name},
  industry,
  scopeOfWork,
  logo,
  heroImage,
  designShowcase[]{..., asset->},
  sections[]{ title, description, images[]{..., asset->} }
}
`;

export default function CaseStudyDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const abortRef = useRef(null);

  useEffect(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    client
      .fetch(DETAIL_QUERY, { slug }, { signal: controller.signal })
      .then((res) => setData(res || null))
      .catch((err) => {
        if (err.name !== "AbortError") console.error("Error fetching case study:", err);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [slug]);

  const showcaseUrls = useMemo(() => {
    return (data?.designShowcase || [])
      .slice(0, 5)
      .map((img) => urlFor(img)?.width(1800).auto("format").url())
      .filter(Boolean);
  }, [data]);

  const sectionBlocks = useMemo(() => {
    return (data?.sections || []).map((sec) => ({
      title: sec.title,
      images: (sec.images || [])
        .map((img) => urlFor(img)?.width(1600).auto("format").url())
        .filter(Boolean),
    }));
  }, [data]);

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading case study…</div>;
  }

  if (!data) {
    return <div className="p-8 text-center text-red-500">Case study not found.</div>;
  }

  return (
    <div className="container mx-auto mt-16 px-4">
      <h1 className="text-4xl font-bold mb-4">{data.title}</h1>

      {/* Summary as rich text */}
      {data.summary && (
        <div className="text-gray-600 mb-8 prose max-w-none">
          <PortableText value={data.summary} />
        </div>
      )}

      {/* Meta Info */}
      <div className="flex lg:flex-row flex-col gap-8 lg:gap-[30vw]">
        {/* Left Column */}
        <div>
          {[
            { label: "Client", value: data.client },
            { label: "Turnaround", value: data.turnaround },
            {
              label: "Country",
              value: (
                <>
                  <span className="mr-2">{data.country?.flag}</span>
                  {data.country?.name}
                </>
              ),
            },
          ].map(
            (meta, idx) =>
              meta.value && (
                <div key={idx} className="mb-4">
                  <p className="text-sm text-gray-500">{meta.label}</p>
                  <p className="font-semibold text-xl lg:text-2xl">{meta.value}</p>
                </div>
              )
          )}
        </div>

        {/* Right Column */}
        <div>
          {/* Tech Stack */}
          {data.techStack?.length > 0 && (
            <div className="mb-4">
              <p className="text-sm text-gray-500">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {data.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-[#DABCFF] text-gray-800 px-3 py-1 rounded-xl border border-black text-sm lg:text-xl font-semibold"
                  >
                    {tech?.name || tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Industry */}
          {data.industry?.length > 0 && (
            <div className="mb-4">
              <p className="text-sm text-gray-500">Industry</p>
              <div className="flex flex-wrap gap-2">
                {data.industry.map((ind, idx) => (
                  <span
                    key={idx}
                    className="bg-[#4141FA]/20 px-3 py-1 rounded-xl text-sm lg:text-xl font-semibold text-gray-800 border-black border"
                  >
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Scope of Work */}
          {data.scopeOfWork?.length > 0 && (
            <div>
              <p className="text-sm text-gray-500">Scope of work</p>
              <div className="flex flex-wrap gap-2">
                {data.scopeOfWork.map((scope, idx) => (
                  <span
                    key={idx}
                    className="bg-[#FFE0AD] text-gray-800 px-3 py-1 rounded-xl text-sm lg:text-xl border border-[#FF9F00]"
                  >
                    {scope}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="mt-12 border-t pt-8" />

      {/* Design Overview */}
      {showcaseUrls.length > 0 && (
        <>
          <h2 className="text-center my-4 bg-gradient-to-r from-[#A275DA] to-[#4141FA] bg-clip-text text-transparent font-semibold text-xl lg:text-3xl">
            Design Overview
          </h2>
          <CaseStudyShowcase images={showcaseUrls} />
        </>
      )}

      {/* Section Sliders */}
      {sectionBlocks.map(
        (sec, i) =>
          sec.images.length > 0 && (
            <div key={`${data._id}-sec-${i}`} className="mt-10">
              <DynamicImageSlider title={sec.title} images={sec.images} />
            </div>
          )
      )}
    </div>
  );
}
