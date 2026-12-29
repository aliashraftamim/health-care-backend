# Health Care — Backend API

A TypeScript backend for a health-care platform, built with Express 5 and Prisma on PostgreSQL. It follows a modular structure (routes → controller → service) and models users with roles — super admin, admin, doctor, and patient — as the foundation for a larger system.

## What's implemented

- **Create admin** — `POST /api/v1/user/create-admin` creates a login user (bcrypt-hashed password, `ADMIN` role) and the linked admin profile in a single Prisma transaction, so the two records are created together or not at all.
- **List / search admins** — `POST /api/v1/admin` returns admins, with case-insensitive search across name and email via the `searchTerms` query parameter, and Zod validation on the request body.
- **Role-based user model** — `USER_ROLE` enum (`SUPPER_ADMIN`, `ADMIN`, `DOCTOR`, `PATIENT`) and `USER_STATUS` (`ACTIVE`, `BLOCKED`), plus a `needPasswordChange` flag for first-login password resets.
- **Health check** — `GET /` returns a success message confirming the API is up.

## Tech stack

| Area | Choice |
| --- | --- |
| Language | TypeScript |
| Framework | Express 5 |
| ORM | Prisma 6 |
| Database | PostgreSQL |
| Validation | Zod |
| Password hashing | bcrypt |
| Middleware | CORS, JSON / URL-encoded body parsing |
| Dev runner | ts-node-dev (auto-restart) |

## API endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/` | Health check |
| `POST` | `/api/v1/user/create-admin` | Create an admin user + profile (transactional) |
| `POST` | `/api/v1/admin` | List admins; optional `?searchTerms=` name/email search |

Example — create an admin:

```bash
curl -X POST http://localhost:3000/api/v1/user/create-admin \
  -H "Content-Type: application/json" \
  -d '{
        "password": "secret123",
        "admin": {
          "name": "Admin Name",
          "email": "admin@example.com",
          "contactNumber": "01XXXXXXXXX"
        }
      }'
```

Responses follow a consistent shape: `{ "statusCode": 200, "success": true, "message": "...", "data": ... }`.

## Data model

Defined in `prisma/schema.prisma`:

- **User** (`users`) — id, name, unique email, hashed password, `needPasswordChange`, role, status, timestamps; optionally linked to an Admin profile.
- **Admin** (`admins`) — id, name, unique email (relation to User), optional profile photo, contact number, soft-delete flag (`isDeleted`), timestamps.

## Getting started

### Prerequisites

- Node.js (with npm or Yarn)
- A running PostgreSQL database

### Setup

```bash
git clone https://github.com/aliashraftamim/helth-care.git
cd helth-care
npm install
```

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/health_care"
PORT=3000
```

Generate the Prisma client and run migrations:

```bash
npm run generate
npm run migrate
```

### Run

```bash
npm run dev     # development, auto-restart via ts-node-dev
npm run build   # compile TypeScript
```

The API listens on `http://localhost:3000` (or your `PORT`).

### Other scripts

```bash
npm run studio   # Prisma Studio — browse the database
npm run reset    # reset the database and re-run migrations
```

## Project structure

```text
.
├── prisma/
│   ├── schema.prisma          # User + Admin models, role/status enums
│   └── migrations/
├── src/
│   ├── app.ts                 # Express app: middleware + route mounting
│   ├── server.ts              # HTTP server entry point
│   ├── app/
│   │   └── modules/
│   │       ├── user/          # routes · controller · service (create admin)
│   │       └── admin/         # routes · controller · service (list/search admins)
│   ├── generated/prisma/      # generated Prisma client
│   └── utils/
│       └── catchAsync.ts      # async handler wrapper
├── package.json
└── tsconfig.json
```

## Author

Ali Ashraf — backend-heavy full-stack engineer.

Portfolio: [aliashraftamim.com](https://aliashraftamim.com)
