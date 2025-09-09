import { useEffect, useState } from "react";
import client from "../../sanityClient";

export default function Portfolio() {
  const [portfolio, setPortfolio] = useState(null);

  useEffect(() => {
    client
      .fetch(`*[_type == "portfolio"][0]{ title, "imageUrl": image.asset->url }`)
      .then(setPortfolio)
      .catch((e) => console.error("[Portfolio] fetch error:", e));
  }, []);

  if (!portfolio) return <div className="h-[360px] md:h-[460px] bg-gray-100 rounded-2xl" />;

  return (
    <div className="relative w-full rounded-xl overflow-hidden shadow-lg ring-1 ring-black/5">
      <img
        src={portfolio.imageUrl}
        alt={portfolio.title || "Design Portfolio"}
        className="w-full h-[360px] md:h-[480px] object-cover"
      />
      {/* translucent chip like screenshot */}
      <div className="absolute top-1 w-full">
        <span className="backdrop-blur-sm w-full bg-white/80 text-black px-4 py-2 rounded-xl text-sm md:text-base font-semibold shadow">
          {portfolio.title || "Design Portfolio"}
        </span>
      </div>
    </div>
  );
}
