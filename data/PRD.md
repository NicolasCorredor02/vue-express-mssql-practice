# PRD — Credit Loan Management System (CLMS)

# Document Information

| Field | Value |
|---|---|
| Project | Credit Loan Management System |
| Version | 1.0 |
| Architecture | Modular Monolith |
| Prepared By | Product Manager + Tech Lead |
| Main Goal | Technical interview preparation |
| Target Stack | Node.js + Express + Vue + SQL Server |

---

# 1. Product Vision

## Objective

Build an enterprise-like full stack application that simulates a real financial workflow for managing loan requests.

The system must allow:

- Customers to create loan requests
- Analysts to evaluate requests
- Administrators to manage users and permissions
- Secure authentication and authorization
- Auditability of all critical actions
- Dashboard metrics and reporting

---

# 2. Business Context

A fictional financial company needs a digital platform to centralize the loan request lifecycle.

Current problems:

- Manual loan evaluation
- No auditability
- No centralized user management
- Slow approval process
- No metrics dashboard

The new system must improve:

- Operational efficiency
- Security
- Traceability
- Scalability
- User experience

---

# 3. Project Goals

## Technical Goals

- Practice enterprise backend architecture
- Practice SQL Server + Prisma
- Practice JWT authentication
- Practice REST APIs
- Practice SOLID principles
- Practice Docker workflows
- Practice testing with Jest
- Practice Vue frontend architecture

## Interview Goals

Prepare for:

- Live coding sessions
- Backend architecture questions
- SQL optimization questions
- JWT/authentication questions
- SOLID principle questions
- Clean architecture explanations

---

# 4. Scope

## In Scope

### Backend
- Authentication
- JWT authorization
- Refresh tokens
- RBAC
- CRUD users
- CRUD loan requests
- Audit logs
- Dashboard metrics
- Swagger documentation
- Validation
- Testing

### Frontend
- Login
- Dashboard
- User management
- Loan management
- Role-based UI
- Protected routes

### DevOps
- Docker Compose
- MSSQL container
- Backend container
- Frontend container

---

# 5. Out of Scope

- Microservices
- Kubernetes
- Real cloud deployment
- Real email provider
- CI/CD pipelines
- WebSockets
- Mobile app

---

# 6. Users & Roles

## Customer
Can:
- Register
- Login
- Create loan requests
- View own requests

Cannot:
- Approve loans
- Manage users

---

## Analyst
Can:
- Review loan requests
- Approve/reject requests
- View dashboard metrics

Cannot:
- Manage system configuration

---

## Admin
Can:
- Manage users
- Assign roles
- View audit logs
- Access all modules

---

# 7. Functional Requirements

# Module: Authentication

## User Story — Register

As a customer,
I want to create an account,
So that I can access the platform.

### Acceptance Criteria

- Email must be unique
- Password must be hashed
- User receives CUSTOMER role
- Validation errors must be returned

---

## User Story — Login

As a user,
I want to authenticate,
So that I can access protected resources.

### Acceptance Criteria

- JWT access token generated
- Refresh token generated
- Invalid credentials return 401
- Tokens contain role information

---

## User Story — Refresh Token

As a user,
I want to renew my session,
So that I don't need to login frequently.

### Acceptance Criteria

- Refresh token stored in DB
- Invalid refresh token rejected
- Expired token rejected

---

# Module: Users

## User Story — List Users

As an admin,
I want to list users,
So that I can manage platform access.

### Acceptance Criteria

- Pagination supported
- Search by email/name
- Sorting supported
- Soft deleted users hidden

---

## User Story — Update User

As an admin,
I want to update users,
So that I can maintain account data.

### Acceptance Criteria

- Email uniqueness validated
- Role updates allowed
- Audit log created

---

# Module: Loans

## User Story — Create Loan Request

As a customer,
I want to create a loan request,
So that analysts can evaluate it.

### Acceptance Criteria

- Amount must be positive
- Description required
- Initial status = PENDING
- Audit log created

---

## User Story — Approve Loan

