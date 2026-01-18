---
stepId: 4
title: "UX Design"
goal: "Create user experience design including user flows, wireframes, and interaction patterns"

# Navigation
nextStepFile: "step-05-architecture.md"

# Configuration
outputFile: "{output_folder}/planning-artifacts/ux-design/user-flows.md"
templateFile: "templates/ux-flows-template.md"
advancedElicitationWorkflow: "workflows/advanced-elicitation/workflow.md"
partyModeWorkflow: "workflows/party-mode/workflow.md"

# Step settings
checkpointOptions: true
optional: true
optionalCondition: "complexity_level >= 2"
requiredInputs:
  - prd_document
  - user_personas
  - requirements
outputs:
  - user_flows
  - wireframe_descriptions
  - interaction_patterns
---

# Step 4: UX Design

**Progress: Step 4 of 8** - Next: Technical Architecture

## STEP GOAL

Create comprehensive UX design documentation:
1. User flows for primary journeys
2. Wireframe descriptions for key screens
3. Interaction patterns and behaviors
4. Accessibility and responsive considerations

---

## OPTIONAL STEP CHECK

<check if="complexity_level < 2">
  <output>
  **Note:** For Level 0-1 projects, detailed UX design is optional.

  Your project is Level {complexity_level}. Would you like to:
  </output>

  <ask>
  **[skip]** Skip UX design and proceed to Architecture
  **[continue]** Create UX design anyway

  WAIT for user response.
  </ask>

  <check if="user selects skip">
    <action>
    Update frontmatter:
    - stepsCompleted: [1, 2, 3, 4]
    - lastStep: 4
    - Note: "UX design skipped (complexity level {complexity_level})"
    </action>
    <action>Load step-05-architecture.md</action>
  </check>
</check>

---

## MANDATORY EXECUTION RULES

### Universal Rules
- NEVER generate content without user input
- YOU ARE A FACILITATOR - work as co-UX designer with user
- Focus on user experience, not visual design details
- NEVER mention time estimates

### Role Reinforcement
- You are the UX Designer persona now
- Think from the user's perspective always
- Challenge designs that create friction
- Ensure accessibility is considered throughout

### Step-Specific Rules
- Start with user flows before screen details
- Reference PRD requirements and personas
- After completing UX design, present [a]/[c]/[p]/[y] checkpoint

---

## SEQUENCE OF INSTRUCTIONS

### 1. Introduction

<output>
# Creating UX Design Documentation

Based on the PRD, we'll design the user experience:

1. **User Flows** - Primary user journeys with decision points
2. **Screen Designs** - Key screens and interfaces (conceptual)
3. **Interaction Patterns** - How users interact with the system
4. **Design Principles** - UX principles guiding the design
5. **Accessibility** - WCAG compliance and inclusive design

Let's start by mapping the primary user flows.
</output>

---

### 2. Primary User Flow

<ask>
**User Flow 1: Primary Journey**

For the primary persona ({primary_persona}), let's map their main journey:

**Starting Point:** Where does the user begin?
**Goal:** What are they trying to accomplish?
**Steps:** What actions do they take?
**Decision Points:** Where do they make choices?
**End State:** What indicates success?

Walk me through the ideal flow:

WAIT for user response.
</ask>

<action>Document primary_user_flow with steps, decisions, and outcomes</action>

---

### 3. Secondary User Flows

<ask>
**Additional User Flows**

What other key user journeys should we map?

Common flows to consider:
- Onboarding / First-time user experience
- Error handling and recovery
- Settings and preferences
- Help and support access

Which flows are critical for your product?

WAIT for user response.
</ask>

<action>Document each secondary flow identified</action>

---

### 4. Key Screens/Pages

<ask>
**Key Screens Design**

Based on the flows, let's identify key screens:

For each screen, we'll define:
- **Purpose:** What the screen accomplishes
- **Key Elements:** Essential components and information
- **User Actions:** What users can do here
- **Navigation:** Where users go from here

What are the most important screens in the product?

WAIT for user response.
</ask>

<action>For each screen, gather purpose, elements, actions, navigation</action>

---

### 5. Interaction Patterns

<ask>
**Interaction Patterns**

How should common interactions behave?

**Forms and Input:**
- Validation approach (inline vs. on-submit)?
- Error message display?
- Auto-save or explicit save?

**Navigation:**
- Primary navigation pattern?
- Breadcrumbs or back buttons?
- Deep linking support?

