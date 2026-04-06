# Finance Dashboard Backend

Backend service for managing financial records with role-based access and basic analytics.

The focus was to build something predictable and structured like a real API, not just CRUD endpoints.

---

## What this covers

- User authentication with email verification
- Finance record management (income / expense)
- Filtering, search, pagination, date range queries
- Dashboard insights using aggregation
- Role-based access control (viewer, analyst, admin)

---

## Tech Stack

- Node.js + Express
- MongoDB (Mongoose)
- JWT (access + refresh tokens)
- Express-validator
- Nodemailer (Mailtrap for testing)

---

## Role behavior

- **viewer** → read-only access
- **analyst** → same as viewer (read-focused)
- **admin** → full access (create/update/delete any record)

Access control is enforced at middleware + query level.

---

## Running locally

```bash
git clone <your-repo-link>
cd project
npm install
npm run dev