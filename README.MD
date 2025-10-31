# Synergia Event Booking API (MongoDB)

## Description
This is a Node.js + Express REST API for managing Synergia event bookings, connected to MongoDB using Mongoose.  
It allows CRUD operations along with filtering and search capabilities.

## Setup Instructions

### Clone Repository
```bash
git clone https://github.com/Prathyusha-K-05/SynBook2.git
cd SynBook2
```

### Install Dependencies
```bash
npm install
```

### Setup Environment Variables
Create a `.env` file:
```env
PORT=<portnumber>
MONGO_URI=url
```

### Start the Server
```bash
# Using nodemon
nodemon server.js

# Using npm scripts
npm run dev
# or
npm start
```
## API (examples)
- GET /syn/bookings — list bookings
- POST /syn/bookings — create booking (JSON body: name, email, event, ticketType)
- GET /syn/bookings/:id — get by id
- PUT /syn/bookings/:id — update
- DELETE /syn/bookings/:id — delete
- GET /syn/bookings/search?email=... — search by email
- GET /syn/bookings/filter?event=... — filter by event