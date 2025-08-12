// src/components/OneStopKit.jsx
import React from "react";
import imageUrlBuilder from "@sanity/image-url";
import client from "../../sanityClient";

const builder = imageUrlBuilder(client);
const urlFor = (src) => (src ? builder.image(src) : null);

const CACHE_KEY = "oneStopKit:v1";

// ---- cache helpers
const readCache = () => {
  try { const raw = sessionStorage.getItem(CACHE_KEY); return raw ? JSON.parse(raw) : null; } catch { return null; }
};
const writeCache = (data) => { try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch {} };
const sameJSON = (a, b) => {
  try { return JSON.stringify(a) === JSON.stringify(b); } catch { return false; }
};

// Small image component to generate responsive Sanity URLs + set sizes
function KitImg({ asset, alt, className, width = 64, height = 64, eager = false }) {
  if (!asset) return null;
  const s1 = urlFor(asset).width(Math.round(width * 1.5)).auto("format").url();
  const s2 = urlFor(asset).width(Math.round(width * 2)).auto("format").url();
  const s3 = urlFor(asset).width(Math.round(width * 3)).auto("format").url();
  const src = s2; // default
  return (
    <img
      src={src}
      srcSet={`${s1} ${Math.round(width * 1.5)}w, ${s2} ${Math.round(width * 2)}w, ${s3} ${Math.round(width * 3)}w`}
      sizes="(max-width: 768px) 48px, 64px"
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchpriority={eager ? "high" : "low"}
    />
  );
}

export default function OneStopKit() {
  const [data, setData] = React.useState(() => readCache());

  React.useEffect(() => {
    let mounted = true;
    const controller = new AbortController();

    client
      .fetch(
        `*[_type == "oneStopKit"][0]{
          mainHeading,
          mvpText,
          payLaterText,
          pitchToProductText,
          icons { rocket, mvp, payLater, pitchToProduct, arrowLeft, arrowRight, arrowDown }
        }`,
        {},
        { signal: controller.signal }
      )
      .then((res) => {
        if (!mounted || !res) return;
        if (!sameJSON(res, data)) {
          writeCache(res);
          setData(res);
        }
      })
      .catch(() => {})
      .finally(() => {});

    return () => {
      mounted = false;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // fetch once; render from cache immediately

  // If nothing cached yet, render a tiny skeleton (no layout jump)
  if (!data) {
    return (
      <div className="relative mb-12">
        <div
          className="bg-[#6927D2] py-2 px-4 mt-10 md:mt-0 flex items-center rounded-lg"
          style={{ boxShadow: "0px 4px 4px rgba(0,0,0,0.25)" }}
        >
          <div className="w-4 h-4 mr-2 bg-white/30 rounded" />
          <div className="h-4 w-48 bg-white/30 rounded" />
        </div>
        {/* reserve the absolute sections’ space so they don’t shift later */}
        <div className="hidden md:block" style={{ height: 140 }} />
      </div>
    );
  }

  const { mainHeading, mvpText, payLaterText, pitchToProductText, icons = {} } = data;

  return (
    <div>
      {/* Main Header */}
      <div className="relative mb-12">
        <div
          className="bg-[#6927D2] py-2 px-4 mt-10 md:mt-0 flex items-center rounded-lg"
          style={{ boxShadow: "0px 4px 4px rgba(0,0,0,0.25)" }}
        >
          {icons.rocket && (
            <KitImg
              asset={icons.rocket}
              alt="Rocket Icon"
              className="w-4 h-4 object-cover mr-2"
              width={16}
              height={16}
              eager // top-left small icon, eager is fine (tiny)
            />
          )}
          <h2 className="font-medium text-white font-albert md:text-base text-[10px] max-w-3xl mx-auto">
            {mainHeading}
          </h2>
        </div>

        {/* MVP Section (left) */}
        <div className="hidden absolute -left-[15rem] top-[4.5rem] transform md:-translate-y-1/2 translate-y-5 translate-x-20 md:-translate-x-8 md:flex">
          <div className="flex items-center">
            <div className="flex py-1 pr-6 pl-2 mr-2 items-center justify-start border border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_rgba(0,0,0,0.25)] backdrop-blur-[8px]">
              {icons.mvp && (
                <KitImg
                  asset={icons.mvp}
                  alt="MVP Icon"
                  className="w-5 h-9 mr-2 object-cover"
                  width={20}
                  height={36}
                />
              )}
              <span className="text-base font-albert font-medium text-white">
                {mvpText}
              </span>
            </div>

            {icons.arrowLeft && (
              <KitImg
                asset={icons.arrowLeft}
                alt="Arrow Left"
                className="w-[5rem] h-auto -rotate-[36deg] md:rotate-0"
                width={80}
                height={24}
              />
            )}
          </div>
        </div>

        {/* Pay Later Section (right) */}
        <div className="absolute -right-[15rem] top-[4.5rem] transform -translate-y-1/2 translate-x-8 md:flex hidden items-center">
          {icons.arrowRight && (
            <KitImg
              asset={icons.arrowRight}
              alt="Arrow Right"
              className="w-[5rem] h-auto"
              width={80}
              height={24}
            />
          )}
          <div className="flex items-center ml-2">
            <div className="flex py-1 pr-6 pl-2 items-center justify-start border border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-[10px] shadow-[0px_4px_24px_rgba(0,0,0,0.25)] backdrop-blur-[8px]">
              {icons.payLater && (
                <KitImg
                  asset={icons.payLater}
                  alt="Pay Later Icon"
                  className="w-10 h-10 mr-2"
                  width={40}
                  height={40}
                />
              )}
              <span className="text-base font-albert font-medium text-white">
                {payLaterText}
              </span>
            </div>
          </div>
        </div>

        {/* Pitch to Product Section (bottom center) */}
        <div className="absolute bottom-[-4rem] left-[12rem] sm:bottom-[-7.75rem] flex flex-col items-center">
          {icons.arrowDown && (
            <KitImg
              asset={icons.arrowDown}
              alt="Arrow Down"
              className="w-6 h-auto mb-2"
              width={24}
              height={24}
            />
          )}
          <div className="flex items-center bg-gradient-to-l from-[#A275DA] to-[#4141FA] border border-[#D9D9D9] py-2 pl-2 pr-6 rounded-lg shadow-md">
            {icons.pitchToProduct && (
              <KitImg
                asset={icons.pitchToProduct}
                alt="Pitch to Product Icon"
                className="w-8 h-8 mr-2"
                width={32}
                height={32}
              />
            )}
            <span className="text-white text-[10px] sm:text-base font-medium">
              {pitchToProductText}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
