# NestJS Auth Starter

[![NestJS](https://img.shields.io/badge/NestJS-11-ea2845.svg)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6.svg)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791.svg)](https://www.postgresql.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Production-ready NestJS authentication boilerplate with JWT access/refresh tokens, role-based access control, Swagger documentation, and Docker support.

## Features

- **JWT Authentication** - Access + refresh token rotation
- **Role-Based Access Control** - Admin and User roles with guards
- **Password Security** - bcrypt hashing with configurable salt rounds
- **Input Validation** - class-validator with whitelist enforcement
- **API Documentation** - Swagger/OpenAPI at `/docs`
- **Docker Ready** - Multi-stage Dockerfile + docker-compose with PostgreSQL
- **TypeORM** - Entity-based ORM with auto-migrations in development
- **Clean Architecture** - Modular structure following NestJS best practices

## Quick Start

### With Docker (recommended)

```bash
git clone https://github.com/Sachini066/nestjs-auth-starter.git
cd nestjs-auth-starter
cp .env.example .env
docker compose up -d
```

The API will be available at `http://localhost:3000/docs`

### Without Docker

```bash
# Prerequisites: Node.js 20+, PostgreSQL running locally

git clone https://github.com/Sachini066/nestjs-auth-starter.git
cd nestjs-auth-starter
npm install
cp .env.example .env    # Edit with your DB credentials
npm run start:dev
```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login, get tokens |
| POST | `/api/auth/refresh` | Refresh Token | Rotate token pair |
| POST | `/api/auth/logout` | Access Token | Invalidate refresh token |
| GET | `/api/users/me` | Access Token | Get current profile |
| PATCH | `/api/users/me` | Access Token | Update profile |
| GET | `/api/users` | Admin Only | List all users |
| DELETE | `/api/users/:id` | Admin Only | Delete user |

## Project Structure

```
src/
├── auth/
│   ├── decorators/       # @Public(), @Roles(), @CurrentUser()
│   ├── dto/              # Login, Register, Tokens DTOs
│   ├── guards/           # JWT, Refresh, Roles guards
│   ├── strategies/       # Passport JWT strategies
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   └── auth.service.ts
├── users/
│   ├── dto/              # CreateUser, UpdateUser DTOs
│   ├── entities/         # User entity with roles
│   ├── users.controller.ts
│   ├── users.module.ts
│   └── users.service.ts
├── app.module.ts
└── main.ts
```

## Authentication Flow

```
1. Register/Login → { accessToken, refreshToken }
2. Access API    → Authorization: Bearer <accessToken>
3. Token Expired → POST /auth/refresh with refreshToken
4. Logout        → POST /auth/logout (clears refresh token)
```

Refresh tokens are hashed with bcrypt before storage - even a database leak won't expose valid tokens.

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DB_HOST` | `localhost` | PostgreSQL host |
| `DB_PORT` | `5432` | PostgreSQL port |
| `DB_USERNAME` | `postgres` | Database user |
| `DB_PASSWORD` | `postgres` | Database password |
| `DB_NAME` | `nestjs_auth` | Database name |
| `JWT_ACCESS_SECRET` | - | Secret for access tokens |
| `JWT_REFRESH_SECRET` | - | Secret for refresh tokens |
| `JWT_ACCESS_EXPIRATION` | `15m` | Access token TTL |
| `JWT_REFRESH_EXPIRATION` | `7d` | Refresh token TTL |
| `PORT` | `3000` | Application port |

## Testing

```bash
npm test              # Unit tests
npm run test:cov      # Coverage report
npm run test:e2e      # End-to-end tests
```

## Tech Stack

- [NestJS](https://nestjs.com/) - Progressive Node.js framework
- [TypeORM](https://typeorm.io/) - ORM for TypeScript
- [Passport](http://www.passportjs.org/) - Authentication middleware
- [PostgreSQL](https://www.postgresql.org/) - Relational database
- [Docker](https://www.docker.com/) - Containerization

## License

[MIT](LICENSE)
