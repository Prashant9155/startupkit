// import React from "react";

// const Portfolio = () => {
//   return (
//     <div>
//       <img
//         src={require("../../assets/Cover.png")}
//         alt="Design Portfolio"
//         className="w-full md:h-[423px] rounded-lg"
//       />

//       <div className=" absolute top-0 left-0 w-full p-4 mb-1 bg-white bg-opacity-50 shadow-[0.985px_1.477px_0px_0px_rgba(255,255,255,0.60)_inset,_-9.132px_27.517px_33.676px_0px_rgba(81,78,120,0.18)] backdrop-blur-[6px] rounded-lg">
//         <h3 className="font-bold md:text-lg text-xs font-inter text-left text-black">
//           Design Portfolio
//         </h3>
//       </div>
//     </div>
//   );
// };

// export default Portfolio;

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
    <div className="">
      <img
        src={portfolioData.imageUrl}
        alt={portfolioData.title}
        className="w-full md:h-[423px] rounded-lg"
      />
      <div className="absolute top-0 left-0 w-full  p-4 mb-1 bg-white bg-opacity-50 shadow-[0.985px_1.477px_0px_0px_rgba(255,255,255,0.60)_inset,_-9.132px_27.517px_33.676px_0px_rgba(81,78,120,0.18)] backdrop-blur-[6px] rounded-lg">
        <h3 className="font-bold md:text-lg text-xs font-inter text-left text-black">
          {portfolioData.title}
        </h3>
      </div>
    </div>
  );
};

export default Portfolio;
