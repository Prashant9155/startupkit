import React from "react";
import imf from "../../assets/StartupKit.svg";

const FooterText = () => {
  return (
    <div className="flex justify-center items-center md:mt-16 mt-4 mb-16">
      <img src={imf} className="w-auto h-auto max-w-full max-h-40" alt="Startup Kit Logo" />
    </div>
  );
};

export default FooterText;
