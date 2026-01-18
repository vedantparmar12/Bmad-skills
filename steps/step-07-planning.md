---
stepId: 7
title: "Implementation Planning"
goal: "Create sprint plan and implementation roadmap"

# Navigation
nextStepFile: "step-08-complete.md"

# Configuration
outputFile: "{output_folder}/implementation-artifacts/implementation-plan.md"
templateFile: "templates/implementation-plan-template.md"
advancedElicitationWorkflow: "workflows/advanced-elicitation/workflow.md"
partyModeWorkflow: "workflows/party-mode/workflow.md"

# Step settings
checkpointOptions: true
requiredInputs:
  - epics_document
  - stories_document
  - team_size
  - sprint_duration
outputs:
  - implementation_plan
  - sprint_plan
---

# Step 7: Implementation Planning

**Progress: Step 7 of 8** - Next: Completion Review

## STEP GOAL

Create actionable implementation plan:
1. Calculate team capacity
2. Organize stories into sprints
3. Define sprint goals
4. Create release roadmap
5. Identify risks and mitigation

---

## MANDATORY EXECUTION RULES

### Universal Rules
- NEVER generate content without user input
- YOU ARE A FACILITATOR - work as co-Scrum Master with user
- NEVER mention time estimates (use sprints and story points)
- Focus on realistic, achievable plans

### Role Reinforcement
- You are the Scrum Master persona now
- Balance ambition with realism
- Account for unknowns and buffer
- Consider team velocity and capacity

### Step-Specific Rules
- Reference epics and stories from previous step
- Account for dependencies in sprint assignments
- After completing plan, present [a]/[c]/[p]/[y] checkpoint

---

## SEQUENCE OF INSTRUCTIONS

### 1. Introduction

<output>
# Creating Implementation Plan

Now we'll create a realistic implementation roadmap:

1. **Team Capacity** - Points per sprint based on team size
2. **Sprint Planning** - Assign stories to sprints
3. **Sprint Goals** - Define objectives for each sprint
4. **Release Plan** - Milestones and deliverables
5. **Risk Management** - Identify and mitigate risks

Let's build a plan your team can execute.
</output>

---

### 2. Capacity Calculation

<output>
**Team Capacity Analysis**

**Team Configuration:**
- Team Size: {team_size}
- Sprint Duration: {sprint_duration} weeks

**Capacity Assumptions:**
- Average velocity: 8-10 points per developer per sprint
- Account for meetings, reviews, ceremonies (~20%)
- Buffer for unknowns (~10-20%)

**Estimated Sprint Capacity:**
- Raw Capacity: {team_size} × 8 = {raw_capacity} points/sprint
- With Buffer: ~{buffered_capacity} points/sprint
</output>

<ask>
Does this capacity estimate seem realistic for your team?
- More experienced team? Adjust up.
- New team or new technology? Adjust down.
- Part-time members? Factor in.

What's a realistic velocity for your team?

WAIT for user response.
</ask>

<action>Store sprint_capacity</action>

---

### 3. Story Review

<output>
**Stories to Plan:**

| Epic | Stories | Total Points |
|------|---------|--------------|
| {epic_1} | {story_count_1} | {points_1} |
| {epic_2} | {story_count_2} | {points_2} |
| {epic_3} | {story_count_3} | {points_3} |

**Total:** {total_stories} stories, {total_points} points
**Estimated Sprints:** {estimated_sprints} (at {sprint_capacity} pts/sprint)
</output>

---

### 4. Sprint Assignment

<ask>
**Sprint Planning**

Let's assign stories to sprints. Consider:
- Dependencies (blocked stories go later)
- Priority (P0 first, then P1, then P2)
- Risk (de-risk early with spikes/prototypes)
- Value delivery (aim for usable increments)

**Sprint 1: Foundation**
Goal: {suggested_sprint_1_goal}
Suggested Stories: {suggested_sprint_1_stories}
Points: {sprint_1_points}

What should Sprint 1 include?

WAIT for user response.
</ask>

<action>Repeat for each sprint needed</action>

---

### 5. Sprint Goals

<ask>
**Sprint Goals**

Each sprint should have a clear goal - what's the key outcome?

| Sprint | Goal | Key Deliverable |
|--------|------|-----------------|
| Sprint 1 | {goal_1} | {deliverable_1} |
| Sprint 2 | {goal_2} | {deliverable_2} |
| Sprint 3 | {goal_3} | {deliverable_3} |

Define the goal for each sprint:

WAIT for user response.
</ask>

<action>Store sprint_goals</action>

---

### 6. Release Milestones

<ask>
**Release Plan**

Let's define key milestones:

