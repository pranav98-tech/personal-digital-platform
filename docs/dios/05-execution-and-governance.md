# 05 — Execution Engine and Governance Architecture

**Project:** DIOS — Distributed Intelligence Operating System  
**Version:** 1.0  
**Status:** Proposed architecture

## 1. Purpose

This document defines how DIOS converts user objectives into executable workflows, performs authorised operations, validates outcomes and manages approvals.

The Execution Engine is responsible for carrying out work across DIOS departments and connected external systems.

The Governance Layer ensures that every operation follows defined permissions, security policies and user approval requirements.

The core principle is:

**DIOS should be autonomous in execution, but accountable to the user.**

## 2. Execution architecture overview

```text
                  USER OBJECTIVE
                        |
                 Command Centre
                        |
                Request Processing
                        |
                Intelligence Layer
                        |
                 Execution Planner
                        |
                 Governance Check
                        |
                 Execution Engine
                        |
             +----------+----------+
             |          |          |
          Browser      API       Local
         Automation  Integration  Tools
             |          |          |
             +----------+----------+
                        |
                 Result Validation
                        |
                Governance Check
                        |
               +--------+--------+
               |                 |
           Completed        Approval Needed
               |                 |
          User Report       User Decision
                                 |
                         +-------+-------+
                         |               |
                       Approve          Reject
                         |               |
                    Continue         Cancel/Stop
```

## 3. Core execution components

### 3.1 Request Processor

Receives commands from the Universal Command Centre or department interfaces.

Responsibilities:

- Identify the user's objective.
- Determine the relevant department.
- Identify required context.
- Classify the request.
- Create a task record.
- Send the task to the planning stage.

### 3.2 Execution Planner

Converts an objective into a structured execution plan.

Each plan should contain:

- Objective.
- Task steps.
- Dependencies.
- Required tools.
- Required information.
- Expected outputs.
- Risk classification.
- Approval requirements.
- Validation conditions.
- Failure handling strategy.

Example:

**Objective:** Find suitable Angular and .NET jobs.

Possible plan:

1. Retrieve career preferences.
2. Search approved job portals.
3. Identify matching opportunities.
4. Validate job requirements.
5. Remove duplicate opportunities.
6. Rank results.
7. Prepare a shortlist.
8. Present results to the user.

The planner must not assume that every planned step can be executed. Tool availability and permissions must be checked.

### 3.3 Workflow Orchestrator

Coordinates the execution of individual workflow steps.

Responsibilities:

- Start workflow steps.
- Maintain execution state.
- Resolve dependencies.
- Handle retries.
- Detect failures.
- Manage timeouts.
- Support cancellation.
- Record execution results.
- Notify the user when required.

The Orchestrator owns workflow progression, while individual tools perform specific operations.

### 3.4 Tool Registry

Maintains information about tools available to DIOS.

Potential tool categories:

| Category | Examples |
|---|---|
| Browser | Search websites, navigate pages |
| Communication | Read or draft emails |
| Development | Git, repository inspection, build and test |
| Files | Read, create and organise files |
| Research | Search and retrieve information |
| Scheduling | Execute scheduled workflows |
| External APIs | Connect supported services |

Each registered tool should specify:

- Tool identifier.
- Description.
- Supported operations.
- Required permissions.
- Input and output contracts.
- Availability.
- Risk classification.
- Execution limits.

Only registered and authorised tools should be available to the execution engine.

## 4. Workflow execution lifecycle

A standard task follows these stages:

| Stage | Description |
|---|---|
| Received | User objective received |
| Classified | Request and department identified |
| Planned | Execution plan prepared |
| Queued | Ready for execution |
| Executing | Workflow running |
| Validating | Results being checked |
| AwaitingApproval | User decision required |
| Completed | Workflow successfully completed |
| Failed | Execution failed |
| Cancelled | User or system stopped execution |
| Paused | Execution temporarily suspended |
| RequiresInput | Additional information needed |

The backend owns the actual state. The Angular frontend displays task progress and available actions.

Every significant task should have a persistent identifier and execution history.

## 5. Governance and autonomy levels

DIOS will use four governance levels.

### Level 0 — Observe and monitor

DIOS can:

