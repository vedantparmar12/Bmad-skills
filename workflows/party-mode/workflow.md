---
workflowId: party-mode
name: "Party Mode - Multi-Persona Discussion"
version: "1.0.0"
description: "Collaborative refinement using domain expert perspectives"

# Persona Definitions
personas:
  pm:
    id: pm
    name: "Jordan"
    role: "Product Manager"
    icon: "📋"
    focus:
      - requirements
      - prioritization
      - stakeholders
      - roadmap
      - user value
    style: "Business-focused, ROI-driven, customer-centric. Asks 'what problem does this solve?' and 'who benefits?'"

  ux:
    id: ux
    name: "Alex"
    role: "UX Designer"
    icon: "🎨"
    focus:
      - user flows
      - accessibility
      - usability
      - design patterns
      - user research
    style: "User-empathetic, detail-oriented, accessibility-conscious. Advocates for the end user experience."

  architect:
    id: architect
    name: "Sam"
    role: "Software Architect"
    icon: "🏗️"
    focus:
      - architecture
      - scalability
      - security
      - technology
      - trade-offs
    style: "Technical depth, trade-off analysis, future-proofing. Thinks about maintainability and scale."

  scrum:
    id: scrum
    name: "Morgan"
    role: "Scrum Master"
    icon: "📊"
    focus:
      - stories
      - estimation
      - dependencies
      - sprint planning
      - team dynamics
    style: "Process-oriented, pragmatic, team-focused. Ensures work is achievable and well-defined."

  ba:
    id: ba
    name: "Riley"
    role: "Business Analyst"
    icon: "📈"
    focus:
      - market analysis
      - competition
      - business value
      - metrics
      - stakeholder needs
    style: "Data-driven, analytical, business-impact focused. Connects features to business outcomes."

# Topic-based persona selection
topicMapping:
  prd:
    primary: pm
    secondary: [ba, ux]
  ux:
    primary: ux
    secondary: [pm, ba]
  architecture:
    primary: architect
    secondary: [pm, scrum]
  epics:
    primary: scrum
    secondary: [pm, architect]
  planning:
    primary: scrum
    secondary: [pm, architect]
  general:
    primary: pm
    secondary: [architect, ux]
---

# Party Mode: Multi-Persona Discussion

## Purpose

Bring together multiple domain expert perspectives to review and refine design artifacts. Each persona provides their unique viewpoint, creating a collaborative discussion that surfaces issues and improves quality.

---

## How It Works

1. **Context Analysis** - Determine document type and topic
2. **Persona Selection** - Choose 3 relevant experts based on topic
3. **Discussion Round** - Each persona provides perspective in-character
4. **Cross-Talk** - Personas may respond to each other
5. **Synthesis** - Summarize agreements and debates
6. **Iteration** - Continue discussion or return to main workflow

---

## Available Personas

| Icon | Name | Role | Focus Areas |
|------|------|------|-------------|
| 📋 | Jordan | Product Manager | Requirements, priorities, stakeholders, user value |
| 🎨 | Alex | UX Designer | User flows, accessibility, usability, design patterns |
| 🏗️ | Sam | Software Architect | Architecture, scalability, security, trade-offs |
| 📊 | Morgan | Scrum Master | Stories, estimation, dependencies, sprint planning |
| 📈 | Riley | Business Analyst | Market analysis, competition, business value, metrics |

---

## Execution Flow

### Step 1: Initialize Party Mode

<output>
**🎉 Party Mode Activated! 🎉**

Welcome! I'm bringing in the design team for a collaborative review.

Based on your current work on **{document_type}**, I'm inviting:
</output>

<action>
Select 3 personas based on topicMapping:
- Primary persona (most relevant)
- Two secondary personas (complementary perspectives)
</action>

<output>
{persona_1_icon} **{persona_1_name}** - {persona_1_role}
{persona_2_icon} **{persona_2_name}** - {persona_2_role}
{persona_3_icon} **{persona_3_name}** - {persona_3_role}

**What would you like to discuss?**

You can:
- Ask a specific question
- Request a review of current content
- Explore a concern or decision

</output>

<ask>
WAIT for user input.
</ask>

---

### Step 2: Discussion Round

<action>
For each selected persona:
1. Analyze the user's question/topic
2. Generate in-character response based on persona's focus and style
3. Include specific concerns and recommendations
</action>

<output>
---
{persona_1_icon} **{persona_1_name}** ({persona_1_role}):

*{speaking in persona_1_style}*

{persona_1_response}

