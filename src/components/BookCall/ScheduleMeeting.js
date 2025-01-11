import React, { useEffect } from "react";
import { gapi } from "gapi-script";

const CLIENT_ID =
  "697089206422-m79bc586v7f6tqv78btov3pn9j8tm3qn.apps.googleusercontent.com";
const API_KEY = "AIzaSyCqAJKYKkeeydBdIMYwWfHfkCjhbgRa9rU";
const SCOPES = "https://www.googleapis.com/auth/calendar.events";

const ScheduleMeeting = () => {
  useEffect(() => {
    const initClient = async () => {
      try {
        await gapi.load("client:auth2", async () => {
          await gapi.client.init({
            apiKey: API_KEY,
            clientId: CLIENT_ID,
            discoveryDocs: [
              "https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest",
            ],
            scope: SCOPES,
          });
          console.log("Google API client initialized");
        });
      } catch (error) {
        console.error("Error initializing Google API client", error);
      }
    };

    initClient();
  }, []);

  const createEvent = async () => {
    try {
      const event = {
        summary: "Meeting with User",
        location: "Online",
        description: "Discuss project details.",
        start: {
          dateTime: "2025-01-11T10:00:00-07:00",
          timeZone: "America/Los_Angeles",
        },
        end: {
          dateTime: "2025-01-11T11:00:00-07:00",
          timeZone: "America/Los_Angeles",
        },
        attendees: [{ email: "jha.gayatri10.com" }],
      };

      const response = await gapi.client.calendar.events.insert({
        calendarId: "primary",
        resource: event,
      });

      console.log("Event created:", response);
      alert("Meeting scheduled successfully!");
    } catch (error) {
      console.error("Error creating event:", error);
      alert("Failed to schedule the meeting. Please try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h1 className="text-2xl font-bold mb-4">Schedule a Meeting</h1>

      <button
        onClick={createEvent}
        className="bg-green-500 text-white px-4 py-2 rounded-md"
      >
        Schedule Meeting
      </button>
    </div>
  );
};

export default ScheduleMeeting;
