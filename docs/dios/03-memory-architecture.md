# 03 — Database and Hybrid Memory Architecture

**Project:** DIOS — Distributed Intelligence Operating System  
**Version:** 1.0  
**Status:** Proposed architecture

## 1. Purpose

This document defines how DIOS stores, organises, retrieves, shares and protects information across its departments.

DIOS requires a memory system that supports long-term personal context, department-specific operations and temporary task execution without mixing everything into one unstructured database.

The architecture follows a **hybrid memory model**:

- Central Personal Memory — shared information relevant across departments.
- Department Memory — information owned by individual departments.
- Task and Execution Memory — temporary context and operational history.

The objective is to make relevant information available when needed while preserving privacy, traceability and user control.

## 2. Memory architecture overview

```text
                    DIOS MEMORY SYSTEM
                           |
             +-------------+-------------+
             |                           |
       Central Memory              Department Memory
             |                           |
      Shared profile,              Career Memory
      preferences, goals,          Education Memory
      decisions and knowledge      Development Memory
                                   Finance Memory
                                   Energy Memory
                                   Other departments
             |                           |
             +-------------+-------------+
                           |
                  Context Retrieval
                           |
                 Task and Execution
                      Context
                           |
                  Intelligence Layer
```

The architecture separates persistent information from temporary operational context.

## 3. Three memory categories

### 3.1 Central Personal Memory

Central Personal Memory contains information that can be useful across multiple departments.

Examples:

- Professional profile and experience.
- Long-term career objectives.
- Education goals.
- General preferences.
- Important personal decisions.
- Shared knowledge and reference documents.
- Cross-department relationships.

Central Memory must not become an unrestricted collection of all personal information. Each record must have a defined purpose, access policy and source.

### 3.2 Department Memory

Each department maintains its own domain-specific information.

| Department | Example memory |
|---|---|
| Career Intelligence | Job opportunities, applications, interview preparation |
| Education Intelligence | Universities, programmes, deadlines, applications |
| Development Intelligence | Repositories, architecture decisions, build history |
| Knowledge & Learning | Learning progress, notes, assessments |
| Finance Intelligence | Budgets, financial records and plans |
| Energy & Solar Intelligence | Generation, consumption and equipment data |
| Personal Gallery | Media metadata and organisation |
| Content Studio | Content drafts and publishing history |
| Vision & Goals | Objectives, milestones and progress |

Department Memory is private to its owning department by default.

Sharing information with another department requires an authorised retrieval or sharing operation.

### 3.3 Task and Execution Memory

Task Memory stores information needed to perform and understand individual workflows.

Examples:

- User request and task identifier.
- Execution plan.
- Retrieved context references.
- Tools and providers used.
- Execution status.
- Validation results.
- Approval decisions.
- Errors and retry history.
- Final outcome.

Temporary task context should not automatically become permanent personal memory.

A task may produce a proposed memory update, but persistent updates should follow the relevant validation and permission rules.

## 4. Data storage strategy

The initial implementation will use SQL Server as the primary relational database.

| Information | Storage |
|---|---|
| User profile and preferences | SQL Server |
| Departments and permissions | SQL Server |
| Memory records and metadata | SQL Server |
| Tasks and execution history | SQL Server |
| Approvals and audit records | SQL Server |
| Documents and images | File storage |
| Document metadata and references | SQL Server |
| AI provider configuration | SQL Server, with secrets stored separately |
| Temporary execution data | Controlled temporary storage |

SQL Server will manage structured records and relationships. Files will remain in file storage, with database records describing their ownership, location and metadata.

Sensitive credentials and API keys must not be stored as ordinary database text or committed to Git.

## 5. Proposed database entity groups

The following is a logical model, not a final migration-ready schema. Exact fields and relationships will be refined during implementation.

### 5.1 Identity and organisation

- `Users`
- `UserProfiles`
- `Departments`
- `DepartmentMemberships`
- `Roles`
- `Permissions`
- `UserPreferences`

These entities establish ownership, department boundaries and access permissions.

### 5.2 Memory management

- `MemoryRecords`
- `MemorySources`
- `MemoryRelationships`
- `MemoryAccessPolicies`
- `MemoryRevisionHistory`

**MemoryRecords** is the primary record for persistent memory.

Proposed attributes:

| Attribute | Purpose |
|---|---|
| Id | Unique record identifier |
| OwnerUserId | User who owns the record |
| Scope | Central or Department |
| DepartmentId | Owning department, when applicable |
| MemoryType | Profile, preference, goal, decision, knowledge, etc. |
| Title | Human-readable description |
| Content | Stored information or structured payload |
| SourceType | User input, document, integration or system |
| SourceReference | Reference to the originating source |
| Sensitivity | Classification of information |
| AccessPolicyId | Applicable access policy |
| CreatedAt | Creation timestamp |
| UpdatedAt | Last modification timestamp |
| LastVerifiedAt | Last verification timestamp |
| RetentionPolicy | Applicable retention rule |
| IsActive | Whether the record is currently active |

`DepartmentId` may be empty for Central Memory records. Department records must have an identifiable owning department.

### 5.3 Task and execution management

- `Tasks`
- `TaskPlans`
- `TaskSteps`
- `TaskExecutions`
- `TaskExecutionEvents`
- `TaskResults`

These entities maintain task state, execution progress and outcomes.

### 5.4 Approval and governance

- `ApprovalRequests`
- `ApprovalDecisions`
- `AuditLogs`
- `ExecutionPermissions`

