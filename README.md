# HICT32022 — Web Application Development

Team lab project for HICT32022. Built incrementally week by week.

## Current features
- **GET/POST `/api/books`** — basic in-memory book list (Week 2/3)
- **POST `/login`** — validates credentials and issues a JWT (Week 4)
- **GET `/dashboard`** — protected route, requires a valid `Authorization: Bearer <token>` header (Week 4)

## Setup

```bash
npm install
node server.js
```

Server runs on `http://localhost:3000`.

## Test login (Thunder Client / curl)

Login:
```
POST /login
{ "username": "kamal", "password": "1234" }
```

Copy the returned `token`, then send:
```
GET /dashboard
Authorization: Bearer <token>
```

## Structure

```
data.js             — mock users array
middleware/auth.js  — JWT verification middleware
server.js           — Express app, routes
```
