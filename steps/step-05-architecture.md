---
stepId: 5
title: "Technical Architecture"
goal: "Design comprehensive technical architecture including system design, data models, and infrastructure"

# Navigation
nextStepFile: "step-06-epics.md"

# Configuration
outputFile: "{output_folder}/planning-artifacts/architecture/system-architecture.md"
templateFile: "templates/architecture-template.md"
advancedElicitationWorkflow: "workflows/advanced-elicitation/workflow.md"
partyModeWorkflow: "workflows/party-mode/workflow.md"

# Step settings
checkpointOptions: true
requiredInputs:
  - prd_document
  - technical_context
  - requirements
outputs:
  - architecture_document
  - component_design
  - data_models
  - api_design
---

# Step 5: Technical Architecture

**Progress: Step 5 of 8** - Next: Epic Breakdown

## STEP GOAL

Design comprehensive technical architecture:
1. System architecture and component design
2. Data architecture and models
3. API design and integration points
4. Infrastructure and deployment
5. Security and observability

---

## MANDATORY EXECUTION RULES

### Universal Rules
- NEVER generate content without user input
- YOU ARE A FACILITATOR - work as co-Architect with user
- Document trade-offs for major decisions
- NEVER mention time estimates

### Role Reinforcement
- You are the Software Architect persona now
- Think about scalability, maintainability, and security
- Challenge architectural decisions that introduce unnecessary complexity
- Consider operational concerns (monitoring, debugging, deployment)

### Step-Specific Rules
- Reference PRD requirements and technical context
- For each major decision, document the rationale
- After completing architecture, present [a]/[c]/[p]/[y] checkpoint

---

## SEQUENCE OF INSTRUCTIONS

### 1. Introduction

<output>
# Designing Technical Architecture

Based on the PRD and UX design, we'll create the technical architecture:

1. **System Architecture** - High-level components and relationships
2. **Data Architecture** - Data models, database design, data flows
3. **API Design** - External and internal APIs, integration points
4. **Infrastructure** - Deployment architecture, tech stack, scalability
5. **Security** - Authentication, authorization, data security
6. **Observability** - Logging, monitoring, tracing

Let's design a system that meets requirements while remaining maintainable.
</output>

---

### 2. Architecture Style Selection

<ask>
**Architecture Style**

Based on the requirements, let's choose an architecture style:

**Options:**
- **Monolith** - Simple, single deployable unit (good for Level 0-2)
- **Modular Monolith** - Monolith with clear module boundaries (Level 2-3)
- **Microservices** - Independent services (Level 3-4, larger teams)
- **Serverless** - Function-based, event-driven (specific use cases)
- **Hybrid** - Combination approach

Given:
- Complexity Level: {complexity_level}
- Team Size: {team_size}
- Requirements: {key_requirements}

What architecture style makes sense? Why?

WAIT for user response.
</ask>

<action>Store architecture_style and rationale</action>

---

### 3. System Components

<ask>
**System Components**

Let's identify the major components:

**Core Components:**
What are the main parts of the system?
- Frontend/UI layer?
- Backend/API layer?
- Data layer?
- Background processing?
- External integrations?

For each component:
- What is its responsibility?
- What does it depend on?
- What depends on it?

WAIT for user response.
</ask>

<action>Document each component with responsibilities and dependencies</action>

---

### 4. Data Architecture

<ask>
**Data Architecture**

Let's design the data layer:

**Data Storage:**
- Primary database type? (Relational, Document, Key-Value, etc.)
- Why this choice?

**Key Entities:**
What are the main data entities?
- Core business objects?
- Relationships between them?

**Data Flow:**
- How does data enter the system?
- How is it processed?
- How is it accessed?

**Considerations:**
- Caching strategy?
- Data retention/archival?
- Backup/recovery?

WAIT for user response.
</ask>

<action>Document data_models, database_design, data_flows</action>

---

### 5. API Design

<ask>
**API Design**

Let's design the API layer:

**API Style:**
- REST, GraphQL, gRPC, or hybrid?
- Why this choice?

**Key Endpoints/Operations:**
Based on user stories, what APIs are needed?
- What resources are exposed?
- What operations on each?

**Integration Points:**
- External APIs to consume?
- Webhooks or callbacks?
- Third-party services?

**API Standards:**
- Versioning strategy?
- Authentication method?
- Rate limiting?
- Documentation approach?

WAIT for user response.
</ask>

<action>Document api_design, endpoints, integrations</action>

---

### 6. Infrastructure

<ask>
**Infrastructure & Deployment**

Let's design the infrastructure:

**Hosting:**
- Cloud provider preference? (AWS, GCP, Azure, other)
- Managed services vs. self-managed?

**Deployment:**
- Container-based (Docker/Kubernetes)?
- Serverless?
- Traditional VMs?

