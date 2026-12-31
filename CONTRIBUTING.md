# Contributing to Growdeq

This document defines the development workflow, Git conventions,
code quality expectations, and contribution guidelines for Growdeq.

## 1. Branching Strategy

Growdeq follows a simplified Git Flow branching strategy.

| Branch    | Purpose                                 |
| --------- | --------------------------------------- |
| main      | Stable, release-ready code              |
| develop   | Integration of ongoing development work |
| feature/* | New features and development tasks      |
| fix/*     | Bug fixes during development            |
| hotfix/*  | Urgent fixes to released code           |
| release/* | Release preparation when required       |

Do not commit directly to main or develop during normal development.

Create feature branches from develop and merge changes through
pull requests.

## 2. Branch Naming Convention

Format:

    <type>/<JIRA-ID>-<short-description>

Examples:

    feature/GROW-25-monorepo-initialization
    feature/GROW-26-microservice-structure
    fix/GROW-100-token-validation
    docs/GROW-101-api-documentation
    chore/GROW-102-dependency-update

Use lowercase descriptive names, except for the Jira work item ID.

## 3. Conventional Commits

Format:

    <type>(<scope>): <description> [JIRA-ID]

Supported commit types:

| Type     | Purpose                       |
| -------- | ----------------------------- |
| feat     | New functionality             |
| fix      | Bug fix                       |
| docs     | Documentation changes         |
| chore    | Maintenance and configuration |
| refactor | Code restructuring            |
| test     | Test additions or changes     |
| build    | Build system and dependencies |
| ci       | CI/CD configuration           |
| perf     | Performance improvements      |
| style    | Code formatting               |

Examples:

    chore(repo): configure pnpm workspaces [GROW-25]
    feat(auth): implement user login [GROW-100]
    fix(billing): prevent duplicate payment processing [GROW-120]
    test(auth): add token rotation tests [GROW-130]

Commits should be small, meaningful, and focused on related changes.

Do not include unrelated changes in a single commit.

## 4. Development Workflow

1. Select a Jira work item from the active sprint.
2. Review its requirements and acceptance criteria.
3. Move the work item to In Progress.
4. Update the local develop branch.
5. Create a task-specific branch.
6. Implement the required changes.
7. Review the implementation.
8. Run relevant tests and validation checks.
9. Commit changes using Conventional Commits.
10. Push the branch to GitHub.
11. Open a pull request targeting develop.
12. Review and merge the pull request.
13. Move the Jira work item to Done after satisfying its acceptance criteria.

## 5. Starting a New Task

Update the integration branch:

    git switch develop
    git pull --ff-only origin develop

Create a feature branch:

    git switch -c feature/GROW-XX-task-description

Replace GROW-XX with the actual Jira work item ID.

## 6. Pull Request Guidelines

Every pull request should include:

- Jira work item ID.
- Clear description of the changes.
- Reason for the changes.
- Testing and validation results.
- Known limitations.
- Relevant screenshots for frontend changes.

Feature and development pull requests must target develop.

Stable releases are merged from develop into main.

## 7. Code Quality

- Follow the established project architecture.
- Keep business logic separate from infrastructure concerns.
- Use meaningful names for variables, functions, and modules.
- Maintain consistent TypeScript and Python conventions.
- Avoid unnecessary shared business logic between microservices.
- Validate external input.
- Handle errors consistently.
- Write appropriate automated tests.
- Keep dependencies relevant and minimal.
  For detailed coding conventions, see the
  [Growdeq Coding Standards](docs/coding-standards.md).

## 8. Microservice Boundaries

- Each microservice owns its respective data.
- Services must not directly access another service's database.
- Synchronous communication uses REST or gRPC.
- Asynchronous communication uses RabbitMQ.
- Shared packages must not introduce domain coupling.
- Tenant isolation must be maintained across services.
- Service-specific business rules remain inside their owning service.

## 9. Security Guidelines

- Never commit .env files containing real values.
- Never commit API keys, private keys, or credentials.
- Never expose secrets through logs or client-side code.
- Use environment-specific configuration.
- Validate authorization at protected service boundaries.
- Report security vulnerabilities privately.

## 10. Definition of Done

A work item is considered complete when:

- Acceptance criteria are satisfied.
- Implementation is reviewed.
- Relevant tests and validation checks pass.
- No known blocking security issues remain.
- Required documentation is updated.
- Changes are committed and merged into develop.
- Jira work item status is updated to Done.

Deployment and release validation are required where applicable.

## 11. License

No open-source license is currently established.

Public access to this repository does not automatically grant
permission to reuse, modify, or distribute its source code.
