require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");
const Property = require("./models/Property");

const ROOM_IMGS = [
  "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=700&q=80",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&q=80",
  "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=700&q=80",
  "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=700&q=80",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=700&q=80",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=700&q=80",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=700&q=80",
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=700&q=80",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&q=80",
  "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=700&q=80",
  "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=700&q=80",
  "https://images.unsplash.com/photo-1615873968403-89e068629265?w=700&q=80",
];

const seed = async () => {
  const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/rentnest";
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    // Clean up existing data
    await Property.deleteMany({});
    await User.deleteMany({});
    console.log("Existing listings and users deleted.");

    // Create a default Owner
    const defaultOwner = new User({
      name: "Rahul Menon",
      email: "owner@rentnest.in",
      phone: "+91 97456 78901",
      password: "password123", // Will be hashed by pre-save hook
      role: "owner",
      verified: true
    });
    await defaultOwner.save();
    console.log("Default Owner account created: owner@rentnest.in / password123");

    // Pre-populate properties
    const propertiesData = [
      {
        title: "Sunrise Ladies PG",
        location: "Koramangala, Bengaluru",
        city: "Bengaluru",
        price: 8500,
        type: "Girls",
        distance: 0.8,
        images: [ROOM_IMGS[0], ROOM_IMGS[7], ROOM_IMGS[2]],
        description: "A comfortable, well-maintained PG exclusively for ladies. Spacious rooms, home-cooked meals, and a safe environment in the heart of Koramangala. 24/7 security with CCTV.",
        amenities: ["WiFi", "AC", "Meals Included", "Laundry", "CCTV", "Parking"],
        owner: { name: "Priya Nair", phone: "+91 98453 12345", email: "priya.nair@gmail.com" },
        ownerId: defaultOwner._id,
        rating: 4.5,
        reviews: [
          { user: "Anjali M", rating: 5, text: "Excellent place! Very safe and clean. The food is homely and the owner is very supportive.", date: "Mar 2025" },
          { user: "Sneha R", rating: 4, text: "Good location, friendly atmosphere. Minor issues with hot water sometimes but overall a great stay.", date: "Jan 2025" },
        ],
        deposit: 17000,
        advance: 5000,
        roomsAvail: 3,
        availType: "immediate"
      },
      {
        title: "Greenleaf Co-Living",
        location: "Indiranagar, Bengaluru",
        city: "Bengaluru",
        price: 12000,
        type: "Common",
        distance: 1.2,
        images: [ROOM_IMGS[4], ROOM_IMGS[5], ROOM_IMGS[9]],
        description: "Modern co-living space with premium amenities. Perfect for working professionals. High-speed fiber internet, modern kitchen, and vibrant community events every weekend.",
        amenities: ["WiFi", "AC", "Gym", "Rooftop", "Meals Included", "Study Room", "Parking", "CCTV"],
        owner: { name: "Rahul Menon", phone: "+91 97456 78901", email: "owner@rentnest.in" },
        ownerId: defaultOwner._id,
        rating: 4.7,
        reviews: [
          { user: "Vikram S", rating: 5, text: "Best co-living in Indiranagar! The community is great and facilities are top notch.", date: "Apr 2025" },
          { user: "Divya K", rating: 4, text: "Great common areas. A bit pricey but worth it for the location and amenities.", date: "Feb 2025" },
        ],
        deposit: 24000,
        advance: 10000,
        roomsAvail: 2,
        availType: "immediate"
      },
      {
        title: "Blue Ridge Boys Hostel",
        location: "HSR Layout, Bengaluru",
        city: "Bengaluru",
        price: 7500,
        type: "Boys",
        distance: 2.1,
        images: [ROOM_IMGS[1], ROOM_IMGS[3], ROOM_IMGS[10]],
        description: "Budget-friendly hostel for gents. Close to IT parks and metro. Daily housekeeping, power backup, and a friendly warden. Monthly and daily plans available.",
        amenities: ["WiFi", "Power Backup", "TV Room", "Laundry", "Security"],
        owner: { name: "Suresh Kumar", phone: "+91 94456 23456", email: "suresh.k@gmail.com" },
        ownerId: defaultOwner._id,
        rating: 4.1,
        reviews: [{ user: "Arun P", rating: 4, text: "Good budget option. Clean rooms and friendly staff. Food could be better.", date: "Mar 2025" }],
        deposit: 15000,
        advance: 3000,
        roomsAvail: 5,
        availType: "immediate"
      },
      {
        title: "Harmony Home PG",
        location: "Ernakulam, Kochi",
        city: "Kochi",
        price: 7000,
        type: "Common",
        distance: 0.5,
        images: [ROOM_IMGS[7], ROOM_IMGS[5], ROOM_IMGS[6]],
        description: "Peaceful PG accommodation near Marine Drive. Ideal for students and working professionals. Clean, hygienic rooms with Kerala-style home food. Close to all amenities.",
        amenities: ["WiFi", "Meals Included", "Laundry", "CCTV", "Parking"],
        owner: { name: "Thomas Varghese", phone: "+91 99456 34567", email: "thomas.v@gmail.com" },
        ownerId: defaultOwner._id,
        rating: 4.3,
        reviews: [
          { user: "Nisha J", rating: 4, text: "Very homely atmosphere. The owner is helpful. Good food. Central location.", date: "May 2025" },
          { user: "Rohan M", rating: 5, text: "Perfect place for working professionals. Everything is well maintained.", date: "Apr 2025" },
        ],
        deposit: 14000,
        advance: 2000,
        roomsAvail: 1,
        availType: "immediate"
      },
      {
        title: "City Heights Ladies Hostel",
        location: "Thiruvananthapuram",
        city: "Thiruvananthapuram",
        price: 6500,
        type: "Girls",
        distance: 1.0,
        images: [ROOM_IMGS[2], ROOM_IMGS[8], ROOM_IMGS[0]],
        description: "Safe and affordable hostel for ladies in Trivandrum city. Well-connected to colleges and offices. Strict in-time policy, home-cooked meals, and daily housekeeping.",
        amenities: ["WiFi", "Meals Included", "CCTV", "Security", "Laundry"],
        owner: { name: "Leela Krishnan", phone: "+91 98562 45678", email: "leela.k@gmail.com" },
        ownerId: defaultOwner._id,
        rating: 4.4,
        reviews: [{ user: "Meera S", rating: 5, text: "Excellent hostel. Very safe and hygienic. The owner is like a mother.", date: "May 2025" }],
        deposit: 13000,
        advance: 3000,
        roomsAvail: 4,
        availType: "immediate"
      },
      {
        title: "Urban Den Co-Living",
        location: "Madhapur, Hyderabad",
        city: "Hyderabad",
        price: 11000,
        type: "Boys",
        distance: 0.3,
        images: [ROOM_IMGS[9], ROOM_IMGS[6], ROOM_IMGS[4]],
        description: "Premium co-living space in the heart of HITEC City. Designed for tech professionals with fast internet, work pods, and a vibrant social calendar.",
        amenities: ["WiFi", "AC", "Gym", "Work Pods", "Meals Included", "Rooftop", "Security"],
        owner: { name: "Aakash Reddy", phone: "+91 97345 56789", email: "aakash.r@urbanden.in" },
        ownerId: defaultOwner._id,
        rating: 4.6,
        reviews: [{ user: "Kiran T", rating: 5, text: "Amazing place! The work pods are fantastic for remote workers. Highly recommend.", date: "Apr 2025" }],
        deposit: 22000,
        advance: 5000,
        roomsAvail: 2,
        availType: "immediate"
      },
      {
        title: "Maple Grove PG",
        location: "Thrissur",
        city: "Thrissur",
        price: 6800,
        type: "Common",
        distance: 1.5,
        images: [ROOM_IMGS[3], ROOM_IMGS[11], ROOM_IMGS[7]],
        description: "A serene PG in Thrissur with well-ventilated rooms and lush surroundings. For students of nearby colleges. Nutritious meals, power backup, and a reading room.",
        amenities: ["WiFi", "Meals Included", "Power Backup", "Reading Room", "Laundry"],
        owner: { name: "Jose Mathew", phone: "+91 94345 67890", email: "jose.m@gmail.com" },
        ownerId: defaultOwner._id,
        rating: 4.2,
        reviews: [{ user: "Ananya C", rating: 4, text: "Nice and peaceful environment. Good for studying. Food is very good.", date: "Mar 2025" }],
        deposit: 13600,
        advance: 2000,
        roomsAvail: 3,
        availType: "immediate"
      },
      {
        title: "The Nest Premium PG",
        location: "Bandra, Mumbai",
        city: "Mumbai",
        price: 18000,
        type: "Common",
        distance: 0.4,
        images: [ROOM_IMGS[5], ROOM_IMGS[9], ROOM_IMGS[4]],
        description: "Luxury PG in Bandra West with sea views. Premium finishes, chef-prepared meals, concierge services, and a rooftop lounge. For those who want the best.",
        amenities: ["WiFi", "AC", "Rooftop", "Gym", "Parking"],
        owner: { name: "Neha Shah", phone: "+91 98200 78901", email: "neha.shah@thenest.in" },
        ownerId: defaultOwner._id,
        rating: 4.8,
        reviews: [{ user: "Arjun B", rating: 5, text: "Worth every rupee. Sea views are spectacular. The food is restaurant quality.", date: "May 2025" }],
        deposit: 36000,
        advance: 10000,
        roomsAvail: 1,
        availType: "immediate"
      },
      {
        title: "Scholar's Den Boys PG",
        location: "Anna Nagar, Chennai",
        city: "Chennai",
        price: 7200,
        type: "Boys",
        distance: 1.8,
        images: [ROOM_IMGS[10], ROOM_IMGS[1], ROOM_IMGS[3]],
        description: "Affordable and clean PG for male students and working professionals near Anna Nagar. Home-style South Indian food, quiet study environment and 24-hour water supply.",
        amenities: ["WiFi", "Meals Included", "Laundry", "CCTV", "Study Room"],
        owner: { name: "Balaji Rajan", phone: "+91 95000 11223", email: "balaji.r@gmail.com" },
        ownerId: defaultOwner._id,
        rating: 4.0,
        reviews: [{ user: "Prasanth K", rating: 4, text: "Good value for money. South Indian food is authentic. Decent internet speed.", date: "Feb 2025" }],
        deposit: 14400,
        advance: 3000,
        roomsAvail: 4,
        availType: "immediate"
      },
      {
        title: "Serene Stays Hostel",
        location: "Koregaon Park, Pune",
        city: "Pune",
        price: 9500,
        type: "Common",
        distance: 0.6,
        images: [ROOM_IMGS[8], ROOM_IMGS[4], ROOM_IMGS[11]],
        description: "Vibrant co-living hostel in Koregaon Park. Yoga deck, shared kitchen, weekly movie nights. Walking distance to cafes and the Osho Ashram. Perfect for creative professionals.",
        amenities: ["WiFi", "AC", "Parking", "Security", "Laundry"],
        owner: { name: "Preethi Sharma", phone: "+91 98765 44321", email: "preethi.s@sereinstays.in" },
        ownerId: defaultOwner._id,
        rating: 4.5,
        reviews: [{ user: "Lavanya T", rating: 5, text: "Love the vibe here! The yoga sessions in the morning are a great start to the day.", date: "Apr 2025" }],
        deposit: 19000,
        advance: 5000,
        roomsAvail: 2,
        availType: "immediate"
      }
    ];

    await Property.insertMany(propertiesData);
    console.log("Successfully seeded 10 properties!");
    mongoose.connection.close();
  } catch (err) {
    console.error("Seeding failed: ", err);
    mongoose.connection.close();
  }
};

seed();
