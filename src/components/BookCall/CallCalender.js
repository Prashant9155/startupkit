import React, { useEffect } from "react";
import { gapi } from "gapi-script";

const CallCalender = () => {
  const CLIENT_ID =
    "778528622684-t2s37vq564s5e3574pce7fug4fjkkuqo.apps.googleusercontent.com";
  const API_KEY = "AIzaSyAArkHLsrHXXC64zd3QdZTVYTe2DfUF-aY";
  const SCOPES = "https://www.googleapis.com/auth/calendar.events";

  useEffect(() => {
    const initClient = () => {
      gapi.client.init({
        apiKey: API_KEY,
        clientId: CLIENT_ID,
        discoveryDocs: [
          "https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest",
        ],
        scope: SCOPES,
      });
    };
    gapi.load("client:auth2", initClient);
  }, []);

  const handleAuthClick = () => {
    gapi.auth2
      .getAuthInstance()
      .signIn()
      .then(() => {
        console.log("Signed in!");
      });
  };

  const handleSignOutClick = () => {
    gapi.auth2
      .getAuthInstance()
      .signOut()
      .then(() => {
        console.log("Signed out!");
      });
  };

  const createEvent = () => {
    const event = {
      summary: "Intro Call with Pratyush Anand",
      location: "Google Meet",
      description: "A 30-minute introduction call.",
      start: {
        dateTime: "2024-12-29T08:30:00+05:30", // Replace with user-selected date and time
        timeZone: "Asia/Kolkata",
      },
      end: {
        dateTime: "2024-12-29T09:00:00+05:30", // Replace with user-selected date and time
        timeZone: "Asia/Kolkata",
      },
      attendees: [{ email: "example@example.com" }], // Replace with user email
    };

    gapi.client.calendar.events
      .insert({
        calendarId: "primary",
        resource: event,
      })
      .then((response) => {
        console.log("Event created:", response);
        alert("Event booked successfully!");
      })
      .catch((error) => {
        console.error("Error creating event:", error);
        alert("Failed to book the event.");
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen mt-24 py-20 bg-gradient-to-r from-purple-500 to-blue-500">
      <div className="w-11/12 bg-white shadow-lg rounded-md p-6">
        {/* Google Calendar iFrame */}
        <iframe
          src="https://calendar.google.com/calendar/embed?src=YOUR_CALENDAR_ID&ctz=TIME_ZONE"
          style={{
            border: 0,
            width: "100%",
            height: "600px",
          }}
          frameBorder="0"
          scrolling="no"
        ></iframe>
      </div>
    </div>
  );
};

export default CallCalender;
