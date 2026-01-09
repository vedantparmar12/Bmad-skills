# BMad Design Skills for Claude Code

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org)
[![Code Style](https://img.shields.io/badge/code%20style-simple-blue)](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/code-simplifier/agents/code-simplifier.md)

**Simple, Practical AI-Driven Agile Design Methodology for Claude Code**

Build More, Architect Dreams - A straightforward skill implementing the BMAD-METHOD framework with simplicity and maintainability as core principles.

---

## 🎯 Overview

This skill follows the **[Code Simplifier Agent](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/code-simplifier/agents/code-simplifier.md)** principles:

- ✅ **Simple over Complex** - No unnecessary abstractions
- ✅ **Built-in over Custom** - Use standard JavaScript features
- ✅ **Readable over Clever** - Code should be easy to understand
- ✅ **Practical over Perfect** - Focus on what actually works
- ✅ **Maintainable** - Easy to modify and extend

**Total Code: ~250 lines** (vs 800+ in over-engineered version)

---

## 🚀 Quick Start

### Installation

```bash
cd ~/.codex/skills  # Mac/Linux
# or
cd C:\Users\<YourUsername>\.codex\skills  # Windows

git clone https://github.com/vedantparmar12/Bmad-skills.git design
cd design
npm install
```

### Usage

```bash
# In any project
/design
```

---

## 📁 Simple File Structure

```
design/
├── skill.yaml          # Skill configuration
├── prompt.md           # Workflow prompt
├── README.md           # This file
│
├── lib/                # Simple utilities (~250 lines total)
│   ├── config.js       # YAML config loading (50 lines)
│   ├── templates.js    # Template rendering (30 lines)
│   ├── files.js        # File operations (80 lines)
│   ├── workflow.js     # Workflow execution (80 lines)
│   └── index.js        # Exports (10 lines)
│
└── templates/          # Document templates
    ├── prd-template.md
    ├── architecture-template.md
    └── implementation-plan-template.md
```

---

## 💡 What Makes This Simple

### ❌ What We DON'T Have (That Would Be Over-Engineering)

- No interfaces or abstract classes
- No factory patterns
- No dependency injection
- No LRU caches
- No DAG with topological sort
- No state machines with undo/redo
- No custom event emitters
- No complex OOP hierarchies

### ✅ What We DO Have (Simple & Practical)

```javascript
// 1. Load YAML config (using js-yaml)
const config = await loadConfig('config.yaml');

// 2. Resolve variables (simple string replacement)
const text = resolveVariables('{project_name}', config);

// 3. Render templates (simple {key} replacement)
const output = renderTemplate(template, { name: 'Project' });

// 4. Save/load state (just JSON files)
await saveState('state.json', { phase: 'planning' });
const state = await loadState('state.json');

// 5. Read/write markdown with frontmatter (using gray-matter)
const doc = await readMarkdown('prd.md');
await writeMarkdown('prd.md', frontmatter, content);
```

---

## 📚 Code Examples

### Simple Configuration

```javascript
import { loadConfig, resolveVariables } from './lib/config.js';

// Load config
const config = await loadConfig('.bmad-design/config.yaml');

// Resolve variables
const projectName = config.project_name;
const outputPath = resolveVariables('{output_folder}/prd.md', config);
// Result: ".bmad-design/prd.md"
```

### Simple Templates

```javascript
import { renderTemplateFile } from './lib/templates.js';

// Render template
const content = await renderTemplateFile('templates/prd-template.md', {
  project_name: 'My Project',
  date: '2026-01-10',
  author: 'John Doe'
});
```

### Simple Workflow

```javascript
import { createDocument, updateDocument } from './lib/workflow.js';

// Create document from template
await createDocument(
  'templates/prd-template.md',
  '.bmad-design/prd.md',
  { project_name: 'My Project' }
);

// Update document
await updateDocument('.bmad-design/prd.md', {
  status: 'in-review'
});
```

---

## 🎓 Following Code Simplifier Principles

This implementation follows the official [Anthropic Code Simplifier Agent](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/code-simplifier/agents/code-simplifier.md) principles:

### 1. Preserve Functionality
- Same features as complex version
- Just simpler implementation

### 2. Use Built-in Features
- ✅ `Map` instead of custom cache
- ✅ String `replace()` instead of complex parser
- ✅ `JSON.stringify()` for state instead of state machine
- ✅ Built-in `fs/promises` instead of fancy wrappers

### 3. Enhance Clarity
- Clear function names
- No nested abstractions
- Simple control flow
- Obvious logic

### 4. Maintain Balance
- Not over-simplified
- Still modular and testable
- Easy to extend when needed

---

## 📊 Comparison

| Aspect | Over-Engineered v2.0 | Simplified v2.1 |
|--------|---------------------|-----------------|
| **Lines of Code** | 800+ | ~250 |
| **Files** | 15+ | 6 |
| **Abstractions** | Interfaces, factories, patterns | Simple functions |
| **Dependencies** | 8+ libraries | 2 libraries |
| **Time to Understand** | Hours | Minutes |
| **Maintainability** | Complex | Simple |
| **Functionality** | Same | Same |
| **Philosophy** | Premature optimization | KISS principle |

---

## 🔧 Why This Is Better

### 1. Easier to Understand
```javascript
// Simple: Anyone can understand this
function resolveVariables(text, config) {
  return text.replace(/\{([^}]+)\}/g, (_, key) => config[key] || `{${key}}`);
}

// vs Over-engineered: What's happening here?
class ConfigManager extends EventEmitter {
  async _resolveVariables() {
    const graph = this._buildDependencyGraph();
    const sorted = graph.topologicalSort();
    for (const node of sorted) { /* ... */ }
  }
}
```

### 2. Easier to Modify
Need to add a feature? Just add a function. No need to understand class hierarchies, interfaces, or design patterns.

### 3. Easier to Debug
Stack traces are shallow. No complex inheritance chains or event bubbling to trace through.

### 4. Faster Development
Write features faster when you're not fighting abstractions.

---

## 📦 Dependencies

**Only 2 dependencies:**
```json
{
  "js-yaml": "^4.1.0",      // YAML parsing (standard library)
  "gray-matter": "^4.0.3"   // Frontmatter parsing (battle-tested)
}
```

**Previously had 8+ dependencies** including:
- micromatch (not needed - string `includes()` works fine)
- fast-glob (not needed - simple `readdir` recursion works)
- eventemitter3 (not needed - no events required)
- zod (not needed - simple validation works)

---

## 🧪 Testing

Simple code is easier to test:

```javascript
// Test config loading
import { loadConfig } from './lib/config.js';
const config = await loadConfig('test/fixtures/config.yaml');
assert.equal(config.project_name, 'Test Project');

// Test template rendering
import { renderTemplate } from './lib/templates.js';
const result = renderTemplate('Hello {name}!', { name: 'World' });
assert.equal(result, 'Hello World!');

// That's it! No mocking, no dependency injection, just functions.
```

---

## 🔌 Extending

Adding features is straightforward:

```javascript
// Add a new function to lib/workflow.js
export async function generateArchitecture(config) {
  const template = await loadTemplate('templates/architecture-template.md');
  const content = renderTemplate(template, config);
  await writeFile('.bmad-design/architecture.md', content);
}

// Use it
import { generateArchitecture } from './lib/workflow.js';
await generateArchitecture(config);
```

No interfaces to implement, no factories to register, no classes to extend.

---

## 📖 Philosophy

This implementation follows:

1. **KISS Principle** - Keep It Simple, Stupid
2. **YAGNI Principle** - You Aren't Gonna Need It
3. **Code Simplifier Principles** - Simple, readable, maintainable

**From the [Code Simplifier Agent](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/code-simplifier/agents/code-simplifier.md):**

> "Choose clarity over brevity; explicit code is often better than overly compact code"

> "Avoid over-simplification that could reduce code clarity or create overly clever solutions"

We found the sweet spot: **Simple but not over-simplified.**

---

## 🙏 Credits

- **BMAD-METHOD**: [Original framework](https://github.com/bmad-code-org/BMAD-METHOD) by Brian (BMad) Madison
- **Code Simplifier Agent**: [Official Anthropic plugin](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/code-simplifier/agents/code-simplifier.md)
- **Simplification Inspiration**: [FradSer's approach](https://x.com/FradSer/status/1952037005833162990)

---

## 📚 Learn More

**Sources:**

- [Code Simplifier Agent Documentation](https://cc.deeptoai.com/docs/en/community-tips/code-simplifier-agent)
- [Anthropic Code Simplifier Plugin](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/code-simplifier/agents/code-simplifier.md)
- [Claude Code Best Practices](https://www.anthropic.com/engineering/claude-code-best-practices)
- [BMAD-METHOD Repository](https://github.com/bmad-code-org/BMAD-METHOD)

---

**Version**: 2.1.0 (Simplified)
**Status**: Production-Ready ✅
**Philosophy**: Simple > Complex

🎉 **Simple, practical, and maintainable!** 🎉
