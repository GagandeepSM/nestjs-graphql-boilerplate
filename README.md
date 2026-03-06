# nestjs-graphql-boilerplate

Production-ready **NestJS + GraphQL + Prisma** boilerplate with JWT authentication, refresh token rotation, and role-based access control (RBAC). Code-first GraphQL schema with full TypeScript types.

## Stack

| Layer | Technology |
|---|---|
| Framework | NestJS v10 |
| API | GraphQL (Apollo Server, code-first) |
| ORM | Prisma v5 + PostgreSQL |
| Auth | JWT (access + refresh tokens) + Passport |
| Authorization | RBAC via custom guards + decorators |
| Validation | class-validator + class-transformer |
| Testing | Jest + supertest |
| Containerisation | Docker + Docker Compose |

## Project Structure

```
src/
├── main.ts                        # Bootstrap, global pipes
├── app.module.ts                  # Root module
├── auth/
│   ├── auth.module.ts
│   ├── auth.service.ts            # Login, token generation, refresh
│   ├── auth.resolver.ts           # login / refreshToken mutations
│   ├── dto/
│   │   ├── login.input.ts
│   │   └── auth.response.ts
│   ├── strategies/
│   │   ├── jwt.strategy.ts        # Access token strategy
│   │   └── jwt-refresh.strategy.ts
│   └── guards/
│       └── jwt-auth.guard.ts
├── users/
│   ├── users.module.ts
│   ├── users.service.ts
│   ├── users.resolver.ts          # me / users / createUser
│   └── dto/
│       ├── create-user.input.ts
│       └── user.object-type.ts
└── common/
    ├── decorators/
    │   ├── current-user.decorator.ts
    │   └── roles.decorator.ts
    └── guards/
        └── roles.guard.ts

prisma/
└── schema.prisma                  # User model with roles
```

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env

# 3. Start PostgreSQL
docker compose up -d postgres

# 4. Run migrations
npx prisma migrate dev

# 5. Start the server
npm run start:dev

# GraphQL Playground
open http://localhost:3000/graphql
```

## Example Queries

```graphql
# Register
mutation {
  createUser(input: {
    email: "dev@example.com"
    password: "SecurePass123!"
    name: "Gagandeep"
  }) {
    id
    email
    role
  }
}

# Login
mutation {
  login(input: {
    email: "dev@example.com"
    password: "SecurePass123!"
  }) {
    accessToken
    refreshToken
    user { id email role }
  }
}

# Protected query (pass Authorization: Bearer <token>)
query {
  me {
    id
    email
    role
    createdAt
  }
}

# Admin only
query {
  users {
    id
    email
    role
  }
}
```

## Environment Variables

```env
DATABASE_URL=postgresql://user:pass@localhost:5432/app_db
JWT_SECRET=your-super-secret-key
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your-refresh-secret
JWT_REFRESH_EXPIRES_IN=7d
PORT=3000
```

## Key Patterns Demonstrated

- **Code-first GraphQL** — schema generated from TypeScript decorators, no SDL files
- **JWT + Refresh tokens** — short-lived access tokens with secure refresh rotation
- **RBAC** — `@Roles(Role.ADMIN)` decorator + `RolesGuard` for resolver-level authorization
- **`@CurrentUser()`** — custom param decorator extracts user from GraphQL context
- **Prisma transactions** — atomic operations for multi-step mutations
- **Global validation pipe** — `class-validator` applied globally at bootstrap

## Running Tests

```bash
npm run test          # unit tests
npm run test:e2e      # end-to-end tests
npm run test:cov      # coverage report
```