As an analyst,
I want to approve/reject requests,
So that requests move through workflow.

### Acceptance Criteria

- Only analysts/admins can approve
- Status history stored
- Comment required for rejection

---

# 8. Non Functional Requirements

## Security

- Password hashing with bcrypt
- JWT authentication
- Rate limiting
- Helmet middleware
- CORS policy
- Environment variables
- Input validation

---

## Performance

- Pagination mandatory
- DB indexes
- Avoid N+1 queries
- Optimized dashboard queries

---

## Maintainability

- SOLID principles
- Modular architecture
- Layer separation
- Reusable services

---

## Scalability

- Modular monolith
- Feature-based organization
- Stateless APIs

---

# 9. Technical Stack

# Backend

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express | REST API |
| TypeScript | Strong typing |
| Prisma | ORM |
| SQL Server | Database |
| JWT | Authentication |
| Zod | Validation |
| Jest | Unit testing |
| Supertest | Integration testing |

---

# Frontend

| Technology | Purpose |
|---|---|
| Vue 3 | UI |
| TypeScript | Strong typing |
| Pinia | State management |
| Vue Router | Routing |
| Axios | HTTP requests |

---

# DevOps

| Technology | Purpose |
|---|---|
| Docker | Containers |
| Docker Compose | Local orchestration |

---

# 10. System Architecture

# Architecture Style

Modular Monolith + Clean Architecture

---

# High Level Architecture

```txt
Frontend (Vue)
      |
REST API
      |
Express Backend
      |
Service Layer
      |
Repository Layer
      |
Prisma ORM
      |
SQL Server
```

---

# 11. Backend Folder Structure

```txt
backend/
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── roles/
│   │   ├── loans/
│   │   ├── dashboard/
│   │   └── audit/
│   │
│   ├── shared/
│   │   ├── config/
│   │   ├── database/
│   │   ├── middleware/
│   │   ├── errors/
│   │   ├── utils/
│   │   └── infra/
│   │
│   ├── app.ts
│   └── server.ts
```

---

# 12. Clean Architecture Layers

## Presentation Layer

Contains:
- Controllers
- Routes
- DTOs
- Validators

---

## Application Layer

Contains:
- Use cases
- Services
- Business rules

---

## Domain Layer

Contains:
- Entities
- Interfaces
- Contracts

---

## Infrastructure Layer

Contains:
- Prisma repositories
- Database implementations
- External services

---

# 13. SOLID Principles Implementation

## Single Responsibility

Services only handle business logic.

Controllers only handle HTTP concerns.

---

## Open/Closed

Repositories use interfaces.

New implementations can be added without modifying services.

---

## Liskov Substitution

Repository implementations interchangeable.

---

## Interface Segregation

Small focused interfaces.

---

## Dependency Inversion

Services depend on abstractions, not Prisma directly.

---

# 14. Database Design

# Tables

## users

| Column | Type |
|---|---|
| id | uuid |
| name | nvarchar |
| email | nvarchar |
| password | nvarchar |
| is_active | bit |
| deleted_at | datetime |
| created_at | datetime |
| updated_at | datetime |

---

## roles

| Column | Type |
|---|---|
| id | uuid |
| name | nvarchar |

---

## user_roles

| Column | Type |
|---|---|
| user_id | uuid |
| role_id | uuid |

---

## loan_requests

| Column | Type |
|---|---|
| id | uuid |
| title | nvarchar |
| description | nvarchar |
| amount | decimal |
| status | nvarchar |
| created_by | uuid |
| assigned_to | uuid |
| created_at | datetime |

---

## loan_status_history

| Column | Type |
|---|---|
| id | uuid |
| loan_id | uuid |
| previous_status | nvarchar |
| new_status | nvarchar |
| changed_by | uuid |
| comment | nvarchar |
| created_at | datetime |

---

## refresh_tokens

| Column | Type |
|---|---|
| id | uuid |
| user_id | uuid |
| token | nvarchar |
| expires_at | datetime |

---

## audit_logs