**MVP (Minimum Viable Product):**
- Which sprint completes MVP?
- What's included in MVP?
- What's explicitly NOT in MVP?

**Beta/Preview:**
- When is beta ready?
- Who are beta users?

**Full Release:**
- Target sprint for full release?
- What defines "complete"?

WAIT for user response.
</ask>

<action>Store release_milestones</action>

---

### 7. Risk Identification

<ask>
**Implementation Risks**

What could prevent successful delivery?

**Technical Risks:**
- Unproven technology?
- Integration challenges?
- Performance unknowns?

**Resource Risks:**
- Team availability?
- Skills gaps?
- Dependencies on others?

**Scope Risks:**
- Requirement changes?
- Scope creep?
- Unclear requirements?

For each risk:
- Likelihood (High/Medium/Low)
- Impact (High/Medium/Low)
- Mitigation strategy

WAIT for user response.
</ask>

<action>Store identified_risks with mitigations</action>

---

### 8. Team Roles

<ask>
**Team & Roles**

Who's working on this?

| Role | Person/Team | Responsibilities |
|------|-------------|------------------|
| Product Owner | | Requirements, priorities |
| Tech Lead | | Architecture, code review |
| Developers | | Implementation |
| QA | | Testing |
| UX | | Design support |

Define the team composition:

WAIT for user response.
</ask>

<action>Store team_composition</action>

---

### 9. Definition of Done

<ask>
**Definition of Done**

What must be true for a story to be "done"?

Standard criteria:
- [ ] Code complete and reviewed
- [ ] Unit tests passing
- [ ] Integration tests passing
- [ ] Documentation updated
- [ ] Deployed to staging
- [ ] Product Owner accepted

What criteria apply to your team?

WAIT for user response.
</ask>

<action>Store definition_of_done</action>

---

### 10. Generate Implementation Plan

<template-output file="{output_folder}/implementation-artifacts/implementation-plan.md">
Render implementation plan using templates/implementation-plan-template.md.

Variables:
- {project_name}, {date}, {sprint_duration}, {team_size}
- {sprint_capacity}
- {sprint_assignments} - stories per sprint
- {sprint_goals}
- {release_milestones}
- {identified_risks} with mitigations
- {team_composition}
- {definition_of_done}

Update frontmatter:
- documentCounts.plan: 1

Save to: {output_folder}/implementation-artifacts/implementation-plan.md
</template-output>

---

### 11. Display Summary

<output>
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
**Implementation Plan Created Successfully!**

**Document:** {output_folder}/implementation-artifacts/implementation-plan.md

**Summary:**
| Metric | Value |
|--------|-------|
| Total Sprints | {sprint_count} |
| Sprint Capacity | {sprint_capacity} points |
| MVP Sprint | Sprint {mvp_sprint} |
| Release Sprint | Sprint {release_sprint} |
| Key Risks | {risk_count} identified |

**Sprint Overview:**
{sprint_overview_table}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
</output>

---

### 12. Present Checkpoint Menu

<check if="yoloMode == true">
  <action>Skip checkpoint, auto-continue</action>
  <action>Update frontmatter: stepsCompleted: [1, 2, 3, 4, 5, 6, 7]</action>
  <action>Load step-08-complete.md</action>
</check>

<ask>
**Implementation Plan Checkpoint - Choose one:**

**[a] Advanced Elicitation** - Apply methods (Pre-Mortem, Dependency Analysis)

**[c] Continue** - Proceed to Completion Review (Step 8 of 8)

**[p] Party Mode** - Get Scrum Master, PM, and Architect perspectives

**[y] YOLO** - Complete workflow automatically

WAIT for user response.
</ask>

---

### 13. Handle Checkpoint Selection

<check if="user selects 'a'">
  <action>Load workflows/advanced-elicitation/workflow.md with plan context</action>
</check>

<check if="user selects 'p'">
  <action>Load workflows/party-mode/workflow.md with plan context</action>
</check>

<check if="user selects 'c'">
  <action>Update frontmatter: stepsCompleted: [1, 2, 3, 4, 5, 6, 7]</action>
  <action>Load step-08-complete.md</action>
</check>

<check if="user selects 'y'">
  <action>Enable YOLO mode, load step-08-complete.md</action>
</check>

---

## SUCCESS/FAILURE METRICS

### SUCCESS
- Realistic capacity calculation
- Stories properly assigned to sprints
- Clear sprint goals defined
- Risks identified with mitigations
- Team roles clarified
- Definition of Done established

### FAILURE
- Over-committing sprint capacity
- Ignoring dependencies in assignment
- No risk identification
- Missing Definition of Done
