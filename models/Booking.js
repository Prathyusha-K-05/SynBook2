// models/Booking.js
import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"]
  },
  email: {
    type: String,
    required: [true, "Email is required"]
  },
  event: {
    type: String,
    required: [true, "Event name is required"]
  },
  ticketType: {
    type: String,
    default: "Regular"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export const Booking = mongoose.model("Booking", bookingSchema);
