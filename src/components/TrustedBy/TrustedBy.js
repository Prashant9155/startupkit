// import React from "react";
// import logo1 from "../../assets/logo1.png";
// import logo2 from "../../assets/logo2.png";
// import logo3 from "../../assets/logo3.png";
// import logo4 from "../../assets/logo4.png";
// import logo5 from "../../assets/logo5.png";
// import logo6 from "../../assets/logo6.png";
// import logo7 from "../../assets/logo7.png";
// import logo8 from "../../assets/logo8.png";
// import styles from "./TrustedBy.module.css";
// import Marquee from "react-fast-marquee";

// const logos = [
//   logo1,
//   logo2,
//   logo3,
//   logo4,
//   logo5,
//   logo6,
//   logo7,
//   logo8,
//   logo1,
//   logo2,
//   logo3,
//   logo4,
//   logo5,
//   logo6,
//   logo7,
//   logo8,
// ];

// const TrustedBy = () => {
//   return (
//     <div className="bg-white md:mt-36 mt-20 ">
//       <div className="text-center">
//         <h2 className="md:text-4xl text-xl font-bold text-black font-albert">
//           Trusted by Start-Ups big <br className="md:hidden" /> and small,
//           <span className="bg-gradient-to-r from-purple-500 to-purple-500 bg-clip-text text-transparent">
//             everyone.
//           </span>
//         </h2>
//         <p className="font-albert font-medium md:text-2xl text-sm md:mt-9 mt-6">
//           20 + satisfied Start-Ups
//         </p>
//       </div>
//       <div className="md:mt-20 mt-8 overflow-hidden relative md:block hidden">
//         <div className="absolute top-0 left-0 h-full w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
//         <div className="absolute top-0 right-0 h-full w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

//         <Marquee gradient={false} speed={70} loop={0} pauseOnHover={true}>
//           {logos.map((logo, index) => (
//             <img
//               key={index}
//               src={logo}
//               alt={`Logo ${index + 1}`}
//               className="h-6 w-22 mx-14  object-contain"
//             />
//           ))}
//         </Marquee>
//       </div>

//       <div className="mt-14 overflow-hidden relative hidden md:block  ">
//         <div className="absolute top-0 left-0 h-full w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
//         <div className="absolute top-0 right-0 h-full w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

//         <Marquee gradient={false} speed={70} loop={0} pauseOnHover={true}>
//           {logos.map((logo, index) => (
//             <img
//               key={index}
//               src={logo}
//               alt={`Logo ${index + 1}`}
//               className="h-6 w-22 mx-14   object-contain"
//             />
//           ))}
//         </Marquee>
//       </div>

//       <div className="md:mt-14 mt-8 overflow-hidden relative">
//         <div className="absolute top-0 left-0 h-full md:w-40 w-5 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
//         <div className="absolute top-0 right-0 h-full md:w-40 w-5  bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

//         <Marquee gradient={false} speed={70} loop={0} pauseOnHover={true}>
//           {logos.map((logo, index) => (
//             <img
//               key={index}
//               src={logo}
//               alt={`Logo ${index + 1}`}
//               className="h-6 w-auto md:mx-14 mx-7   object-contain"
//             />
//           ))}
//         </Marquee>
//       </div>

//       <div
//         className="text-center flex justify-center items-center md:mt-20 mt-9 md:mb-36 mb-20"
//         style={{
//           boxShadow: "0px 4.5px 6px 0px rgba(0, 0, 0, 0.25);",
//         }}
//       >
//         <button
//           style={{
//             color: "transparent",
//             background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
//             backgroundClip: "text",
//             WebkitBackgroundClip: "text",
//             WebkitTextFillColor: "transparent",
//           }}
//           className=" shadow-md px-6 py-2 rounded-2xl md:text-xl text-xs font-albert font-bold text-white"
//         >
//           Get started Now →
//         </button>
//       </div>
//     </div>
//   );
// };

// export default TrustedBy;
import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import Marquee from "react-fast-marquee";
import styles from "./TrustedBy.module.css";

const TrustedBy = () => {
  const [content, setContent] = useState(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "trustedBy"][0]{title, description, logos[]{asset->{url}}, buttonText}`
      )
      .then((data) => setContent(data))
      .catch((error) => console.error("Error fetching content: ", error));
  }, []);

  if (!content) {
    return <div></div>;
  }

  const { title, description, logos, buttonText } = content;

  // Calculate how many logos per row (now 3 logos per row)
  const logosPerRow = 3; // Changed to 3 logos per row
  const rows = [];
  for (let i = 0; i < logos.length; i += logosPerRow) {
    rows.push(logos.slice(i, i + logosPerRow));
  }

  return (
    <div className="bg-white md:mt-36 mt-20">
      <div className="text-center mx-24 md:mx-0">
        {/* <h2 className="md:text-4xl text-xl font-bold text-black font-albert">
          {title}
        </h2> */}

        <h2 className="md:text-4xl text-xl font-bold text-black font-albert">
          Trusted by Start-Ups big <br className="md:hidden" /> and small ,
          <span className="bg-gradient-to-r from-purple-500 to-purple-500 bg-clip-text text-transparent">
            everyone.
          </span>
        </h2>
        <p className="font-albert font-medium md:text-2xl text-sm md:mt-9 mt-6">
          {description}
        </p>
      </div>

      {/* Logos Section */}
      <div className="md:mt-20 mt-8 overflow-hidden relative md:block hidden">
        <div className="absolute top-0 left-0 h-full w-40 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full w-40 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <Marquee gradient={false} speed={40} loop={0} pauseOnHover={true}>
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex space-x-6">
              {row.map((logo, index) => (
                <img
                  key={index}
                  src={logo.asset.url}
                  alt={`Logo ${rowIndex * logosPerRow + index + 1}`}
                  className="h-6 w-22 md:mx-14 mx-7 object-contain"
                />
              ))}
            </div>
          ))}
        </Marquee>
      </div>

      {/* Second Row of Logos (Repeatable Marquee) */}
      <div className="md:mt-14 mt-8 overflow-hidden relative">
        <div className="absolute top-0 left-0 h-full md:w-40 w-5 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full md:w-40 w-5 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

        <Marquee gradient={false} speed={40} loop={0} pauseOnHover={true}>
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex space-x-6">
              {row.map((logo, index) => (
                <img
                  key={index}
                  src={logo.asset.url}
                  alt={`Logo ${rowIndex * logosPerRow + index + 1}`}
                  className="h-6 w-auto md:mx-14 mx-7 object-contain"
                />
              ))}
            </div>
          ))}
        </Marquee>
      </div>

      {/* Button Section */}
      <div
        className="text-center flex justify-center items-center md:mt-20 mt-9 md:mb-36 mb-20"
        style={{
          boxShadow: "0px 4.5px 6px 0px rgba(0, 0, 0, 0.25);",
        }}
      >
        <button
          style={{
            color: "transparent",
            background: "linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          className="shadow-md px-6 py-2 rounded-2xl md:text-xl text-xs font-albert font-bold text-white"
        >
          {buttonText} →
        </button>
      </div>
    </div>
  );
};

export default TrustedBy;
