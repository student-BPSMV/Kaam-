# MERN Todo App

MongoDB + Express + React + Node.js

## Setup

### 1. MongoDB
Local MongoDB chalu rakho (ya MongoDB Atlas ka URI use karo).
`backend/.env` me `MONGO_URI` set karo.

### 2. Backend
cd backend
npm install
npm run dev        # http://localhost:5000

### 3. Frontend (naye terminal me)
cd frontend
npm install
npm run dev        # http://localhost:5173

## API
GET    /api/todos
POST   /api/todos        { "title": "..." }
PUT    /api/todos/:id    { "title"?: "...", "completed"?: true/false }
DELETE /api/todos/:id
