// import React from "react";
// import { google } from "googleapis";
// import serviceAccount from "../../inidic-10e30d1bf9eb.json";

// const ScheduleMeeting = () => {
//   const createEvent = async () => {
//     try {
//       const calendar = google.calendar({
//         version: "v3",
//         auth: new google.auth.JWT(
//           serviceAccount.client_email,
//           null,
//           serviceAccount.private_key,
//           ["https://www.googleapis.com/auth/calendar.events"]
//         ),
//       });

//       const event = {
//         summary: "Meeting with User",
//         location: "Online",
//         description: "Discuss project details.",
//         start: {
//           dateTime: "2025-01-11T10:00:00-07:00",
//           timeZone: "America/Los_Angeles",
//         },
//         end: {
//           dateTime: "2025-01-11T11:00:00-07:00",
//           timeZone: "America/Los_Angeles",
//         },
//         attendees: [{ email: "example@gmail.com" }], // Replace with user's email if needed
//       };

//       const response = await calendar.events.insert({
//         calendarId: "primary", // Replace with your specific calendar ID if needed
//         resource: event,
//       });

//       console.log("Event created:", response.data);
//       alert("Meeting scheduled successfully!");
//     } catch (error) {
//       console.error("Error creating event:", error);
//       alert("Failed to schedule the meeting. Please try again.");
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center p-4">
//       <h1 className="text-2xl font-bold mb-4">Schedule a Meeting</h1>

//       <button
//         onClick={createEvent}
//         className="bg-green-500 text-white px-4 py-2 rounded-md"
//       >
//         Schedule Meeting
//       </button>
//     </div>
//   );
// };

// export default ScheduleMeeting;
