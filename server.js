// server.js
import dotenv from "dotenv"
import express from "express"
import {Booking} from "./models/Booking.js"
import {connectDB} from"./config/db.js"

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
//connect to mongoDB

connectDB();

// Default Route
app.get("/", (req, res) => {
  res.send("Synergia Event Booking API (MongoDB) is running!");
});


// GET - All Bookings
app.get("/syn/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json({ total: bookings.length, data: bookings });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

// POST - Create Booking
app.post("/syn/bookings", async (req, res) => {
  try {
    const { name, email, event, ticketType } = req.body;
    if (!name || !email || !event) {
      return res.status(400).json({ error: "Name, Email, and Event are required." });
    }

    const newBooking = new Booking({ name, email, event, ticketType });
    const savedBooking = await newBooking.save();

    res.status(201).json({ message: "Booking created successfully!", data: savedBooking });
  } catch (err) {
    res.status(500).json({ error: "Failed to create booking" });
  }
});

// PUT - Update Booking
app.put("/syn/bookings/:id", async (req, res) => {
  try {
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedBooking) return res.status(404).json({ error: "Booking not found." });
    res.status(200).json({ message: "Booking updated successfully.", data: updatedBooking });
  } catch (err) {
    res.status(500).json({ error: "Error updating booking." });
  }
});

// DELETE - Cancel Booking
app.delete("/syn/bookings/:id", async (req, res) => {
  try {
    const deleted = await Booking.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Booking not found." });
    res.status(200).json({ message: "Booking deleted successfully.", data: deleted });
  } catch (err) {
    res.status(500).json({ error: "Error deleting booking." });
  }
});

// SEARCH - by Email
app.get("/syn/bookings/search", async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ error: "Email query parameter is required." });

    const results = await Booking.find({ email: { $regex: email, $options: "i" } });
    res.status(200).json({ total: results.length, data: results });
  } catch (err) {
    res.status(500).json({ error: "Error searching bookings." });
  }
});

// FILTER - by Event
app.get("/syn/bookings/filter", async (req, res) => {
  try {
    const { event } = req.query;
    if (!event) return res.status(400).json({ error: "Event query parameter is required." });

    const results = await Booking.find({ event: { $regex: event, $options: "i" } });
    res.status(200).json({ total: results.length, data: results });
  } catch (err) {
    res.status(500).json({ error: "Error filtering bookings." });
  }
});

// GET - Booking by ID
app.get("/syn/bookings/:id", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ error: "Booking not found." });
    res.status(200).json(booking);
  } catch (err) {
    res.status(500).json({ error: "Error retrieving booking." });
  }
});

// Server Start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));