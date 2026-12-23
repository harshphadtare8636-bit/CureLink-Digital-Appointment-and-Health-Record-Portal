
# CureLink — Medical Records Backend

## Overview
CureLink is a digital healthcare portal designed to support medical record management, doctor consultations, and patient access to medical history.

This backend provides APIs for creating medical records and retrieving consultation history.

## Features
- JWT-based authentication
- Role-based access for doctors and patients
- Create medical records for consultations
- Store diagnosis, prescriptions, notes, and consultation dates
- Retrieve patient or doctor medical history
- Retrieve an individual medical record with access restrictions
- Pagination for medical history
- MongoDB database integration
- Request validation and error handling

## Technology Stack
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- Helmet
- CORS

## Project Structure
- config/ — Database configuration
- controllers/ — Medical record API logic
- middleware/ — Authentication and authorization
- models/ — Mongoose schemas
- routes/ — API routes
- server.js — Application entry point

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | / | Check API status |
| POST | /api/medical-records | Create a medical record (doctor only) |
| GET | /api/medical-records/me | Get the logged-in user's history |
| GET | /api/medical-records/:id | Get an authorized individual record |

Protected endpoints require a valid JWT in the Authorization header:

Bearer YOUR_JWT_TOKEN

## Setup Instructions

1. Install Node.js and MongoDB Atlas access.
2. Open the medical-records-backend directory.
3. Install dependencies:

   npm install

4. Create a `.env` file using the required environment variables.
5. Start the backend:

   npm start

Use `npm run dev` if your project has a development script configured.

## Environment Variables

Configure these in your local `.env` file:
- PORT
- MONGODB_URI
- JWT_SECRET
- FRONTEND_ORIGIN

Never commit `.env` or expose database credentials and JWT secrets.

## Security Notes
- Protected routes use authentication middleware.
- Record access is filtered by the authenticated user's role and ID.
- Request size is limited.
- Helmet security headers are enabled.
- Production deployment requires additional validation and appointment-level authorization checks.

## Disclaimer
This project is intended for academic and demonstration purposes. Use fictional patient data during development and testing.
