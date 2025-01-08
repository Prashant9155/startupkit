import React from "react";

function NewsletterSubscription() {
  return (
    <div className="md:mt-20 rounded-lg flex items-center justify-center px-9 py-24 bg-gradient-to-r from-indigo-500 to-purple-500">
      <div className="flex flex-col md:flex-row items-start md:items-center   space-y-6 md:space-y-0 md:space-x-6">
        {/* Text Section */}
        <div className="md:w-2/3">
          <h2 className="font-bold text-white font-albert text-3xl">
            Subscribe to our Newsletter
          </h2>
          <p className="text-[#ECECEC] mt-3 font-inter font-normal">
            Subscribe for updates: Stay informed about the latest investor
            updates, financial results, and announcements by subscribing to our
            newsletter.
          </p>
        </div>

        {/* Form Section */}
        <form className="flex">
          <input
            style={{ background: "rgba(255, 255, 255, 0.10)" }}
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-6 py-5 rounded-tl-lg rounded-bl-lg placeholder-white placeholder:text-sm placeholder:font-albert "
          />
          <button
            type="submit"
            className="bg-white font-bold font-inter  text-[#6927D2] px-4 py-2 rounded-r-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
}

export default NewsletterSubscription;
