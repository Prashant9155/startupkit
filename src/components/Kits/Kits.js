import RatingSection from "./RatingSection";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import OneStopKit from "./OneStopKit";
import SliderKit from "./SliderKit";
import OneStopKitMobile from "./OneStopKitMobile";
import KitBox from "./KitBox";

const Kits = () => {
  return (
    <>
      <div className="md:mt-2  flex md:flex-col flex-col-reverse items-center text-center mx:20">
        <div className="hidden md:block">
          <OneStopKit />
        </div>

        <KitBox />

        <div className="inline md:hidden">
          <OneStopKitMobile />
        </div>
        <RatingSection />
      </div>

      <SliderKit />
    </>
  );
};

export default Kits;
