# 🚗 UniLift — Campus Ridepooling System

UniLift is a **campus-exclusive ridepooling platform** designed to help students and faculty share rides, reduce commuting costs, and improve transportation efficiency within a university ecosystem.

The platform provides separate **Driver and Rider workflows**, allowing users to create rides, search for available rides, request bookings, manage ride status, and coordinate transportation through a centralized web application.

## ✨ Features

* 🔐 **JWT Authentication** — Secure user registration and login.
* 👥 **Driver & Rider Roles** — Users can dynamically switch between Driver and Rider workflows.
* 🚘 **Ride Management** — Create, edit, delete, and manage rides.
* 🔎 **Ride Search & Booking** — Riders can discover available rides and submit booking requests.
* 🪑 **Seat Management** — Seat-locking logic helps prevent overbooking during simultaneous requests.
* 🔄 **Ride Lifecycle** — Tracks rides through Upcoming, Ongoing, Completed, and Expired states.
* 💰 **Price & Route Negotiation** — Supports negotiation between riders and drivers.
* 💬 **Ride Session** — Provides a communication interface during ongoing rides.
* 📊 **Dynamic Dashboard** — Dashboard content changes based on the user's Driver/Rider mode.
* 🛡️ **Data Validation & Security** — Authentication middleware and database validation help maintain data integrity.
* 👨‍💼 **Admin Module** — Provides management capabilities for users, rides, and booking records.

## 🏗️ System Architecture

UniLift follows a **three-tier MERN architecture**:

```text
┌──────────────────────┐
│      React.js        │
│      Frontend        │
│  React Router/Axios  │
└──────────┬───────────┘
           │
           │ REST APIs
           ▼
┌──────────────────────┐
│   Node.js + Express  │
│      Backend         │
│ Auth / Business Logic│
└──────────┬───────────┘
           │
           │ Mongoose
           ▼
┌──────────────────────┐
│     MongoDB Atlas    │
│       Database       │
└──────────────────────┘
```

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router
* Axios
* Material UI / Bootstrap

### Backend

* Node.js
* Express.js
* REST APIs
* JWT Authentication

### Database

* MongoDB
* MongoDB Atlas
* Mongoose

### Deployment

* Frontend: Vercel
* Backend: Render

The project report documents the MERN architecture, React/Axios frontend, Express backend, MongoDB/Mongoose database layer, JWT authentication, and Vercel/Render deployment.

## 🔄 Application Workflow

```text
User Registration / Login
          │
          ▼
     Dashboard
          │
     ┌────┴────┐
     ▼         ▼
  Driver     Rider
     │         │
     ▼         ▼
Create Ride  Search Ride
     │         │
     │         ▼
     │      Request Booking
     │         │
     └────┬────┘
          ▼
   Booking Processing
          │
          ▼
    Ride Accepted
          │
          ▼
    Ongoing Ride
          │
          ▼
   Ride Completed
```

## 🗄️ Database Models

The core database consists of three primary entities:

### User

* Name
* Email
* Password
* Phone
* Role
* College information
* Driver details
* Rating information

### Ride

* Driver
* Source
* Destination
* Ride time
* Total seats
* Available seats
* Price
* Ride status

### Booking

* Ride
* Rider
* Driver
* Booking status
* Proposed price
* Proposed route

The project report defines the User, Ride, and Booking models and their relationships.

## 🔐 Security

UniLift uses **JWT-based authentication** to secure protected routes and verifies users before allowing ride creation or booking operations.

Backend middleware is also used for authentication, error handling, and CORS management.

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

* Node.js
* npm
* MongoDB / MongoDB Atlas

### Clone the Repository

```bash
git clone <repository-url>
cd UniLift
```

### Install Dependencies

Install the dependencies for the frontend and backend according to their respective project directories.

```bash
npm install
```

### Environment Variables

Create the required `.env` file for the backend and configure your MongoDB connection and JWT authentication settings.

Example:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

> Do not commit `.env` files or database credentials to GitHub.

### Run the Application

Start the backend and frontend using the project's configured development commands.

The frontend and backend can then be accessed through their respective local development ports.

## 📌 Future Improvements

Planned extensions include:

* 🤖 AI-based ride matching
* 💳 Payment gateway integration
* 📍 GPS-based live location tracking
* 🔔 Real-time notifications using Socket.io
* 📊 Analytical dashboard for administrators
* ⭐ Post-ride rating and review system

These are identified as future extensions in the project report and should not be considered completed features unless implemented in the current codebase.

## 👥 Contributors

* **Sneha Swarnkar**
* **Shreyasi Kathait**
* **Shriyansh Sharma**

## 🎓 Academic Project

UniLift was developed as a **B.Tech Computer Science & Engineering minor project at Medi-Caps University, Indore**.

---

⭐ If you find this project useful, consider giving the repository a star.
