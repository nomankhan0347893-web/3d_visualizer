# MoleculeLens

MoleculeLens is a highly-interactive, full-stack biological visualization platform. It dynamically generates rich insights and 3D structural data for any biological concept or molecule on demand using the Google Gemini API, and visualizes them in a beautiful, glassmorphic UI.

## Features
- **Generative Insights**: Enter any biological concept (e.g. "DNA Replication", "CRISPR") and MoleculeLens will synthesize a structured explanation, key facts, and identify related concepts.
- **3D Molecular Visualization**: Automatically retrieves and renders interactive 3D protein models when applicable.
- **Dynamic Repository**: Browse previously generated concepts in a Pinterest-style grid with category filtering.
- **Resilient Backend**: Built-in rate limiting and WebSocket-enabled connection pooling to Neon Serverless PostgreSQL.

## Prerequisites
- Node.js (v18+)
- A Neon Serverless PostgreSQL Database
- Google Gemini API Key

## Setup & Environment Variables

1. Clone the repository and install dependencies in both the `frontend` and `backend` directories.
```bash
cd frontend && npm install
cd ../backend && npm install
```

2. Create a `.env` file in the `backend` directory with the following variables:
```env
# The WebSocket-compatible Postgres connection string
DATABASE_URL="postgresql://user:password@endpoint.neon.tech/neondb?sslmode=require"

# Your Gemini API Key
GEMINI_API_KEY="your_api_key_here"

# (Optional) production frontend domain
ALLOWED_ORIGIN="https://your-frontend-domain.vercel.app"
```

## Running Locally

### 1. Database Setup
Push the Prisma schema to your database and generate the client:
```bash
cd backend
npx prisma db push
npx prisma generate
```

### 2. Start the Backend
```bash
cd backend
npm run dev
# The API will run on http://localhost:3000
```

### 3. Start the Frontend
```bash
cd frontend
npm run dev
# The React app will run on http://localhost:5175
```

## Deployment
- **Frontend**: The `frontend` folder includes a `vercel.json` configured for SPA routing. Connect the folder to Vercel and it will build out of the box using Vite.
- **Backend**: Deploy the `backend` folder to a service like Render or Railway. Make sure to set `DATABASE_URL`, `GEMINI_API_KEY`, and `ALLOWED_ORIGIN` in the deployment environment.
