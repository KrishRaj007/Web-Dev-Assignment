# PRD: Secure Connect and Communication Platform (Lab Assignment 4)

## Overview
A secure backend and real-time communication platform built with Node.js, Express.js, MongoDB/Mongoose, bcrypt, jsonwebtoken (JWT), Socket.IO, Node.js EventEmitter, and dotenv.

## Scope & Requirements
1. **Authentication (`routes/authRoutes.js`, `models/User.js`)**:
   - `POST /api/auth/signup` — password hashing with `bcrypt`, returns `201` `{ message, id, username, email }`.
   - `POST /api/auth/login` — verifies credentials, issues JWT (`jsonwebtoken`) in response body and `token` cookie.
2. **JWT Protection & RBAC (`middleware/auth.js`)**:
   - `verifyToken` — reads `Authorization: Bearer <token>` or `Cookie: token=...`, returns `403` `{ message: "No token provided" }` when absent.
   - `authorizeRoles(...roles)` — enforces role-based access control (e.g., `admin` route `GET /api/auth/users`).
3. **Secure Notes API (`routes/noteRoutes.js`, `models/Note.js`)**:
   - `POST /api/notes`, `GET /api/notes`, `GET /api/notes/:id`, `PUT /api/notes/:id`, `DELETE /api/notes/:id` scoped to note `owner` (or `admin`).
4. **Real-Time Chat (`server.js` with `socket.io`)**:
   - Room-based real-time messaging (`joinRoom`, `sendMessage`, `receiveMessage`) with console activity logging.
5. **Event-Driven Architecture (`events/appEvents.js`)**:
   - Uses Node.js `EventEmitter` to handle and log application lifecycle events (`userRegistered`, `userLoggedIn`, `noteCreated`, `noteDeleted`, `chatMessage`).
