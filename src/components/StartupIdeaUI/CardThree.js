import React, { useEffect, useState } from "react";
import client from "../../sanityClient";
import { PortableText } from "@portabletext/react";
import bgOne from "../../assets/Union.svg";
const CardThree = () => {
  const [cardContent, setCardContent] = useState(null);

  useEffect(() => {
    client
      .fetch('*[_type == "mvpProblem"]')
      .then((data) => {
        if (data && data.length > 0) {
          setCardContent(data[0]);
        }
      })
      .catch(console.error);
  }, []);
  if (!cardContent) {
    return <div></div>;
  }

  return (
    <div className="relative w-40 h-36 md:w-[246px] md:h-56 p-6 flex flex-col justify-end ">
      <img
        src={bgOne}
        alt="Background"
        className="absolute top-0 left-0 md:w-[246px] md:h-[222px] rounded-3xl  object-cover"
      />

      <div className="absolute bottom-[1.2rem] left-0 w-[246px] grid grid-cols-2 gap-2 z-10">
        <div className="col-span-2 pr-[6.7rem] md:pb-6 flex md:pt-0 flex-col  md:items-right md:pr-[3rem] items-right px-2 pt-3">
          <div className="text-right md:text-right uppercase  font-semibold font-albert md:text-sm text-[10px] text-black mb-2">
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

export default CardThree;