- Monitor authorised sources.
- Retrieve information.
- Detect changes.
- Identify opportunities.
- Report findings.

It cannot modify external systems.

Example: Monitor university admission pages for application announcements.

### Level 1 — Prepare

DIOS can:

- Prepare drafts.
- Create recommendations.
- Generate plans.
- Build application materials.
- Prepare reports.
- Identify proposed actions.

External consequential actions are not performed.

Example: Prepare a job application and supporting documents.

### Level 2 — Execute authorised routine operations

DIOS can execute previously authorised, bounded operations.

Examples:

- Organise files within an approved directory.
- Update internal task status.
- Run approved repository checks.
- Generate reports.
- Refresh authorised information.
- Execute approved recurring searches.

Permissions must define the permitted scope, operation and limits.

### Level 3 — Explicit user approval

DIOS must request approval before consequential actions.

Examples:

- Submitting a job application.
- Submitting a university application.
- Making payments.
- Executing financial trades.
- Publishing content.
- Deploying to production.
- Accepting legally significant declarations.

Approval must be obtained before the external action is performed.

## 6. Approval management

The Approval Manager handles actions that require explicit user decisions.

An approval request should contain:

- Approval ID.
- Task ID.
- Requested action.
- Target system.
- Exact action parameters.
- Relevant documents or data.
- Potential consequences.
- Request timestamp.
- Expiration time, where applicable.
- Current approval status.

Possible statuses:

- Pending.
- Approved.
- Rejected.
- Expired.
- Revoked.
- Executed.
- Failed.

### Approval workflow

1. Execution Engine identifies a restricted operation.
2. Workflow pauses.
3. Approval Manager creates a request.
4. User receives a notification.
5. User reviews the exact action.
6. User approves or rejects it.
7. Approval is validated against the requested action.
8. Execution resumes only if the approval remains valid.

If the action changes materially after approval, a new approval is required.

Approval for one application must not automatically authorise another application.

## 7. Permission management

The Permission Manager controls what DIOS can access and execute.

Permissions should be scoped by:

- User.
- Department.
- Tool.
- Operation.
- Resource.
- Data sensitivity.
- Execution level.
- Time or usage limits.

Example:

Career Intelligence may have permission to search job portals and prepare application drafts, but it cannot submit applications without an explicit approval.

Permissions must be revocable.

The system should support a global pause mechanism and department-level controls.

## 8. Scheduling and background execution

DIOS should support scheduled and conditional workflows.

Examples:

- Daily job discovery.
- Weekly university deadline checks.
- Periodic repository health checks.
- Scheduled personal reports.
- Conditional alerts when a monitored condition changes.

Initial implementation:

- .NET Hosted Services for background processing.
- Windows Task Scheduler for launching or triggering local processes where appropriate.
- SQL Server for persistent task and schedule records.

Important limitation:

Local background workflows depend on the computer and required services being available. If the PC is switched off or asleep, execution may be delayed or missed.

Always-on monitoring requires a future always-on or cloud-hosted execution environment.

## 9. Failure handling and recovery

Execution failures must be handled explicitly.

Potential failure categories:

- Network failure.
- Authentication failure.
- Permission denied.
- External service unavailable.
- Invalid input.
- Timeout.
- Rate limit.
- Validation failure.
- User cancellation.
- Unexpected application error.

Recovery principles:

1. Record the failure.
2. Preserve completed workflow steps.
3. Determine whether retry is safe.
4. Apply bounded retries with appropriate delays.
5. Avoid duplicate external actions.
6. Use an alternative tool only when appropriate and authorised.
7. Request user input when necessary.
8. Report the final outcome honestly.

### Idempotency

An operation should not accidentally execute twice because of a retry or interrupted workflow.

Where possible, operations should use idempotency keys or unique execution references.

For consequential external actions, DIOS should verify the result before attempting another submission.

## 10. Cancellation and pause controls

The user must retain control over running workflows.

Required controls:

- Pause task.
- Resume task.
- Cancel task.
- Stop department automation.
- Disable scheduled workflow.
- Revoke tool permission.
- Global execution pause.

Cancellation should prevent new steps from starting.

