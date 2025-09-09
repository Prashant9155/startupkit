import React from "react";
import CallCalender from "./ScheduleMeeting";
import ScheduleMeeting from "./ScheduleMeeting";

const BookCall = () => {
  return (
    <div className="md:mt-36  my-12 mx-9">
      <div className="">
        <h1 className="md:text-4xl text-2xl font-bold font-albert text-center mb-4">
          Book a discovery call
        </h1>
        <p
          style={{
            color: "transparent",
            background: " linear-gradient(0deg, #A275DA 0%, #4141FA 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          className="md:text-2xl text-lg  font-bold font-albert text-center"
        >
          Connect with us to explore how StartupKit can elevate your brand
          through design that works.
          <br /> Schedule a call today and embark on a journey towards
          captivating visual experiences.
        </p>
      </div>
      <div>{/* <CallCalender /> */}</div>
      <div>{/* <ScheduleMeeting /> */}</div>
    </div>
  );
};

export default BookCall;
