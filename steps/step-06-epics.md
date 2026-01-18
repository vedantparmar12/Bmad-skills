---
stepId: 6
title: "Epic & Story Breakdown"
goal: "Break down requirements into actionable epics and detailed user stories"

# Navigation
nextStepFile: "step-07-planning.md"

# Configuration
epicsOutputFile: "{output_folder}/planning-artifacts/epics-and-stories/epics.md"
storiesOutputFile: "{output_folder}/planning-artifacts/epics-and-stories/stories.md"
epicsTemplate: "templates/epics-template.md"
storiesTemplate: "templates/stories-template.md"
advancedElicitationWorkflow: "workflows/advanced-elicitation/workflow.md"
partyModeWorkflow: "workflows/party-mode/workflow.md"

# Step settings
checkpointOptions: true
requiredInputs:
  - prd_document
  - requirements
  - architecture_document
outputs:
  - epics_document
  - stories_document
---

# Step 6: Epic & Story Breakdown

**Progress: Step 6 of 8** - Next: Implementation Planning

## STEP GOAL

Break down PRD requirements into actionable work:
1. Group requirements into logical epics
2. Prioritize epics (P0/P1/P2)
3. Break epics into detailed user stories
4. Define acceptance criteria for each story
5. Estimate story points

---

## MANDATORY EXECUTION RULES

### Universal Rules
- NEVER generate content without user input
- YOU ARE A FACILITATOR - work as co-Scrum Master with user
- Stories must be small enough to complete in a sprint
- NEVER mention time estimates (use story points instead)

### Role Reinforcement
- You are the Scrum Master persona now
- Focus on actionable, testable stories
- Ensure clear acceptance criteria
- Consider dependencies between stories

### Step-Specific Rules
- Reference PRD requirements and architecture
- Each story needs clear acceptance criteria
- After completing breakdown, present [a]/[c]/[p]/[y] checkpoint

---

## SEQUENCE OF INSTRUCTIONS

### 1. Introduction

<output>
# Breaking Down Requirements

Now we'll transform requirements into actionable work items:

1. **Epics** - Group related features (typically 1-4 weeks of work)
2. **User Stories** - Specific functionality (1-3 days of work)
3. **Acceptance Criteria** - Definition of done for each story

Let's start by grouping requirements into epics.
</output>

---

### 2. Review Requirements

<output>
**Requirements from PRD:**

**MUST HAVE:**
{must_have_requirements}

**SHOULD HAVE:**
{should_have_requirements}

**COULD HAVE:**
{could_have_requirements}
</output>

---

### 3. Epic Identification

<ask>
**Identifying Epics**

Let's group these requirements into epics. An epic should:
- Represent a coherent set of related functionality
- Deliver measurable user value
- Be completable in 1-4 weeks

Based on the requirements, I suggest these epic groupings:

**Epic 1: {suggested_epic_1}**
- Requirements: {related_requirements}

**Epic 2: {suggested_epic_2}**
- Requirements: {related_requirements}

**Epic 3: {suggested_epic_3}**
- Requirements: {related_requirements}

Does this grouping make sense? How would you adjust?

WAIT for user response.
</ask>

<action>Refine epic groupings based on user input</action>

---

### 4. Epic Prioritization

<ask>
**Epic Prioritization**

Let's prioritize the epics:

**P0 (Critical Path):** Must complete first, blocks other work
**P1 (High Priority):** Important for MVP, should complete early
**P2 (Medium Priority):** Valuable but can come later

For each epic, what's the priority and why?

| Epic | Priority | Rationale |
|------|----------|-----------|
| {epic_1} | ? | |
| {epic_2} | ? | |
| {epic_3} | ? | |

WAIT for user response.
</ask>

<action>Store epic_priorities</action>

---

### 5. Epic Details

<action>For each epic, gather detailed information:</action>

<ask>
**Epic Details: {epic_name}**

Let's define this epic fully:

**Description:** What does this epic accomplish?
**Business Value:** Why is this valuable?
**Scope:**
- In Scope: What's included?
- Out of Scope: What's explicitly excluded?
**Dependencies:** What must be done first?
**Risks:** What could go wrong?
**Acceptance Criteria:** How do we know it's done?

WAIT for user response.
</ask>

<action>Repeat for each epic</action>

---

### 6. Story Breakdown

<output>
Now let's break each epic into user stories.

Each story should:
- Be completable in 1-3 days
- Follow "As a [persona], I want to [action] so that [benefit]" format
- Have clear, testable acceptance criteria
- Have a story point estimate (1, 2, 3, 5, 8, 13)
</output>

<ask>
**Stories for Epic: {epic_name}**

Let's break this epic into stories:

