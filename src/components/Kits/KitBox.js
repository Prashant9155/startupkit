import React, { useEffect, useState } from "react";
import imageUrlBuilder from "@sanity/image-url";
import client from "../../sanityClient";

// Helper function to generate image URLs
const builder = imageUrlBuilder(client);
function urlFor(source) {
  return builder.image(source);
}

const KitBox = () => {
  const [kitData, setKitData] = useState([]);

  // Fetch data from Sanity
  useEffect(() => {
    const fetchData = async () => {
      const query = `
        *[_type == "kit"] | order(order asc) {
          title,
          description {
            whatItDoes,
            howItHelps
          },
          image,
          order
        }
      `;
      const data = await client.fetch(query);
      setKitData(data);
    };

    fetchData();
  }, []);

  return (
    <div className="hidden md:grid md:grid-cols-3 gap-12 mt-20">
      {kitData.map((kit, index) => (
        <div key={index} className="relative">
          {/* Background Image */}
          <img
            src={urlFor(kit.image).width(480).auto("format").url()}
            srcSet={[
              urlFor(kit.image).width(320).auto("format").url() + " 320w",
              urlFor(kit.image).width(480).auto("format").url() + " 480w",
              urlFor(kit.image).width(640).auto("format").url() + " 640w",
            ].join(", ")}
            sizes="(min-width: 768px) 238px, 50vw" // pick a sensible size for your layout
            alt={kit.title}
            width={238} // reserve space to reduce CLS
            height={224} // match your md:h-56
            className="md:h-56 md:w-[238px] object-contain"
            loading="lazy" // ✅ lazy here
            decoding="async" // ✅ decode off main thread when possible
            fetchpriority="low" // ✅ hint: deprioritize network
          />

          {/* Text Overlay */}
          <div className="absolute inset-0 flex flex-col items-center text-center text-black p-4">
            <h3 className="text-2xl font-albert font-bold mb-2 md:mt-6">
              {kit.title}
            </h3>
            <p className="text-xs font-albert mb-2">
              <strong>What It Does: </strong>
              {kit.description.whatItDoes}
            </p>
            <p className="text-xs font-albert pb-2">
              <strong>How It Helps: </strong>
              {kit.description.howItHelps}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KitBox;
