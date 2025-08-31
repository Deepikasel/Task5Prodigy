🏨 Hotel Booking Platform – Backend API

Welcome to the Hotel Booking Platform Backend, a robust API designed for managing hotel rooms, bookings, and secure user access. Perfect for mini projects, hackathons, or as a foundation for a full-stack hotel booking system.

✨ Features

Secure Authentication – Users can register and log in with JWT-based authorization.

Hotel Management – Perform CRUD operations on hotel room listings.

Smart Search & Filters – Search available rooms by check-in/check-out dates and other criteria.

Booking System – Reserve rooms seamlessly through the API.

Account Security – Protect user data with proper validation and error handling.

Database Integration – Store and manage data using relational databases.

🛠 Tech Stack

Backend: Node.js, Express.js

Database: PostgreSQL / MySQL

Authentication: JWT (JSON Web Tokens)

ORM: Sequelize / TypeORM

Environment Management: dotenv

⚡ Installation

Clone the repository

git clone https://github.com/Deepikasel/Task5Prodigy
cd Task5Prodigy


Install dependencies

npm install


Configure environment variables

Create a .env file:

DB_HOST=<your_database_host>
DB_USER=<your_database_user>
DB_PASSWORD=<your_database_password>
DB_NAME=<your_database_name>
JWT_SECRET=<your_jwt_secret>
PORT=5000


Run the server

npm start


Server will be running at: http://localhost:5000

📦 API Endpoints

Auth: /api/auth/register, /api/auth/login

Rooms: /api/rooms (CRUD operations)

Bookings: /api/bookings (Create & View bookings)

💡 Contributing

Fork the repository.

Create a new branch: git checkout -b feature/xyz

Make your changes and commit: git commit -m "Add xyz feature"

Push to the branch: git push origin feature/xyz

Open a Pull Request.

📞 Contact

Developer: Deepika
Email: studiesfor456@gmail.com
