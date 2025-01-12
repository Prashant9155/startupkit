// import React from "react";

// const ContactInfo = () => {
//   return (
//     <>
//       <div className="bg-gray-100 shadow-md flex gap-20 rounded-lg p-10 max-w-full mx-auto mt-10">
//         <div>
//           <h2 className="text-lg font-normal font-inter mb-4">Contact Info</h2>
//           <p className="text-4xl font-bold  font-inter leading-[130%]">
//             We are always happy to assist you
//           </p>
//         </div>

//         <div className="flex gap-10 items-start">
//           <div>
//             <h3 className="text-base font-inter font-semibold mb-5">
//               Email Address
//             </h3>
//             <p className="text-base font-inter font-semibold mb-5">
//               help@info.com
//             </p>
//             <p className="text-sm font-normal font-inter">
//               Assistance hours: <br /> Monday - Friday 6 am to 8 pm EST
//             </p>
//           </div>
//           <div>
//             <h3 className="text-base font-inter font-semibold mb-5">Number</h3>
//             <p className="text-base font-inter font-semibold mb-5">
//               (080) 998-34256
//             </p>
//             <p className="text-sm font-normal font-inter">
//               Assistance hours:
//               <br /> Monday - Friday 6 am to 8 pm EST
//             </p>
//           </div>
//         </div>
//       </div>
//       <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-[25px]  rounded-bl-md rounded-br-md"></div>
//     </>
//   );
// };

// export default ContactInfo;

import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import { PortableText } from "@portabletext/react";

const ContactInfo = () => {
  const [contactInfo, setContactInfo] = useState(null);

  useEffect(() => {
    client
      .fetch(`*[_type == "contactInfo"]`)
      .then((data) => setContactInfo(data[0]))
      .catch(console.error);
  }, []);

  if (!contactInfo) return <p>Loading...</p>;

  return (
    <>
      <div className="bg-gray-100 shadow-md flex gap-10 mx-4  flex-col md:flex-row md:justify-between rounded-lg md:p-10 p-2 max-w-full md:mx-auto mt-10">
        <div>
          <h2 className="text-lg font-normal font-inter mb-4 mt-4 ">
            {contactInfo.title}
          </h2>
          <p className="md:text-4xl text-xl  font-bold font-inter leading-[130%]">
            {/* {contactInfo.description} */}
            We are always <br className="hidden md:block" />
            happy to assist you
          </p>
        </div>

        <div className="flex gap-20 items-start">
          <div>
            <h3 className="md:text-base text-xs font-inter font-semibold md:mb-5 mb-3">
              Email Address
            </h3>
            <p className="md:text-base text-xs font-inter font-semibold md:mb-5 mb-3">
              {contactInfo.email}
            </p>
            <PortableText
              value={contactInfo.emailAssistanceHours}
              components={{
                block: {
                  normal: ({ children }) => (
                    <p className="md:text-sm text-[10px] font-normal font-inter">
                      {children}
                    </p>
                  ),
                },
              }}
            />
          </div>
          <div>
            <h3 className="md:text-base text-xs font-inter font-semibold md:mb-5 mb-3">
              Number
            </h3>
            <p className="md:text-base text-xs font-inter font-semibold md:mb-5 mb-3">
              {contactInfo.phoneNumber}
            </p>
            <PortableText
              value={contactInfo.phoneAssistanceHours}
              components={{
                block: {
                  normal: ({ children }) => (
                    <p className="md:text-sm text-[10px] font-normal font-inter">
                      {children}
                    </p>
                  ),
                },
              }}
            />
          </div>
        </div>
      </div>
      <div className="bg-gradient-to-r mx-4 md:mx-0 from-purple-500 to-blue-500 h-[25px] rounded-bl-md rounded-br-md"></div>
    </>
  );
};

export default ContactInfo;
