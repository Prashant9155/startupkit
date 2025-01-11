const createGoogleMeetEvent = () => {
  const event = {
    summary: "Google Meet Meeting",
    description: "A meeting scheduled via Google Calendar API.",
    start: {
      dateTime: "2025-01-15T10:00:00-07:00", // ISO 8601 format
      timeZone: "America/Denver",
    },
    end: {
      dateTime: "2025-01-15T11:00:00-07:00",
      timeZone: "America/Denver",
    },
    conferenceData: {
      createRequest: {
        requestId: "sample123", // Unique request ID
      },
    },
    attendees: [{ email: "attendee@example.com" }], // Add attendees
  };

  gapi.client.calendar.events
    .insert({
      calendarId: "primary",
      resource: event,
      conferenceDataVersion: 1, // Enables Google Meet link creation
    })
    .then((response) => {
      console.log("Event created: ", response.result);
      alert(`Event created: ${response.result.htmlLink}`);
    })
    .catch((err) => {
      console.error("Error creating event: ", err);
    });
};
