# Growdeq

### Your Deck for Steady Growth.

Growdeq is a multi-tenant SaaS platform designed to help digital
marketing agencies manage clients, teams, projects, billing,
social media operations, reporting, and AI-assisted support.

The project is being developed to explore scalable backend
architecture, microservices, distributed systems, agentic AI,
and modern DevOps practices.

## Project Status

Under active development.

The initial phase focuses on system design, repository
architecture, infrastructure, and microservice foundations.

## Planned Product Features

- Agency workspace and multi-tenant client management
- Team assignments and access management
- Project and task management
- Creative and technical project delivery
- Subscription and usage management
- Client invoicing and payment processing
- Social media scheduling and analytics
- Support tickets and real-time notifications
- Reporting and dashboards
- AI-powered assistance using RAG

## Architecture

Growdeq follows a microservices architecture with independent
logical database ownership and a monorepo development structure.

| ID  | Microservice              |
| --- | ------------------------- |
| S1  | Authentication            |
| S2  | Agency Workspace          |
| S3  | Subscription              |
| S4  | Project & Delivery        |
| S5  | Agency Billing            |
| S6  | Marketing                 |
| S7  | Reporting & Notifications |
| S8  | AI Assistant              |

## Planned Technology Stack

| Layer                      | Technologies                    |
| -------------------------- | ------------------------------- |
| Frontend                   | React, TypeScript, Tailwind CSS |
| Backend                    | Node.js, Express.js, TypeScript |
| AI Service                 | Python, FastAPI, LangGraph      |
| Relational Database        | PostgreSQL                      |
| Document Database          | MongoDB                         |
| Cache                      | Redis                           |
| Vector Storage             | PostgreSQL with pgvector        |
| Object Storage             | Amazon S3                       |
| Synchronous Communication  | REST, gRPC                      |
| Asynchronous Communication | RabbitMQ                        |
| API Gateway                | Kong                            |
| AI Models                  | AWS Bedrock                     |
| Payments                   | Razorpay                        |
| Infrastructure             | AWS, Docker, Kubernetes         |
| CI/CD                      | GitHub Actions                  |
| Monitoring                 | Prometheus, Grafana, ELK Stack  |
| Monorepo                   | pnpm Workspaces, Turborepo      |
| Project Management         | Jira                            |

## Planned Repository Structure

    growdeq/
    ├── apps/
    ├── services/
    ├── packages/
    ├── infrastructure/
    ├── scripts/
    ├── docs/
    ├── package.json
    ├── pnpm-workspace.yaml
    ├── pnpm-lock.yaml
    ├── turbo.json
    └── README.md

## Development Setup

### Prerequisites

- Git
- Node.js 22
- pnpm 10

### Clone Repository

    git clone https://github.com/rabeeh-dev/growdeq.git
    cd growdeq
    git switch develop

### Install Dependencies

    pnpm install --frozen-lockfile

### Workspace Commands

    pnpm dev
    pnpm build
    pnpm lint
    pnpm test
    pnpm typecheck

Application-specific commands will become available as
workspace applications and microservices are implemented.

## Git Workflow

- main: Stable, release-ready code.
- develop: Integration branch for ongoing development.
- feature/*: Feature and development branches.
- fix/*: Bug fix branches.

This project follows Conventional Commits and uses Jira
work item IDs to associate development activity with tasks.

## Documentation

API contracts are maintained in a separate repository.

[Growdeq API Documentation](https://github.com/rabeeh-dev/growdeq-api-docs)

Access to the API documentation repository is currently private.

## Security

Never commit environment variables, credentials, API keys,
authentication secrets, or payment gateway credentials.

## Author

Muhammed Rabeeh

[GitHub](https://github.com/rabeeh-dev) |
[Portfolio](https://rabeeh.online)
