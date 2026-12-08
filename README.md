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

## MongoDB Setup

Install and start MongoDB Community Server for your operating system. On macOS with Homebrew, install Homebrew if needed, then run:

```sh
brew tap mongodb/brew
brew install mongodb-community@8.0
brew services start mongodb-community@8.0
```

The backend uses `mongodb://127.0.0.1:27017/swiftparcel` by default, so no backend `.env` file is needed for local defaults. Confirm MongoDB is running before relying on database-backed features.

## Environment Variables

Copy `frontend/.env.example` to `frontend/.env` and `backend/.env.example` to `backend/.env` when local overrides are needed. Real `.env` files are ignored by Git.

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
