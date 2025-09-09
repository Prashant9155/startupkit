import React from "react";
import imf from "../../assets/StartupKit.svg";

const FooterText = () => {
  return (
    <div className="w-full flex justify-center items-center md:mt-16 mt-4 mb-40">
      <img src={imf} className="w-full max-h-40" alt="Startup Kit Logo" />
    </div>
  );
};

export default FooterText;
