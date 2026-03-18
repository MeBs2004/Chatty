# Chatty

Production-style real-time chat app (MERN + Socket.io) built for a developer portfolio.

## Features

- JWT auth + bcrypt password hashing
- Protected API routes
- User list, private chats, message history in MongoDB
- Real-time messaging with typing indicators + read receipts
- Message edit/delete + emoji reactions
- Group chats (create via UI)
- File/image sharing (uploads + attachments)
- Message search (per chat)
- Modern responsive dashboard UI + dark/light mode
- Marketing website pages (Features/Pricing/Support/About/FAQ) with animations

## Project structure

- `client/` React (Vite) + Tailwind
- `server/` Node + Express + MongoDB (Mongoose) + Socket.io

## Run locally

### Prereqs

- Node.js 18+
- MongoDB running locally **or** a MongoDB Atlas connection string

### 1) Server

```bash
cd server
cp .env.example .env
# Edit .env (set MONGODB_URI + JWT_SECRET at minimum)
npm install
npm run dev
```

Server runs on `http://localhost:5050` (configurable via `PORT`) and exposes:

- `GET /api/health`
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `POST /api/uploads` (authenticated, multipart)

### 2) Client

```bash
cd ../client
cp .env.example .env
npm install
npm run dev
```

Client runs on `http://localhost:5174` (configured in `client/package.json`).

## Notes

- The client stores an access token in `localStorage` (for Socket.io auth) and also receives an `httpOnly` cookie for API calls.
- For a “pure cookie-only” approach, you can swap Socket.io auth to use a dedicated short-lived socket token endpoint later.

