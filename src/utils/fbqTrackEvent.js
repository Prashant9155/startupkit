// src/utils/fbqTrackEvent.js

/** @global fbq */
/* global fbq */

export const fbqTrackEvent = (eventName) => {
    if (typeof window !== "undefined" && typeof fbq !== "undefined") {
      fbq("track", eventName);
    } else {
      console.warn(`Facebook Pixel (fbq) is not defined. Event "${eventName}" not sent.`);
    }
  };
  