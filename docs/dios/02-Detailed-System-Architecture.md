# 02 — Detailed System Architecture

**Project:** DIOS — Distributed Intelligence Operating System  
**Version:** 1.0  
**Status:** Proposed architecture

## 1. Purpose

This document defines the technical architecture of DIOS, including frontend, backend, orchestration, execution, memory, AI providers, governance and external integrations.

DIOS will be developed as an extension of the existing Personal Digital Platform (PDP).

The architecture prioritises modularity, maintainability, security and incremental development.

## 2. Architecture Overview

DIOS follows a layered modular-monolith architecture.

The five logical layers are:

1. User Experience Layer.
2. Intelligence and Orchestration Layer.
3. Execution Engine Layer.
4. Governance and Security Layer.
5. Data and Integration Layer.

```text
                    USER
                     |
          UNIVERSAL COMMAND CENTRE
                     |
             ANGULAR FRONTEND
                     |
                 REST API
                     |
       INTELLIGENCE & ORCHESTRATION
                     |
             EXECUTION PLANNER
                     |
             GOVERNANCE CHECK
                     |
              EXECUTION ENGINE
                     |
       +-------------+-------------+
       |             |             |
    AI Providers   External      Local
                   Services      Tools
       |             |             |
       +-------------+-------------+
                     |
              RESULT VALIDATION
                     |
               TASK MANAGEMENT
                     |
               DATA & MEMORY
                     |
                 SQL SERVER
```

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Angular 22 |
| Backend | ASP.NET Core 10 |
| Language | TypeScript and C# |
| Database | SQL Server |
| ORM | Entity Framework Core |
| API | REST |
| Real-time updates | SignalR, when needed |
| Background processing | .NET Hosted Services |
| Scheduling | Windows Task Scheduler initially |
| Version control | Git and GitHub |
| Development environment | Windows and VS Code |

Initial development should not depend on paid cloud services or AI APIs.

## 4. Frontend Architecture

The Angular application provides the main interface for DIOS.

### 4.1 Universal Command Centre

The Command Centre is the primary interaction point.

Responsibilities:

- Accept natural-language commands.
- Display task execution status.
- Show approval requests.
- Display notifications.
- Provide task history.
- Allow users to pause and cancel workflows.
- Present consolidated reports.

### 4.2 Department Interfaces

Each department has its own feature area.

```text
src/app/features/dios/
├── components/
│   ├── command-centre/
│   ├── sidebar/
│   ├── task-card/
│   └── approval-panel/
│
├── pages/
│   └── dashboard/
│
├── services/
│   ├── task.service.ts
│   ├── notification.service.ts
│   └── dios-api.service.ts
│
├── models/
│   ├── task.model.ts
│   └── approval.model.ts
│
└── departments/
    ├── career/
    ├── education/
    ├── development/
    ├── knowledge/
    ├── finance/
    ├── energy/
    ├── gallery/
    ├── content/
    └── vision/
```

Department feature folders should be introduced as implementation progresses, not created as empty structures unnecessarily.

### 4.3 Theme Management

The interface supports:

- Light mode as the default.
- Dark mode as an optional setting.
- Centralised theme variables.
- Consistent typography and spacing.
- Reusable UI components.

## 5. Backend Architecture

The backend uses the existing four-project structure.

### 5.1 Pdp.Api

Responsibilities:

- HTTP endpoints.
- Request validation.
- Authentication and authorisation.
- Dependency injection.
- API middleware.
- API response handling.

Controllers should remain thin and delegate business operations to Application services.

### 5.2 Pdp.Application

Responsibilities:

- Application use cases.
- Task creation and management.
- Workflow orchestration.
- AI routing.
- Memory retrieval.
- Governance coordination.
- Department workflows.

This layer defines interfaces for external dependencies.

### 5.3 Pdp.Domain

Responsibilities:

- Core business entities.
- Domain rules.
- Value objects.
- Domain events.
- Enumerations.
- Domain interfaces where appropriate.

The Domain layer must not depend on infrastructure implementations.

### 5.4 Pdp.Infrastructure

Responsibilities:

- Database access.
- Entity Framework Core.
- External API integrations.
- AI provider adapters.
- File storage.
- Browser automation integrations.
- Background execution.
- Logging and monitoring.

Infrastructure implements interfaces defined by the application or domain layers.

## 6. Task Management Architecture

Task management is a central DIOS capability.

A task represents a user objective or an internal workflow.

### 6.1 Task lifecycle

```text
Received
   |
Classified
   |
Planned
   |
Queued
   |
Executing
   |
Validating
   |
   +----> AwaitingApproval
   |             |
   |         Approved
   |             |
   +----------> Executing
                 |
              Completed
```

Other possible states:

- Failed.
- Cancelled.
- Paused.
- RequiresInput.

### 6.2 Task information

A task should contain:

- Unique task identifier.
- User identifier.
- Department identifier.
- Title.
- Description.
- Current status.
- Priority.
- Creation timestamp.
- Last updated timestamp.
- Execution plan reference.
- Result reference.
- Error details, where applicable.

### 6.3 Task persistence

The backend owns task state.

The frontend must not independently decide that a task has completed.

Task updates should be validated by the backend before being returned to the user interface.

## 7. Execution Architecture

The Execution Engine performs authorised operations.

Core components:

- Execution Planner.
- Workflow Orchestrator.
- Tool Registry.
- Tool Adapters.
- Result Validator.
- Execution History Manager.

### 7