---
stepId: "1b"
title: "Continue Existing Workflow"
goal: "Restore context from existing workflow and resume from last checkpoint"

# Navigation - dynamic based on stepsCompleted
nextStepFile: "dynamic"

# Configuration
workflowPath: "{project-root}/.bmad-design"
outputFile: "{output_folder}/planning-artifacts/prd.md"

# Step settings
checkpointOptions: false
requiredInputs:
  - stepsCompleted
  - lastStep
  - project_name
outputs: []
---

# Step 1b: Continue Existing Workflow

**Resuming Previous Session**

## STEP GOAL

Restore context from an existing workflow session and resume from the last completed checkpoint. This step:
1. Loads all workflow state from PRD frontmatter
2. Restores variables and context
3. Summarizes previous work
4. Determines the correct resumption point
5. Loads the appropriate next step

---

## MANDATORY EXECUTION RULES

### Universal Rules
- CRITICAL: Read the complete step file before taking any action
- DO NOT modify previously completed content
- DO NOT re-run discovery on existing documents
- Restore context exactly as stored

### Step-Specific Rules
- This step is ONLY reached via auto-redirect from step-01-intro
- NO user choice triggers this step - it's automatic continuation
- Focus on context restoration, not new content generation

---

## SEQUENCE OF INSTRUCTIONS

### 1. Load Workflow State

<action>
Read PRD document at {outputFile} completely.
Extract frontmatter state:
- stepsCompleted: array of completed step numbers
- lastStep: last completed step number
- lastStepFile: last step file executed
- yoloMode: whether YOLO mode was active
- project_name: project name
- complexity_level: project complexity
- team_size: team size
- sprint_duration: sprint duration in weeks
- inputDocuments: array of discovered input files
- documentCounts: counts by document type
</action>

---

### 2. Restore Variables

<action>
Restore all workflow variables from frontmatter:
- project_name
- complexity_level
- team_size
- sprint_duration
- author
- architect
- All other stored variables
</action>

---

### 3. Load Input Documents (if any)

<action>
If inputDocuments array is not empty:
1. Re-load each document path in inputDocuments
2. Make content available as context
3. Do NOT search for new documents
</action>

---

### 4. Display Continuation Summary

<output>
# Resuming Workflow: {project_name}

**Workflow Status:**
| Field | Value |
|-------|-------|
| Steps Completed | {stepsCompleted.join(", ")} |
| Last Step | Step {lastStep} |
| Complexity | Level {complexity_level} |
| YOLO Mode | {yoloMode ? "Active" : "Inactive"} |

**Documents Created:**
</output>

<check if="1 in stepsCompleted">
  <output>- Step 1: Introduction & Configuration</output>
</check>

<check if="2 in stepsCompleted">
  <output>- Step 2: Deep Discovery</output>
</check>

<check if="3 in stepsCompleted">
  <output>- Step 3: PRD (Product Requirements Document)</output>
</check>

<check if="4 in stepsCompleted">
  <output>- Step 4: UX Design & User Flows</output>
</check>

<check if="5 in stepsCompleted">
  <output>- Step 5: Technical Architecture</output>
</check>

<check if="6 in stepsCompleted">
  <output>- Step 6: Epics & Stories</output>
</check>

<check if="7 in stepsCompleted">
  <output>- Step 7: Implementation Plan</output>
</check>

---

### 5. Determine Next Step

<action>
Calculate next step based on lastStep:

if lastStep == 1: nextStepFile = "step-02-discovery.md"
if lastStep == 2: nextStepFile = "step-03-prd.md"
if lastStep == 3: nextStepFile = "step-04-ux.md"
if lastStep == 4: nextStepFile = "step-05-architecture.md"
if lastStep == 5: nextStepFile = "step-06-epics.md"
if lastStep == 6: nextStepFile = "step-07-planning.md"
if lastStep == 7: nextStepFile = "step-08-complete.md"
if lastStep == 8: workflow already complete
</action>

<check if="lastStep == 8">
  <output>
  **Workflow Already Complete!**

  This design workflow was already completed. All documents are available in {output_folder}/.

  Would you like to:
  - **[review]** Review any specific document
  - **[restart]** Start a new design workflow
  - **[exit]** Exit the workflow
  </output>

  <ask>WAIT for user choice.</ask>
</check>

---

### 6. Present Continuation Menu

<output>
**Ready to Resume**

Your next step is: **Step {lastStep + 1}** - {nextStepTitle}

All previous context has been restored. We'll continue right where you left off.
</output>

<check if="yoloMode == true">
  <output>
  **YOLO Mode Active** - Workflow will auto-complete without confirmations.
  </output>
</check>

<ask>
**[C] Continue** - Resume with {nextStepTitle}
**[review]** - Review a previous step's output first
**[restart]** - Start over (existing work backed up)

WAIT for user response.
</ask>

---

### 7. Handle Menu Selection

<check if="user selects C or continue">
  <action>Load and execute {nextStepFile}</action>
</check>

<check if="user selects review">
  <ask>
  Which step would you like to review?
  1. Introduction & Configuration
  2. Deep Discovery
  3. PRD
  4. UX Design
  5. Architecture
  6. Epics & Stories
  7. Implementation Plan

  WAIT for user choice.
  </ask>

  <action>Display content from the selected step's output</action>
  <action>Return to continuation menu</action>
</check>

<check if="user selects restart">
  <action>Backup existing PRD to prd-backup-{date}.md</action>
  <action>Clear frontmatter state</action>
  <action>Load step-01-intro.md for fresh start</action>
</check>

---

## STEP NAVIGATION MAPPING

| lastStep | Next Step File | Next Step Title |
|----------|----------------|-----------------|
| 1 | step-02-discovery.md | Deep Discovery |
| 2 | step-03-prd.md | PRD Creation |
| 3 | step-04-ux.md | UX Design |
| 4 | step-05-architecture.md | Technical Architecture |
| 5 | step-06-epics.md | Epic Breakdown |
| 6 | step-07-planning.md | Implementation Planning |
| 7 | step-08-complete.md | Completion Review |
| 8 | (complete) | Workflow Complete |

---

## CRITICAL STEP COMPLETION

This step completes when:
1. Workflow state fully restored from frontmatter
2. Variables restored and available
3. User selects [C] Continue
4. Correct next step file loaded

---

## SUCCESS/FAILURE METRICS

### SUCCESS
- All frontmatter state correctly parsed
- Variables restored accurately
- Correct next step determined from lastStep
- User can review previous work if desired
- Smooth transition to next step

### FAILURE
- Corrupted or missing frontmatter data
- Variables not restored properly
- Wrong next step calculated
- Proceeding without user confirmation
- Modifying previously completed content
