# Event Registration & Seat Management System

## Project Overview

A full-stack app for a company that runs workshops and events with limited seats.

- **Admins** create, edit and cancel events, see statistics, and see who registered for each event.
- **Users** search and filter events, register for a seat, cancel their registration, and view their own events.

The backend enforces every business rule. The frontend shows the same rules, but the app does not depend on it for safety.

## Tech Stack

| Part | Technology | Why |
|---|---|---|
| Frontend | React, Vite, Tailwind CSS | Reusable components, fast setup and styling |
| Routing | React Router | Pages and role-protected routes |
| Backend | Node.js, Express 5 | REST API. Express 5 sends async errors to one error handler |
| Database | MongoDB, Mongoose | Schemas, unique indexes and atomic updates |
| Passwords | bcryptjs | Stores a hash instead of the plain password |
| Login | jsonwebtoken | Signed login token, valid for 1 day |

## Folder Structure

```
backend/
├── config/        Database connection
├── controllers/   Read the request and send the response
├── middleware/    Login check, role check, error handling
├── models/        User, Event, Registration
├── routes/        API URLs
├── services/      Seat and registration rules
├── app.js         Express setup
└── server.js      Connects the database and starts the server

frontend/src/
├── components/    Reusable UI parts
├── context/       Logged-in user
├── hooks/         Reusable React logic
├── pages/         Full screens
├── services/      API calls
└── utils/         Validation and date helpers
```

## Setup Instructions

### Requirements

- Node.js 22.12 or newer
- MongoDB running locally, or a MongoDB Atlas connection string

### 1. Clone the project

```bash
git clone https://github.com/jasmeet1179/Event-Management.git
cd Event-Management
```

### 2. Database

Start MongoDB on your computer, or create a free cluster on MongoDB Atlas and copy its connection string.

There is nothing to import. The `event_management` database, its collections and its indexes are created automatically when the backend runs.

### 3. Backend

```bash
cd backend
npm install
```

Copy `.env.example` to a new file named `.env` and set your own values:

| Variable | Meaning | Example |
|---|---|---|
| `PORT` | Backend port | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/event_management` |
| `JWT_SECRET` | Long random text used to sign login tokens | Your own secret |

```bash
npm run dev
```

The API runs at `http://localhost:5000`. Open `http://localhost:5000/api/health` to check it.

### 4. Frontend

Open a second terminal in the main folder:

```bash
cd frontend
npm install
```

Copy `.env.example` to a new file named `.env`:

| Variable | Meaning | Example |
|---|---|---|
| `VITE_API_URL` | Backend API address | `http://localhost:5000/api` |

```bash
npm run dev
```

Open `http://localhost:5173`. Create one account with the **Admin** role and one with the **User** role to try both sides.

## API Documentation

Send JSON bodies with `Content-Type: application/json`. Every route except register and login needs this header:

```
Authorization: Bearer <token>
```

### Authentication

| Method | URL | Access | Body |
|---|---|---|---|
| POST | `/api/auth/register` | Public | `name`, `email`, `password`, `role` (`user` or `admin`) |
| POST | `/api/auth/login` | Public | `email`, `password` |
| GET | `/api/auth/me` | Logged in | - |

Register and login return a `token` and the `user`.

### Events

| Method | URL | Access | Description |
|---|---|---|---|
| GET | `/api/events` | Logged in | List events. Users see active events, admins see all |
| GET | `/api/events/:id` | Logged in | One event |
| POST | `/api/events` | Admin | Create an event |
| PUT | `/api/events/:id` | Admin | Edit an event. Send all fields |
| DELETE | `/api/events/:id` | Admin | Cancel an event |

Body for create and edit:

```json
{
  "title": "React Advanced Workshop",
  "description": "Advanced React development workshop",
  "date": "2027-10-15T10:00:00+05:30",
  "location": "Conference Room A",
  "totalSeats": 50
}
```

Options for `GET /api/events`:

| Option | Values | Default |
|---|---|---|
| `search` | Part of the event name | - |
| `time` | `upcoming`, `past` | All |
| `availability` | `available`, `full` | All |
| `status` (admin only) | `active`, `cancelled` | All |
| `sort` | `date`, `name`, `seats` | `date` |
| `order` | `asc`, `desc` | `asc` |
| `page` | 1 or more | 1 |
| `limit` | 1 to 50 | 9 |

Example: `/api/events?search=react&time=upcoming&sort=seats&order=desc&page=1`

### Registrations

| Method | URL | Access | Description |
|---|---|---|---|
| POST | `/api/events/:id/register` | User | Register for an event |
| DELETE | `/api/events/:id/register` | User | Cancel own registration |
| GET | `/api/users/me/events` | User | Events I registered for |
| GET | `/api/events/:id/registrations` | Admin | Users registered for an event |

### Admin

| Method | URL | Access | Description |
|---|---|---|---|
| GET | `/api/admin/stats` | Admin | Total, active and cancelled events, and total registrations |

### Status codes

Errors are returned as `{ "message": "..." }`.

| Code | Meaning |
|---|---|
| 200, 201 | Success, created |
| 400 | Invalid data |
| 401 | Not logged in, or wrong email or password |
| 403 | The role is not allowed to do this |
| 404 | Not found |
| 409 | Not possible right now: full, duplicate, started or cancelled |
| 500 | Server or database error |

## Database Design

| Collection | Main fields |
|---|---|
| `users` | `name`, `email` (unique), `password` (hashed), `role` |
| `events` | `title`, `description`, `date`, `location`, `totalSeats`, `registeredSeats`, `status`, `createdBy` |
| `registrations` | `user`, `event` |

A registration links one user to one event. A unique index on `user` + `event` blocks duplicates.

`registeredSeats` is stored on the event so that checking and taking a seat can happen in one database operation.
