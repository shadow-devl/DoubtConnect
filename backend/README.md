# Backend API Service

This directory houses the server-side logic, API endpoints, database interactions, authentication, and background services for the Academic Peer-Help Platform.

---

## 1. Directory Structure

```text
backend/
├── src/
│   ├── config/             # Configuration management (DB, JWT, cors, env)
│   ├── controllers/        # Request handling, response status, and schema mapping
│   ├── routes/             # API endpoint routing definitions (REST/GraphQL)
│   ├── services/           # Business domain logic (matching, doubt workflows, sessions)
│   ├── middleware/         # Auth verification, rate limiting, error handling, logging
│   ├── models/             # Domain entity definitions
│   ├── repositories/       # Data access layer and database queries
│   ├── validators/         # Request validation logic (leveraging shared schemas)
│   ├── utils/              # Utility functions (crypto, token helpers, dates)
│   ├── types/              # Backend-specific TypeScript declarations
│   └── app.ts              # Server bootstrap and entry point
│
├── database/
│   ├── migrations/         # Database migration history
│   ├── seeds/              # Seed scripts for development/testing
│   └── schema/             # Database ORM schema definition
│
├── tests/
│   ├── unit/               # Service and utility unit tests
│   └── integration/        # Route and database integration tests
│
├── .env.example            # Backend environment variables template
├── package.json            # Backend package manifest
└── README.md               # Backend documentation
```

---

## 2. Layered Architecture Principles

1. **Separation of Concerns:**
   - **Routes $\rightarrow$** Declare URL endpoints and bind middleware/controllers.
   - **Controllers $\rightarrow$** Parse requests, call services, and return standard HTTP responses.
   - **Services $\rightarrow$** Implement pure business logic without coupling to HTTP protocols.
   - **Repositories $\rightarrow$** Encapsulate direct database queries, ensuring services remain testable and decoupled from ORM specifics.
2. **Security & Secrets:** All database credentials, secrets, and private keys must be loaded via environment variables and never committed to source control.
3. **Data Integrity:** All incoming request bodies must be validated through validation middleware before reaching controllers or services.
