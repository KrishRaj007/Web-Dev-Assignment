# PRD: Student Management REST API (Lab Assignment 2)

## Overview
A RESTful API built with Node.js and Express.js to manage student records using in-memory JSON/Array data (no database or Mongoose).

## Scope & Requirements
1. **Express Server (`app.js`)**: Parses JSON bodies, mounts custom logger middleware, mounts modular student routes under `/students`, and handles 404/500 errors.
2. **In-Memory Data (`data/students.js`)**: Stores initial student records (`id`, `name`, `course`) as an array.
3. **Custom Logger Middleware (`middleware/logger.js`)**: Logs HTTP method, request URL, and timestamp for every request.
4. **Modular Routing (`routes/studentRoutes.js`)**:
   - `GET /students` (`200`)
   - `GET /students/:id` (`200` / `404`)
   - `POST /students` (`201` / `400`)
   - `PUT /students/:id` (`200` / `400` / `404`)
   - `DELETE /students/:id` (`200` / `404`)
