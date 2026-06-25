const express = require("express");
const router = express.Router();
const Property = require("../models/Property");
const Message = require("../models/Message");
const { auth, checkOwner } = require("../middleware/auth");

// @route   GET /api/properties
// @desc    Get all properties with filters & sorting
// @access  Public
router.get("/", async (req, res) => {
  const { loc, minPrice, maxPrice, type, sort } = req.query;
  try {
    let query = {};

    // Location filter (city or location)
    if (loc && loc.trim() !== "") {
      const searchRegex = new RegExp(loc.trim(), "i");
      query.$or = [
        { city: searchRegex },
        { location: searchRegex }
      ];
    }

    // Price range filter
    const min = parseInt(minPrice) || 0;
    const max = parseInt(maxPrice) || 1000000;
    query.price = { $gte: min, $lte: max };

    // Type filter
    if (type && type !== "All") {
      query.type = type;
    }

    // Sorting
    let sortQuery = {};
    if (sort === "price-asc") {
      sortQuery.price = 1;
    } else if (sort === "price-desc") {
      sortQuery.price = -1;
    } else if (sort === "rating") {
      sortQuery.rating = -1;
    } else if (sort === "distance") {
      sortQuery.distance = 1;
    } else {
      sortQuery.createdAt = -1; // Default
    }

    const properties = await Property.find(query).sort(sortQuery);
    res.json(properties);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching properties." });
  }
});

// @route   GET /api/properties/:id
// @desc    Get property by ID
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found." });
    }
    res.json(property);
  } catch (err) {
    console.error(err);
    if (err.kind === "ObjectId") {
      return res.status(404).json({ message: "Property not found." });
    }
    res.status(500).json({ message: "Server error fetching property." });
  }
});

// @route   POST /api/properties
// @desc    Create a new property listing
// @access  Private (Owner only)
router.post("/", auth, checkOwner, async (req, res) => {
  const {
    title,
    location,
    city,
    price,
    type,
    images,
    description,
    amenities,
    deposit,
    advance,
    roomsAvail,
    availType,
    availCustomDate,
  } = req.body;

  try {
    const newProperty = new Property({
      title,
      location,
      city,
      price,
      type,
      distance: +(Math.random() * 3 + 0.2).toFixed(1), // Random distance for realistic data
      images,
      description,
      amenities,
      deposit: deposit || 0,
      advance: advance || 0,
      roomsAvail: roomsAvail || 1,
      availType: availType || "immediate",
      availCustomDate,
      owner: {
        name: req.user.name,
        phone: req.user.phone,
        email: req.user.email,
      },
      ownerId: req.user.id,
      rating: 0,
      reviews: [],
    });

    const property = await newProperty.save();
    res.status(201).json(property);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error creating property listing." });
  }
});

// @route   PUT /api/properties/:id
// @desc    Update a property listing
// @access  Private (Owner only, owner check)
router.put("/:id", auth, checkOwner, async (req, res) => {
  const {
    title,
    location,
    city,
    price,
    type,
    images,
    description,
    amenities,
    deposit,
    advance,
    roomsAvail,
    availType,
    availCustomDate,
  } = req.body;

  try {
    let property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found." });
    }

    // Check ownership
    if (property.ownerId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized. You do not own this listing." });
    }

    // Update fields
    property.title = title || property.title;
    property.location = location || property.location;
    property.city = city || property.city;
    property.price = price || property.price;
    property.type = type || property.type;
    property.images = images || property.images;
    property.description = description !== undefined ? description : property.description;
    property.amenities = amenities || property.amenities;
    property.deposit = deposit !== undefined ? deposit : property.deposit;
    property.advance = advance !== undefined ? advance : property.advance;
    property.roomsAvail = roomsAvail !== undefined ? roomsAvail : property.roomsAvail;
    property.availType = availType || property.availType;
    property.availCustomDate = availCustomDate || property.availCustomDate;

    await property.save();
    res.json(property);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error updating property listing." });
  }
});

// @route   DELETE /api/properties/:id
// @desc    Delete a property listing
// @access  Private (Owner only, owner check)
router.delete("/:id", auth, checkOwner, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found." });
    }

    // Check ownership
    if (property.ownerId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized. You do not own this listing." });
    }

    await Property.deleteOne({ _id: req.params.id });
    res.json({ message: "Property listing removed." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error deleting property listing." });
  }
});

// @route   POST /api/properties/:id/reviews
// @desc    Add a review to a property
// @access  Public (or Private, let's keep it open or auth, auth is cleaner. Let's make it Public but optionally save name if they submit)
router.post("/:id/reviews", async (req, res) => {
  const { user, rating, text } = req.body;
  if (!user || !rating || !text) {
    return res.status(400).json({ message: "Please enter user name, rating, and review text." });
  }

  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found." });
    }

    const newReview = {
      user,
      rating: Number(rating),
      text,
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short" }),
    };

    property.reviews.push(newReview);

    // Recalculate average rating
    const totalRating = property.reviews.reduce((sum, rev) => sum + rev.rating, 0);
    property.rating = +(totalRating / property.reviews.length).toFixed(1);

    await property.save();
    res.status(201).json(property);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error adding review." });
  }
});

// @route   POST /api/properties/:id/messages
// @desc    Submit an inquiry message to owner
// @access  Public
router.post("/:id/messages", async (req, res) => {
  const { senderName, senderEmail, senderPhone, message } = req.body;
  if (!senderName || !message) {
    return res.status(400).json({ message: "Please provide your name and message." });
  }

  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found." });
    }

    const newMessage = new Message({
      propertyId: property._id,
      ownerId: property.ownerId,
      senderName,
      senderEmail,
      senderPhone,
      message,
    });

    await newMessage.save();
    res.status(201).json({ message: "Inquiry sent successfully." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error submitting message." });
  }
});

module.exports = router;
