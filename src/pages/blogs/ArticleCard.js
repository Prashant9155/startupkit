import React from "react";
import articleImg from "../../assets/articleImg.png";

const articles = [
  {
    id: 1,
    title:
      "How to make a Game look more attractive with New VR & AI Technology",
    description:
      "Google has been investing in AI for many years and is bringing it to broader its toolkits for businesses and consumers. Whether it’s building smarter ad-metrics, building fidelity products, or developing tools and resources that reduce costs, we’re committed to making AI accessible to everyone.",
    image: articleImg,
  },
];

const ArticleCard = () => {
  return (
    <div className="mt-24 mb-20 flex justify-center">
      {articles.map((article) => (
        <div
          key={article.id}
          className="relative bg-gray-100 w-full  rounded-lg overflow-hidden shadow-lg"
        >
          {/* Image */}
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-[400px] object-cover"
          />

          {/* Text Container */}
          <div className="absolute bottom-0 right-0 bg-white p-4 w-[80%]  ">
            <h2 className="text-2xl md:text-2xl font-bold text-[#333] font-raleway">
              {article.title}
            </h2>
            {/* <p className="mt-4 text-gray-600">{article.description}</p> */}
            {/* <button className="mt-6 px-4 py-2 text-white bg-purple-600 hover:bg-purple-700 rounded">
              Read More
            </button> */}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ArticleCard;
