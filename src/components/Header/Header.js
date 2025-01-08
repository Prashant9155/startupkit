// import React from "react";

// const Header = () => {
//   return (
//     <div
//       style={{
//         background:
//           "linear-gradient(270deg, rgba(105, 39, 210, 0.61) 0.04%, #6927D2 103.61%)",
//       }}
//       className="py-3 px-8 flex items-center justify-center space-x-2 "
//     >
//       <h1 className="text-white  font-albert text-xs md:text-lg font-medium flex">
//         Limited seats available!
//       </h1>
//       <h2 className="text-white text-sm md:text-lg font-bold underline">
//         Get Started Now
//       </h2>
//     </div>
//   );
// };

// export default Header;

import React, { useEffect, useState } from "react";
import client from "../../sanityClient";

const Header = () => {
  const [headerContent, setHeaderContent] = useState(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "headerContent"][0]{
          title,
          subtitle
        }`
      )
      .then((data) => setHeaderContent(data))
      .catch(console.error);
  }, []);

  if (!headerContent) {
    return <p></p>;
  }

  return (
    <div
      style={{
        background:
          "linear-gradient(270deg, rgba(105, 39, 210, 0.61) 0.04%, #6927D2 103.61%)",
      }}
      className="py-3 px-8 flex items-center justify-center space-x-2"
    >
      <h1 className="text-white font-albert text-xs md:text-lg font-medium flex">
        {headerContent.title}
      </h1>
      <h2 className="text-white text-sm md:text-lg font-bold underline">
        {headerContent.subtitle}
      </h2>
    </div>
  );
};

export default Header;
