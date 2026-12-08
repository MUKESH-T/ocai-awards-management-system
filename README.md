# OCAI Awards – Nomination & Management System

A full-stack web application for managing award categories, user nominations, and administrator reviews.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Styling | Tailwind CSS |
| Backend | Node.js + Express |
| Database | MongoDB Atlas |
| Authentication | JWT |
| HTTP client | Axios |
| API testing | Postman |

## Project Structure

The project root is the frontend application. There is **no separate `frontend` directory**.

```text
ocai_awards/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── index.html
├── package.json
└── vite.config.js
```

> The backend subfolder names above are a suggested documentation view. Keep the actual filenames and folders already present in your repository.

## Prerequisites

- Node.js and npm
- A MongoDB Atlas cluster (or a local MongoDB instance)
- Postman (optional, for API testing)

## Installation

Open a terminal in the `ocai_awards` project root.

### 1. Install frontend dependencies

```bash
npm install
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

## Environment Variables

Create or update `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>
JWT_SECRET=replace_with_a_long_random_secret
```

Create or update the root `.env` for Vite:

```env
VITE_API_URL=http://localhost:5000/api
```

Do not commit `.env` files or real database credentials to Git. Add them to `.gitignore`.

The backend variable names must match the names read by your existing backend configuration. If your project uses a different MongoDB or JWT variable name, retain that name.

## Run the Application

Open two terminals.

**Terminal 1 – Backend**

```bash
cd backend
npm run dev or node server.js
```

The backend is expected to run at `http://localhost:5000` when `PORT=5000`.

**Terminal 2 – Frontend**

From the project root:

```bash
npm run dev
```

Open the local URL printed by Vite, commonly `http://localhost:5173`.

## Default Administrator

The project setup has used the following default administrator credentials:

| Field | Value |
|---|---|
| Username | `admin` |
| Password | `admin123` |
| Role | `admin` |

The administrator account must be created by your backend seed/setup process. Do not assume it is created automatically unless your project includes that logic. Change the default password before deploying publicly.

## Main Features

### User
- Register and log in.
- Browse active award categories.
- Submit a nomination for an award.
- View personal nominations and their review status.
- Nominate in a maximum of two distinct award categories.
- Provide parent/legal guardian details when the nominee is aged 8–17.

### Administrator
- View dashboard statistics.
- Create and update award categories.
- Activate or deactivate awards.
- View, search, filter, and paginate nominations.
- Accept or reject nominations with remarks.
- View registered users.

## API Overview

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a user |
| POST | `/auth/login` | Public | Log in |
| GET | `/awards` | Public | List active awards |
| POST | `/nominations` | User | Create a nomination |
| GET | `/nominations/me` | User | List current user's nominations |
| GET | `/admin/dashboard` | Admin | Dashboard statistics |
| GET | `/admin/nominations` | Admin | List/search/filter nominations |
| PATCH | `/admin/nominations/:id/status` | Admin | Accept/reject a nomination |
| POST | `/admin/awards` | Admin | Create an award |
| PATCH | `/admin/awards/:id` | Admin | Update an award |
| GET | `/admin/users` | Admin | List registered users |

All protected requests use:

```http
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

### Example request bodies

**Register**

```json
{
  "name": "Test User",
  "email": "testuser@example.com",
  "password": "Test@123"
}
```

**Login**

```json
{
  "identifier": "testuser@example.com",
  "password": "Test@123"
}
```

The frontend integration expects the login response to contain `token` and `user`.

**Create award**

```json
{
  "title": "Best Young Innovator",
  "description": "Recognises a young person for an innovative idea or solution.",
  "criteria": "Innovation, originality, and measurable impact.",
  "isActive": true
}
```

**Create nomination**

```json
{
  "nomineeName": "Ananya Kumar",
  "nomineeEmail": "ananya@example.com",
  "nomineePhone": "9876543210",
  "age": 16,
  "reason": "Created a community learning initiative.",
  "award": "<AWARD_OBJECT_ID>",
  "guardianName": "Ravi Kumar",
  "guardianEmail": "ravi@example.com",
  "guardianMobile": "9876501234"
}
```

For nominees aged 8–17, guardian details are required. For other ages, omit guardian fields unless your backend requires them.

**Update nomination status**

```json
{
  "status": "Accepted",
  "remarks": "The nomination meets the award criteria."
}
```

Valid status values: `Accepted` or `Rejected`. New nominations are created with `Pending` status by the backend.

## Nomination Rules

- A user can nominate in no more than two distinct award categories.
- A user cannot submit a duplicate nomination for the same award category.
- Nominees aged 8–17 must have parent/legal guardian details.
- Only active awards are available through the public awards endpoint.
- The backend controls nomination IDs and review status.

## Database

See [`DATABASE.md`](./DATABASE.md) for the logical MongoDB schema and sample documents.

## Postman

Import [`postman_collection.json`](./postman_collection.json) into Postman.

Set the collection variables:
- `baseUrl` = `http://localhost:5000/api`
- `token` = a user JWT for user-protected requests
- `adminToken` = an administrator JWT for admin-protected requests
- `awardId` = an existing active award MongoDB ObjectId
- `nominationId` = an existing nomination MongoDB ObjectId

Run register/login first, then copy the returned JWT into the appropriate token variable. The collection includes the main API routes; verify request field names against your actual backend validators/controllers if they differ.

## Security and Deployment Notes

- Use a strong, unique `JWT_SECRET`.
- Change the default administrator password.
- Keep database credentials and secrets out of source control.
- Use HTTPS in production.
- Configure CORS to allow only trusted frontend origins.
- Validate and sanitize incoming request data on the backend.
- Never store plaintext passwords; use a password hashing algorithm such as bcrypt.
- Restrict administrator endpoints with authentication and role-based authorization.

## Troubleshooting

**MongoDB connection fails**
- Check the Atlas connection string.
- Confirm the database user's username and password.
- Allow the development machine's IP in Atlas Network Access.
- Ensure special characters in the password are URL-encoded.

**Frontend cannot reach backend**
- Confirm the backend is running.
- Check `VITE_API_URL`.
- Check backend CORS configuration.
- Restart Vite after changing `.env`.

**401 Unauthorized**
- Log in again and use the newly returned JWT.
- Send it as `Authorization: Bearer <token>`.

**403 Forbidden**
- Confirm that the request uses an administrator token for admin routes.

---

## Important implementation note

This documentation describes the API contract and business rules established during the project. The exact Mongoose field types, required flags, indexes, response envelopes, and pagination property names should be checked against the actual model/controller files before treating this as a formal database migration specification.
