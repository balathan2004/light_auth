# Light Auth

**A centralized authentication service for multiple applications.**

Light Auth is a standalone authentication backend designed to provide a unified identity system across multiple applications. Instead of maintaining separate authentication systems for every project, Light Auth connects existing application accounts to a single central user identity.

Built with **Node.js, Express, TypeScript, and Supabase**.

## Overview

Light Auth acts as a central authentication layer for multiple independent applications.

Each application can retain its existing database and legacy user IDs while relying on Light Auth for centralized authentication.

### How it works

1. A user authenticates through Light Auth.
2. Supabase Auth verifies the user's credentials.
3. Light Auth retrieves the central user profile.
4. Associated application accounts are fetched using the central user ID.
5. The API returns the authentication session, profile, and linked application accounts.

```text
                 Client Applications
                         |
                         v
                   +-----------+
                   | Light Auth|
                   |  Express  |
                   +-----------+
                         |
             +-----------+-----------+
             |                       |
             v                       v
       Supabase Auth           PostgreSQL
       Authentication          User Data
                                   |
                       +-----------+-----------+
                       |           |           |
                       v           v           v
                    Profiles   Applications  Linked Accounts
```

## Features

- Centralized user authentication.
- Multiple application account linking.
- Support for legacy user IDs.
- Centralized user profiles.
- Supabase-powered authentication and sessions.
- JWT-based authenticated API access.
- TypeScript-based backend.
- Independent application databases.
- Scalable application registration without changing the database schema.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express.js | Backend framework |
| TypeScript | Type safety |
| Supabase Auth | Authentication and sessions |
| Supabase PostgreSQL | Central user database |
| Supabase JS | Database and Auth client |
| dotenv | Environment configuration |

## Database Structure

Light Auth uses three primary tables.

### 1. profiles

Stores centralized user profile information.

| Column | Description |
|---|---|
| id | Central Supabase Auth user UUID |
| display_name | User display name |
| avatar_url | Profile image URL |
| created_at | Creation timestamp |
| updated_at | Last update timestamp |

### 2. applications

Stores registered applications.

| Column | Description |
|---|---|
| id | Application UUID |
| name | Application name |
| slug | Unique application identifier |
| description | Application description |
| legacy_auth_provider | Previous authentication provider |
| is_active | Application availability |
| created_at | Creation timestamp |

### 3. linked_accounts

Connects central users to their existing application accounts.

| Column | Description |
|---|---|
| id | Linked account UUID |
| user_id | Central user UUID |
| app_id | Application UUID |
| legacy_user_id | Original application user ID |
| created_at | Creation timestamp |

**Relationship:**

```text
profiles
   |
   | user_id
   v
linked_accounts
   |
   | app_id
   v
applications
```

Each central user can have linked accounts across multiple applications.

## Project Structure

```text
light-auth/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── db/
│   ├── helpers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── types/
│   ├── app.ts
│   └── server.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm
- Supabase project

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/light-auth.git
cd light-auth
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file:

```env
PORT=5000

SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
```

Never commit your actual `.env` file or secret key.

### Run Development Server

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## API

The service is designed around centralized authentication and application account management.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/login` | Authenticate user |
| POST | `/auth/register` | Register user |
| GET | `/auth/me` | Retrieve authenticated user |
| GET | `/apps` | Retrieve linked applications |
| GET | `/apps/:slug` | Retrieve a specific application account |

*Endpoint availability and request/response formats depend on the current implementation.*

## Security

- Supabase Auth handles password verification and authentication sessions.
- Secret keys are restricted to the backend.
- Protected endpoints use authentication middleware.
- Database queries are scoped to authenticated users.
- Unique database constraints prevent duplicate account linking.
- Environment variables are used for sensitive configuration.
- Row Level Security is enabled on database tables.

## Design Principles

- **One identity:** A central user identity across applications.
- **Independent databases:** Existing application databases remain separate.
- **Backward compatibility:** Legacy user IDs are preserved.
- **Scalability:** New applications can be registered without restructuring the database.
- **Simplicity:** Authentication is centralized without introducing unnecessary role or permission systems.

## License

This project is currently maintained as a personal project. Add a license if you intend to distribute or open-source it.
