# SkinSense AI - Hackathon Boilerplate
This repo contains a minimal React + Node.js boilerplate to demo an AI-powered skincare assistant.

## What is included
- backend/ : Express server with two routes:
  - POST /api/analyze  -> sends image to Google Vision API (requires VISION_API_KEY)
  - POST /api/chat     -> sends a prompt to Gemini-like endpoint (requires GEMINI_API_KEY)
- frontend/ : Vite + React app with pages to upload an image, view results, and request a routine.

## Quick start (local)
1. Copy `.env.example` in `backend/` to `.env` and add your keys.
2. Install backend:
   ```bash
   cd backend
   npm install
   npm start
   ```
3. Install frontend:
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
4. Open the frontend (Vite will show URL, usually http://localhost:5173). Use the Upload page to paste a public image URL.

## Notes
- The Google Vision and Gemini API request/response shapes may differ depending on your API plan; adjust the request bodies if needed.
- For a quick demo without keys, you can skip backend calls and mock results in the frontend.
