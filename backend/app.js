const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 8080;

const rooms = [
  { id: "room-101", name: "Room 101", capacity: 4 },
  { id: "room-102", name: "Room 102", capacity: 8 },
  { id: "room-103", name: "Room 103", capacity: 6 },
  { id: "room-104", name: "Room 104", capacity: 12 },
  { id: "room-105", name: "Room 105", capacity: 10 }
];
const bookings = Object.fromEntries(rooms.map((room) => [room.id, []]));

app.use(express.json({ limit: "10kb" }));
app.use("/images", express.static(path.join(__dirname, "..", "images")));
app.use(express.static(path.join(__dirname, "..", "frontend")));

function isValidDate(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
}

function todayString() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function validateSlot(roomId, date, start, end) {
  if (!bookings[roomId]) return "Choose a valid room.";
  if (!isValidDate(date) || date < todayString()) return "Choose today or a future date.";
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(start) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(end)) {
    return "Enter a valid start and end time.";
  }
  if (start >= end) return "End time must be after start time.";
  return null;
}

function hasConflict(roomId, date, start, end) {
  return bookings[roomId].some((booking) =>
    booking.date === date && start < booking.end && end > booking.start
  );
}

app.get("/api/rooms", (request, response) => {
  response.json(rooms);
});

app.get("/api/availability", (request, response) => {
  const { room, date, start, end } = request.query;
  const error = validateSlot(room, date, start, end);
  if (error) return response.status(400).json({ available: false, message: error });

  const available = !hasConflict(room, date, start, end);
  response.json({
    available,
    message: available ? "This room is available for your selected time." : "That time is already booked. Please choose another."
  });
});

app.post("/api/bookings", (request, response) => {
  const { name, email, room, date, start, end, attendees } = request.body || {};
  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

  if (cleanName.length < 2 || cleanName.length > 80) {
    return response.status(400).json({ message: "Enter a name between 2 and 80 characters." });
  }
  if (cleanEmail.length > 120 || !/^[a-z0-9._%+-]+@cougarnet\.uh\.edu$/.test(cleanEmail)) {
    return response.status(400).json({ message: "Use a valid @cougarnet.uh.edu email address." });
  }
  const slotError = validateSlot(room, date, start, end);
  if (slotError) return response.status(400).json({ message: slotError });

  const roomDetails = rooms.find((item) => item.id === room);
  if (!Number.isInteger(attendees) || attendees < 1 || attendees > roomDetails.capacity) {
    return response.status(400).json({ message: `Enter a group size from 1 to ${roomDetails.capacity}.` });
  }
  if (hasConflict(room, date, start, end)) {
    return response.status(409).json({ message: "That room is already booked for this time. Please choose another." });
  }

  bookings[room].push({
    name: cleanName,
    email: cleanEmail,
    date,
    start,
    end,
    attendees
  });
  response.status(201).json({
    message: `You're all set, ${cleanName}. Your ${roomDetails.name} reservation is confirmed for ${date} from ${start} to ${end}.`
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`UH Sugar Land Student Center is running at http://localhost:${PORT}`);
  });
}

module.exports = app;
