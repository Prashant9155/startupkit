import { useEffect, useState } from "react";
import ProfileOne from "./ProfileOne";
import ProfileTwo from "./ProfileTwo";
import Portfolio from "./Portfolio";
import client from "../../sanityClient";

export default function AboutUs() {
  const [about, setAbout] = useState(null);

  useEffect(() => {
    client
      .fetch(`*[_type == "aboutUsHeader"][0]{
        title, description, aboutTheStartupKitTitle, aboutTheStartupKitDescription
      }`)
      .then(setAbout)
      .catch((e) => console.error("[AboutUs] header fetch error:", e));
  }, []);

  return (
    <div className="md:mt-20 mt-20 md:mx-40 mx-7" id="about">
      {/* Header gradient card */}
      <section
        className="md:mt-24 mt-10 md:p-8 p-5 rounded-2xl mb-6 shadow-xl ring-1 ring-black/5"
        style={{ background: "linear-gradient(271deg, #A275DA 0%, #4141FA 101.99%)"}}
      >
        <h1 className="mb-3 text-xl md:text-xl font-albert font-bold text-white">
          {about?.aboutTheStartupKitTitle}
        </h1>
        <p className="text-white/95 text-sm leading-relaxed">
          {about?.aboutTheStartupKitDescription ??
            "Indic Lancers began as a small team with big dreams…"}
        </p>
      </section>

      {/* 3-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left column */}
        <div className="md:col-span-3 space-y-4">
          <ProfileOne />
        </div>

        {/* Center column */}
        <div className="md:col-span-6">
          <Portfolio />
        </div>

        {/* Right column */}
        <div className="md:col-span-3 space-y-4">
          <ProfileTwo />
        </div>
      </div>
    </div>
  );
}
