/**
 * @file StateManager.js
 * @description State management system with immutability and persistence
 *
 * SOLID Principles:
 * - SRP: Manages workflow state only
 * - OCP: Extensible through plugins/middleware
 * - LSP: Implements IStateful interface
 * - ISP: Focused state management interface
 * - DIP: Depends on abstractions (IStateful, IEventEmitter)
 *
 * Design Patterns:
 * - Memento: State snapshots for undo/redo
 * - Observer: Event emission on state changes
 * - Command: State transitions as commands
 *
 * DSA:
 * - Stack for undo/redo (O(1) push/pop)
 * - HashMap for fast state lookup (O(1))
 * - Immutable state updates
 */

import { EventEmitter } from 'eventemitter3';
import { promises as fs } from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { IStateful } from '../core/interfaces.js';

/**
 * State history entry (Memento pattern)
 */
class StateSnapshot {
  constructor(state, timestamp = new Date(), metadata = {}) {
    this.state = Object.freeze({ ...state }); // Immutable
    this.timestamp = timestamp;
    this.metadata = metadata;
  }
}

/**
 * State Manager with history and persistence
 *
 * @class StateManager
 * @implements {IStateful}
 * @extends {EventEmitter}
 */
export class StateManager extends EventEmitter {
  /**
   * @param {Object} options - Configuration options
   * @param {number} options.maxHistory - Max history size (default: 50)
   * @param {boolean} options.autoSave - Auto-save on state change (default: true)
   * @param {string} options.statePath - Path to state file
   */
  constructor(options = {}) {
    super();

    // Options
    this.maxHistory = options.maxHistory || 50;
    this.autoSave = options.autoSave !== false;
    this.statePath = options.statePath;

    // Current state (HashMap for O(1) access)
    this._state = new Map();

    // History stacks for undo/redo (O(1) push/pop)
    this._undoStack = []; // Stack<StateSnapshot>
    this._redoStack = []; // Stack<StateSnapshot>

    // State metadata
    this._metadata = {
      version: '1.0.0',
      created: new Date(),
      modified: new Date(),
      stepsCompleted: [],
      currentStep: null,
      phase: null
    };

    // Dirty flag for efficient saving
    this._isDirty = false;

    // State validation rules
    this._validators = new Map();

    // Middleware for state transitions
    this._middleware = [];
  }

  /**
   * Get current state (immutable copy)
   * Time Complexity: O(n) where n is state size
   * @returns {Object} Current state
   */
  getState() {
    return Object.fromEntries(this._state);
  }

  /**
   * Get specific state value
   * Time Complexity: O(1)
   * @param {string} key - State key
   * @param {*} defaultValue - Default value if key doesn't exist
   * @returns {*} State value
   */
  get(key, defaultValue = undefined) {
    return this._state.has(key) ? this._state.get(key) : defaultValue;
  }

  /**
   * Set state value
   * Time Complexity: O(1)
   * @param {string} key - State key
   * @param {*} value - State value
   * @param {Object} options - Set options
   * @returns {Promise<void>}
   */
  async set(key, value, options = {}) {
    const oldValue = this._state.get(key);

    // Validate if validator exists
    if (this._validators.has(key)) {
      const validator = this._validators.get(key);
      const validation = validator(value);
      if (!validation.valid) {
        throw new Error(`Validation failed for ${key}: ${validation.errors.join(', ')}`);
      }
    }

    // Apply middleware
    let processedValue = value;
    for (const middleware of this._middleware) {
      processedValue = await middleware(key, processedValue, oldValue);
    }

    // Create snapshot before mutation (for undo)
    if (!options.skipHistory) {
      this._createSnapshot();
    }

    // Set new value
    this._state.set(key, processedValue);
    this._isDirty = true;
    this._metadata.modified = new Date();

    // Emit change event (Observer pattern)
    this.emit('stateChange', {
      key,
      oldValue,
      newValue: processedValue,
      timestamp: new Date()
    });

    // Auto-save if enabled
    if (this.autoSave && this.statePath && !options.skipSave) {
      await this.saveState();
    }
  }

  /**
   * Set multiple state values
   * Time Complexity: O(n) where n is number of keys
   * @param {Object} state - State object
   * @param {Object} options - Set options
   * @returns {Promise<void>}
   */
  async setState(state, options = {}) {
    // Create snapshot before batch mutation
    if (!options.skipHistory) {
      this._createSnapshot();
    }

    // Batch update
    const changes = [];
    for (const [key, value] of Object.entries(state)) {
      const oldValue = this._state.get(key);

      // Validate
      if (this._validators.has(key)) {
        const validator = this._validators.get(key);
        const validation = validator(value);
        if (!validation.valid) {
          throw new Error(`Validation failed for ${key}: ${validation.errors.join(', ')}`);
        }
      }

      // Apply middleware
      let processedValue = value;
      for (const middleware of this._middleware) {
        processedValue = await middleware(key, processedValue, oldValue);
      }

      this._state.set(key, processedValue);
      changes.push({ key, oldValue, newValue: processedValue });
    }

    this._isDirty = true;
    this._metadata.modified = new Date();

    // Emit batch change event
    this.emit('stateChange', {
      batch: true,
      changes,
      timestamp: new Date()
    });

    // Auto-save if enabled
    if (this.autoSave && this.statePath && !options.skipSave) {
      await this.saveState();
    }
  }

