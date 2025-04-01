import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import client from "../../sanityClient";

const SliderKit = () => {
  const [kitData, setKitData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const query = `*[_type == "kit"]{title, description}`;
      try {
        const data = await client.fetch(query);
        console.log("Fetched Data:", data); // Debugging
        setKitData(data);
      } catch (error) {
        console.error("Error fetching data from Sanity:", error);
      }
    };

    fetchData();
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  };

  return (

      <div className="block md:hidden mt-40 mx-6">
        <Slider {...settings}>
          {kitData.map((kit, index) => (
            <div className="mb-3" key={index}>
              <div
                style={{
                  filter: "drop-shadow(0px 4.5px 0px rgba(0, 0, 0, 0.20))",
                }}
                className="bg-[#F3EBFF] h-52 pb-4 pt-5 px-4 w-full text-center rounded-[30px]"
              >
                <h3 className="text-xl font-bold mb-3 mt-3">{kit.title}</h3>

                {kit.description && typeof kit.description === "object" ? (
                  <>
                    <p className="text-xs mb-6">
                      <strong className="font-bold text-black">What It Does:</strong>{" "}
                      <span className="font-light">
                        {kit.description.whatItDoes || "Not available"}
                      </span>
                    </p>
                    <p className="text-xs">
                      <strong className="font-bold">How It Helps:</strong>{" "}
                      <span className="font-light">
                        {kit.description.howItHelps || "Not available"}
                      </span>
                    </p>
                  </>
                ) : (
                  <p className="text-xs">Description not available</p>
                )}
              </div>
            </div>
          ))}
        </Slider>
      </div>
  );
};

export default SliderKit;



