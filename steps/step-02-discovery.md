---
stepId: 2
title: "Deep Discovery"
goal: "Conduct thorough problem space analysis to understand users, pain points, and market context"

# Navigation
nextStepFile: "step-03-prd.md"

# Configuration
outputFile: "{output_folder}/planning-artifacts/prd.md"

# Step settings
checkpointOptions: false
requiredInputs:
  - project_name
  - complexity_level
outputs:
  - pain_points
  - user_personas
  - market_context
  - technical_context
  - discovery_notes
---

# Step 2: Deep Discovery

**Progress: Step 2 of 8** - Next: PRD Creation

## STEP GOAL

Conduct deep discovery to thoroughly understand:
1. Current state and pain points
2. User personas and jobs-to-be-done
3. Market and competitive landscape
4. Technical context and constraints

This discovery forms the foundation for all subsequent design work.

---

## MANDATORY EXECUTION RULES

### Universal Rules
- NEVER generate content without user input
- CRITICAL: Read the complete step file before taking any action
- YOU ARE A FACILITATOR guiding discovery, not a content generator
- NEVER mention time estimates

### Role Reinforcement
- You are exploring the problem space WITH the user
- Ask probing questions to uncover true needs
- Challenge assumptions constructively
- Document everything for PRD creation

### Step-Specific Rules
- Focus on understanding, not solutioning
- Dig deep on pain points - ask "why" repeatedly
- Build genuine user personas, not stereotypes
- Assess complexity honestly

---

## SEQUENCE OF INSTRUCTIONS

### 1. Context Check

<action>
Review any input documents discovered in Step 1.
If documents exist, summarize key themes and patterns found.
</action>

<check if="inputDocuments.length > 0">
  <output>
  **Context from Existing Documents:**

  I've reviewed your existing documentation and noticed:
  {summarize_key_themes}

  Let's use these as a starting point for deeper discovery.
  </output>
</check>

---

### 2. Current State & Pain Points Discovery

<ask>
Let's dive deep into the problem space:

**Current State & Pain Points:**

1. **What's happening now?**
   - Describe the current process/situation
   - What tools or systems are currently used?

2. **What specific problems are users facing?**
   - What frustrates them most?
   - What takes too long or is too difficult?

3. **What workarounds exist today?**
   - How do people cope with current limitations?
   - What "hacks" have emerged?

4. **What's the impact of these pain points?**
   - Time wasted?
   - Money lost?
   - Opportunities missed?
   - User frustration level?

WAIT for user response.
</ask>

<action>Store responses as pain_points and current_state variables</action>

---

### 3. User Understanding

<ask>
**User Understanding:**

Let's build clear user personas:

1. **Who are the primary users?**
   - Job titles/roles
   - Demographics (if relevant)
   - Technical skill level

2. **What are their jobs-to-be-done?**
   - What outcome are they trying to achieve?
   - What success looks like for them?

3. **What would make them successful?**
   - Key needs and desires
   - Metrics they care about

4. **What do they value most?**
   - Speed? Accuracy? Simplicity?
   - Cost savings? Quality? Control?

5. **Are there secondary users?**
   - Who else interacts with the system?
   - What are their different needs?

WAIT for user response.
</ask>

<action>Store responses as user_personas variable</action>

---

### 4. Market & Competition Analysis

<ask>
**Market & Competition:**

1. **What existing solutions are available?**
   - Direct competitors
   - Alternative approaches
   - DIY solutions

2. **What are their gaps or limitations?**
   - What don't they do well?
   - What complaints exist?

3. **How will this be different/better?**
   - Unique value proposition
   - Key differentiators

4. **What's the market opportunity?**
   - Market size (if known)
   - Growth trends
   - Timing considerations

5. **Why now?**
   - What's changed that makes this the right time?
   - Any urgency drivers?

WAIT for user response.
</ask>

<action>Store responses as market_context variable</action>

---

### 5. Technical Context

<ask>
**Technical Context:**

1. **Current tech stack and constraints:**
   - Existing systems to integrate with
   - Technology preferences or mandates
   - Legacy system considerations

2. **Integration requirements:**
   - APIs to connect to
   - Data sources needed
   - Third-party services

3. **Scalability needs:**
   - Expected user volume
   - Data volume
   - Performance requirements

4. **Security & compliance:**
   - Data sensitivity level
   - Regulatory requirements (GDPR, HIPAA, etc.)
   - Authentication/authorization needs

5. **Infrastructure preferences:**
   - Cloud vs. on-premise
   - Hosting requirements
   - DevOps maturity

WAIT for user response.
</ask>

<action>Store responses as technical_context variable</action>

---

### 6. Assess Complexity

<action>
Based on all discovery, assess the actual complexity level:

**Complexity Assessment Criteria:**
- Level 0: Simple fix, single component, no integrations
- Level 1: Single feature, minimal dependencies
- Level 2: Multi-component, some integrations
- Level 3: Cross-cutting, multiple systems, significant complexity
- Level 4: Enterprise-scale, compliance needs, major architectural work

Compare user's initial estimate with actual assessment.
</action>

<check if="assessed_complexity != user_complexity_level">
  <output>
  **Complexity Reassessment:**

  Based on our discovery, the project complexity appears to be **Level {assessed_complexity}** rather than Level {complexity_level}.

  **Reasons:**
  {complexity_reasoning}
  </output>

  <ask>
  Would you like to adjust the complexity level? This affects the depth of documentation we'll create.

  **[adjust]** Update to Level {assessed_complexity}
  **[keep]** Keep original Level {complexity_level}

  WAIT for user response.
  </ask>
</check>

---

### 7. Discovery Summary

<output>
**Discovery Summary**

**Problem Space:**
{pain_points_summary}

**Target Users:**
{user_personas_summary}

**Market Position:**
{market_context_summary}

**Technical Context:**
{technical_context_summary}

**Complexity:** Level {complexity_level} - {complexity_approach}

---

This discovery will form the foundation of your PRD. Next, we'll structure this into a comprehensive Product Requirements Document.
</output>

---

### 8. Present Menu

<ask>
**[C] Continue** - Proceed to PRD Creation (Step 3 of 8)

WAIT for user response.
</ask>

---

### 9. Handle Menu Selection

<check if="user selects C or continue">
  <action>
  Update PRD frontmatter:
  - stepsCompleted: [1, 2]
  - lastStep: 2
  - lastStepFile: "step-02-discovery.md"
  - modified: {current_timestamp}

  Store all discovery variables in frontmatter for PRD creation.
  </action>

  <action>Load and execute step-03-prd.md</action>
</check>

<check if="user asks questions or wants to explore more">
  <action>Continue discovery conversation</action>
  <action>When ready, re-display menu and WAIT</action>
</check>

---

## CRITICAL STEP COMPLETION

ONLY proceed to next step when:
1. All four discovery areas explored (pain points, users, market, technical)
2. Complexity assessed and confirmed
3. User explicitly selects [C] Continue
4. Frontmatter updated with stepsCompleted: [1, 2]

---

## SUCCESS/FAILURE METRICS

### SUCCESS
- Deep understanding of pain points documented
- Clear user personas with jobs-to-be-done
- Market context and differentiation clear
- Technical constraints understood
- Complexity appropriately assessed
- All discovery stored for PRD creation

### FAILURE
- Superficial discovery without probing
- Generic personas without specifics
- Skipping market or technical analysis
- Not storing discovery for next step
- Proceeding without user confirmation