  /**
   * Delete state key
   * Time Complexity: O(1)
   * @param {string} key - Key to delete
   * @returns {boolean} True if key existed
   */
  delete(key) {
    this._createSnapshot();
    const existed = this._state.delete(key);
    if (existed) {
      this._isDirty = true;
      this._metadata.modified = new Date();
      this.emit('stateChange', { key, deleted: true, timestamp: new Date() });
    }
    return existed;
  }

  /**
   * Check if key exists
   * Time Complexity: O(1)
   * @param {string} key - Key to check
   * @returns {boolean}
   */
  has(key) {
    return this._state.has(key);
  }

  /**
   * Clear all state
   * Time Complexity: O(1)
   */
  clear() {
    this._createSnapshot();
    this._state.clear();
    this._isDirty = true;
    this._metadata.modified = new Date();
    this.emit('stateChange', { cleared: true, timestamp: new Date() });
  }

  /**
   * Save state to file
   * @returns {Promise<void>}
   */
  async saveState() {
    if (!this.statePath) {
      throw new Error('State path not configured');
    }

    const stateData = {
      ...this.getState(),
      _metadata: this._metadata
    };

    // Save as YAML frontmatter + content
    const content = matter.stringify('', stateData);

    await fs.mkdir(path.dirname(this.statePath), { recursive: true });
    await fs.writeFile(this.statePath, content, 'utf8');

    this._isDirty = false;
    this.emit('stateSaved', { path: this.statePath, timestamp: new Date() });
  }

  /**
   * Load state from file
   * @returns {Promise<void>}
   */
  async loadState() {
    if (!this.statePath) {
      throw new Error('State path not configured');
    }

    try {
      const content = await fs.readFile(this.statePath, 'utf8');
      const { data } = matter(content);

      // Extract metadata
      if (data._metadata) {
        this._metadata = data._metadata;
        delete data._metadata;
      }

      // Load state
      this._state = new Map(Object.entries(data));
      this._isDirty = false;

      this.emit('stateLoaded', { path: this.statePath, timestamp: new Date() });
    } catch (error) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
      // File doesn't exist yet, that's ok
    }
  }

  /**
   * Get metadata
   * @returns {Object} Metadata
   */
  getMetadata() {
    return { ...this._metadata };
  }

  /**
   * Update metadata
   * @param {Object} updates - Metadata updates
   */
  updateMetadata(updates) {
    this._metadata = { ...this._metadata, ...updates };
    this._isDirty = true;
  }

  /**
   * Create state snapshot (Memento pattern)
   * @private
   */
  _createSnapshot() {
    const snapshot = new StateSnapshot(
      this.getState(),
      new Date(),
      { ...this._metadata }
    );

    this._undoStack.push(snapshot);

    // Limit history size
    if (this._undoStack.length > this.maxHistory) {
      this._undoStack.shift(); // Remove oldest
    }

    // Clear redo stack on new action
    this._redoStack = [];
  }

  /**
   * Undo last state change
   * Time Complexity: O(1) - stack pop
   * @returns {boolean} True if undo was performed
   */
  undo() {
    if (this._undoStack.length === 0) {
      return false;
    }

    // Save current state to redo stack
    const currentSnapshot = new StateSnapshot(
      this.getState(),
      new Date(),
      { ...this._metadata }
    );
    this._redoStack.push(currentSnapshot);

    // Restore previous state
    const snapshot = this._undoStack.pop();
    this._state = new Map(Object.entries(snapshot.state));
    this._metadata = { ...snapshot.metadata };
    this._isDirty = true;

    this.emit('stateChange', { undo: true, timestamp: new Date() });
    return true;
  }

  /**
   * Redo last undone state change
   * Time Complexity: O(1) - stack pop
   * @returns {boolean} True if redo was performed
   */
  redo() {
    if (this._redoStack.length === 0) {
      return false;
    }

    // Save current state to undo stack
    const currentSnapshot = new StateSnapshot(
      this.getState(),
      new Date(),
      { ...this._metadata }
    );
    this._undoStack.push(currentSnapshot);

    // Restore next state
    const snapshot = this._redoStack.pop();
    this._state = new Map(Object.entries(snapshot.state));
    this._metadata = { ...snapshot.metadata };
    this._isDirty = true;

    this.emit('stateChange', { redo: true, timestamp: new Date() });
    return true;
  }

  /**
   * Register validator for state key
   * @param {string} key - State key
   * @param {Function} validator - Validator function
   */
  addValidator(key, validator) {
    this._validators.set(key, validator);
  }

  /**
   * Add middleware for state transitions
   * @param {Function} middleware - Middleware function
   */
  use(middleware) {
    this._middleware.push(middleware);
  }

  /**
   * Check if state has unsaved changes
   * @returns {boolean}
   */
  isDirty() {
    return this._isDirty;
  }

  /**
   * Get history size
   * @returns {Object} History sizes
   */
  getHistorySize() {
    return {
      undo: this._undoStack.length,
      redo: this._redoStack.length
    };
  }
}

/**
 * Factory function
 */
export function createStateManager(options = {}) {
  return new StateManager(options);
}
