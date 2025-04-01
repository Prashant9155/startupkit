import React, { useEffect, useState } from "react";
import client from "../../sanityClient";

const Portfolio = () => {
  const [portfolioData, setPortfolioData] = useState(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "portfolio"]{
          title,
          "imageUrl": image.asset->url
        }`
      )
      .then((data) => setPortfolioData(data[0]))
      .catch(console.error);
  }, []);

  if (!portfolioData) return <p></p>;

  return (
    <div className="relative">
      <img
        src={portfolioData.imageUrl}
        alt={portfolioData.title}
        className="w-full rounded-lg"
      />
      <div className="absolute top-0  w-full  p-4 mb-1 bg-white bg-opacity-50 shadow-[0.985px_1.477px_0px_0px_rgba(255,255,255,0.60)_inset,_-9.132px_27.517px_33.676px_0px_rgba(81,78,120,0.18)] backdrop-blur-sm rounded-lg">
        <h3 className="font-bold md:text-lg text-xs font-inter text-left text-black">
          {portfolioData.title}
        </h3>
      </div>
    </div>
  );
};

export default Portfolio;
