# OCAI Awards – Database Schema and Sample Data

This document describes the logical MongoDB collections used by the application. It is a documentation-level schema, not a replacement for the project's actual Mongoose model definitions.

## Collections

### 1. `users`

| Field | Suggested type | Description |
|---|---|---|
| `_id` | ObjectId | MongoDB document ID |
| `name` | String | User's display name |
| `email` | String | User email; should be unique |
| `password` | String | Hashed password; never store plaintext |
| `role` | String | `user` or `admin` |
| `createdAt` | Date | Creation timestamp |
| `updatedAt` | Date | Last update timestamp |

Recommended constraints:
- Unique index on normalized `email`.
- Default role should be `user`.
- Password should be hashed before saving.

### 2. `awards`

| Field | Suggested type | Description |
|---|---|---|
| `_id` | ObjectId | MongoDB document ID |
| `title` | String | Award category title |
| `description` | String | Award description |
| `criteria` | String | Eligibility/selection criteria |
| `isActive` | Boolean | Whether users can nominate for this award |
| `createdAt` | Date | Creation timestamp |
| `updatedAt` | Date | Last update timestamp |

### 3. `nominations`

| Field | Suggested type | Description |
|---|---|---|
| `_id` | ObjectId | MongoDB document ID |
| `nominationId` | String | Human-readable unique nomination number |
| `user` | ObjectId reference | User who submitted the nomination |
| `award` | ObjectId reference | Selected award category |
| `nomineeName` | String | Person being nominated |
| `nomineeEmail` | String | Nominee email |
| `nomineePhone` | String | Nominee contact number |
| `age` | Number | Nominee age |
| `reason` | String | Reason for nomination |
| `guardianName` | String | Parent/legal guardian name for ages 8–17 |
| `guardianEmail` | String | Guardian email |
| `guardianMobile` | String | Guardian mobile |
| `status` | String | `Pending`, `Accepted`, or `Rejected` |
| `remarks` | String | Administrator's review remarks |
| `createdAt` | Date | Submission timestamp |
| `updatedAt` | Date | Last update timestamp |

The actual backend may use a different property name for the submitting user or review remarks. Match the collection schema to the Mongoose models in the repository.

## Relationships

```text
users (1) ─────────── (many) nominations
awards (1) ────────── (many) nominations

nominations.user  -> users._id
nominations.award -> awards._id
```

## Business Rules

1. Each nomination belongs to one submitting user and one award.
2. A user may nominate in a maximum of two distinct award categories.
3. Duplicate nominations by the same user for the same award category are not allowed.
4. Guardian information is required when nominee age is from 8 through 17 inclusive.
5. New nominations begin with `Pending` status.
6. Administrators can change a nomination to `Accepted` or `Rejected`.
7. The public awards endpoint returns active awards only.

## Sample Data

The following is illustrative JSON. ObjectId values and dates are examples; replace them with IDs and dates from your own database. Password values must be generated using the same password-hashing method as your backend.

### User document

```json
{
  "_id": { "$oid": "66a100000000000000000001" },
  "name": "Test User",
  "email": "testuser@example.com",
  "password": "<BCRYPT_HASH_NOT_PLAINTEXT_PASSWORD>",
  "role": "user",
  "createdAt": { "$date": "2026-12-01T09:00:00.000Z" },
  "updatedAt": { "$date": "2026-12-01T09:00:00.000Z" }
}
```

### Administrator document

```json
{
  "_id": { "$oid": "66a100000000000000000002" },
  "name": "admin",
  "email": "admin@example.com",
  "password": "<BCRYPT_HASH_FOR_YOUR_ADMIN_PASSWORD>",
  "role": "admin",
  "createdAt": { "$date": "2026-12-01T08:00:00.000Z" },
  "updatedAt": { "$date": "2026-12-01T08:00:00.000Z" }
}
```

### Award documents

```json
[
  {
    "_id": { "$oid": "66a200000000000000000001" },
    "title": "Best Young Innovator",
    "description": "Recognises a young person for an innovative idea or solution.",
    "criteria": "Innovation, originality, and measurable impact.",
    "isActive": true,
    "createdAt": { "$date": "2026-12-01T10:00:00.000Z" },
    "updatedAt": { "$date": "2026-12-01T10:00:00.000Z" }
  },
  {
    "_id": { "$oid": "66a200000000000000000002" },
    "title": "Best Social Impact Leader",
    "description": "Recognises leadership that creates positive community impact.",
    "criteria": "Leadership, community benefit, and sustainability.",
    "isActive": true,
    "createdAt": { "$date": "2026-12-01T10:05:00.000Z" },
    "updatedAt": { "$date": "2026-12-01T10:05:00.000Z" }
  },
  {
    "_id": { "$oid": "66a200000000000000000003" },
    "title": "Best Digital Creator",
    "description": "Recognises outstanding digital creativity and content.",
    "criteria": "Creativity, originality, and audience value.",
    "isActive": false,
    "createdAt": { "$date": "2026-12-01T10:10:00.000Z" },
    "updatedAt": { "$date": "2026-12-01T10:10:00.000Z" }
  }
]
```

### Nomination document

```json
{
  "_id": { "$oid": "66a300000000000000000001" },
  "nominationId": "OCAI-2026-000001",
  "user": { "$oid": "66a100000000000000000001" },
  "award": { "$oid": "66a200000000000000000001" },
  "nomineeName": "Ananya Kumar",
  "nomineeEmail": "ananya@example.com",
  "nomineePhone": "9876543210",
  "age": 16,
  "reason": "Created a community learning initiative for students.",
  "guardianName": "Ravi Kumar",
  "guardianEmail": "ravi@example.com",
  "guardianMobile": "9876501234",
  "status": "Pending",
  "remarks": "",
  "createdAt": { "$date": "2026-12-02T11:30:00.000Z" },
  "updatedAt": { "$date": "2026-12-02T11:30:00.000Z" }
}
```

## Importing Sample Data

1. Open MongoDB Atlas and select your cluster/database.
2. Open **Browse Collections**.
3. Create or select the collections used by your application.
4. Use **Insert Document** or **Import Data** to add sample documents.
5. Ensure referenced ObjectIds match exactly across users, awards, and nominations.

Do not import the placeholder password hashes as real login credentials. Create accounts through the registration/seed process so passwords are hashed correctly.

## Recommended Indexes

Confirm these against your actual duplicate rules before creating them:

- `users.email`: unique.
- `nominations.nominationId`: unique.
- `nominations.user` + `nominations.award`: compound unique index if the business rule is one nomination per user per award.
- `awards.isActive`: ordinary index if active awards are frequently queried.

A compound unique index may need duplicate records cleaned up before MongoDB will allow it.