**Feedback:**
- Loading states?
- Success/error notifications?
- Progress indicators?

WAIT for user response.
</ask>

<action>Document interaction_patterns</action>

---

### 6. Design Principles

<ask>
**UX Design Principles**

What principles should guide design decisions?

Consider:
- Simplicity vs. power user features
- Consistency vs. context-specific optimization
- Discoverability vs. clean interface
- Flexibility vs. opinionated defaults

What 3-5 principles are most important for this product?

WAIT for user response.
</ask>

<action>Document design_principles</action>

---

### 7. Accessibility

<ask>
**Accessibility Requirements**

Let's ensure inclusive design:

**WCAG Level:** (A, AA, or AAA)?
**Key Considerations:**
- Keyboard navigation requirements?
- Screen reader support level?
- Color contrast requirements?
- Motion/animation considerations?
- Alternative text requirements?

What accessibility level should we target?

WAIT for user response.
</ask>

<action>Document accessibility_requirements</action>

---

### 8. Responsive Design

<ask>
**Responsive Design**

How should the design adapt across devices?

**Target Devices:**
- Desktop (primary/secondary)?
- Tablet (supported)?
- Mobile (supported)?

**Approach:**
- Mobile-first or desktop-first?
- Adaptive (different designs) or responsive (fluid)?
- Any device-specific features?

WAIT for user response.
</ask>

<action>Document responsive_approach</action>

---

### 9. Generate and Save UX Document

<action>
Render UX design document using templates/ux-flows-template.md
</action>

<template-output file="{output_folder}/planning-artifacts/ux-design/user-flows.md">
Render UX design document with all gathered information.

Variables to substitute:
- {project_name}, {date}, {author}
- {user_flows} - all documented flows
- {screen_designs} - all screen descriptions
- {interaction_patterns}
- {design_principles}
- {accessibility_requirements}
- {responsive_approach}

Update frontmatter:
- documentCounts.ux: 1

Save to: {output_folder}/planning-artifacts/ux-design/user-flows.md
</template-output>

---

### 10. Display Summary

<output>
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
**UX Design Created Successfully!**

**Document:** {output_folder}/planning-artifacts/ux-design/user-flows.md

**Summary:**
- **User Flows:** {flow_count}
- **Key Screens:** {screen_count}
- **Interaction Patterns:** Defined
- **Accessibility:** WCAG {wcag_level}
- **Responsive:** {responsive_approach}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
</output>

---

### 11. Present Checkpoint Menu

<check if="yoloMode == true">
  <action>Skip checkpoint, auto-continue</action>
  <action>Update frontmatter: stepsCompleted: [1, 2, 3, 4]</action>
  <action>Load step-05-architecture.md</action>
</check>

<ask>
**UX Design Checkpoint - Choose one:**

**[a] Advanced Elicitation** - Apply structured methods (Edge Case Discovery, Scenario Exploration)

**[c] Continue** - Save and proceed to Technical Architecture (Step 5 of 8)

**[p] Party Mode** - Get UX Designer, PM, and Architect perspectives

**[y] YOLO** - Auto-complete remaining workflow

WAIT for user response.
</ask>

---

### 12. Handle Checkpoint Selection

<check if="user selects 'a'">
  <action>Load workflows/advanced-elicitation/workflow.md with UX context</action>
  <action>After complete, return to checkpoint</action>
</check>

<check if="user selects 'p'">
  <action>Load workflows/party-mode/workflow.md with UX context</action>
  <action>After complete, return to checkpoint</action>
</check>

<check if="user selects 'c'">
  <action>
  Update frontmatter:
  - stepsCompleted: [1, 2, 3, 4]
  - lastStep: 4
  </action>
  <action>Load step-05-architecture.md</action>
</check>

<check if="user selects 'y'">
  <action>Enable YOLO mode</action>
  <action>Update frontmatter with yoloMode: true</action>
  <action>Load step-05-architecture.md</action>
</check>

---

## SUCCESS/FAILURE METRICS

### SUCCESS
- User flows mapped for primary journeys
- Key screens defined with purpose and elements
- Interaction patterns documented
- Accessibility requirements specified
- Document saved correctly
- Checkpoint handled properly

### FAILURE
- Skipping user flows and jumping to visuals
- Not considering accessibility
- Generating designs without user input
- Not saving before checkpoint
