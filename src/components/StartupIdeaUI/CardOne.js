import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import { PortableText } from "@portabletext/react";
import bgOne from "../../assets/Union.svg";
const CardOne = () => {
  const [cardContent, setCardContent] = useState(null);

  useEffect(() => {
    client
      .fetch('*[_type == "budgetConstraint"]')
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
        src={bgOne}
        alt="Background"
        className="absolute top-0 left-0 md:w-[246px] md:h-[222px] rounded-3xl  object-cover"
      />
      <div className="absolute bottom-[1.2rem] left-0 w-full grid grid-cols-2 gap-2 z-10">
        <div className="col-span-2 pr-[1.4rem] md:pb-6 flex md:pt-0 flex-col justify-right md:items-end md:pr-[3.5rem] items-end px-2 pt-3">
          <div className="text-right md:text-right uppercase md:pr-0 font-semibold font-albert md:text-sm text-[10px] text-black mb-2">
            <PortableText value={cardContent.title} />
          </div>
          <div className="md:text-right text-right md:pr-0 font-albert font-medium text-black md:text-xs text-[8px]">
            <PortableText value={cardContent.description} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardOne;
