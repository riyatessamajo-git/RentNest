# RentNest 🏡

RentNest is India's trusted platform for finding PG (Paying Guest) accommodations, hostels, and co-living spaces. It connects students, working professionals, and travelers with verified properties across India.

## Features

- **Search Properties**: Filter accommodations by city, area, maximum budget, and property type (Boys, Girls, Common).
- **Property Details**: View comprehensive details including photos, amenities, availability, pricing, and owner contact information.
- **Reviews & Ratings**: Read and write reviews with a 5-star rating system.
- **Direct Owner Contact**: Call or send messages directly to property owners from the app.
- **List Your Property**: Owners can easily list their properties, specifying amenities, rent, deposit, rooms available, and photos.

## Tech Stack (MERN)

- **Frontend**: React.js, Vite
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)

## Project Structure

The project is divided into two main directories:
- `rentnest-app/`: The React frontend application.
- `backend/`: The Node.js and Express backend server.

## Getting Started

Follow these instructions to set up the project locally.

### Prerequisites
- Node.js installed
- MongoDB installed and running locally, or a MongoDB URI for a cloud instance (e.g., MongoDB Atlas).

### Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create a `.env` file in the `backend` directory and add the necessary variables, such as:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/rentnest
   ```
4. Seed the database (Optional):
   You can populate the database with initial sample data using the seed script.
   ```bash
   node seed.js
   ```
5. Start the server:
   ```bash
   npm run dev
   ```
   *The backend will run on `http://localhost:5000`.*

### Frontend Setup

1. Navigate to the `rentnest-app` directory:
   ```bash
   cd rentnest-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on the port provided by Vite (usually `http://localhost:5173`).*

## API Endpoints (Backend)
- `API/USERS`: User registration, login, and profile management.
- `API/PROPERTIES`: CRUD operations for property listings, searching properties, and submitting reviews.

## License
This project is open-source and available under the MIT License.
