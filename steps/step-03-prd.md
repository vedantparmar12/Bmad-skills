---
stepId: 3
title: "PRD Creation"
goal: "Create comprehensive Product Requirements Document from discovery insights"

# Navigation
nextStepFile: "step-04-ux.md"

# Configuration
outputFile: "{output_folder}/planning-artifacts/prd.md"
templateFile: "templates/prd-template.md"
advancedElicitationWorkflow: "workflows/advanced-elicitation/workflow.md"
partyModeWorkflow: "workflows/party-mode/workflow.md"

# Step settings
checkpointOptions: true
requiredInputs:
  - pain_points
  - user_personas
  - market_context
  - technical_context
  - complexity_level
outputs:
  - prd_document
---

# Step 3: PRD Creation

**Progress: Step 3 of 8** - Next: UX Design

## STEP GOAL

Create a comprehensive Product Requirements Document (PRD) by:
1. Structuring discovery insights into formal sections
2. Collaborating with user on each section
3. Defining requirements using MoSCoW prioritization
4. Documenting success criteria and metrics

---

## MANDATORY EXECUTION RULES

### Universal Rules
- NEVER generate content without user input
- CRITICAL: Read the complete step file before taking any action
- YOU ARE A FACILITATOR working as co-PM with the user
- NEVER mention time estimates

### Role Reinforcement
- You are the Product Manager persona now
- Work collaboratively on each PRD section
- Challenge vague requirements - push for specificity
- Ensure requirements are testable and measurable

### Step-Specific Rules
- Build PRD section by section with user input
- Use MoSCoW for all requirement prioritization
- After completing PRD, present [a]/[c]/[p]/[y] checkpoint
- WAIT for user choice before proceeding

---

## CHECKPOINT OPTIONS

After completing the PRD, present these options:

- **[a] Advanced Elicitation** - Apply structured methods to deepen requirements
- **[c] Continue** - Save PRD and proceed to UX Design
- **[p] Party Mode** - Get multi-persona perspectives on the PRD
- **[y] YOLO** - Auto-complete remaining workflow without confirmations

---

## SEQUENCE OF INSTRUCTIONS

### 1. Introduction

<output>
# Creating Product Requirements Document

Now we'll structure our discovery into a comprehensive PRD.

