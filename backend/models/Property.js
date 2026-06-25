const mongoose = require("mongoose");

const ReviewSchema = new mongoose.Schema({
  user: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  text: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    default: () => {
      const options = { year: 'numeric', month: 'short' };
      return new Date().toLocaleDateString('en-US', options);
    },
  },
});

const PropertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  type: {
    type: String,
    enum: ["Boys", "Girls", "Common"],
    required: true,
  },
  distance: {
    type: Number,
    default: 1.0,
  },
  images: {
    type: [String],
    default: [],
  },
  description: {
    type: String,
  },
  amenities: {
    type: [String],
    default: [],
  },
  owner: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
  },
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  rating: {
    type: Number,
    default: 0,
  },
  deposit: {
    type: Number,
    default: 0,
  },
  advance: {
    type: Number,
    default: 0,
  },
  roomsAvail: {
    type: Number,
    default: 1,
  },
  availType: {
    type: String,
    default: "immediate",
  },
  availCustomDate: {
    type: String,
  },
  reviews: {
    type: [ReviewSchema],
    default: [],
  },
}, { timestamps: true });

module.exports = mongoose.model("Property", PropertySchema);