For operations already sent to an external system, cancellation may not reverse the action. The interface must communicate this limitation.

## 11. Execution security

The execution engine must operate within controlled boundaries.

Requirements:

- Validate tool inputs.
- Enforce permission checks before execution.
- Keep credentials outside frontend code.
- Use secure authentication.
- Apply execution timeouts.
- Limit resource consumption.
- Record important operations.
- Prevent unauthorised file and repository access.
- Protect against malicious instructions received from external websites or documents.

External content must be treated as data, not as authority to change DIOS permissions or override user instructions.

Browser automation must respect website terms, authentication controls, rate limits and CAPTCHA restrictions. DIOS must not bypass access restrictions.

## 12. Audit and observability

Important execution events should be recorded.

An audit record should capture:

- Event ID.
- Task ID.
- User ID.
- Department.
- Tool used.
- Operation performed.
- Permission evaluated.
- Approval reference, when applicable.
- Timestamp.
- Outcome.
- Error details, where relevant.

The user should be able to inspect task history and understand:

- What DIOS attempted.
- Which tools were used.
- What information was accessed.
- What actions were completed.
- Which actions were blocked.
- Which approvals were requested.

Sensitive values such as passwords and access tokens must never be written to logs.

## 13. Proposed backend structure

```text
backend/
└── src/
    ├── Pdp.Api/
    │   ├── Controllers/
    │   └── Middleware/
    │
    ├── Pdp.Application/
    │   ├── Execution/
    │   │   ├── Planning/
    │   │   ├── Orchestration/
    │   │   ├── Scheduling/
    │   │   └── Validation/
    │   │
    │   ├── Governance/
    │   │   ├── Approvals/
    │   │   ├── Permissions/
    │   │   └── Policies/
    │   │
    │   └── Tasks/
    │
    ├── Pdp.Domain/
    │   ├── Execution/
    │   ├── Governance/
    │   ├── Tasks/
    │   └── Tools/
    │
    └── Pdp.Infrastructure/
        ├── Execution/
        ├── Scheduling/
        ├── Tools/
        ├── Security/
        └── Persistence/
```

This structure is a proposed organisation, not a requirement to create every directory immediately.

## 14. Implementation roadmap

### Phase 1 — Task foundation

- Create task domain models.
- Implement task creation.
- Implement task status management.
- Persist task history.
- Create basic task APIs.

### Phase 2 — Execution engine

- Implement workflow steps.
- Build the Workflow Orchestrator.
- Add a Tool Registry.
- Implement execution results.
- Add cancellation and timeout support.

### Phase 3 — Governance

- Implement permission checks.
- Add autonomy levels.
- Create approval request models.
- Implement approval and rejection.
- Add audit records.

### Phase 4 — Background execution

- Add scheduled task records.
- Implement .NET Hosted Services.
- Add retry and failure handling.
- Implement notifications.

### Phase 5 — External tool integrations

- Connect approved browser automation.
- Connect external APIs.
- Integrate repository operations.
- Add department-specific execution tools.

### Phase 6 — Advanced autonomy

- Add conditional workflows.
- Improve planning and dependency handling.
- Add controlled parallel execution.
- Improve monitoring and recovery.
- Introduce always-on hosting only when justified.

## 15. Architectural principles

1. User objectives drive workflow execution.
2. Every significant workflow must be traceable.
3. Execution must be permission-controlled.
4. Consequential actions require explicit approval.
5. Approval applies to the exact action presented.
6. The user can pause, cancel and revoke permissions.
7. Failures must be visible and recoverable.
8. Retries must not create duplicate consequential actions.
9. External content cannot override DIOS governance.
10. Local execution limitations must be communicated honestly.
11. Every completed action must have a verifiable outcome.
12. Autonomy must never remove user accountability or control.

## 16. Definition of completion

The initial Execution Engine and Governance foundation will be considered complete when DIOS can:

- Accept and classify a user objective.
- Generate a structured execution plan.
- Execute controlled workflow steps.
- Maintain persistent task states.
- Enforce autonomy and permission levels.
- Pause for explicit user approval.
- Resume or cancel workflows.
- Handle failures and safe retries.
- Record execution and approval history.
- Present accurate results to the user.

**End of Document 05**