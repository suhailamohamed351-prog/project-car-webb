# AUTOVEX — Premium Car Dealership

AUTOVEX is a full-stack dealership website built with React, Tailwind CSS, Node.js, Express and MongoDB. Customers can browse and filter inventory, submit vehicle enquiries, and request a viewing or test drive. Administrators can manage vehicles, enquiries and appointment requests.

## Requirements

- Node.js 18 or later
- npm
- MongoDB locally or a MongoDB Atlas connection string

## Getting started

1. Install the root and application dependencies:

   ```bash
   npm install
   npm run install:all
   ```

2. Create the backend environment file:

   ```powershell
   Copy-Item server\.env.example server\.env
   ```

   Set `MONGO_URI` to your MongoDB connection string and replace `JWT_SECRET` with a long, unique secret. Never commit `.env` files.

3. Start the API and frontend:

   ```bash
   npm run dev
   ```

   The frontend is available at [http://localhost:5173](http://localhost:5173); the API runs at [http://localhost:5000](http://localhost:5000). The API health check is `/api/health`.

To run either application separately, use `npm run dev --prefix server` or `npm run dev --prefix client`.

## Deploying to Vercel

Deploy the frontend and API as two Vercel projects from this repository:

1. Import the repository in Vercel and set the project's **Root Directory** to `server`. Vercel detects the Express app in `src/server.js`.
2. Set the API project's environment variables:
   - `MONGO_URI`: a MongoDB Atlas connection string (not a localhost URL).
   - `JWT_SECRET`: a long, unique secret.
   - `CLIENT_URL`: the exact production origin of the frontend, such as `https://autovex.vercel.app`.
3. Import the same repository again as a frontend project and set its **Root Directory** to `client`. Set `VITE_API_URL` to the API deployment URL ending in `/api`, for example `https://autovex-api.vercel.app/api`.
4. Deploy the frontend. If its production URL was not known when configuring the API, update `CLIENT_URL` to that URL and redeploy the API.

The frontend's `vercel.json` enables client-side routing on page refresh. Set environment variables in Vercel's project settings for Production and Preview as appropriate; never commit secrets or `.env` files.

## Features

- Responsive home, about, services, collection, vehicle details, contact, authentication, booking and admin pages.
- Search and filter inventory by make, fuel type and transmission; sort by featured status, year or price.
- Vehicle enquiry forms and viewing/test-drive appointment requests persisted in MongoDB.
- Appointment requests are pending until dealership staff confirm them; no online payment is taken.
- Customer registration and login with bcrypt password hashing and JWT authentication.
- Admin-only vehicle, enquiry and appointment management.
- Sample vehicles are used when live inventory is empty or the API is unavailable. Sample vehicles cannot be booked.
- Framer Motion page transitions, scroll reveals, responsive navigation and reduced-motion support.

## Administrator access

Register a customer account, then promote that user to `admin` in the MongoDB `users` collection by setting `role` to `admin`. There is no default administrator account or password.

## Configuration

The backend reads `PORT`, `MONGO_URI`, `JWT_SECRET` and `CLIENT_URL` from `server/.env`. The frontend API defaults to `http://localhost:5000/api`; set `VITE_API_URL` in the client environment when deploying the API elsewhere.

Vehicle photographs are referenced by URL. For production, use a managed image storage service and configure HTTPS, restricted CORS origins, secure secrets, rate limiting, backups and production logging.