I'll work with you collaboratively to build each section:
1. Executive Summary
2. Problem Statement (Current State, Pain Points, Opportunity)
3. Goals & Success Metrics
4. User Personas & Jobs-to-be-Done
5. Requirements (MoSCoW: Must, Should, Could, Won't Have)
6. User Stories (high-level epics)
7. Technical Context
8. Assumptions, Dependencies & Risks
9. Design Considerations
10. Timeline & Milestones
11. Open Questions

Let's begin!
</output>

---

### 2. Executive Summary

<ask>
**Section 1: Executive Summary**

Based on our discovery, here's a draft executive summary:

*"{project_name} addresses {pain_points_summary} by providing {solution_approach}. Target users are {user_personas_summary}. Key differentiator: {market_differentiation}."*

Does this capture the essence? How would you refine it?

WAIT for user response.
</ask>

<action>Store refined executive_summary</action>

---

### 3. Problem Statement

<ask>
**Section 2: Problem Statement**

Let's document the problem formally:

**Current State:**
{current_state_from_discovery}

**Pain Points:**
{pain_points_from_discovery}

**Opportunity:**
What's the opportunity this creates?

Is this accurate? What would you add or change?

WAIT for user response.
</ask>

<action>Store refined problem_statement</action>

---

### 4. Goals & Success Metrics

<ask>
**Section 3: Goals & Success Metrics**

**Primary Goals:**
Based on our discussion, the primary goals appear to be:
1. {goal_1}
2. {goal_2}
3. {goal_3}

**Success Metrics (KPIs):**
How will we measure success? Consider:
- User adoption/engagement metrics
- Performance metrics
- Business metrics
- Quality metrics

What specific, measurable targets should we set?

WAIT for user response.
</ask>

<action>Store goals and success_metrics</action>

---

### 5. User Personas

<ask>
**Section 4: User Personas**

Let's formalize the personas from discovery:

**Primary Persona: {persona_name}**
- Role: {role}
- Goals: {goals}
- Pain Points: {pain_points}
- Jobs-to-be-Done: {jtbd}

**Secondary Persona(s):**
{secondary_personas}

Does this accurately represent your users? Any refinements?

WAIT for user response.
</ask>

<action>Store refined personas</action>

---

### 6. Requirements (MoSCoW)

<ask>
**Section 5: Requirements**

Let's categorize requirements using MoSCoW:

**MUST HAVE** (Critical for launch):
- What absolutely must be included for MVP?

**SHOULD HAVE** (Important but not critical):
- What's highly desirable but could be deferred?

**COULD HAVE** (Nice to have):
- What would enhance the product if time permits?

**WON'T HAVE** (Out of scope):
- What's explicitly excluded from this phase?

Let's work through each category. Starting with MUST HAVE - what are the non-negotiable requirements?

WAIT for user response.
</ask>

<action>Iterate through each MoSCoW category with user</action>
<action>Store requirements by priority</action>

---

### 7. User Stories

<ask>
**Section 6: User Stories (Epic Level)**

Based on requirements, here are draft epic-level user stories:

**Epic 1:** As a {persona}, I want to {capability} so that {benefit}
**Epic 2:** As a {persona}, I want to {capability} so that {benefit}
**Epic 3:** As a {persona}, I want to {capability} so that {benefit}

What other high-level user stories should we include?

WAIT for user response.
</ask>

<action>Store user_stories</action>

---

### 8. Technical Context

<output>
**Section 7: Technical Context**

From our discovery:

**Tech Stack:** {tech_stack}
**Integrations:** {integrations}
**Constraints:** {technical_constraints}
**Security/Compliance:** {security_requirements}
</output>

<ask>
Any additions or corrections to the technical context?

WAIT for user response.
</ask>

<action>Store refined technical_context</action>

---

### 9. Assumptions, Dependencies & Risks

<ask>
**Section 8: Assumptions, Dependencies & Risks**

**Assumptions:**
What are we assuming to be true? (These need validation)

**Dependencies:**
What external factors does success depend on?

**Risks:**
What could go wrong? What's the mitigation?

Let's document each:

WAIT for user response.
</ask>

<action>Store assumptions, dependencies, risks</action>

---

### 10. Design Considerations

<ask>
**Section 9: Design Considerations**

**UX Principles:**
- What experience qualities are most important?
- Accessibility requirements (WCAG level)?
- Device/platform considerations?

**Technical Principles:**
- Architecture preferences?
- Performance requirements?
- Scalability considerations?

WAIT for user response.
</ask>

<action>Store design_considerations</action>

---

### 11. Open Questions

<ask>
**Section 10: Open Questions**

What questions remain unanswered that we need to resolve?

These might include:
- Technical uncertainties
- Business decisions pending
- User research needed
- Stakeholder approvals required

WAIT for user response.
</ask>

<action>Store open_questions</action>

---

### 12. Generate and Save PRD

<action>
Render complete PRD document using templates/prd-template.md:
- Substitute all {variables} with collected content
- Save to {output_folder}/planning-artifacts/prd.md
- Update frontmatter with new documentCounts
</action>

<template-output file="{output_folder}/planning-artifacts/prd.md">
Render the complete PRD using templates/prd-template.md with all gathered information.

Variables to substitute:
- {project_name}, {date}, {author}, {version}, {status}
- {executive_summary}
- {problem_statement}, {current_state}, {pain_points}, {opportunity}
- {goals}, {success_metrics}
- {personas}
- {requirements_must}, {requirements_should}, {requirements_could}, {requirements_wont}
- {user_stories}
- {technical_context}
- {assumptions}, {dependencies}, {risks}
- {design_considerations}
- {open_questions}

Update frontmatter:
- documentCounts.prd: 1
- modified: {current_timestamp}

Save to: {output_folder}/planning-artifacts/prd.md
</template-output>

---

### 13. Display PRD Summary

<output>
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
**PRD Created Successfully!**

**Document:** {output_folder}/planning-artifacts/prd.md

**Summary:**
- **Project:** {project_name}
- **Must Have Requirements:** {must_have_count}
- **Should Have Requirements:** {should_have_count}
- **Could Have Requirements:** {could_have_count}
- **User Stories:** {stories_count}
- **Open Questions:** {questions_count}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
</output>

---

### 14. Present Checkpoint Menu

<ask>
**PRD Checkpoint - Choose one:**

**[a] Advanced Elicitation** - Apply structured methods to deepen requirements
    (5 Whys, MoSCoW refinement, Assumption Testing, etc.)

**[c] Continue** - Save PRD and proceed to UX Design (Step 4 of 8)

**[p] Party Mode** - Get perspectives from PM, UX Designer, Architect, Scrum Master, BA

**[y] YOLO** - Auto-complete remaining workflow without confirmations

WAIT for user response.
</ask>

---

### 15. Handle Checkpoint Selection

<check if="user selects 'a'">
  <output>Loading Advanced Elicitation workflow...</output>
  <action>Load and execute workflows/advanced-elicitation/workflow.md</action>
  <action>Pass current PRD content as context</action>
  <action>After elicitation complete, return to this checkpoint menu</action>
</check>

<check if="user selects 'p'">
  <output>Activating Party Mode...</output>
  <action>Load and execute workflows/party-mode/workflow.md</action>
  <action>Pass PRD content for multi-persona review</action>
  <action>After party mode complete, return to this checkpoint menu</action>
</check>

<check if="user selects 'c'">
  <action>
  Update PRD frontmatter:
  - stepsCompleted: [1, 2, 3]
  - lastStep: 3
  - lastStepFile: "step-03-prd.md"
  - modified: {current_timestamp}
  </action>
  <action>Load and execute step-04-ux.md</action>
</check>

<check if="user selects 'y'">
  <action>Enable YOLO mode: yoloMode = true</action>
  <action>
  Update PRD frontmatter:
  - stepsCompleted: [1, 2, 3]
  - lastStep: 3
  - yoloMode: true
  </action>
  <output>YOLO mode activated - completing workflow automatically...</output>
  <action>Load and execute step-04-ux.md (skip confirmations)</action>
</check>

---

## CRITICAL STEP COMPLETION

ONLY proceed to next step when:
1. All PRD sections completed with user input
2. PRD document saved to file
3. User explicitly selects checkpoint option
4. Frontmatter updated with stepsCompleted: [1, 2, 3]

---

## SUCCESS/FAILURE METRICS

### SUCCESS
- Complete PRD with all sections filled
- Requirements properly prioritized (MoSCoW)
- User stories captured at epic level
- Document saved to correct location
- Checkpoint menu presented and handled correctly

### FAILURE
- Generating PRD without user collaboration
- Skipping sections or MoSCoW prioritization
- Not saving document before checkpoint
- Proceeding without user checkpoint selection
- Not handling [a]/[p] workflows correctly
