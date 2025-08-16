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
    <div className="relative w-full rounded-lg overflow-hidden shadow-lg">
      <img
        src={portfolioData.imageUrl}
        alt={portfolioData.title}
        className="w-full max-h-lvh object-cover"
      />
      <div className="absolute top-0 left-0 w-full p-4 bg-white bg-opacity-70 shadow-md backdrop-blur-sm rounded-lg">
        <h3 className="font-bold text-lg font-inter text-black">
          {portfolioData.title}
        </h3>
      </div>
    </div>
  );
};

export default Portfolio;