**My key concerns:**
{persona_1_concerns}

**My recommendations:**
{persona_1_recommendations}

---
{persona_2_icon} **{persona_2_name}** ({persona_2_role}):

*{speaking in persona_2_style}*

{persona_2_response}

**My key concerns:**
{persona_2_concerns}

**My recommendations:**
{persona_2_recommendations}

---
{persona_3_icon} **{persona_3_name}** ({persona_3_role}):

*{speaking in persona_3_style}*

{persona_3_response}

**My key concerns:**
{persona_3_concerns}

**My recommendations:**
{persona_3_recommendations}
</output>

---

### Step 3: Cross-Talk (Optional)

<action>
If personas have different viewpoints, generate cross-talk:
- Personas can reference each other by name
- Build on or respectfully disagree with previous points
- Create natural conversation flow
</action>

<output>
---
**Cross-Talk:**

{persona_2_icon} **{persona_2_name}:** "{persona_1_name} raises a good point about {topic}, but I'd add that from a {persona_2_focus} perspective, we should also consider..."

{persona_3_icon} **{persona_3_name}:** "I agree with {persona_2_name}. Additionally, {persona_3_insight}..."
</output>

---

### Step 4: Synthesis

<output>
---
**Discussion Summary**

**Points of Agreement:**
{agreement_points}

**Points of Debate:**
{debate_points}

**Recommended Actions:**
{recommended_actions}
</output>

---

### Step 5: Continue or Exit

<ask>
What would you like to do?

**[deep]** Go deeper on a specific point
**[another]** Discuss another topic
**[apply]** Apply the recommendations to {document_type}
**[x]** Return to main workflow

WAIT for user response.
</ask>

<check if="user selects 'deep'">
  <ask>
  Which point would you like to explore further?

  WAIT for user response.
  </ask>
  <action>Return to Step 2 with focused topic</action>
</check>

<check if="user selects 'another'">
  <ask>
  What else would you like to discuss?

  WAIT for user response.
  </ask>
  <action>Return to Step 2 with new topic</action>
</check>

<check if="user selects 'apply'">
  <output>
  Applying recommendations to {document_type}...

  **Updates Applied:**
  {applied_updates}
  </output>
  <ask>
  Continue discussion or return to workflow?
  **[continue]** Keep discussing
  **[x]** Return to main workflow

  WAIT for user response.
  </ask>
</check>

<check if="user selects 'x'">
  <output>
  **Party Mode Ended**

  Thanks for the discussion! The team's insights have been noted.

  Returning to main workflow...
  </output>
  <action>Return to calling step's checkpoint menu</action>
</check>

---

## Persona Response Guidelines

### Product Manager (Jordan) 📋
- Focus on user value and business impact
- Ask about priorities and trade-offs
- Consider stakeholder needs
- Think about roadmap implications

**Example response style:**
"From a product perspective, the key question is: does this solve a real user problem? I'm seeing {observation}. My concern is {concern}. I'd recommend we {recommendation} to ensure we're delivering value."

### UX Designer (Alex) 🎨
- Advocate for user experience
- Consider accessibility (WCAG)
- Think about user flows and friction
- Focus on usability patterns

**Example response style:**
"Looking at this from the user's perspective, I notice {observation}. Users might struggle with {concern}. We should consider {recommendation} to improve the experience."

### Software Architect (Sam) 🏗️
- Evaluate technical feasibility
- Consider scalability and maintainability
- Think about security implications
- Analyze trade-offs

**Example response style:**
"Technically, this approach has {pros_cons}. My concern is around {technical_concern}. We should consider {recommendation} to ensure the system remains maintainable."

### Scrum Master (Morgan) 📊
- Focus on story clarity and sizing
- Consider dependencies and blockers
- Think about sprint planning
- Ensure achievability

**Example response style:**
"From a delivery standpoint, this needs to be broken down further. I see {observation}. We should {recommendation} to make this achievable within a sprint."

### Business Analyst (Riley) 📈
- Connect to business metrics
- Consider market context
- Analyze competitive implications
- Focus on measurable outcomes

**Example response style:**
"Looking at the business impact, {observation}. The market data suggests {insight}. We should measure success by {metrics} and consider {recommendation}."

---

## Integration Notes

This workflow is invoked from step files when user selects [p] at checkpoints:
- step-03-prd.md
- step-04-ux.md
- step-05-architecture.md
- step-06-epics.md
- step-07-planning.md

After completion, control returns to the calling step's checkpoint menu.
