// CaseStudyShowcase.jsx
export default function CaseStudyShowcase({
  images = [],
  containerClassName = "max-w-6xl",
  gapClassName = "gap-4 md:gap-6",

  leftImgClass = "h-[600px]",
  rightTopImgClass = "h-40 md:h-44",
  rightMiddleImgClass = "h-[320px]",
  rightBottomImgClass = "h-40 md:h-44",

  leftObjectFit = "object-contain",
  rightTopObjectFit = "object-cover",
  rightMiddleObjectFit = "object-cover",
  rightBottomObjectFit = "object-cover",
}) {
  const leftTall   = images[0];
  const rightTopA  = images[1];
  const rightTopB  = images[2];
  const rightMid   = images[3];
  const rightBotA  = images[4];
  const rightBotB  = images[5];

  if (!images.length) {
    return (
      <div className="text-center text-gray-500">No design images available.</div>
    );
  }

  return (
    <div className="w-full md:p-4">
      <div className={`${containerClassName} mx-auto flex flex-col md:flex-row ${gapClassName}`}>
        {/* LEFT side tall image */}
        <div className="flex-2 flex items-center justify-center">
          {leftTall ? (
            <img
              src={leftTall}
              alt="Showcase Left"
              className={`w-full ${leftImgClass} ${leftObjectFit}`}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className={`${leftImgClass} w-full bg-gray-200`} />
          )}
        </div>

        {/* RIGHT side stacked layout */}
        <div className={`flex-2 flex flex-col ${gapClassName}`}>
          {/* Top row - 2 small images */}
          <div className={`flex ${gapClassName}`}>
            {[rightTopA, rightTopB].map((img, i) => (
              <div key={i} className="flex-1 flex items-center justify-center overflow-hidden">
                {img ? (
                  <img
                    src={img}
                    alt={`Showcase Top ${i}`}
                    className={`w-full ${rightTopImgClass} ${rightTopObjectFit}`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className={`${rightTopImgClass} w-full bg-gray-200`} />
                )}
              </div>
            ))}
          </div>

          {/* Middle row - single wide image */}
          <div className="flex items-center justify-center overflow-hidden">
            {rightMid ? (
              <img
                src={rightMid}
                alt="Showcase Middle"
                className={`w-full ${rightMiddleImgClass} ${rightMiddleObjectFit}`}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className={`${rightMiddleImgClass} w-full bg-gray-200`} />
            )}
          </div>

          {/* Bottom row - 2 small images */}
          <div className={`flex ${gapClassName}`}>
            {[rightBotA, rightBotB].map((img, i) => (
              <div
                key={i}
                className="flex-1 rounded-2xl shadow-sm flex items-center justify-center overflow-hidden"
              >
                {img ? (
                  <img
                    src={img}
                    alt={`Showcase Bottom ${i}`}
                    className={`w-full ${rightBottomImgClass} ${rightBottomObjectFit}`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className={`${rightBottomImgClass} w-full bg-gray-200`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
