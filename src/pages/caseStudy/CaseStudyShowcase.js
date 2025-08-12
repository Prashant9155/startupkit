// src/components/CaseStudyShowcase.jsx
export default function CaseStudyShowcase({ images }) {
  if (!images || images.length === 0) {
    return <div className="text-center text-gray-500">No design images available.</div>;
  }

  return (
    <div className="w-full bg-black p-6 rounded-xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Column 1 */}
        <div className="flex flex-row lg:flex-col gap-2 lg:gap-6">
          {images[0] && (
            <img
              src={images[0]}
              alt="Showcase 1"
              className="rounded-lg w-1/2 lg:w-full object-contain lg:bg-white lg:h-72"
            />
          )}
          {images[1] && (
            <img
              src={images[1]}
              alt="Showcase 2"
              className="rounded-lg w-1/2 lg:w-full object-contain lg:bg-white lg:h-72"
            />
          )}
        </div>

        {/* Column 2 */}
        <div className="flex flex-row lg:flex-col gap-2 lg:gap-6">
          {images[2] && (
            <img
              src={images[2]}
              alt="Showcase 3"
              className="rounded-lg w-1/2 lg:w-full object-contain lg:bg-white lg:h-72"
            />
          )}
          {images[3] && (
            <img
              src={images[3]}
              alt="Showcase 4"
              className="rounded-lg w-1/2 lg:w-full object-contain lg:bg-white lg:h-72"
            />
          )}
        </div>

        {/* Column 3 — Tall */}
        <div>
          {images[4] && (
            <img
              src={images[4]}
              alt="Showcase 5"
              className="rounded-lg w-full object-contain lg:bg-white h-96 lg:h-[42vw]"
              style={{ minHeight: "400px" }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
