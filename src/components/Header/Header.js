import { Link } from "react-router-dom";
import { fbqTrackEvent } from "../../utils/fbqTrackEvent";
import arrow from "../../asset/arrow.svg";

const Header = () => {
  const handleScheduleClick = () => {
    fbqTrackEvent("Schedule");
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 gr-bg p-1 md:py-3 md:px-8 flex items-center justify-center space-x-2 text-white font-albert text-xs md:text-lg font-medium">
      <h1 className="">Limited spots available.</h1>
      
      <Link
        to="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true"
        onClick={handleScheduleClick}
        className="flex items-center ml-0"
      >
        {/* Mobile text */}
        <span className="md:hidden underline text-sm font-regular">
          Get Started Now
        </span>
        
        {/* Desktop text */}
        <span className="hidden md:block">
          Get started today to launch your startup !
        </span>
        
        <img src={arrow} alt="down-arrow" className="hidden lg:block ml-1" />
      </Link>
    </div>
  );
};

export default Header;











// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import client from "../../sanityClient";
// import { fbqTrackEvent } from "../../utils/fbqTrackEvent";
// import arrow from '../../asset/arrow.svg'

// const Header = () => {
//   const [headerContent, setHeaderContent] = useState(null);

//   useEffect(() => {
//     client
//       .fetch(
//         `*[_type == "headerContent"][0]{
//           title,
//           subtitle
//         }`
//       )
//       .then((data) => setHeaderContent(data))
//       .catch(console.error);
//   }, []);

//   const handleScheduleClick = () => {
//     fbqTrackEvent("Schedule");
//   };

//   if (!headerContent) {
//     return <p></p>;
//   }

//   return (
//     <div
     
//       className="gr-bg p-2 md:py-3 md:px-8 flex items-center justify-center space-x-2 text-white font-albert text-[10px] md:text-lg font-medium"
//     >
//       <h1 className="">
//         {headerContent.title} 
//       </h1>
//       <Link
        
//         to="https://cal.com/indic-lancers-indicstartupkit/for-founders-uae?overlayCalendar=true"
//         onClick={handleScheduleClick}
//         className="flex items-center ml-0"
//       >
//         <span> {headerContent.subtitle} </span>
//         <img src={arrow} alt='down-arrow' className="w-6 lg:w-auto"/>
//       </Link>
      
//     </div>
//   );
// };

// export default Header;

// to="https://cal.com/indic-lancers-indicstartupkit/30min?overlayCalendar=true"
