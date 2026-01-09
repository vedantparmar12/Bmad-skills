# BMad Design Skill - Software Architecture Documentation

## Table of Contents
1. [Overview](#overview)
2. [SOLID Principles Applied](#solid-principles-applied)
3. [Design Patterns](#design-patterns)
4. [Data Structures & Algorithms](#data-structures--algorithms)
5. [Optimized Libraries](#optimized-libraries)
6. [Core Components](#core-components)
7. [Architecture Diagrams](#architecture-diagrams)
8. [Performance Characteristics](#performance-characteristics)

---

## Overview

The BMad Design Skill is a production-ready, enterprise-grade implementation of the BMAD-METHOD framework, rebuilt from the ground up with modern software engineering principles, optimal data structures, and clean architecture.

### Design Goals
- **Maintainability**: Clean, modular code following SOLID principles
- **Performance**: Optimized algorithms and data structures (O(1) where possible)
- **Extensibility**: Easy to add new agents, workflows, and features
- **Testability**: Dependency injection, interfaces, and pure functions
- **Reliability**: Strong typing, validation, error handling

---

## SOLID Principles Applied

### 1. Single Responsibility Principle (SRP)
**Each class has one reason to change**

| Class | Single Responsibility |
|-------|----------------------|
| `ConfigManager` | Manage configuration loading, validation, and variable resolution |
| `StateManager` | Manage workflow state with history and persistence |
| `PatternMatcher` | Handle pattern matching operations |
| `WorkflowEngine` | Orchestrate workflow execution |
| `StepExecutor` | Execute individual workflow steps |
| `AgentFactory` | Create and manage agent instances |
| `TemplateEngine` | Render templates with data |
| `DocumentBuilder` | Build and manage output documents |

**Benefits**:
- Easy to understand and modify
- Reduced coupling
- Better testability

### 2. Open/Closed Principle (OCP)
**Open for extension, closed for modification**

**Implementation**:
```javascript
// Strategy Pattern for pattern matching
class PatternMatcher {
  constructor(strategy = 'glob') {
    this.strategy = strategy; // Can extend with new strategies
  }
}

// Plugin system for workflow extensions
class WorkflowEngine {
  use(plugin) {
    this.plugins.push(plugin); // Extend without modifying core
  }
}

// Middleware for state transitions
class StateManager {
  use(middleware) {
    this._middleware.push(middleware); // Add behavior without changing class
  }
}
```

**Benefits**:
- Add new features without breaking existing code
- Plugin architecture
- Extensible through composition

### 3. Liskov Substitution Principle (LSP)
**Subtypes must be substitutable for their base types**

**Implementation**:
```javascript
// All pattern matchers implement IPatternMatcher interface
class IPatternMatcher {
  match(pattern, input) { /* interface */ }
  test(pattern, input) { /* interface */ }
  replace(pattern, input, replacement) { /* interface */ }
}

// GlobMatcher, FuzzyMatcher, ExactMatcher all implement same interface
class GlobMatcher extends IPatternMatcher {
  match(pattern, input) { /* implementation */ }
}

// Can substitute without breaking code
const matcher = new GlobMatcher(); // or new FuzzyMatcher()
const result = matcher.match('*.md', 'file.md'); // Works with any matcher
```

**Benefits**:
- Polymorphism
- Interchangeable components
- Reliable substitution

### 4. Interface Segregation Principle (ISP)
**No client should depend on methods it doesn't use**

**Implementation**:
```javascript
// Small, focused interfaces instead of one large interface

// IConfigurable - only configuration methods
class IConfigurable {
  configure(config) {}
  validate(config) {}
}

// IExecutable - only execution methods
class IExecutable {
  execute(context) {}
  canExecute(context) {}
}

// IStateful - only state methods
class IStateful {
  getState() {}
  setState(state) {}
  saveState() {}
  loadState() {}
}

// Classes implement only what they need
class WorkflowEngine extends IExecutable {
  // Only implements execute(), canExecute()
}
```

**Benefits**:
- Lean interfaces
- No unnecessary dependencies
- Clear contracts

### 5. Dependency Inversion Principle (DIP)
**Depend on abstractions, not concretions**

**Implementation**:
```javascript
// High-level modules depend on abstractions
class WorkflowEngine {
  constructor(stateManager, configManager, executor) {
    // Depends on IStateful, IConfigurable, IExecutable
    // NOT on concrete implementations
    this.stateManager = stateManager;
    this.configManager = configManager;
    this.executor = executor;
  }
}

// Dependency Injection
const engine = new WorkflowEngine(
  new StateManager(),      // Concrete implementation
  new ConfigManager(),     // Concrete implementation
  new StepExecutor()       // Concrete implementation
);

// Easy to swap implementations
const mockEngine = new WorkflowEngine(
  new MockStateManager(),  // Test double
  new MockConfigManager(), // Test double
  new MockExecutor()       // Test double
);
```

**Benefits**:
- Loose coupling
- Easy testing with mocks
- Flexibility to change implementations

---

## Design Patterns

### 1. Creational Patterns

#### Factory Pattern
**Purpose**: Create objects without specifying exact class

```javascript
class AgentFactory {
  static create(type, config) {
    switch(type) {
      case 'pm': return new ProductManagerAgent(config);
      case 'architect': return new ArchitectAgent(config);
      case 'ux': return new UXDesignerAgent(config);
      default: throw new Error(`Unknown agent type: ${type}`);
    }
  }
}

// Usage
const agent = AgentFactory.create('pm', config);
```

**Benefits**:
- Centralized object creation
- Easy to add new types
- Encapsulates creation logic

#### Singleton Pattern
**Purpose**: Ensure single instance

```javascript
class ConfigManager {
  static instance = null;

  static getInstance(options) {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager(options);
    }
    return ConfigManager.instance;
  }
}

// Usage
const config = ConfigManager.getInstance();
```

**Benefits**:
- Global access point
- Controlled instantiation
- Shared state

### 2. Structural Patterns

#### Strategy Pattern
**Purpose**: Define family of algorithms, make them interchangeable

```javascript
// Different pattern matching strategies
const STRATEGIES = {
  GLOB: 'glob',
  EXACT: 'exact',
  FUZZY: 'fuzzy',
  CONTAINS: 'contains'
};

class PatternMatcher {
  match(pattern, input, { strategy = 'glob' }) {
    switch(strategy) {
      case STRATEGIES.GLOB: return this._matchGlob(pattern, input);
      case STRATEGIES.EXACT: return this._matchExact(pattern, input);
      case STRATEGIES.FUZZY: return this._matchFuzzy(pattern, input);
      case STRATEGIES.CONTAINS: return this._matchContains(pattern, input);
    }
  }
}

// Usage
matcher.match('*.md', files, { strategy: 'glob' });
matcher.match('README.md', files, { strategy: 'exact' });
```

**Benefits**:
- Algorithms interchangeable at runtime
- Easy to add new strategies
- Eliminates conditional statements

#### Adapter Pattern
**Purpose**: Convert interface to another interface

```javascript
// Adapt external template engines to our interface
class MustacheAdapter extends ITemplateRenderer {
  constructor() {
    super();
    this.engine = Mustache; // External library
  }

  render(template, data) {
    return this.engine.render(template, data);
  }
}

class HandlebarsAdapter extends ITemplateRenderer {
  constructor() {
    super();
    this.engine = Handlebars; // Different external library
  }

  render(template, data) {
    return this.engine.compile(template)(data);
  }
}

// Use any adapter interchangeably
const renderer = new MustacheAdapter();
const output = renderer.render(template, data);
```

**Benefits**:
- Reuse existing code
- Integrate third-party libraries
- Consistent interface

### 3. Behavioral Patterns

#### Observer Pattern
**Purpose**: Notify dependents of state changes

```javascript
class StateManager extends EventEmitter {
  setState(newState) {
    const oldState = this._state;
    this._state = newState;

    // Notify all observers
    this.emit('stateChange', { oldState, newState });
  }
}

// Usage
stateManager.on('stateChange', ({ oldState, newState }) => {
  console.log('State changed:', oldState, '->', newState);
});

stateManager.setState({ phase: 'planning' }); // Triggers event
```

**Benefits**:
- Loose coupling between components
- Reactive updates
- Event-driven architecture

#### Command Pattern
**Purpose**: Encapsulate requests as objects

```javascript
class Command {
  constructor(executor, params) {
    this.executor = executor;
    this.params = params;
  }

  execute() {
    return this.executor(this.params);
  }

  undo() {
    // Undo logic
  }
}

class CommandQueue {
  constructor() {
    this.commands = [];
  }

  addCommand(command) {
    this.commands.push(command);
  }

  executeAll() {
    for (const cmd of this.commands) {
      cmd.execute();
    }
  }
}

// Usage
const cmd = new Command((params) => {
  console.log('Executing:', params);
}, { action: 'create-prd' });

queue.addCommand(cmd);
queue.executeAll();
```

**Benefits**:
- Decouple sender from receiver
- Queue and log requests
- Support undo/redo

#### Template Method Pattern
**Purpose**: Define skeleton of algorithm, let subclasses override steps

```javascript
class WorkflowExecutor {
  // Template method
  async execute(workflow) {
    await this.initialize();
    await this.validateInputs();
    await this.processSteps();
    await this.finalizeOutputs();
  }

  // Hooks for subclasses
  async initialize() {
    throw new Error('Must implement initialize()');
  }

  async processSteps() {
    throw new Error('Must implement processSteps()');
  }
}

class PRDWorkflowExecutor extends WorkflowExecutor {
  async initialize() {
    // PRD-specific initialization
  }

  async processSteps() {
    // PRD-specific step processing
  }
}
```

**Benefits**:
- Reuse common logic
- Control algorithm structure
- Extend specific steps

#### Memento Pattern
**Purpose**: Capture and restore object state

```javascript
class StateSnapshot {
  constructor(state) {
    this.state = Object.freeze({ ...state }); // Immutable
    this.timestamp = new Date();
  }
}

class StateManager {
  constructor() {
    this._state = {};
    this._history = []; // Stack of mementos
  }

  createSnapshot() {
    const snapshot = new StateSnapshot(this._state);
    this._history.push(snapshot);
  }

  undo() {
    if (this._history.length === 0) return false;
    const snapshot = this._history.pop();
    this._state = { ...snapshot.state };
    return true;
  }
}
```

**Benefits**:
- Undo/redo functionality
- State history tracking
- Rollback capabilities

---

## Data Structures & Algorithms

### 1. HashMap (Map/Object)
**Usage**: Fast O(1) lookups for configuration, state, cache

```javascript
// Configuration storage
class ConfigManager {
  constructor() {
    this._config = new Map(); // O(1) access
  }

  get(key) {
    return this._config.get(key); // O(1)
  }

  set(key, value) {
    this._config.set(key, value); // O(1)
  }
}
```

**Time Complexity**:
- Access: O(1)
- Insert: O(1)
- Delete: O(1)
- Search: O(1)

**Space Complexity**: O(n)

### 2. Stack
**Usage**: Undo/redo history, function call tracking

```javascript
class StateManager {
  constructor() {
    this._undoStack = []; // Stack for undo
    this._redoStack = []; // Stack for redo
  }

  undo() {
    if (this._undoStack.length === 0) return false;
    const snapshot = this._undoStack.pop(); // O(1)
    this._redoStack.push(this.getCurrentState()); // O(1)
    this.restore(snapshot);
    return true;
  }

  redo() {
    if (this._redoStack.length === 0) return false;
    const snapshot = this._redoStack.pop(); // O(1)
    this._undoStack.push(this.getCurrentState()); // O(1)
    this.restore(snapshot);
    return true;
  }
}
```

**Time Complexity**:
- Push: O(1)
- Pop: O(1)
- Peek: O(1)

**Space Complexity**: O(n)

### 3. Directed Acyclic Graph (DAG)
**Usage**: Dependency resolution, circular dependency detection

```javascript
class DependencyGraph {
  constructor() {
    this.nodes = new Map(); // adjacency list
  }

  addEdge(from, to) {
    if (!this.nodes.has(from)) {
      this.nodes.set(from, []);
    }
    this.nodes.get(from).push(to);
  }

  // Topological sort using DFS
  topologicalSort() {
    const visited = new Set();
    const stack = [];

    const dfs = (node) => {
      visited.add(node);
      const neighbors = this.nodes.get(node) || [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          dfs(neighbor);
        }
      }
      stack.push(node);
    };

    for (const node of this.nodes.keys()) {
      if (!visited.has(node)) {
        dfs(node);
      }
    }

    return stack.reverse();
  }

  // Detect cycles using DFS
  hasCycle() {
    const visited = new Set();
    const recursionStack = new Set();

    const dfs = (node) => {
      visited.add(node);
      recursionStack.add(node);

      const neighbors = this.nodes.get(node) || [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          if (dfs(neighbor)) return true;
        } else if (recursionStack.has(neighbor)) {
          return true; // Cycle detected
        }
      }

      recursionStack.delete(node);
      return false;
    };

    for (const node of this.nodes.keys()) {
      if (!visited.has(node)) {
        if (dfs(node)) return true;
      }
    }

    return false;
  }
}
```

**Time Complexity**:
- Topological Sort: O(V + E)
- Cycle Detection: O(V + E)

**Space Complexity**: O(V + E)

where V = vertices (variables), E = edges (dependencies)

### 4. LRU Cache
**Usage**: Cache pattern matching results, template compilation

```javascript
class LRUCache {
  constructor(maxSize = 100) {
    this.maxSize = maxSize;
    this.cache = new Map(); // Maintains insertion order
  }

  get(key) {
    if (!this.cache.has(key)) return undefined;

    // Move to end (most recently used)
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  set(key, value) {
    // Remove if exists
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    // Evict oldest if at capacity
    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }

    this.cache.set(key, value);
  }
}
```

**Time Complexity**:
- Get: O(1)
- Set: O(1)

**Space Complexity**: O(n) bounded by maxSize

### 5. Trie (Prefix Tree)
**Usage**: Fuzzy matching, autocomplete for commands

```javascript
class TrieNode {
  constructor() {
    this.children = new Map();
    this.isEndOfWord = false;
    this.data = null;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word, data) {
    let node = this.root;
    for (const char of word) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode());
      }
      node = node.children.get(char);
    }
    node.isEndOfWord = true;
    node.data = data;
  }

  search(word) {
    let node = this.root;
    for (const char of word) {
      if (!node.children.has(char)) {
        return null;
      }
      node = node.children.get(char);
    }
    return node.isEndOfWord ? node.data : null;
  }

  // Find all words with prefix
  findByPrefix(prefix) {
    let node = this.root;
    for (const char of prefix) {
      if (!node.children.has(char)) {
        return [];
      }
      node = node.children.get(char);
    }

    const results = [];
    this._collectWords(node, prefix, results);
    return results;
  }

  _collectWords(node, prefix, results) {
    if (node.isEndOfWord) {
      results.push({ word: prefix, data: node.data });
    }

    for (const [char, childNode] of node.children) {
      this._collectWords(childNode, prefix + char, results);
    }
  }
}
```

**Time Complexity**:
- Insert: O(m) where m = word length
- Search: O(m)
- Prefix search: O(m + n) where n = results

**Space Complexity**: O(ALPHABET_SIZE * N * M) worst case

---

## Optimized Libraries

### 1. micromatch (vs regex)
**Why**: Faster glob pattern matching, better features

```javascript
// regex (slower, limited features)
const regex = /^.*\.md$/;
files.filter(f => regex.test(f));

// micromatch (faster, more powerful)
import micromatch from 'micromatch';
micromatch(files, '**/*.md');
```

**Benefits**:
- 5-10x faster for glob patterns
- Built-in negation, braces, extglobs
- Better Windows path handling
- Caching support

### 2. gray-matter (vs manual parsing)
**Why**: Optimized YAML frontmatter parsing

```javascript
// Manual parsing (error-prone, slower)
const content = fs.readFileSync('file.md', 'utf8');
const parts = content.split('---');
const frontmatter = yaml.load(parts[1]);
const body = parts[2];

// gray-matter (optimized, reliable)
import matter from 'gray-matter';
const { data, content } = matter(fileContent);
```

**Benefits**:
- Handles edge cases
- Fast parsing
- Supports YAML, JSON, TOML frontmatter
- Stringification support

### 3. fast-glob (vs native glob)
**Why**: Faster file system operations

```javascript
// native glob (slower)
import { glob } from 'glob';
const files = await glob('**/*.md');

// fast-glob (faster)
import fg from 'fast-glob';
const files = await fg('**/*.md');
```

**Benefits**:
- 2-3x faster
- Better memory usage
- Concurrent operations
- Better control over traversal

### 4. eventemitter3 (vs native EventEmitter)
**Why**: Faster, smaller, better API

```javascript
// Native EventEmitter (slower, larger)
import { EventEmitter } from 'events';

// eventemitter3 (faster, smaller)
import { EventEmitter } from 'eventemitter3';
```

**Benefits**:
- 3-5x faster
- Smaller bundle size
- Better TypeScript support
- Memory efficient

### 5. zod (vs manual validation)
**Why**: Type-safe validation with TypeScript inference

```javascript
// Manual validation (error-prone)
function validate(config) {
  if (typeof config.name !== 'string') throw new Error('Invalid name');
  if (config.level < 0 || config.level > 4) throw new Error('Invalid level');
  // ... many more checks
}

// zod (type-safe, declarative)
import { z } from 'zod';

const ConfigSchema = z.object({
  name: z.string(),
  level: z.number().min(0).max(4),
  email: z.string().email(),
  tags: z.array(z.string())
});

const config = ConfigSchema.parse(data); // Type-safe!
```

**Benefits**:
- Type inference
- Better error messages
- Composition and reuse
- Runtime + compile-time safety

---

## Core Components

### Component Hierarchy

```
design-skill/
├── src/
│   ├── core/
│   │   ├── interfaces.js         # Base interfaces (ISP)
│   │   ├── WorkflowEngine.js     # Main orchestrator
│   │   ├── StepExecutor.js       # Step execution
│   │   └── DocumentBuilder.js    # Document construction
│   ├── config/
│   │   └── ConfigManager.js      # Configuration (SRP)
│   ├── state/
│   │   └── StateManager.js       # State management (SRP)
│   ├── agents/
│   │   ├── AgentFactory.js       # Agent creation (Factory)
│   │   ├── BaseAgent.js          # Agent base class
│   │   ├── ProductManagerAgent.js
│   │   ├── ArchitectAgent.js
│   │   └── UXDesignerAgent.js
│   ├── workflows/
│   │   ├── WorkflowLoader.js     # Load workflow definitions
│   │   ├── WorkflowValidator.js  # Validate workflows
│   │   └── WorkflowContext.js    # Execution context
│   ├── templates/
│   │   └── TemplateEngine.js     # Template rendering (Strategy)
│   ├── utils/
│   │   ├── PatternMatcher.js     # Optimized matching (Strategy)
│   │   ├── FileSystem.js         # File operations
│   │   └── Logger.js             # Logging utility
│   └── index.js                  # Main entry point
```

### Component Interactions

```
User Input
    ↓
WorkflowEngine (orchestrator)
    ├→ ConfigManager (loads config)
    ├→ StateManager (manages state)
    ├→ WorkflowLoader (loads workflow)
    ├→ StepExecutor (executes steps)
    │   ├→ AgentFactory (creates agents)
    │   ├→ TemplateEngine (renders templates)
    │   └→ DocumentBuilder (builds docs)
    └→ Output
```

---

## Performance Characteristics

### Time Complexities

| Operation | Complexity | Notes |
|-----------|------------|-------|
| Config lookup | O(1) | HashMap access |
| State get/set | O(1) | HashMap access |
| Pattern match (cached) | O(1) | LRU cache hit |
| Pattern match (uncached) | O(n) | First-time match |
| Variable resolution | O(V + E) | Topological sort |
| Template rendering | O(n) | Linear in template size |
| Step execution | O(n) | Linear in steps |
| Undo/Redo | O(1) | Stack operations |

### Space Complexities

| Component | Complexity | Notes |
|-----------|------------|-------|
| Configuration | O(k) | k = number of config keys |
| State | O(s) | s = state size |
| History | O(h × s) | h = history size, s = state size |
| Cache | O(c) | c = cache size (bounded) |
| Dependency Graph | O(V + E) | V = variables, E = edges |

### Memory Optimization Techniques

1. **LRU Cache**: Bounded memory for pattern matching
2. **Lazy Loading**: Load workflows/templates on demand
3. **Immutable State**: Structural sharing for history
4. **Stream Processing**: Process large files in chunks
5. **Weak References**: For disposable objects

---

## Conclusion

This architecture represents a production-ready, enterprise-grade implementation that combines:

✅ **SOLID Principles** - Maintainable, extensible code
✅ **Design Patterns** - Proven solutions to common problems
✅ **Optimized DSA** - O(1) operations where possible
✅ **Modern Libraries** - Best-in-class tools
✅ **Clean Architecture** - Separation of concerns

The result is a system that is:
- **Fast**: O(1) lookups, efficient algorithms
- **Reliable**: Strong validation, error handling
- **Maintainable**: Clear structure, SOLID principles
- **Extensible**: Plugin architecture, strategy patterns
- **Testable**: Dependency injection, pure functions

This represents a **significant improvement** over the basic markdown-based skill, providing a true production-ready workflow engine comparable to the original BMAD-METHOD implementation but with superior software engineering practices.
