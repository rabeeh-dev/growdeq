# Growdeq Coding Standards

## 1. Purpose

This document defines the coding conventions and automated quality standards used across the Growdeq monorepo.

These standards apply to frontend applications, Node.js microservices, the Python AI Assistant service, and shared packages.

## 2. Naming Conventions

### TypeScript

- Variables and functions use camelCase.
- Classes, interfaces, types and React components use PascalCase.
- Global constants use UPPER_SNAKE_CASE where appropriate.
- Boolean identifiers use descriptive prefixes such as is, has and can.
- Backend source files use kebab-case with responsibility-specific suffixes.
- React component files may use PascalCase.
- Interfaces use meaningful names without unnecessary I prefixes.

### Python

- Variables, functions and modules use snake_case.
- Classes and protocols use PascalCase.
- Constants use UPPER_SNAKE_CASE.
- Internal attributes use a leading underscore where appropriate.
- Python package and module names use snake_case.

### General

- Prefer descriptive names over unnecessary abbreviations.
- Function names should communicate the operation being performed.
- Class names should communicate their responsibility.

## 3. File Naming

### TypeScript

- Services: auth.service.ts
- Controllers: auth.controller.ts
- Repositories: user.repository.ts
- Repository contracts: user.repository.interface.ts
- Routes: auth.routes.ts
- DTOs: create-user.dto.ts
- Entities: user.entity.ts
- Middleware: auth.middleware.ts
- Tests: auth.service.test.ts

### Python

- Services: health_service.py
- Routers: health_router.py
- Repositories: user_repository.py
- DTOs: create_user_dto.py
- Entities: user_entity.py
- Tests: test_health_service.py

## 4. Formatting Standards

- Use UTF-8 encoding.
- Use LF line endings.
- Include a final newline in source files.
- Remove unnecessary trailing whitespace.
- Use two-space indentation for TypeScript.
- Use four-space indentation for Python.
- Prefer a line width of 100 characters for TypeScript.
- Prefer a line width of 88 characters for Python.
- Use Prettier for supported frontend and Node.js files.
- Use Ruff Formatter for Python files.

## 5. Type Safety

- Maintain strict TypeScript compiler settings.
- Maintain strict mypy checking for Python.
- Avoid explicit any and Any unless a justified integration requires them.
- Validate unknown external data before using it.
- Provide clear function and service contracts.
- Use type-only imports in TypeScript where appropriate.
- Avoid unjustified type assertions and suppression directives.

## 6. Architecture and SOLID Principles

- Follow pragmatic Clean Architecture and the Controller–Service–Repository pattern.
- Keep controllers focused on external communication.
- Keep business workflows inside application and domain layers.
- Keep persistence logic inside repositories.
- Use manual dependency injection at the composition root.
- Depend on abstractions when interacting with external infrastructure.
- Avoid unnecessary interfaces, classes and premature abstractions.

Refer to architecture.md for detailed architectural requirements.

## 7. Error Handling and Asynchronous Operations

- Never silently swallow unexpected errors.
- Handle or explicitly propagate promises.
- Use asynchronous I/O for network and database operations.
- Do not block the Python event loop with synchronous I/O or expensive computations.
- Keep infrastructure-specific errors separate from application and domain errors.
- Return appropriate HTTP status codes.
- Do not expose internal exceptions or sensitive details in public responses.

## 8. Security and Tenant Isolation

- Validate all external inputs.
- Enforce authentication and authorization at protected service boundaries.
- Establish trusted tenant context for tenant-scoped operations.
- Never hard-code credentials or sensitive configuration.
- Never write secrets, access tokens or sensitive customer data to logs.
- Respect database ownership boundaries between microservices.

## 9. Comments and Documentation

- Prefer self-explanatory code.
- Comments should explain intent and reasoning rather than repeat the code.
- Document complex business rules and important architectural decisions.
- Update relevant API documentation when contracts change.
- Remove obsolete comments and unused code.

## 10. Automated Code Quality

- ESLint and typescript-eslint for TypeScript linting.
- Prettier for supported source and configuration file formatting.
- Ruff for Python linting, formatting and import organization.
- TypeScript and mypy for static type checking.
- EditorConfig for editor-level formatting consistency.
- Husky and lint-staged for pre-commit validation.
- Commitlint for Conventional Commit validation.
- Turborepo for monorepo quality task orchestration.

## 11. Git and Contribution Standards

Follow the branch naming conventions, Conventional Commits, Jira issue references and pull request workflow documented in the root CONTRIBUTING.md file.

Do not bypass code quality checks merely to complete a task faster.

All relevant validation checks must pass before a work item is considered complete.
