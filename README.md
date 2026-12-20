# Student Management REST API

Node.js · Express.js · PostgreSQL · Prisma ORM · bcrypt · JWT · Zod

## Setup
1. Install PostgreSQL and create a database: `CREATE DATABASE student_db;`
2. `npm install`
3. Copy `.env.example` to `.env` and set `DATABASE_URL` and `JWT_SECRET` (never commit `.env`).
4. `npx prisma migrate dev --name init`
5. `npm run dev` (server on http://localhost:3000)

## Endpoints
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | No | Register user (password hashed with bcrypt) |
| POST | /api/auth/login | No | Login, returns JWT |
| GET | /api/auth/profile | Yes | Current user profile |
| POST | /api/students | Yes | Create student |
| GET | /api/students | Yes | List students (`page`, `limit`, `search`) |
| GET | /api/students/:id | Yes | Get one student |
| PUT | /api/students/:id | Yes | Update student (partial) |
| DELETE | /api/students/:id | Yes | Delete student |

Send the token as `Authorization: Bearer <token>`.

## Testing
Import `postman/StudentAPI.postman_collection.json` into Postman. Run **Login** first; it saves the token automatically.
