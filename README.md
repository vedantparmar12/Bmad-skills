# BMad Design Skills for Claude Code

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org)
[![BMAD-METHOD Compatible](https://img.shields.io/badge/BMAD--METHOD-100%25%20Compatible-green)](BMAD-METHOD-COMPATIBILITY.md)
[![Tests Passing](https://img.shields.io/badge/tests-9%2F9%20passing-brightgreen)](test/test-workflow.js)

**AI-Driven Agile Design Methodology - Works Exactly Like BMAD-METHOD**

Build More, Architect Dreams - A production-ready skill implementing the complete BMAD-METHOD framework with progressive disclosure, checkpoint validation, and scale-adaptive workflows.

---

## 🎯 Overview

This skill implements the **[BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD)** design workflow framework, providing:

- ✅ **Progressive Disclosure** - Step-by-step workflow with checkpoint validation
- ✅ **Scale-Adaptive** - Adjusts depth based on complexity (Levels 0-4)
- ✅ **BMAD-METHOD Compatible** - 100% compatible with BMAD-METHOD patterns
- ✅ **Professional Templates** - Enterprise-grade documentation artifacts
- ✅ **YOLO Mode** - Auto-completion for power users
- ✅ **Checkpoint Options** - [a]/[c]/[p]/[y] at every phase

**Verification:** See [BMAD-METHOD-COMPATIBILITY.md](BMAD-METHOD-COMPATIBILITY.md) for detailed compliance analysis.

---

## 🚀 Quick Start

### Installation

```bash
# Claude Code skills directory
cd ~/.codex/skills  # Mac/Linux
cd C:\Users\<YourUsername>\.codex\skills  # Windows

# Clone and install
git clone https://github.com/vedantparmar12/Bmad-skills.git design
cd design
npm install
```

### Usage

```bash
# In any project directory
/design
```

**That's it!** The workflow will guide you through complete product design from discovery to implementation planning.

---

## 📋 What You Get

The workflow creates a complete documentation package:

```
.bmad-design/
├── config.yaml                          # Project configuration
├── planning-artifacts/
│   ├── prd.md                           # Product Requirements Document
│   ├── ux-design/
│   │   └── user-flows.md                # UX Design & User Flows
│   ├── architecture/
│   │   └── system-architecture.md       # Technical Architecture
│   └── epics-and-stories/
│       ├── epics.md                     # Epic Breakdown
│       └── stories.md                   # User Stories with Acceptance Criteria
├── implementation-artifacts/
│   └── implementation-plan.md           # Sprint Planning & Implementation Roadmap
└── workflow-state.json                  # Workflow State
```

---

## 🎬 Complete Workflow Example

### Step 1: Invoke the Skill

```bash
/design
```

### Step 2: Initial Discovery

```
# BMad Design Workflow
**Build More, Architect Dreams**

I'll guide you through a comprehensive product design process:
- **Phase 1: Analysis & Discovery** - Understanding users and problem space
- **Phase 2: Planning & Requirements** - Creating thorough PRD
- **Phase 3: Design & Architecture** - UX design and technical solution
- **Phase 4: Implementation Planning** - Breaking down into actionable work

Before we begin, I need to understand your project:

**1. Project Overview:**
   - What is the project name/title?
   - What problem are you trying to solve?
   - Who is your target user?

**2. Current Context:**
   - Is this a new project or enhancement to existing system?
   - What's your tech stack (if applicable)?
   - Any specific constraints or requirements?

**3. Scope & Complexity:**
   - Expected complexity level (0-4)?
     • Level 0: Simple bug fix (~5 min)
     • Level 1: Isolated feature (~15 min)
     • Level 2: Multi-component feature (~30 min)
     • Level 3: Cross-cutting system (~1-2 hours)
     • Level 4: Enterprise with compliance (~2+ hours)

**4. Success Criteria:**
   - What does success look like?
   - What are the key metrics?

WAIT for user response.
```

**Your Response:**
```
1. Project: E-Commerce Mobile App
   Problem: Users struggle to find products quickly
   Target: Mobile-first shoppers aged 25-45

2. Context: New mobile app
   Tech Stack: React Native, Node.js, PostgreSQL
   Constraints: Must work offline, < 3 second load time

3. Complexity: Level 3 (cross-cutting system)
   Team: 8 developers
   Timeline: 3 months

4. Success: 50% faster product discovery, 4.5+ star rating
   Metrics: Search-to-purchase time, user satisfaction
```

### Step 3: Deep Discovery

```
📊 Using Standard Flow approach (comprehensive documentation)
✅ Discovery phase complete. Ready to create PRD.

Now creating comprehensive Product Requirements Document.

I'll work with you collaboratively to fill in each section:
1. Executive Summary
2. Problem Statement (Current State, Pain Points, Opportunity)
3. Goals & Success Metrics
...
```

*[The workflow collaboratively builds out each PRD section with you]*

### Step 4: PRD Checkpoint (Progressive Disclosure)

```
✅ PRD created at .bmad-design/planning-artifacts/prd.md

PRD checkpoint - Choose one:
[a] Advanced Elicitation (deeper discovery)
[c] Continue to next phase
[p] Party-Mode (collaborative refinement)
[y] YOLO the rest of this workflow

WAIT for user response.
```

**Choose [c] to continue:**
```
c
```

### Step 5: UX Design Phase

```
Now designing the user experience based on PRD.

We'll create:
1. **User Flows** - Primary user journeys with decision points
2. **Wireframes/Mockups** - Key screens and interfaces (conceptual)
3. **Interaction Patterns** - How users interact with the system
4. **Design Principles** - UX principles guiding the design
5. **Accessibility** - WCAG compliance and inclusive design
```

*[Creates comprehensive UX design document]*

```
✅ UX Design created at .bmad-design/planning-artifacts/ux-design/user-flows.md

UX Design checkpoint - Choose one:
[a] Advanced Elicitation
[c] Continue to Architecture
[p] Party-Mode
[y] YOLO the rest

WAIT for user response.
```

**Choose [y] for YOLO mode:**
```
y
```

### Step 6: YOLO Mode Activated

```
🚀 YOLO mode activated - completing workflow automatically

Now designing the technical architecture...
✅ Architecture created

Now breaking down the PRD into actionable epics and user stories...
✅ Epics created
✅ Stories created

Creating detailed implementation plan...
✅ Implementation Plan created

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎉 **BMad Design Workflow Complete!**
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

You now have a comprehensive design package ready for implementation.
All documentation has been saved to `.bmad-design/`

**Next Steps:**
1. Review all documents with stakeholders
2. Get architecture approval from technical leads
3. Validate sprint planning with team
4. Begin Sprint 1 implementation

**Build More, Architect Dreams** ✨
```

---

## 🎯 Progressive Disclosure in Action

### What is Progressive Disclosure?

Progressive disclosure means the workflow shows you **only the current step**, preventing:
- AI from optimizing away important steps
- Loss of focus from seeing the entire workflow
- Skipping critical user validation

### Checkpoint Options

After each major phase, you get 4 options:

```
[a] Advanced Elicitation - Go deeper with probing questions
[c] Continue - Proceed to next phase
[p] Party-Mode - Collaborative refinement with iteration
[y] YOLO - Auto-complete remaining workflow
```

### Example: Advanced Elicitation

**You choose [a] after PRD:**

```
Starting advanced elicitation for deeper requirements gathering...

Let's explore the requirements in more detail:

For the "Fast Product Search" requirement:
- What edge cases should we handle?
- What happens if search returns no results?
- How do we handle slow network connections?
- Should we support voice search?
- What about search history and suggestions?

...

[After refinement]
PRD has been updated with new insights.

PRD checkpoint - Choose one:
[a] Advanced Elicitation (go even deeper)
[c] Continue to next phase
[p] Party-Mode
[y] YOLO the rest

WAIT for user response.
```

### Example: Party Mode

**You choose [p] for collaborative refinement:**

```
Entering Party-Mode for collaborative PRD refinement...

Let's review each section together:

**Executive Summary:**
[Current content shown]

Would you like to:
- Refine this section?
- Add missing details?
- Clarify any points?
- Move to next section?

...

[After collaborative refinement]
PRD has been updated.

Ready to continue? Choose:
[a] Advanced Elicitation
[c] Continue to next phase
[p] Party-Mode (continue refining)
[y] YOLO

WAIT for user response.
```

---

## 🚀 YOLO Mode Example

YOLO mode = **Auto-pilot** (not skip everything!)

### When to Use YOLO

- You've validated the approach in early phases
- You trust the AI to complete remaining phases
- You want to generate all documentation quickly
- You'll review everything at the end

### What YOLO Does

```
✅ Still executes ALL steps
✅ Still generates ALL artifacts
✅ Still saves ALL documents
❌ Just skips user confirmations
```

### Full YOLO Example

```bash
# Start workflow
/design

# Answer initial questions
[Provide project details]

# At first checkpoint
[y]  # Activate YOLO mode

# AI completes everything automatically:
🚀 YOLO mode activated - completing workflow automatically

✅ PRD created at .bmad-design/planning-artifacts/prd.md
✅ UX Design created at .bmad-design/planning-artifacts/ux-design/user-flows.md
✅ Architecture created at .bmad-design/planning-artifacts/architecture/system-architecture.md
✅ Epics created at .bmad-design/planning-artifacts/epics-and-stories/epics.md
✅ Stories created at .bmad-design/planning-artifacts/epics-and-stories/stories.md
✅ Implementation Plan created at .bmad-design/implementation-artifacts/implementation-plan.md

🎉 **Complete! All documents ready for review.**
```

---

## 📊 Scale-Adaptive Approach

The workflow adapts based on project complexity:

### Level 0-1: Quick Flow (~5-15 min)

**Use for:** Bug fixes, small features

**Generates:**
- Minimal 1-page PRD
- Basic architecture notes
- Simple story breakdown

**Example:**
```
Project: "Add dark mode toggle"
Complexity: Level 1

Output:
- Quick PRD (1 page)
- Component design (minimal)
- 2-3 user stories
- Ready to implement
```

### Level 2-3: Standard Flow (~30 min - 2 hours)

**Use for:** Product features, multi-component work

**Generates:**
- Comprehensive PRD with user research
- Detailed UX design with flows
- Full architecture documentation
- Structured epic/story breakdown
- Sprint planning

**Example:**
```
Project: "E-Commerce Mobile App"
Complexity: Level 2-3

Output:
- Full PRD (15+ pages)
- UX flows with wireframes
- Complete architecture
- 5-8 epics with stories
- 3-month implementation plan
```

### Level 4: Enterprise Flow (~2+ hours)

**Use for:** Enterprise systems, compliance-heavy projects

**Generates:**
- Extensive PRD with market analysis
- Complete UX design system
- Detailed architecture with security/compliance
- Risk assessment and mitigation
- Governance and approval workflows

**Example:**
```
Project: "Healthcare Patient Portal"
Complexity: Level 4

Output:
- Enterprise PRD (30+ pages)
- Complete design system
- Security & HIPAA compliance
- Risk management framework
- 6-month implementation roadmap
```

---

## 📄 Generated Document Examples

### PRD Example Excerpt

```markdown
# Product Requirements Document (PRD)

---
**Project:** E-Commerce Mobile App
**Date:** 2026-01-10
**Version:** 1.0
**Author:** Product Team
**Status:** Draft
**Complexity Level:** 3
---

## Executive Summary

Building a mobile-first e-commerce platform that reduces product discovery
time by 50% through intelligent search, personalized recommendations, and
offline-first architecture. Targeting mobile shoppers aged 25-45 who value
speed and convenience.

## Problem Statement

### Current State
Users waste 5+ minutes finding products on competitor apps due to poor search
and navigation. 67% abandon searches without purchasing.

### Pain Points
1. Slow search results (>3 seconds)
2. Poor mobile experience with desktop-first design
3. No offline functionality
4. Irrelevant search results

### Opportunity
$2.5M annual revenue opportunity by capturing frustrated users from competitors
with superior mobile experience.

## Goals & Success Metrics

### Primary Goals
1. Reduce search-to-purchase time by 50%
2. Achieve 4.5+ star app store rating
3. Support offline browsing

### Success Metrics (KPIs)
| Metric | Target | Measurement Method |
|--------|--------|-------------------|
| Search Response Time | < 1 second | Performance monitoring |
| Search-to-Purchase | < 2 minutes | Analytics funnel |
| App Store Rating | 4.5+ stars | App store metrics |
| Offline Capability | 100% browse | Feature flags |

...
```

### Architecture Example Excerpt

```markdown
# Technical Architecture Document

---
**Project:** E-Commerce Mobile App
**System Purpose:** Mobile-first e-commerce with offline support

## System Architecture

### High-Level Architecture
```
┌─────────────┐
│  React      │ ← Mobile App (iOS/Android)
│  Native     │
└──────┬──────┘
       │ REST API
┌──────▼──────┐
│  Node.js    │ ← API Gateway + BFF
│  Express    │
└──────┬──────┘
       │
   ┌───▼───┐  ┌─────────┐  ┌────────┐
   │ Auth  │  │ Product │  │ Order  │ ← Microservices
   └───────┘  └─────────┘  └────────┘
       │          │            │
   ┌───▼──────────▼────────────▼───┐
   │      PostgreSQL               │ ← Primary DB
   └───────────────────────────────┘
   ┌───────────────────────────────┐
   │      Redis                    │ ← Cache + Offline
   └───────────────────────────────┘
```

### Architecture Style
**Style:** Microservices with BFF (Backend for Frontend)
**Rationale:**
- Enables independent scaling of services
- BFF optimizes for mobile performance
- Supports offline-first with service workers

### Component Overview
| Component | Responsibility | Technology | Dependencies |
|-----------|----------------|------------|--------------|
| Mobile App | User Interface | React Native | API Gateway |
| API Gateway | Request routing | Node.js/Express | All services |
| Auth Service | Authentication | Node.js/Passport | PostgreSQL |
| Product Service | Product search | Node.js/Elasticsearch | PostgreSQL |
| Order Service | Order processing | Node.js | PostgreSQL, Stripe |
| Cache Layer | Performance | Redis | - |

## Data Architecture

### Entity 1: Product
```json
{
  "id": "uuid",
  "name": "string",
  "description": "text",
  "price": "decimal",
  "images": ["url"],
  "category": "string",
  "inventory": "integer",
  "metadata": "jsonb",
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

**Relationships:**
- Has many OrderItems
- Belongs to Category
- Has many Reviews

...
```

### Stories Example Excerpt

```markdown
# User Stories

## Story Summary

| Story ID | Epic | Title | Points | Priority | Status | Sprint |
|----------|------|-------|--------|----------|--------|--------|
| US-001 | E-001 | Implement product search | 5 | P0 | Todo | 1 |
| US-002 | E-001 | Add search filters | 3 | P0 | Todo | 1 |
| US-003 | E-002 | Create product detail view | 3 | P0 | Todo | 2 |

## US-001: Implement product search

**Epic:** E-001 - Fast Product Discovery
**Priority:** P0
**Story Points:** 5
**Sprint:** Sprint 1

### User Story
**As a** mobile shopper
**I want to** search for products quickly
**So that** I can find what I need in under 1 second

### Acceptance Criteria
**Given** I'm on the app home screen
**When** I type a search query
**Then** results should appear in < 1 second

- [ ] Search input with autocomplete
- [ ] Results load within 1 second
- [ ] Display 10 results per page
- [ ] Show product image, name, price
- [ ] Handle empty results gracefully
- [ ] All unit tests passing (>80% coverage)
- [ ] Integration tests passing
- [ ] Code reviewed and approved

### Implementation Tasks
- [ ] Create search API endpoint (4h)
- [ ] Implement Elasticsearch integration (6h)
- [ ] Build mobile search UI component (4h)
- [ ] Add autocomplete functionality (3h)
- [ ] Write unit tests (2h)
- [ ] Write integration tests (2h)
- [ ] Performance optimization (2h)

**Total Estimated Hours:** 23h

### Test Cases

**Test Case 1: Successful Search**
- **Given:** User enters "laptop"
- **When:** Search is submitted
- **Then:** Relevant laptop products are displayed within 1 second
- **Type:** Integration

**Test Case 2: No Results**
- **Given:** User enters "xyzabc999"
- **When:** Search is submitted
- **Then:** "No results found" message displayed with suggestions
- **Type:** Unit

...
```

---

## 🔄 Workflow Comparison: Bmad-skills vs BMAD-METHOD

### ✅ Same Execution Pattern

| Feature | BMAD-METHOD | Bmad-skills | Status |
|---------|-------------|-------------|--------|
| Progressive Disclosure | ✅ | ✅ | Identical |
| Checkpoint Options [a]/[c]/[p]/[y] | ✅ | ✅ | Identical |
| YOLO Mode | ✅ | ✅ | Identical |
| Sequential Step Execution | ✅ | ✅ | Identical |
| Variable Resolution {config_source}: | ✅ | ✅ | Identical |
| XML Workflow Structure | ✅ | ✅ | Identical |
| Template-output Saves & Asks | ✅ | ✅ | Identical |
| Scale-Adaptive (0-4 levels) | ✅ | ✅ | Identical |
| Agent Definition Format | ✅ | ✅ | Identical |
| Module Configuration | ✅ | ✅ | Identical |

**Verification:** [BMAD-METHOD-COMPATIBILITY.md](BMAD-METHOD-COMPATIBILITY.md) contains detailed line-by-line analysis showing 100% compatibility.

---

## 🧪 Testing

### Run Tests

```bash
npm test
```

### Test Output

```
🚀 Starting BMad Design Skill Integration Tests

✅ Configuration Management: PASSED
✅ Template Rendering: PASSED
✅ Document Creation: PASSED
✅ Architecture Document: PASSED
✅ UX Design Document: PASSED
✅ Epics and Stories: PASSED
✅ Implementation Plan: PASSED
✅ State Management: PASSED
✅ Complete Workflow: PASSED

🎉 All Tests PASSED!

Test output saved to: test-output/
```

---

## 📁 Complete File Structure

```
design/
├── skill.yaml                    # Skill configuration
├── workflow.yaml                 # BMAD-METHOD workflow config
├── instructions.xml              # Workflow steps (615 lines)
├── design.agent.yaml             # Agent definition
├── module.yaml                   # Module configuration
├── prompt.md                     # Workflow documentation
├── config.example.yaml           # Example configuration
│
├── lib/                          # Simple utilities (~250 lines)
│   ├── config.js                 # YAML config loading
│   ├── templates.js              # Template rendering
│   ├── files.js                  # File operations with frontmatter
│   ├── workflow.js               # Workflow execution
│   └── index.js                  # Exports
│
├── templates/                    # Professional templates
│   ├── prd-template.md           # Product Requirements (168 lines)
│   ├── architecture-template.md  # Technical Architecture (304 lines)
│   ├── ux-flows-template.md      # UX Design (350 lines)
│   ├── epics-template.md         # Epic Breakdown (275 lines)
│   ├── stories-template.md       # User Stories (384 lines)
│   └── implementation-plan-template.md  # Implementation Plan (222 lines)
│
├── test/
│   └── test-workflow.js          # Integration tests (9 tests)
│
└── docs/
    ├── README.md                 # This file
    ├── BMAD-METHOD-COMPATIBILITY.md  # Compatibility verification
    ├── IMPLEMENTATION_COMPLETE.md    # Implementation guide
    └── ARCHITECTURE.md           # Technical architecture
```

---

## 🎓 Key Principles

### 1. Progressive Disclosure
Show only the current step, ask for confirmation before proceeding.

### 2. Scale-Adaptive
Adjust documentation depth based on project complexity (0-4).

### 3. Checkpoint Validation
After every major phase: [a]/[c]/[p]/[y] options.

### 4. YOLO Mode
Auto-complete remaining workflow when you're confident.

### 5. User Value First
Products emerge from needs discovery, not template filling.

### 6. Iterative Refinement
Use [a] Advanced Elicitation or [p] Party-Mode to go deeper.

---

## 📦 Dependencies

**Only 2 dependencies:**
```json
{
  "js-yaml": "^4.1.0",      // YAML parsing
  "gray-matter": "^4.0.3"   // Markdown frontmatter
}
```

---

## 🔌 Configuration

### Create Config File

```bash
# Copy example
cp config.example.yaml .bmad-design/config.yaml

# Edit configuration
nano .bmad-design/config.yaml
```

### Example Configuration

```yaml
# BMad Design Configuration
project_name: "My Amazing Project"
author: "Your Name"
architect: "Tech Lead"

complexity_level: 2  # 0-4
team_size: 5
sprint_duration: 2   # weeks

output_folder: ".bmad-design"
```

---

## 🚀 Advanced Usage

### Custom Templates

```javascript
// Override template paths in config.yaml
templates:
  prd: "custom-templates/prd.md"
  architecture: "custom-templates/architecture.md"
```

### Programmatic Usage

```javascript
import { createDocument, executeWorkflow } from './lib/workflow.js';

// Create a document
await createDocument(
  'templates/prd-template.md',
  '.bmad-design/prd.md',
  { project_name: 'My Project', complexity_level: 2 }
);

// Execute workflow
await executeWorkflow('workflow.yaml', config);
```

---

## 🙏 Credits

- **BMAD-METHOD**: [Original framework](https://github.com/bmad-code-org/BMAD-METHOD) by Brian (BMad) Madison
- **Code Simplifier**: [Anthropic Code Simplifier Agent](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/code-simplifier/agents/code-simplifier.md)

---

## 📚 Learn More

**Documentation:**
- [BMAD-METHOD Compatibility Report](BMAD-METHOD-COMPATIBILITY.md) - Detailed verification
- [Implementation Guide](IMPLEMENTATION_COMPLETE.md) - What was built
- [Technical Architecture](ARCHITECTURE.md) - System design

**External Resources:**
- [BMAD-METHOD Repository](https://github.com/bmad-code-org/BMAD-METHOD)
- [BMAD-METHOD Documentation](http://docs.bmad-method.org)

---

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

**Version:** 2.1.0
**Status:** ✅ Production-Ready
**Compatibility:** ✅ 100% BMAD-METHOD Compatible
**Tests:** ✅ 9/9 Passing

**Build More, Architect Dreams** ✨

🎉 **Simple, powerful, and production-ready!** 🎉
