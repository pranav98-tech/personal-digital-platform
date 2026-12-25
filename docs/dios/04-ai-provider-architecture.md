# 04 — AI Provider Architecture

**Project:** DIOS — Distributed Intelligence Operating System  
**Version:** 1.0  
**Status:** Proposed architecture

## 1. Purpose

This document defines how DIOS integrates, selects, coordinates and manages multiple AI providers.

DIOS is not intended to become another AI chatbot. It is an orchestration platform that uses AI capabilities to accomplish tasks across its operational departments.

Different providers may offer different strengths, interfaces, costs and limitations. DIOS should select an appropriate provider based on the requirements of the task rather than depending on a single model.

The architecture must also support a practical implementation with minimal additional expenditure.

## 2. Provider strategy

The initial provider ecosystem considers five providers:

| Provider | Intended contribution |
|---|---|
| ChatGPT | General reasoning, planning and coordination |
| Claude | Engineering assistance, code analysis and review |
| Perplexity | Research and information discovery |
| Gemini | Multimodal analysis and information processing |
| Grok | Alternative perspectives and critical analysis |

These are intended use cases, not fixed technical guarantees. Actual routing must consider available model capabilities, supported interfaces, account access and current service limitations.

DIOS should remain provider-independent.

## 3. Architectural overview

```text
                DIOS APPLICATION
                       |
               Intelligence Layer
                       |
                Provider Registry
                       |
                Intelligence Router
                       |
                Execution Planner
                       |
                Provider Adapter Layer
                       |
        +--------------+--------------+
        |              |              |
     Provider A     Provider B     Provider C
        |              |              |
        +--------------+--------------+
                       |
                Response Processing
                       |
                 Result Validation
                       |
                Task Orchestrator
                       |
                User / Department
```

The DIOS core owns task management, permissions, execution state and result delivery.

External providers supply specialised intelligence. They do not independently control the DIOS application.

## 4. Core components

### 4.1 Provider Registry

The Provider Registry maintains information about available AI providers.

Proposed attributes:

- Provider ID.
- Provider name.
- Provider type.
- Available models.
- Supported capabilities.
- Integration method.
- Availability status.
- Cost information.
- Context limits.
- Rate limits.
- Authentication status.
- Configuration status.

The registry should distinguish between a provider that is conceptually supported and one that is actually connected and operational.

### 4.2 Intelligence Router

The Intelligence Router determines which provider or combination of providers is appropriate for a task.

Routing considerations:

1. Required capability.
2. Provider availability.
3. Expected response quality.
4. Context requirements.
5. Latency.
6. Cost.
7. Data permissions.
8. User preference.

Example:

A task involving Angular architecture analysis may be routed to an engineering-capable provider. A task requiring current university admission information may use a research-capable provider with access to current sources.

The router should not assume that a provider has access to current web information merely because it is an AI model.

### 4.3 Provider Adapter Layer

Each provider should be connected through an adapter implementing a common internal contract.

Conceptual interface:

```csharp
public interface IAIProvider
{
    string ProviderName { get; }

    Task<AIResponse> ExecuteAsync(
        AIRequest request,
        CancellationToken cancellationToken);
}
```

The interface is illustrative. The final implementation should account for provider-specific authentication, streaming, errors, token limits and response formats.

Potential adapters:

- ChatGPTAdapter
- ClaudeAdapter
- GeminiAdapter
- PerplexityAdapter
- GrokAdapter

The rest of DIOS should communicate with the common interface rather than directly depending on individual provider SDKs.

### 4.4 Execution Planner

The Execution Planner decides how a task should be processed.

Possible execution strategies:

- Single-provider execution.
- Research followed by reasoning.
- Independent provider reviews.
- Primary provider with fallback.
- Sequential analysis and validation.

The planner should use multiple providers only when the additional value justifies the extra cost and complexity.

## 5. Provider execution strategies

### 5.1 Single-provider execution

Use one suitable provider for straightforward tasks.

Example:

A user asks DIOS to explain a technical concept.

The router selects one available provider and returns the result after normal processing.

### 5.2 Sequential execution

Different providers handle different stages of a workflow.

Example:

1. Research provider gathers current information.
2. Reasoning provider evaluates the findings.
3. DIOS validates the result and presents a consolidated response.

This is useful when tasks require both current information and deeper analysis.

### 5.3 Multi-provider validation

For high-value analytical tasks, DIOS may request independent assessments from multiple providers.

The system can compare:

- Agreements.
- Contradictions.
- Missing evidence.
- Different assumptions.
- Confidence and limitations.

Provider agreement does not automatically establish correctness. External evidence and validation remain important.

### 5.4 Fallback execution

If a provider is unavailable, DIOS may select another suitable provider.

Fallback rules:

- Check capability compatibility.
- Check permissions and data restrictions.
- Check cost limits.
- Preserve the original task context.
- Record the provider actually used.
- Report any change in execution method.

A fallback provider must not silently perform a materially different operation.

## 6. Standard request and response models

DIOS should use internal request and response models.

### AIRequest

Proposed fields:

- RequestId.
- TaskId.
- DepartmentId.
- TaskType.
- UserInstruction.
- RelevantContext.
- ExpectedOutputFormat.
- RequiredCapabilities.
- MaximumCost.
- MaximumExecutionTime.
- PermissionScope.

### AIResponse

Proposed fields:

- RequestId.
- ProviderId.
- ModelId.
- ResponseContent.
- ExecutionStatus.
- UsageInformation, when available.
- Duration.
- SourceReferences, when supplied.
- ErrorDetails.
- ValidationStatus.