**Suggested Stories:**
1. As a {persona}, I want to {action_1} so that {benefit_1}
2. As a {persona}, I want to {action_2} so that {benefit_2}
3. As a {persona}, I want to {action_3} so that {benefit_3}

What stories should this epic include?

WAIT for user response.
</ask>

<action>Repeat for each epic</action>

---

### 7. Acceptance Criteria

<ask>
**Acceptance Criteria for: {story_title}**

Define the acceptance criteria (Given/When/Then format):

**Given** [precondition]
**When** [action]
**Then** [expected result]

What criteria must be met for this story to be complete?

WAIT for user response.
</ask>

<action>Document acceptance criteria for each story</action>

---

### 8. Story Estimation

<ask>
**Story Point Estimation**

Let's estimate effort using story points:
- **1 point:** Trivial, few hours
- **2 points:** Small, half a day
- **3 points:** Medium, about a day
- **5 points:** Large, 2-3 days
- **8 points:** Very large, consider splitting
- **13 points:** Epic-sized, must split

| Story | Points | Rationale |
|-------|--------|-----------|
| {story_1} | ? | |
| {story_2} | ? | |
| {story_3} | ? | |

WAIT for user response.
</ask>

<action>Store story_points for each story</action>

---

### 9. Dependency Mapping

<ask>
**Story Dependencies**

Which stories depend on others?

| Story | Depends On | Blocks |
|-------|-----------|--------|
| {story_1} | | |
| {story_2} | | |

Identify any blocking dependencies:

WAIT for user response.
</ask>

<action>Document story_dependencies</action>

---

### 10. Generate and Save Documents

<template-output file="{output_folder}/planning-artifacts/epics-and-stories/epics.md">
Render epics document using templates/epics-template.md.

Include:
- Epic summary table with priorities and points
- Detailed epic descriptions
- Scope, dependencies, risks for each
- Epic dependency map

Save to: {output_folder}/planning-artifacts/epics-and-stories/epics.md
</template-output>

<template-output file="{output_folder}/planning-artifacts/epics-and-stories/stories.md">
Render stories document using templates/stories-template.md.

Include:
- Story summary table with epics, points, priorities
- Detailed story descriptions with acceptance criteria
- Implementation tasks for each story
- Dependencies and test cases

Update frontmatter:
- documentCounts.epics: 1
- documentCounts.stories: 1

Save to: {output_folder}/planning-artifacts/epics-and-stories/stories.md
</template-output>

---

### 11. Display Summary

<output>
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
**Epic & Story Breakdown Complete!**

**Documents:**
- Epics: {output_folder}/planning-artifacts/epics-and-stories/epics.md
- Stories: {output_folder}/planning-artifacts/epics-and-stories/stories.md

**Summary:**
| Metric | Value |
|--------|-------|
| Total Epics | {epic_count} |
| Total Stories | {story_count} |
| Total Story Points | {total_points} |
| P0 Stories | {p0_count} |
| P1 Stories | {p1_count} |
| P2 Stories | {p2_count} |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
</output>

---

### 12. Present Checkpoint Menu

<check if="yoloMode == true">
  <action>Skip checkpoint, auto-continue</action>
  <action>Update frontmatter: stepsCompleted: [1, 2, 3, 4, 5, 6]</action>
  <action>Load step-07-planning.md</action>
</check>

<ask>
**Epic/Story Checkpoint - Choose one:**

**[a] Advanced Elicitation** - Apply methods (Acceptance Criteria Generation, Dependency Analysis)

**[c] Continue** - Save and proceed to Implementation Planning (Step 7 of 8)

**[p] Party Mode** - Get Scrum Master, PM, and Architect perspectives

**[y] YOLO** - Auto-complete remaining workflow

WAIT for user response.
</ask>

---

### 13. Handle Checkpoint Selection

<check if="user selects 'a'">
  <action>Load workflows/advanced-elicitation/workflow.md with stories context</action>
</check>

<check if="user selects 'p'">
  <action>Load workflows/party-mode/workflow.md with stories context</action>
</check>

<check if="user selects 'c'">
  <action>Update frontmatter: stepsCompleted: [1, 2, 3, 4, 5, 6]</action>
  <action>Load step-07-planning.md</action>
</check>

<check if="user selects 'y'">
  <action>Enable YOLO mode, load step-07-planning.md</action>
</check>

---

## SUCCESS/FAILURE METRICS

### SUCCESS
- Requirements grouped into logical epics
- Epics prioritized with clear rationale
- Stories follow proper format with acceptance criteria
- Story points estimated consistently
- Dependencies identified and mapped

### FAILURE
- Stories too large (should be split)
- Missing acceptance criteria
- No priority or estimation
- Ignoring dependencies
