export default function CaseStudyShowcase({ images }) {
  if (!images || images.length === 0) {
    return <div className="text-center text-gray-500">No design images available.</div>;
  }

  return (
    <div className="w-full p-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
        {/* Column 1 */}
        <div className="flex flex-col gap-4">
          {images[0] && <img src={images[0]} alt="Showcase 1" className="rounded-lg  w-96 h-80 " />}
          {images[1] && <img src={images[1]} alt="Showcase 2" className="rounded-lg  w-96 h-80" />}
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-4">
          {images[2] && <img src={images[2]} alt="Showcase 3" className="rounded-lg w-96 h-80 " />}
          {images[3] && <img src={images[3]} alt="Showcase 4" className="rounded-lg w-96 h-80 " />}
        </div>

        {/* Column 3 */}
        <div>
          {images[4] && <img src={images[4]} alt="Showcase 5" className="rounded-lg  w-full h-full object-cover" />}
        </div>
      </div>
    </div>
  );
}