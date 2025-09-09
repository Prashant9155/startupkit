import React, { useEffect, useState } from "react";
import client from "../../sanityClient";

const ThirdTestimonial = () => {
  const [t, setT] = useState(null);

  useEffect(() => {
    client
      .fetch(`*[_type == "thirdTestimonial" && featured == true][0]{
        name, position, company, leadership, description,
        "personImage": personImage.asset->url,
        "companyLogo": companyLogo.asset->url
      }`)
      .then(setT)
      .catch(console.error);
  }, []);

  if (!t) return <div className="h-24" />;

  return (
    <div className="text-black">
      <div className="flex items-center gap-4 mb-4">
        <div className="relative w-24 md:w-24 aspect-[3/4] overflow-hidden rounded-md shrink-0">
          <img
            src={t.personImage}
            alt={t.name}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-black/70 font-albert mb-1">{t.leadership}</p>
          <h2 className="text-sm font-bold font-albert mb-1 truncate">{t.name}</h2>
          <p className="text-xs md:text-sm font-normal font-albert mb-1 truncate">
            {t.position} at {t.company}
          </p>
          {t.companyLogo && (
            <img
              src={t.companyLogo}
              alt={`${t.company} logo`}
              className="h-5 w-auto"
              loading="lazy"
            />
          )}
        </div>
      </div>
      <p className="text-sm font-normal font-albert leading-relaxed">{t.description}</p>
    </div>
  );
};

export default ThirdTestimonial;
