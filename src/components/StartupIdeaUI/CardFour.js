import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import bgTwo from "../../assets/union2.svg";
import { PortableText } from "@portabletext/react";

const CardFour = () => {
  const [cardContent, setCardContent] = useState(null);

  useEffect(() => {
    client
      .fetch('*[_type == "timeConstraint"]')
      .then((data) => {
        if (data && data.length > 0) {
          setCardContent(data[0]);
        }
      })
      .catch(console.error);
  }, []);

  if (!cardContent) return <div></div>; // Show loading state while data is being fetched

  return (
    <div className="relative  h-36  md:h-56  flex flex-col justify-end">
      <img
        src={bgTwo}
        alt="Background"
        className="absolute top-0 left-0 md:w-[246px] md:h-[222px] rounded-3xl  object-cover"
      />
      <div className="absolute bottom-[1.2rem] left-0 w-full grid grid-cols-2 gap-2 z-10">
        <div className="col-span-2 pr-[1.4rem] md:pb-6 flex md:pt-0 flex-col justify-center md:items-start  md:pl-[3rem] items-start px-2 pt-3">
          <div className="text-left md:text-left md:pl-0 pl-3 uppercase  font-semibold font-albert md:text-sm text-[10px] text-black mb-2">
            <PortableText value={cardContent.title} />
          </div>
          <div className="md:text-left text-left md:pl-0 pl-3 font-albert font-medium text-black md:text-xs text-[8px]">
            <PortableText value={cardContent.description} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardFour;