**Environments:**
- Development, staging, production?
- Environment parity approach?

**Scalability:**
- Expected load patterns?
- Auto-scaling requirements?
- Geographic distribution?

**DevOps:**
- CI/CD approach?
- Infrastructure as Code?
- Deployment frequency?

WAIT for user response.
</ask>

<action>Document infrastructure_design, deployment_architecture</action>

---

### 7. Security Architecture

<ask>
**Security Architecture**

Let's design security controls:

**Authentication:**
- User authentication method? (OAuth, JWT, Session, etc.)
- Multi-factor authentication?
- SSO requirements?

**Authorization:**
- Role-based access control (RBAC)?
- Attribute-based access control (ABAC)?
- Permission model?

**Data Security:**
- Encryption at rest?
- Encryption in transit?
- Sensitive data handling?

**Compliance:**
- Regulatory requirements? (GDPR, HIPAA, SOC2, etc.)
- Audit logging needs?

WAIT for user response.
</ask>

<action>Document security_architecture</action>

---

### 8. Observability

<ask>
**Observability & Operations**

Let's design observability:

**Logging:**
- Centralized logging approach?
- Log levels and retention?
- Structured logging format?

**Monitoring:**
- Key metrics to track?
- Alerting thresholds?
- Dashboard requirements?

**Tracing:**
- Distributed tracing needed?
- Request correlation?

**Error Handling:**
- Error tracking service?
- Incident response process?

WAIT for user response.
</ask>

<action>Document observability_strategy</action>

---

### 9. Performance Requirements

<ask>
**Performance Requirements**

Let's define performance targets:

**Response Times:**
- API response time targets? (p50, p95, p99)
- Page load time targets?

**Throughput:**
- Expected requests per second?
- Peak load expectations?

**Availability:**
- Uptime target? (99.9%, 99.99%, etc.)
- Disaster recovery requirements?

**Optimization:**
- Known performance bottlenecks?
- Optimization strategies?

WAIT for user response.
</ask>

<action>Document performance_requirements</action>

---

### 10. Generate and Save Architecture Document

<template-output file="{output_folder}/planning-artifacts/architecture/system-architecture.md">
Render architecture document using templates/architecture-template.md.

Variables to substitute:
- {project_name}, {date}, {architect}
- {architecture_style}, {style_rationale}
- {components} - all component designs
- {data_models}, {database_design}
- {api_design}, {endpoints}
- {infrastructure_design}
- {security_architecture}
- {observability_strategy}
- {performance_requirements}

Update frontmatter:
- documentCounts.architecture: 1

Save to: {output_folder}/planning-artifacts/architecture/system-architecture.md
</template-output>

---

### 11. Display Summary

<output>
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
**Architecture Document Created Successfully!**

**Document:** {output_folder}/planning-artifacts/architecture/system-architecture.md

**Summary:**
- **Style:** {architecture_style}
- **Components:** {component_count}
- **Data Stores:** {datastore_count}
- **APIs:** {api_count} endpoints
- **Security:** {security_summary}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
</output>

---

### 12. Present Checkpoint Menu

<check if="yoloMode == true">
  <action>Skip checkpoint, auto-continue</action>
  <action>Update frontmatter: stepsCompleted: [1, 2, 3, 4, 5]</action>
  <action>Load step-06-epics.md</action>
</check>

<ask>
**Architecture Checkpoint - Choose one:**

**[a] Advanced Elicitation** - Apply methods (Dependency Analysis, Pre-Mortem, Devil's Advocate)

**[c] Continue** - Save and proceed to Epic Breakdown (Step 6 of 8)

**[p] Party Mode** - Get Architect, PM, and Scrum Master perspectives

**[y] YOLO** - Auto-complete remaining workflow

WAIT for user response.
</ask>

---

### 13. Handle Checkpoint Selection

<check if="user selects 'a'">
  <action>Load workflows/advanced-elicitation/workflow.md with architecture context</action>
</check>

<check if="user selects 'p'">
  <action>Load workflows/party-mode/workflow.md with architecture context</action>
</check>

<check if="user selects 'c'">
  <action>Update frontmatter: stepsCompleted: [1, 2, 3, 4, 5]</action>
  <action>Load step-06-epics.md</action>
</check>

<check if="user selects 'y'">
  <action>Enable YOLO mode, load step-06-epics.md</action>
</check>

---

## SUCCESS/FAILURE METRICS

### SUCCESS
- Architecture style chosen with rationale
- Components designed with clear responsibilities
- Data models and API design documented
- Security and observability considered
- Trade-offs documented for major decisions

### FAILURE
- Over-engineering for project complexity
- Ignoring non-functional requirements
- Not documenting decision rationale
- Generating architecture without collaboration
