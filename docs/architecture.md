# Growdeq Architecture Standards

## 1. Architectural Overview

Growdeq follows a microservices architecture organized within
a monorepo using pnpm Workspaces and Turborepo.

The architecture prioritizes independent service ownership,
maintainability, testability, multi-tenant isolation,
and clear separation of responsibilities.

The following standards apply to all future implementation.

## 2. Microservice Boundaries

| ID  | Service                   | Runtime | Database              |
| --- | ------------------------- | ------- | --------------------- |
| S1  | Authentication            | Node.js | PostgreSQL            |
| S2  | Agency Workspace          | Node.js | PostgreSQL            |
| S3  | Subscription              | Node.js | PostgreSQL            |
| S4  | Project & Delivery        | Node.js | PostgreSQL            |
| S5  | Agency Billing            | Node.js | PostgreSQL            |
| S6  | Marketing                 | Node.js | MongoDB               |
| S7  | Reporting & Notifications | Node.js | PostgreSQL            |
| S8  | AI Assistant              | Python  | PostgreSQL + pgvector |

Each service must maintain independent logical data ownership.

Services may share managed database infrastructure but must
not directly access databases owned by other services.

## 3. Repository Organization

- apps/: Frontend applications.
- services/: Independent backend microservices.
- packages/: Reusable shared workspace packages.
- infrastructure/: Infrastructure and deployment configuration.
- scripts/: Development automation.
- docs/: Architecture and technical documentation.

Each application and service maintains its own dependencies,
configuration, tests, and build or deployment requirements.

## 4. Internal Service Architecture

Growdeq uses pragmatic Clean Architecture combined with
the Controller-Service-Repository pattern.

The architecture follows SOLID principles and uses manual
constructor dependency injection for Node.js services.

### Domain Layer

Contains core business entities, value objects, domain events,
business invariants, and domain-specific errors.

The domain layer must not depend on frameworks, databases,
HTTP request objects, or external service implementations.

### Application Layer

Contains application services, business use cases, DTOs,
and interfaces for required external capabilities.

Application services coordinate business workflows and depend
on abstractions rather than concrete infrastructure implementations.

### Infrastructure Layer

Contains repository implementations, database configuration,
message broker adapters, external API clients, and providers.

Infrastructure components implement interfaces defined by
the inner application layers.

### Presentation Layer

Contains HTTP controllers, routes, request validators,
middlewares, gRPC handlers, and message consumers.

Presentation components translate external requests into
application operations.

Business workflows must not be implemented directly in controllers.

### Bootstrap Layer

Responsible for application initialization, dependency injection,
component wiring, and application startup.

Concrete infrastructure implementations are connected to
application services at the composition root.

### Configuration Layer

Contains service-specific configuration and environment
variable validation.

Sensitive credentials must never be hard-coded into configuration files.

## 5. Controller-Service-Repository Pattern

### Controller

- Receives external requests.
- Validates or delegates input validation.
- Calls appropriate application services.
- Returns protocol-specific responses.
- Does not directly query databases.

### Service

- Executes application business workflows.
- Coordinates domain entities and required external capabilities.
- Enforces application authorization and business requirements.
- Depends on repository and provider interfaces.
- Does not depend on HTTP framework request or response objects.

### Repository

- Implements database persistence operations.
- Maps persistence models to domain objects where appropriate.
- Encapsulates database-specific query logic.
- Enforces required tenant-scoped data access.
- Does not implement application business workflows.

### Dependency Flow

Controllers depend on application services.

Application services depend on domain rules and repository
or provider interfaces.

Infrastructure implementations fulfil these interfaces.

The bootstrap layer connects the concrete implementations.

Source-code dependencies must point toward the inner
business layers.

## 6. SOLID Principles

### Single Responsibility Principle

Components must have focused responsibilities and clear
reasons to change.

### Open/Closed Principle

Business logic should support appropriate extensions without
unnecessary modification of established workflows.

