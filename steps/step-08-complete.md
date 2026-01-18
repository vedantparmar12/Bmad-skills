---
stepId: 8
title: "Completion & Readiness Review"
goal: "Final review and implementation readiness confirmation"

# Navigation
nextStepFile: null  # Final step

# Configuration
prdFile: "{output_folder}/planning-artifacts/prd.md"
uxFile: "{output_folder}/planning-artifacts/ux-design/user-flows.md"
archFile: "{output_folder}/planning-artifacts/architecture/system-architecture.md"
epicsFile: "{output_folder}/planning-artifacts/epics-and-stories/epics.md"
storiesFile: "{output_folder}/planning-artifacts/epics-and-stories/stories.md"
planFile: "{output_folder}/implementation-artifacts/implementation-plan.md"

# Step settings
checkpointOptions: false
requiredInputs:
  - all_documents
outputs:
  - workflow_complete
---

# Step 8: Completion & Readiness Review

**Progress: Step 8 of 8** - Final Step

## STEP GOAL

Complete the design workflow:
1. Review all created documents
2. Validate implementation readiness
3. Summarize next steps
4. Finalize workflow state

---

## MANDATORY EXECUTION RULES

### Universal Rules
- This is the final step - ensure all documents are complete
- Provide clear next steps for the team
- Update workflow state to "complete"

### Step-Specific Rules
- No checkpoint options - this is the end
- Offer review of any previous step if needed
- Save final workflow state

---

## SEQUENCE OF INSTRUCTIONS

### 1. Documentation Summary

<output>
# Design Workflow Complete!

**Documentation Package:**

| Document | Location | Status |
|----------|----------|--------|
| PRD | {prdFile} | {prd_status} |
| UX Design | {uxFile} | {ux_status} |
| Architecture | {archFile} | {arch_status} |
| Epics | {epicsFile} | {epics_status} |
| Stories | {storiesFile} | {stories_status} |
| Implementation Plan | {planFile} | {plan_status} |

All documents saved to: `{output_folder}/`
</output>

---

### 2. Project Summary

<output>
**Project Overview:**

| Field | Value |
|-------|-------|
| Project | {project_name} |
| Complexity | Level {complexity_level} |
| Total Story Points | {total_points} |
| Planned Sprints | {sprint_count} |
| MVP Target | Sprint {mvp_sprint} |
| Team Size | {team_size} |

**Requirements Summary:**
- Must Have: {must_have_count} requirements
- Should Have: {should_have_count} requirements
- Could Have: {could_have_count} requirements

**Work Breakdown:**
- Epics: {epic_count}
- Stories: {story_count}
</output>

---

### 3. Implementation Readiness Checklist

<ask>
**Implementation Readiness Review:**

Please confirm each item:

**Requirements:**
- [ ] All requirements clearly defined?
- [ ] Priorities agreed with stakeholders?
- [ ] Success metrics established?

**Design:**
- [ ] User flows documented?
- [ ] Key screens/interactions defined?
- [ ] Accessibility considered?

**Architecture:**
- [ ] Architecture reviewed and approved?
- [ ] Technology choices validated?
- [ ] Security requirements addressed?

**Planning:**
- [ ] Stories have clear acceptance criteria?
- [ ] Sprint plan is realistic?
- [ ] Team aligned on approach?
- [ ] Risks identified with mitigations?

**Outstanding Items:**
- Any blockers or concerns?
- What needs resolution before Sprint 1?

WAIT for user response.
</ask>

---

### 4. Handle Review Requests

<check if="user wants to review a step">
  <ask>
  Which phase would you like to review?

  **[1]** PRD (Step 3)
  **[2]** UX Design (Step 4)
  **[3]** Architecture (Step 5)
  **[4]** Epics & Stories (Step 6)
  **[5]** Implementation Plan (Step 7)

  WAIT for user choice.
  </ask>

  <check if="user selects 1">
    <action>Load and display PRD content</action>
    <ask>Would you like to make changes? (yes/no)</ask>
    <check if="yes">
      <action>Load step-03-prd.md for revisions</action>
    </check>
  </check>

  <check if="user selects 2">
    <action>Load and display UX content</action>
    <ask>Would you like to make changes?</ask>
  </check>

  <check if="user selects 3">
    <action>Load and display Architecture content</action>
    <ask>Would you like to make changes?</ask>
  </check>

  <check if="user selects 4">
    <action>Load and display Epics/Stories content</action>
    <ask>Would you like to make changes?</ask>
  </check>

  <check if="user selects 5">
    <action>Load and display Implementation Plan content</action>
    <ask>Would you like to make changes?</ask>
  </check>
</check>

---

### 5. Final Confirmation

<ask>
**Ready for Implementation?**

All documentation is complete. Are you ready to begin implementation?

**[yes]** Finalize and complete workflow
**[review]** Review a specific document
**[changes]** Make changes to a step

WAIT for user response.
</ask>

---

### 6. Complete Workflow

<check if="user confirms ready">
  <action>
  Update PRD frontmatter:
  - stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
  - lastStep: 8
  - lastStepFile: "step-08-complete.md"
  - status: "ready_for_implementation"
  - completedDate: {current_timestamp}
  </action>
</check>

---

### 7. Final Output

<output>
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
**BMad Design Workflow Complete!**
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

You now have a comprehensive design package ready for implementation.

**All Documentation:** `{output_folder}/`

```
{output_folder}/
├── planning-artifacts/
│   ├── prd.md
│   ├── ux-design/
│   │   └── user-flows.md
│   ├── architecture/
│   │   └── system-architecture.md
│   └── epics-and-stories/
│       ├── epics.md
│       └── stories.md
└── implementation-artifacts/
    └── implementation-plan.md
```

---

## Next Steps

### Immediate Actions:
1. **Review with stakeholders** - Share PRD and get sign-off
2. **Technical review** - Validate architecture with tech leads
3. **Sprint planning** - Refine Sprint 1 stories with team
4. **Kick-off** - Begin Sprint 1 implementation

### During Implementation:
- Reference PRD for requirements clarification
- Use stories as work items
- Track progress against sprint plan
- Update documents as learnings emerge

### Tips:
- Keep documents as living artifacts
- Review and update after each sprint
- Use retrospectives to improve process

---

**Build More, Architect Dreams**

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
</output>

---

## WORKFLOW COMPLETE

This workflow is now complete. The user can:
- Start implementation using the created documents
- Re-run `/design` to create another project
- Resume this project later by running `/design` (continuation will detect existing work)

---

## SUCCESS/FAILURE METRICS

### SUCCESS
- All documents reviewed
- Implementation readiness confirmed
- Clear next steps provided
- Workflow state finalized
- User knows how to proceed

### FAILURE
- Incomplete documentation
- Unresolved blockers not identified
- No clear next steps
- Workflow state not updated