| Column | Type |
|---|---|
| id | uuid |
| user_id | uuid |
| entity | nvarchar |
| action | nvarchar |
| metadata | nvarchar |
| created_at | datetime |

---

# 15. Database Indexes

## Required Indexes

### users
- email unique index

### loan_requests
- status index
- created_by index
- assigned_to index

### audit_logs
- user_id index
- entity index

---

# 16. API Design

# Base URL

```txt
/api/v1
```

---

# Auth Endpoints

## POST /auth/register

### Request

```json
{
  "name": "John Doe",
  "email": "john@mail.com",
  "password": "Password123"
}
```

### Response

```json
{
  "success": true,
  "message": "User created"
}
```

---

## POST /auth/login

### Request

```json
{
  "email": "john@mail.com",
  "password": "Password123"
}
```

### Response

```json
{
  "success": true,
  "data": {
    "accessToken": "",
    "refreshToken": ""
  }
}
```

---

## POST /auth/refresh

### Response

```json
{
  "accessToken": ""
}
```

---

# User Endpoints

## GET /users

Supports:
- pagination
- sorting
- filtering

---

## POST /users

Admin only.

---

## PUT /users/:id

Admin only.

---

## DELETE /users/:id

Soft delete.

---

# Loan Endpoints

## POST /loans

Customer creates loan request.

---

## GET /loans

Role-based filtering.

---

## PATCH /loans/:id/status

Analyst approval workflow.

---

# Dashboard Endpoints

## GET /dashboard/metrics

Returns:
- approved loans
- rejected loans
- pending loans
- total amount

---

# 17. Security Design

# JWT Strategy

## Access Token

- Short expiration
- Sent in Authorization header

---

## Refresh Token

- Stored in DB
- Longer expiration
- Revocable

---

# Password Hashing

Use bcrypt.

Never store plain passwords.

---

# RBAC

Roles:
- ADMIN
- ANALYST
- CUSTOMER

Authorization middleware required.

---

# Rate Limiting

Protect:
- login endpoint
- refresh endpoint

---

# Validation

Use Zod.

All requests validated before services.

---

# 18. Error Handling

# Standard Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

---

# HTTP Codes

| Code | Meaning |
|---|---|
| 200 | Success |
| 201 | Created |
| 400 | Validation |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not found |
| 409 | Conflict |
| 500 | Server error |

---

# 19. Frontend Architecture

# Folder Structure

```txt
frontend/src/
├── modules/
├── router/
├── stores/
├── services/
├── composables/
├── layouts/
└── shared/
```

---

# Frontend Pages

## Auth
- Login
- Register

## Dashboard
- Metrics
- Charts

## Users
- Table
- Search
- Pagination

## Loans
- Create
- Details
- Approval workflow

---

# 20. State Management

Use Pinia.

Stores:
- authStore
- userStore
- loanStore
- dashboardStore

---

# 21. Frontend Security

## Route Guards

Prevent unauthorized access.

---

## Axios Interceptors

Automatically attach JWT token.

Handle 401 responses.

---

# 22. Testing Strategy

# Unit Tests

Test:
- services
- validators
- business rules

---

# Integration Tests

Test:
- endpoints
- middleware
- auth flow

---

# Coverage Goal

Minimum:
- 70%

---

# Example Test Cases

## Auth
- login success
- invalid password
- expired token

## Loans
- approve loan
- reject loan
- invalid status transition

---

# 23. Docker Architecture

# Services

## sqlserver
MSSQL database container.

---

## backend
Express application.

---

## frontend
Vue application.

---

# Docker Compose Requirements

- shared network
- persistent volumes
- healthchecks

---

# 24. Environment Variables

# Backend

```env
PORT=3000
DATABASE_URL=
JWT_SECRET=
JWT_REFRESH_SECRET=
JWT_EXPIRES_IN=
```

---

# Frontend

```env
VITE_API_URL=
```

---

# 25. Swagger Documentation

Requirements:
- All endpoints documented
- Request schemas
- Response schemas
- Auth documentation

---

