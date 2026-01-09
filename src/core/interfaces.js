/**
 * @file interfaces.js
 * @description Core interfaces and abstract classes following Interface Segregation Principle (ISP)
 *
 * SOLID Principles Applied:
 * - ISP: Small, focused interfaces
 * - DIP: Depend on abstractions, not concretions
 *
 * Design Patterns:
 * - Strategy Pattern: Different implementations of same interface
 * - Template Method: Abstract base classes with hooks
 */

/**
 * Base interface for all configurable components
 * ISP: Small interface focused only on configuration
 */
export class IConfigurable {
  /**
   * Configure the component
   * @param {Object} config - Configuration object
   * @returns {Promise<void>}
   */
  async configure(config) {
    throw new Error('configure() must be implemented');
  }

  /**
   * Validate configuration
   * @param {Object} config - Configuration to validate
   * @returns {boolean}
   */
  validate(config) {
    throw new Error('validate() must be implemented');
  }
}

/**
 * Interface for components that can execute
 * ISP: Focused on execution behavior
 */
export class IExecutable {
  /**
   * Execute the component
   * @param {Object} context - Execution context
   * @returns {Promise<Object>} Execution result
   */
  async execute(context) {
    throw new Error('execute() must be implemented');
  }

  /**
   * Check if component can execute in current context
   * @param {Object} context - Context to check
   * @returns {boolean}
   */
  canExecute(context) {
    throw new Error('canExecute() must be implemented');
  }
}

/**
 * Interface for state management
 * ISP: Focused only on state operations
 */
export class IStateful {
  /**
   * Get current state
   * @returns {Object} Current state
   */
  getState() {
    throw new Error('getState() must be implemented');
  }

  /**
   * Set state
   * @param {Object} state - New state
   * @returns {Promise<void>}
   */
  async setState(state) {
    throw new Error('setState() must be implemented');
  }

  /**
   * Save state to persistent storage
   * @returns {Promise<void>}
   */
  async saveState() {
    throw new Error('saveState() must be implemented');
  }

  /**
   * Load state from persistent storage
   * @returns {Promise<void>}
   */
  async loadState() {
    throw new Error('loadState() must be implemented');
  }
}

/**
 * Interface for pattern matching
 * ISP: Focused on pattern operations
 */
export class IPatternMatcher {
  /**
   * Match pattern against input
   * @param {string} pattern - Pattern to match
   * @param {string} input - Input to match against
   * @returns {Object|null} Match result or null
   */
  match(pattern, input) {
    throw new Error('match() must be implemented');
  }

  /**
   * Test if pattern matches
   * @param {string} pattern - Pattern to test
   * @param {string} input - Input to test against
   * @returns {boolean}
   */
  test(pattern, input) {
    throw new Error('test() must be implemented');
  }

  /**
   * Replace matched patterns
   * @param {string} pattern - Pattern to match
   * @param {string} input - Input string
   * @param {string|Function} replacement - Replacement
   * @returns {string}
   */
  replace(pattern, input, replacement) {
    throw new Error('replace() must be implemented');
  }
}

/**
 * Interface for template rendering
 * ISP: Focused on template operations
 */
export class ITemplateRenderer {
  /**
   * Render template with data
   * @param {string} template - Template string
   * @param {Object} data - Data to render
   * @returns {string} Rendered output
   */
  render(template, data) {
    throw new Error('render() must be implemented');
  }

  /**
   * Parse template
   * @param {string} template - Template to parse
   * @returns {Object} Parsed template
   */
  parse(template) {
    throw new Error('parse() must be implemented');
  }
}

/**
 * Interface for document operations
 * ISP: Focused on document manipulation
 */
export class IDocumentManager {
  /**
   * Create document
   * @param {string} path - Document path
   * @param {Object} content - Initial content
   * @returns {Promise<void>}
   */
  async create(path, content) {
    throw new Error('create() must be implemented');
  }

  /**
   * Read document
   * @param {string} path - Document path
   * @returns {Promise<Object>} Document content with metadata
   */
  async read(path) {
    throw new Error('read() must be implemented');
  }

  /**
   * Update document
   * @param {string} path - Document path
   * @param {Object} updates - Updates to apply
   * @returns {Promise<void>}
   */
  async update(path, updates) {
    throw new Error('update() must be implemented');
  }

  /**
   * Delete document
   * @param {string} path - Document path
   * @returns {Promise<void>}
   */
  async delete(path) {
    throw new Error('delete() must be implemented');
  }
}

/**
 * Interface for event emission
 * ISP: Focused on event operations
 * Design Pattern: Observer
 */
export class IEventEmitter {
  /**
   * Emit event
   * @param {string} event - Event name
   * @param {*} data - Event data
   */
  emit(event, data) {
    throw new Error('emit() must be implemented');
  }

  /**
   * Listen to event
   * @param {string} event - Event name
   * @param {Function} handler - Event handler
   * @returns {Function} Unsubscribe function
   */
  on(event, handler) {
    throw new Error('on() must be implemented');
  }

  /**
   * Listen to event once
   * @param {string} event - Event name
   * @param {Function} handler - Event handler
   * @returns {Function} Unsubscribe function
   */
  once(event, handler) {
    throw new Error('once() must be implemented');
  }

  /**
   * Remove event listener
   * @param {string} event - Event name
   * @param {Function} handler - Event handler
   */
  off(event, handler) {
    throw new Error('off() must be implemented');
  }
}

/**
 * Interface for validation
 * ISP: Focused on validation operations
 */
export class IValidator {
  /**
   * Validate data
   * @param {*} data - Data to validate
   * @returns {Object} Validation result { valid: boolean, errors: Array }
   */
  validate(data) {
    throw new Error('validate() must be implemented');
  }

  /**
   * Get validation schema
   * @returns {Object} Validation schema
   */
  getSchema() {
    throw new Error('getSchema() must be implemented');
  }
}

/**
 * Interface for caching
 * ISP: Focused on cache operations
 * Design Pattern: Cache Strategy
 */
export class ICacheStrategy {
  /**
   * Get value from cache
   * @param {string} key - Cache key
   * @returns {*} Cached value or undefined
   */
  get(key) {
    throw new Error('get() must be implemented');
  }

  /**
   * Set value in cache
   * @param {string} key - Cache key
   * @param {*} value - Value to cache
   * @param {number} ttl - Time to live in milliseconds
   */
  set(key, value, ttl) {
    throw new Error('set() must be implemented');
  }

  /**
   * Check if key exists in cache
   * @param {string} key - Cache key
   * @returns {boolean}
   */
  has(key) {
    throw new Error('has() must be implemented');
  }

  /**
   * Delete key from cache
   * @param {string} key - Cache key
   */
  delete(key) {
    throw new Error('delete() must be implemented');
  }

  /**
   * Clear entire cache
   */
  clear() {
    throw new Error('clear() must be implemented');
  }
}

/**
 * Factory interface
 * ISP: Focused on creation
 * Design Pattern: Factory Method
 */
export class IFactory {
  /**
   * Create instance
   * @param {string} type - Type to create
   * @param {Object} options - Creation options
   * @returns {Object} Created instance
   */
  create(type, options) {
    throw new Error('create() must be implemented');
  }

  /**
   * Register type
   * @param {string} type - Type name
   * @param {Function} creator - Creator function
   */
  register(type, creator) {
    throw new Error('register() must be implemented');
  }

  /**
   * Check if type is registered
   * @param {string} type - Type name
   * @returns {boolean}
   */
  has(type) {
    throw new Error('has() must be implemented');
  }
}
