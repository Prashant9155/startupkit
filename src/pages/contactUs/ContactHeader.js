// import React from "react";
// import facebookIcon from "../../assets/fb.png"; // Update paths as needed
// import instagramIcon from "../../assets/ig.png";
// import twitterIcon from "../../assets/x.png";

// const ContactHeader = () => {
//   return (
//     <section className="flex justify-between items-center px-8 py-16  bg-white">
//       <div>
//         <h4 className="font-inter font-normal  text-lg mb-6">Get Started</h4>
//         <h1 className="text-black font-bold text-6xl font-albert lg:text-5xl leading-[65px]">
//           Get in touch with us.
//           <br />
//           We're here to assist you.
//         </h1>
//       </div>

//       {/* Right Social Icons */}
//       <div className="flex flex-col space-y-4">
//         <a
//           href="#facebook"
//           className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
//         >
//           <img src={facebookIcon} alt="Facebook" className="w-4 h-4" />
//         </a>
//         <a
//           href="#instagram"
//           className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
//         >
//           <img src={instagramIcon} alt="Instagram" className="w-4 h-4" />
//         </a>
//         <a
//           href="#twitter"
//           className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
//         >
//           <img src={twitterIcon} alt="Twitter" className="w-4 h-4" />
//         </a>
//       </div>
//     </section>
//   );
// };

// export default ContactHeader;

import React, { useEffect, useState } from "react";
import client from "../../sanityClient"; // Ensure you have the correct path
import imageUrlBuilder from "@sanity/image-url";

const builder = imageUrlBuilder(client);

function urlFor(source) {
  return builder.image(source);
}

const ContactHeader = () => {
  const [contactData, setContactData] = useState(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "contactHeader"]{
          title,
          subtitle,
          "socialLinks": socialLinks[]{
            platform,
            url,
            "icon": icon.asset->url
          }
        }`
      )
      .then((data) => setContactData(data[0]))
      .catch(console.error);
  }, []);

  if (!contactData) {
    return <div>Loading...</div>;
  }

  return (
    <section className="flex justify-between md:flex-row flex-col md:items-center md:px-8 md:py-16 mx-4 mt-8 md:mt-0 bg-white">
      <div>
        <h4 className="font-inter hidden md:block font-normal text-lg mb-6">
          {contactData.title}
        </h4>
        <h1 className="text-black font-bold md:text-6xl text-xl  font-albert lg:text-5xl pr-20 md:pr-0 md:leading-[65px]">
          {contactData.subtitle}
        </h1>
      </div>

      <div className="flex md:flex-col flex-row gap-5 md:gap-0 mt-3 md:mt-0 md:space-y-4">
        {contactData.socialLinks.map((link) => (
          <a
            key={link.platform}
            href={link.url}
            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
          >
            <img
              src={urlFor(link.icon).url()}
              alt={link.platform}
              className="w-4 h-4"
            />
          </a>
        ))}
      </div>
    </section>
  );
};

export default ContactHeader;