# 26. Logging Strategy

Use:
- request logger
- error logger

Log:
- auth failures
- critical actions
- unexpected errors

---

# 27. Development Standards

# Git

Use conventional commits.

Examples:

```txt
feat(auth): implement refresh token
fix(users): validate duplicate email
```

---

# Code Style

- ESLint
- Prettier
- Strict TypeScript

---

# Naming Conventions

## Backend
- camelCase variables
- PascalCase classes

## Database
- snake_case columns

---

# 28. Development Roadmap

# Sprint 1 — Foundation

## Tasks

- Initialize repositories
- Configure TypeScript
- Configure ESLint
- Configure Docker Compose
- Setup SQL Server
- Setup Prisma
- Create initial schema
- Create migrations
- Seed database

### Deliverable
Infrastructure working.

---

# Sprint 2 — Authentication

## Tasks

- Register endpoint
- Login endpoint
- JWT middleware
- Refresh token flow
- Role authorization

### Deliverable
Complete auth flow.

---

# Sprint 3 — Users Module

## Tasks

- CRUD users
- Pagination
- Search
- Soft delete
- Audit logs

### Deliverable
Admin module functional.

---

# Sprint 4 — Loans Module

## Tasks

- Create loan request
- Approval flow
- Status history
- Dashboard metrics

### Deliverable
Core business flow complete.

---

# Sprint 5 — Frontend

## Tasks

- Login UI
- Dashboard
- Loan pages
- User pages
- Protected routes

### Deliverable
End-to-end system working.

---

# Sprint 6 — Quality

## Tasks

- Jest tests
- Supertest
- Swagger
- Optimization
- Final cleanup

### Deliverable
Production-quality project.

---

# 29. Definition of Done

A task is complete when:

- Feature implemented
- Validation added
- Error handling added
- Tests passing
- Swagger updated
- Code reviewed
- ESLint passing

---

# 30. SQL Practice Queries

## Dashboard Metrics

Practice:
- COUNT
- SUM
- GROUP BY
- JOIN

---

# Example Query

```sql
SELECT status, COUNT(*) 
FROM loan_requests
GROUP BY status;
```

---

# 31. Interview Preparation Mapping

# If Interviewer Asks About SOLID

Use:
- repository pattern
- service layer
- dependency inversion

---

# If Interviewer Asks About JWT

Explain:
- stateless auth
- access vs refresh tokens
- expiration strategy

---

# If Interviewer Asks About SQL Optimization

Explain:
- indexes
- pagination
- query filtering
- avoiding SELECT *

---

# If Interviewer Asks About Architecture

Explain:
- modular monolith
- clean architecture
- scalability benefits

---

# 32. Common Technical Questions

## Why Prisma?

- Type safety
- Productivity
- Great TypeScript integration
- Migration support

---

## Why Modular Monolith?

- Faster development
- Easier debugging
- Better for small teams
- Simpler deployment

---

## Why Refresh Tokens?

- Better security
- Short-lived access tokens
- Session continuity

---

## Why Repository Pattern?

- Decouples ORM
- Easier testing
- Better maintainability

---

# 33. Recommended Implementation Order

1. Docker Compose
2. SQL Server
3. Prisma
4. Auth
5. RBAC
6. Users
7. Loans
8. Dashboard
9. Frontend
10. Testing
11. Swagger
12. Optimization

---

# 34. Final Recommendations

## Focus Areas For Interview

Highest priority:
- Express architecture
- JWT flow
- SQL queries
- Clean code
- Error handling
- Validation
- SOLID principles

---

## Avoid Overengineering

Do NOT:
- implement microservices
- use unnecessary patterns
- overcomplicate frontend

Keep:
- clean
- modular
- maintainable
- interview-friendly

---

# 35. Success Criteria

The project is successful if:

- Entire app runs with docker compose
- Authentication works correctly
- RBAC works correctly
- CRUDs functional
- Tests passing
- Swagger complete
- Architecture explainable in interview
- Code readable and maintainable

---

# END OF DOCUMENT
