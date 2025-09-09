// src/components/OneStopKit.jsx
import React from "react";
import imageUrlBuilder from "@sanity/image-url";
import client from "../../sanityClient";

const builder = imageUrlBuilder(client);
const urlFor = (src) => (src ? builder.image(src) : null);

function KitImg({ asset, alt, className, width = 64, height = 64 }) {
  if (!asset) return null;
  const src = urlFor(asset).width(width * 2).auto("format").url();
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading="lazy"
    />
  );
}

export default function OneStopKit() {
  const [data, setData] = React.useState(null);

  React.useEffect(() => {
    client
      .fetch(
        `*[_type == "oneStopKit"][0]{
          mvpText,
          payLaterText,
          pitchToProductText,
          founderText,
          icons { mvp, payLater, pitchToProduct, founder, arrowLeft, arrowRight, arrowDown }
        }`
      )
      .then((res) => setData(res))
      .catch(() => {});
  }, []);

  if (!data) return null;

  const { mvpText, payLaterText, pitchToProductText, founderText, icons = {} } =
    data;

  return (
    <div className="relative mt-12">
      {/* Desktop Floating Layout */}
      <div className="hidden md:block">
        {/* Left: MVP */}
        <div className="absolute -left-40 top-20 flex items-center space-x-2">
          <div className="flex items-center py-1 pr-4 pl-2 border border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-lg shadow-md backdrop-blur-sm">
            {icons.mvp && (
              <KitImg asset={icons.mvp} alt="MVP" className="w-6 h-6 mr-2" />
            )}
            <span className="text-sm font-medium text-white">{mvpText}</span>
          </div>
          {icons.arrowLeft && (
            <KitImg asset={icons.arrowLeft} alt="Arrow" className="w-16 h-auto" />
          )}
        </div>

        {/* Right: Founder */}
        <div className="absolute -right-48 top-20 flex items-center space-x-2">
          {icons.arrowRight && (
            <KitImg asset={icons.arrowRight} alt="Arrow" className="w-16 h-auto" />
          )}
          <div className="flex items-center py-1 pr-4 pl-2 border border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-lg shadow-md backdrop-blur-sm">
            {icons.founder && (
              <KitImg
                asset={icons.founder}
                alt="Founder"
                className="w-6 h-6 mr-2"
              />
            )}
            <span className="text-sm font-medium text-white">{founderText}</span>
          </div>
        </div>

        {/* Bottom Center: Pitch to Product */}
        <div className="absolute -bottom-28 left-1/3 flex flex-col items-center">
          {icons.arrowDown && (
            <KitImg asset={icons.arrowDown} alt="Arrow Down" className="w-6 mb-2" />
          )}
          <div className="flex items-center py-2 pr-5 pl-2 border border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-lg shadow-md">
            {icons.pitchToProduct && (
              <KitImg
                asset={icons.pitchToProduct}
                alt="Pitch"
                className="w-7 h-7 mr-2"
              />
            )}
            <span className="text-sm font-medium text-white">
              {pitchToProductText}
            </span>
          </div>
        </div>

        {/* Bottom Right: Pay Later */}
        <div className="absolute -bottom-28 right-32 flex flex-col items-center">
          <div className="flex items-center py-2 pr-5 pl-2 border border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-lg shadow-md">
            {icons.payLater && (
              <KitImg
                asset={icons.payLater}
                alt="Pay Later"
                className="w-7 h-7 mr-2"
              />
            )}
            <span className="text-sm font-medium text-white">{payLaterText}</span>
          </div>
        </div>
      </div>

      {/* Mobile: Vertical Stack */}
      <div className="flex flex-col space-y-3 mt-6 md:hidden">
        {/* Pitch */}
        <div className="flex items-center py-2 pr-5 pl-2 border border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-lg shadow-md">
          {icons.pitchToProduct && (
            <KitImg
              asset={icons.pitchToProduct}
              alt="Pitch"
              className="w-6 h-6 mr-2"
            />
          )}
          <span className="text-sm font-medium text-white">
            {pitchToProductText}
          </span>
        </div>

        {/* MVP */}
        <div className="flex items-center py-2 pr-5 pl-2 border border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-lg shadow-md">
          {icons.mvp && (
            <KitImg asset={icons.mvp} alt="MVP" className="w-6 h-6 mr-2" />
          )}
          <span className="text-sm font-medium text-white">{mvpText}</span>
        </div>

        {/* Pay Later */}
        <div className="flex items-center py-2 pr-5 pl-2 border border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-lg shadow-md">
          {icons.payLater && (
            <KitImg asset={icons.payLater} alt="Pay Later" className="w-6 h-6 mr-2" />
          )}
          <span className="text-sm font-medium text-white">{payLaterText}</span>
        </div>

        {/* Founder */}
        <div className="flex items-center py-2 pr-5 pl-2 border border-[#D9D9D9] bg-gradient-to-l from-[#A275DA] to-[#4141FA] rounded-lg shadow-md">
          {icons.founder && (
            <KitImg asset={icons.founder} alt="Founder" className="w-6 h-6 mr-2" />
          )}
          <span className="text-sm font-medium text-white">{founderText}</span>
        </div>
      </div>
    </div>
  );
}