### Liskov Substitution Principle

Implementations of an interface must preserve its behavioral
contract.

In-memory repositories and production repositories should
follow consistent contracts where they are interchangeable.

### Interface Segregation Principle

Interfaces should expose focused operations required by
their consumers.

Avoid unnecessary dependencies on large, unrelated interfaces.

### Dependency Inversion Principle

Application services must depend on abstractions instead
of concrete database implementations or external providers.

## 7. Dependency Injection

Node.js services use manual constructor dependency injection.

Dependencies are supplied by the bootstrap or composition layer.

Dependency injection containers will only be introduced if
actual complexity justifies their use.

Python services follow the same principles using explicit wiring
and FastAPI dependency facilities where appropriate.

## 8. Code Organization

Growdeq follows a hybrid organization approach.

Top-level directories represent architectural responsibilities.

Related business functionality may be grouped into
feature-specific subdirectories within each layer.

Do not create unnecessary abstractions, interfaces, or
directories without a clear implementation requirement.

## 9. Frontend Architecture

Frontend applications use feature-based organization.

Business functionality is grouped into features containing
appropriate components, hooks, API operations, and types.

Shared UI components reside in the shared UI package.

Application-specific state and business UI logic remain
inside their owning frontend application.

## 10. Inter-Service Communication

REST and gRPC are used for synchronous communication.

RabbitMQ is used for asynchronous messaging and event-driven
communication.

Communication contracts must be explicit and versioned
where required.

Distributed workflows use appropriate reliability patterns,
including transactional outbox, inbox, idempotency,
retries, and Saga coordination where needed.

These patterns will be implemented according to domain requirements.

## 11. Shared Package Boundaries

Shared packages may contain:

- API and event contracts.
- Common UI components.
- General utility functions.
- Development configuration.
- Reusable communication utilities.

Shared packages must not contain:

- Service-owned database models.
- Domain-specific business logic.
- Cross-service repository implementations.
- Service-specific secrets.
- Direct dependencies on application internals.

Language-neutral contracts may be consumed by both
TypeScript and Python services.

## 12. Multi-Tenant Data Isolation

All tenant-scoped operations must establish and validate
the appropriate agency identity.

Tenant isolation must be enforced within protected services
and database access operations.

PostgreSQL Row-Level Security will provide additional
protection where appropriate.

Client portal identities and business data must remain
isolated between agencies.

Platform administrators may access only the administrative
information permitted by the product requirements.

## 13. AI Architecture

The AI Assistant uses Python, FastAPI, LangGraph and AWS Bedrock.

PostgreSQL stores relational AI records, including conversations,
messages, knowledge metadata, and evaluation records.

The pgvector extension stores and searches document embeddings.

Vector embeddings must be stored in dedicated tables within
the AI Assistant database.

Tenant-aware retrieval must prevent access to knowledge
belonging to other agencies.

Amazon S3 stores original knowledge documents.

Pinecone is not required in the current architecture.

## 14. Infrastructure Organization

Docker and Docker Compose support local development.

Kubernetes manages containerized deployment environments.

Kong provides the centralized API Gateway.

GitHub Actions supports automated build, test, and deployment
workflows.

Prometheus collects metrics, Grafana visualizes metrics,
and the ELK Stack supports centralized log management.

Development and staging environments are prioritized for
the initial learning-oriented implementation.

## 15. Testing Standards

Domain and application logic should support independent
unit testing.

Repository implementations require relevant integration tests.

Microservices require communication contract validation.

Critical product workflows require end-to-end testing.

Testing strategies must cover tenant isolation, authentication,
financial integrity, messaging reliability, and failure handling.

## 16. Development Status

The directories established during GROW-26 are architectural
placeholders.

Application source code, dependency configuration, databases,
infrastructure services, and communication adapters will be
implemented through subsequent Jira work items.

Empty directories are temporarily preserved using .gitkeep files.

Remove placeholders when their directories contain actual
implementation or documentation files.
