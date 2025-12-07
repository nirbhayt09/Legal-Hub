# LegalHub - Incentivized Legal Services Marketplace

LegalHub is a full-stack web application prototype connecting citizens with legal service providers.

## Tech Stack
- **Frontend**: Next.js 14, Tailwind CSS, Lucide React
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB (Mocked/Local)

## Project Structure
- `backend/`: Express server, models, and API routes.
- `frontend/`: Next.js application, React components, and pages.

## Setup Instructions

### Prerequisites
- Node.js and npm must be installed on your machine.
- MongoDB should be running locally (default: `mongodb://localhost:27017/legalhub`) or configured via `.env`.

### 1. Setup Backend
```bash
cd backend
npm install
# Start the server (default port 5000)
npm start
# OR for development
npm run dev
```

### 2. Setup Frontend
```bash
cd frontend
npm install
# Start the Next.js dev server (default port 3000)
npm run dev
```

## Features Implemented
- **Landing Page**: Hero section, Search, Provider Showcase.
- **Authentication**: Dual login for Clients and Providers.
- **Client Dashboard**: Filters, Service Listings, AI Recommendation Widget.
- **Provider Dashboard**: Profile Stats, Gamification/Rewards Hub.
- **Interactive**: Chatbot Widget, Booking Modal UI.

## Notes
- This is a prototype. Payment gateways and AI logic are mocked.
- Ensure you have the `backend` running for the frontend to communicate with API endpoints (once fully integrated).