Provider-specific fields may be preserved where needed without forcing every provider into an identical feature set.

## 7. Result validation

AI-generated responses must not automatically be treated as verified facts or completed actions.

Validation should depend on the task.

Examples:

| Task | Validation |
|---|---|
| Technical explanation | Technical consistency and relevant documentation |
| Code review | Repository context, build and test results |
| University research | Official university sources and current deadlines |
| Job matching | Verified profile and actual job requirements |
| Financial analysis | Input accuracy and calculation checks |
| Automation | Execution result and system state |

For consequential workflows, the validation stage must happen before approval or execution.

DIOS must distinguish between:

- AI-generated recommendations.
- Evidence-supported findings.
- Successfully executed operations.
- Actions awaiting user approval.

## 8. Cost and usage management

The initial DIOS objective is to avoid additional software expenditure.

The provider architecture should therefore support:

- Manual-assisted provider workflows.
- API-based integrations when available.
- Provider-specific usage limits.
- Cost tracking where usage data is available.
- Request prioritisation.
- Caching of suitable results.
- Avoiding unnecessary repeated requests.
- User-defined provider preferences.

Important distinction:

A ChatGPT, Claude or other consumer subscription does not automatically provide API access. API access, pricing and usage limits must be verified separately.

The initial application must not assume that all five providers can be connected through free APIs.

## 9. Integration maturity levels

Provider integrations should be introduced incrementally.

### Level 1 — Manual-assisted integration

DIOS prepares structured prompts and context for a provider. The user interacts with that provider and brings the result back into DIOS.

This allows the architecture to be tested without immediately purchasing API access.

### Level 2 — Direct API integration

Where an API is available and authorised, DIOS sends requests through the provider adapter.

Authentication, quotas, costs and error handling must be implemented.

### Level 3 — Coordinated provider execution

DIOS automatically routes suitable tasks across connected providers, validates outputs and consolidates results.

### Level 4 — Advanced orchestration

DIOS supports complex multi-stage workflows, provider comparisons, conditional routing and specialised execution strategies.

Progression between levels depends on actual provider access, cost and reliability.

## 10. Security and data protection

Provider integration must follow DIOS governance policies.

Requirements:

- Never expose API keys in frontend code.
- Store credentials in an appropriate secrets mechanism.
- Apply data-minimisation before external requests.
- Respect department memory access permissions.
- Avoid sending sensitive information without appropriate authorisation.
- Record provider and model usage.
- Apply rate limits and execution timeouts.
- Support cancellation where the integration permits it.
- Handle provider errors without losing task state.

The user should be able to inspect which provider received a request and what information was shared, subject to the system's audit design.

## 11. Provider monitoring

DIOS should monitor connected provider integrations.

Potential metrics:

- Availability.
- Successful request rate.
- Failed request rate.
- Average response time.
- Usage and estimated cost.
- Rate-limit events.
- Timeout frequency.
- Validation outcomes.

A provider should be marked unavailable when its integration cannot reliably execute requests.

The system should not claim that a provider completed a task when it only prepared a prompt or when execution failed.

## 12. Proposed backend structure

```text
backend/
└── src/
    ├── Pdp.Api/
    │
    ├── Pdp.Application/
    │   ├── AI/
    │   │   ├── Requests/
    │   │   ├── Responses/
    │   │   ├── Routing/
    │   │   └── Validation/
    │   │
    │   └── Orchestration/
    │
    ├── Pdp.Domain/
    │   ├── AI/
    │   │   ├── Provider.cs
    │   │   ├── ProviderCapability.cs
    │   │   └── ProviderExecution.cs
    │   │
    │   └── Tasks/
    │
    └── Pdp.Infrastructure/
        ├── AI/
        │   ├── Adapters/
        │   ├── Configuration/
        │   └── Monitoring/
        │
        └── Persistence/
```

This structure is proposed and should evolve with the implementation.

## 13. Implementation roadmap

### Phase 1 — Provider foundation

- Define provider domain models.
- Define common request and response contracts.
- Implement Provider Registry.
- Implement the `IAIProvider` interface.
- Create a mock provider for development and testing.

### Phase 2 — Routing

- Implement capability-based routing.
- Add provider availability checks.
- Add basic fallback rules.
- Record provider execution history.

### Phase 3 — First real integration

- Select one provider with an accessible and affordable integration method.
- Implement its adapter.
- Configure authentication securely.
- Test successful requests and failures.
- Add usage tracking where available.

### Phase 4 — Multi-provider support

- Add additional provider adapters.
- Implement sequential execution.
- Add optional independent validation.
- Introduce provider comparison and selection controls.

### Phase 5 — Advanced intelligence orchestration

- Add more sophisticated routing.
- Add cost and performance optimisation.
- Improve result validation.
- Support complex department-level workflows.

## 14. Architectural principles

1. DIOS owns orchestration; providers supply intelligence.
2. Provider integrations must be replaceable.
3. No department should depend directly on a provider SDK.
4. Provider selection must be capability-driven.
5. Multiple providers should be used only when justified.
6. Provider outputs must be validated according to task risk.
7. Fallback execution must be transparent.
8. Cost and access limitations must be explicit.
9. Sensitive information must be protected.
10. The system must remain useful without paid API integrations.

## 15. Definition of completion

The initial AI Provider Architecture will be considered implemented when DIOS can:

- Register available providers.
- Represent provider capabilities.
- Execute requests through a common interface.
- Route tasks to a suitable provider.
- Handle provider failures.
- Track execution history.
- Validate and distinguish AI responses from verified results.
- Enforce data and permission restrictions.
- Report the actual provider and execution status.

**End of Document 04**