Approval records must identify the exact action being approved, its relevant parameters, the user decision and the decision timestamp.

### 5.5 Documents and integrations

- `Documents`
- `DocumentVersions`
- `ExternalIntegrations`
- `ProviderConfigurations`
- `ScheduledJobs`

Document records should include file references, ownership, type, size, source and timestamps.

Provider credentials should be stored through an appropriate secrets mechanism rather than exposed in application configuration or logs.

## 6. Memory retrieval workflow

When a department needs information, it should request only the context necessary for its task.

Example: Career Intelligence evaluates a software engineering opportunity.

1. Receive the job opportunity.
2. Retrieve relevant professional profile information from Central Memory.
3. Retrieve job-search preferences from Career Memory.
4. Retrieve relevant technical progress from Development Memory, if authorised.
5. Combine the relevant information into a task-specific context.
6. Evaluate the opportunity.
7. Prepare a recommendation or application draft.
8. Request approval before submitting an application.

The department should not retrieve unrelated financial, personal or other department records.

## 7. Cross-department information sharing

Cross-department sharing must be deliberate and controlled.

The system should support:

- Explicit ownership of memory records.
- Department-level access boundaries.
- Read and write permissions.
- Purpose-specific context retrieval.
- Auditable sharing operations.
- User-controlled corrections and restrictions.

For example, Education Intelligence may access a professional profile when preparing an application, but it should not automatically gain access to unrelated Career Memory records.

A department should not modify another department's memory simply because it can read it.

## 8. Data provenance and reliability

DIOS must be able to identify where information originated and how reliable or current it is.

Each persistent memory record should support:

- Source identification.
- Creation and modification timestamps.
- Last verification timestamp.
- Source reference.
- Revision history.
- Current validity status.

### Handling conflicting information

If two sources contain conflicting values:

1. Preserve the source information.
2. Identify the conflicting records.
3. Compare source authority and freshness.
4. Avoid silently overwriting an existing record.
5. Ask the user when the correct value cannot be established.

### Handling stale information

Records should be eligible for re-verification when they become outdated.

For example, an old job preference or university deadline should not be treated as permanently current.

DIOS should distinguish between verified facts, user-provided statements, imported information and system-generated inferences.

## 9. Privacy and security

The memory system must follow least-privilege access principles.

Required controls:

- Authenticate users before accessing personal data.
- Enforce department-level authorisation.
- Protect sensitive information at rest and in transit.
- Keep secrets outside source control.
- Audit sensitive reads, writes and sharing operations where appropriate.
- Prevent unauthorised cross-department access.
- Support user correction and deletion requests.
- Avoid exposing private records unnecessarily to AI providers.

When information is sent to an external AI provider, the system must apply the relevant permissions and data-minimisation rules.

## 10. Retention and deletion lifecycle

Not every record should remain forever.

DIOS should distinguish:

- Long-term personal information.
- Active operational information.
- Temporary task context.
- Execution and audit history.
- Archived documents.

Retention policies should define when information is reviewed, archived or deleted.

Deletion workflows must account for related records and stored files. Where audit or legal requirements require retention, the system should clearly distinguish restricted records from ordinary active memory.

## 11. Search and retrieval strategy

The initial implementation should use straightforward SQL queries and metadata-based filtering.

Initial capabilities:

- Search by department.
- Search by memory type.
- Filter by ownership and access policy.
- Search by date and source.
- Retrieve related records.
- Identify outdated or inactive records.

A vector database or embedding-based semantic retrieval is **not required for the first implementation**.

Semantic search may be introduced later if ordinary filtering and text search prove insufficient. Any future solution should be evaluated for cost, privacy, performance and whether a local or free implementation is practical.

## 12. Implementation roadmap

### Phase 1 — Foundation

- Create identity and department entities.
- Define Central and Department memory scopes.
- Create the initial memory record model.
- Establish ownership and access rules.

### Phase 2 — Memory operations

- Implement create, read, update and deactivate operations.
- Add source and timestamp tracking.
- Add basic search and filtering.
- Add revision history.

### Phase 3 — Task integration

- Connect task execution to memory retrieval.
- Build task-specific context assembly.
- Record which memory references were used.
- Prevent unrelated information from entering task context.

### Phase 4 — Governance

- Implement cross-department access checks.
- Add approval and audit integration.
- Implement retention and deletion workflows.
- Add conflict and stale-record handling.

### Phase 5 — Advanced retrieval

- Evaluate semantic search.
- Introduce embeddings only if justified.
- Add retrieval-quality evaluation.
- Improve context selection and efficiency.

## 13. Architectural principles

1. Central Memory provides shared personal context.
2. Department Memory preserves domain ownership.
3. Task Memory supports execution without automatically creating permanent memories.
4. Every persistent record should have provenance.
5. Access must be authorised and purpose-specific.
6. Cross-department sharing must be controlled and auditable.
7. Conflicting information must not be silently overwritten.
8. Sensitive data must be protected.
9. Retrieval should minimise unnecessary information exposure.
10. Start with a maintainable relational model and evolve only when justified.

## 14. Definition of completion

The initial memory foundation will be considered complete when DIOS can:

- Store central and department-specific memory records.
- Identify record ownership and source.
- Retrieve relevant records using authorised access.
- Keep temporary task context separate from persistent memory.
- Track changes and verification timestamps.
- Enforce department access boundaries.
- Support controlled cross-department retrieval.
- Preserve an auditable history of important memory operations.

**End of Document 03**