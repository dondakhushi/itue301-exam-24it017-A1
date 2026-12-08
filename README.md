# SwiftParcel - Courier Booking & Tracking System

## Project Overview

SwiftParcel is a starter project for the CHARUSAT ITUE301 practical examination. It provides separate frontend and backend applications; examination features can be added later.

## Technology Stack

- Frontend: React, React Router, and Vite
- Backend: Node.js, Express, and Mongoose
- Database: MongoDB

Use a current Node.js LTS release. Vite requires Node.js 20.19+ or 22.12+.

## Folder Structure

```text
SwiftParcel/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       └── pages/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── events/
│   ├── listeners/
│   ├── middleware/
│   ├── models/
│   └── routes/
├── .gitignore
└── README.md
```

## Frontend Installation

From the project root:

```sh
cd frontend
npm install
```

## Backend Installation

In a second terminal, from the project root:

```sh
cd backend
npm install
```

Seed the three sample hubs (safe to repeat; existing matching records are preserved):

```sh
npm run seed:hubs
```

## MongoDB Setup

Install and start MongoDB Community Server for your operating system. On macOS with Homebrew, install Homebrew if needed, then run:

```sh
brew tap mongodb/brew
brew install mongodb-community@8.0
brew services start mongodb-community@8.0
```

The backend reads `MONGO_URI` from `backend/.env`; the example points to `mongodb://127.0.0.1:27017/swiftparcel`. Confirm MongoDB is running before starting the API.

## Environment Variables

Copy `frontend/.env.example` to `frontend/.env` if you need to change the frontend API URL. Copy `backend/.env.example` to `backend/.env` and replace `JWT_SECRET` with a private random value before starting the backend. Real `.env` files are ignored by Git.

The frontend variable is `VITE_API_URL`. The backend variables are `PORT`, `MONGO_URI`, and `JWT_SECRET`. Replace the example JWT secret with a secure private value before using authentication.

## How to Run the Project

Start the backend in one terminal:

```sh
cd backend
npm run dev
```

The health endpoint is available at `http://localhost:5001/api/v1/health`.

Start the frontend in another terminal:

```sh
cd frontend
npm run dev
```

Vite prints the local frontend URL in the terminal. To create and preview a production build, run `npm run build` and `npm run preview` from `frontend`.

## Backend API

The API base URL is `http://localhost:5001/api/v1`.

| Method | Path | Access |
| --- | --- | --- |
| `POST` | `/auth/register` | Public |
| `POST` | `/auth/login` | Public |
| `GET` | `/hubs` | Public |
| `PATCH` | `/hubs/:id` | Agent or admin |
| `POST` | `/parcels` | Customer |
| `GET` | `/parcels/my` | Customer |
| `PATCH` | `/parcels/:id/cancel` | Owner of a booked parcel |
| `PATCH` | `/parcels/:id/status` | Agent or admin |

Send the login token on protected requests as `Authorization: Bearer <token>`. Registration accepts `name`, `email`, and `password`; the server always assigns the customer role. Parcel creation accepts `originHubId`, `destinationCity`, `weightKg` (a JSON number from 0.1 to 30), and `serviceType` (`standard` or `express`). The server checks that the origin hub exists and is operational, calculates the charge, and creates a unique tracking ID.

Successful registration and parcel creation return `201`; successful reads and updates return `200`. Invalid requests and invalid parcel transitions return `400`, missing or invalid credentials return `401`, disallowed roles return `403`, missing records/routes return `404`, and duplicate accounts or tracking IDs return `409`. Errors use a JSON `success: false` response and never include raw database errors or server stack traces.

## MongoDB Models

The Mongoose schemas define the shape and validation rules for customers, hubs, and parcels. Each model maps a schema to a MongoDB collection. Parcel documents reference their customer and origin hub by ObjectId; parcel listings use `populate()` to include the hub name and city. A compound index on customer and newest-first creation time supports efficient customer parcel history queries.

The `backend/scripts/seedHubs.js` script adds three demo hubs, including one non-operational hub. It uses upserts that preserve existing matching hub records.
