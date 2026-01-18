---
workflowId: advanced-elicitation
name: "Advanced Elicitation"
version: "1.0.0"
description: "Deep requirements discovery using structured reasoning methods"

# Configuration
methodsFile: "workflows/advanced-elicitation/methods.csv"

# Context-aware method selection
contextMapping:
  prd: ["AE-001", "AE-002", "AE-004", "AE-006", "AE-008"]
  ux: ["AE-003", "AE-009", "AE-010", "AE-004", "AE-005"]
  architecture: ["AE-007", "AE-011", "AE-012", "AE-008", "AE-001"]
  epics: ["AE-002", "AE-005", "AE-012", "AE-003", "AE-006"]
  planning: ["AE-011", "AE-012", "AE-008", "AE-009", "AE-007"]
---

# Advanced Elicitation Workflow

## Purpose

Apply structured reasoning methods to deepen understanding and improve the quality of design artifacts. This workflow is invoked when users select **[a] Advanced Elicitation** at any checkpoint.

---

## How It Works

1. **Context Analysis** - Determine which document/section is being enhanced
2. **Method Selection** - Present 5 contextually relevant methods
3. **Method Execution** - Guide user through selected method's questions
4. **Synthesis** - Generate insights and recommendations
5. **Iteration** - Allow multiple methods or return to main workflow

---

## Available Methods (12 Total)

| ID | Name | Category | Best For |
|----|------|----------|----------|
| AE-001 | 5 Whys | Core | Finding root causes |
| AE-002 | MoSCoW Refinement | Core | Prioritization |
| AE-003 | User Story Mapping | Core | Journey-based discovery |
| AE-004 | Jobs-to-be-Done | Core | Understanding user needs |
| AE-005 | Acceptance Criteria | Core | Defining done |
| AE-006 | Stakeholder Mapping | Collaboration | Identifying players |
| AE-007 | Devil's Advocate | Collaboration | Challenging assumptions |
| AE-008 | Assumption Testing | Collaboration | Validating beliefs |
| AE-009 | Scenario Exploration | Creative | What-if analysis |
| AE-010 | Edge Case Discovery | Creative | Finding boundaries |
| AE-011 | Pre-Mortem | Risk | Anticipating failure |
| AE-012 | Dependency Analysis | Risk | Finding blockers |

---

## Execution Flow

### Step 1: Context Analysis

<action>
Analyze the current context:
- What document is being enhanced? (PRD, UX, Architecture, Epics, Plan)
- What section or content was just created?
- What questions or gaps remain?

Select 5 methods most relevant to this context using contextMapping.
</action>

---

### Step 2: Present Methods

<output>
**Advanced Elicitation Methods**

Based on your current work on {document_type}, I recommend these methods:

**1. {method_1_name}** - {method_1_description}
**2. {method_2_name}** - {method_2_description}
**3. {method_3_name}** - {method_3_description}
**4. {method_4_name}** - {method_4_description}
**5. {method_5_name}** - {method_5_description}
</output>

<ask>
Choose a method to apply:

**[1-5]** Select a method
**[all]** See all 12 methods
**[x]** Return to main workflow

WAIT for user response.
</ask>

---

### Step 3: Handle Selection

<check if="user selects 1-5">
  <action>Load selected method from methods.csv</action>
  <action>Proceed to Method Execution</action>
</check>

<check if="user selects 'all'">
  <output>
  **All Available Methods:**

  **Core Methods:**
  1. **5 Whys** - Iteratively ask 'why' to find root cause
  2. **MoSCoW Refinement** - Rigorous prioritization framework
  3. **User Story Mapping** - Map user journey to features
  4. **Jobs-to-be-Done** - Focus on user outcomes
  5. **Acceptance Criteria** - Define testable completion criteria

  **Collaboration Methods:**
  6. **Stakeholder Mapping** - Identify all stakeholders
  7. **Devil's Advocate** - Challenge assumptions
  8. **Assumption Testing** - Validate key beliefs

  **Creative Methods:**
  9. **Scenario Exploration** - What-if analysis
  10. **Edge Case Discovery** - Find boundary conditions

  **Risk Methods:**
  11. **Pre-Mortem** - Anticipate and prevent failure
  12. **Dependency Analysis** - Find blockers and critical path
  </output>

  <ask>
  Select a method [1-12] or [x] to return:

  WAIT for user response.
  </ask>
</check>

<check if="user selects 'x'">
  <output>Returning to main workflow...</output>
  <action>Return to calling step's checkpoint menu</action>
</check>

---

### Step 4: Method Execution

<output>
**Applying: {method_name}**

{method_description}

Let's work through this method together.
</output>

<action>
For each question in the method's questions list:
1. Present the question
2. Wait for user response
3. Document the insight
4. Move to next question
</action>

<ask>
**{method_name} - Question 1:**

{question_1}

WAIT for user response.
</ask>

<action>Store response as insight_1</action>

<ask>
**{method_name} - Question 2:**

{question_2}

WAIT for user response.
</ask>

<action>Store response as insight_2</action>

<action>Continue for all questions in method</action>

---

### Step 5: Synthesis

<output>
**{method_name} - Insights Summary**

Based on our analysis:

**Key Discoveries:**
{synthesized_insights}

**Recommendations:**
{recommendations}

**Suggested Updates to {document_type}:**
{suggested_updates}
</output>

---

### Step 6: Apply or Continue

<ask>
What would you like to do?

**[apply]** Apply these insights to {document_type}
**[another]** Try another elicitation method
**[x]** Return to main workflow without applying

WAIT for user response.
</ask>

<check if="user selects 'apply'">
  <action>Update the document with insights</action>
  <output>Insights applied to {document_type}.</output>
  <ask>
  Would you like to:
  **[another]** Apply another method
  **[x]** Return to main workflow

  WAIT for user response.
  </ask>
</check>

<check if="user selects 'another'">
  <action>Return to Step 2: Present Methods</action>
</check>

<check if="user selects 'x'">
  <output>Returning to main workflow...</output>
  <action>Return to calling step's checkpoint menu</action>
</check>

---

## Method Details

### AE-001: 5 Whys

**Purpose:** Find root cause by iteratively asking "why"

**Process:**
1. State the problem or requirement
2. Ask "Why?" and get answer
3. Ask "Why?" about that answer
4. Repeat until root cause is found (typically 5 levels)

**Output:** Root cause identification and addressing strategy

---

### AE-002: MoSCoW Refinement

**Purpose:** Rigorously prioritize using Must/Should/Could/Won't

**Process:**
1. For each item, challenge: "Is this truly a Must Have?"
2. Ask: "What happens if we don't include this?"
3. Consider: "Could this be deprioritized?"
4. Document rationale for each decision

**Output:** Validated priority assignments with rationale

---

### AE-011: Pre-Mortem

**Purpose:** Anticipate failure and prevent it

**Process:**
1. Imagine the project has failed completely
2. Brainstorm all possible reasons for failure
3. Identify warning signs for each failure mode
4. Create prevention/mitigation strategies

**Output:** Risk register with mitigations

---

## Integration Notes

This workflow is invoked from step files when user selects [a] at checkpoints:
- step-03-prd.md
- step-04-ux.md
- step-05-architecture.md
- step-06-epics.md
- step-07-planning.md

After completion, control returns to the calling step's checkpoint menu.
