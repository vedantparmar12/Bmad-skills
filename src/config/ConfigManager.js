/**
 * @file ConfigManager.js
 * @description Configuration management with validation and variable resolution
 *
 * SOLID Principles:
 * - SRP: Manages configuration only
 * - OCP: Extensible through plugins
 * - LSP: Implements IConfigurable
 * - DIP: Depends on abstractions
 *
 * Design Patterns:
 * - Singleton: Single config instance
 * - Strategy: Different parsers for different formats
 * - Template Method: Variable resolution algorithm
 *
 * DSA:
 * - Directed Acyclic Graph (DAG) for dependency resolution
 * - HashMap for O(1) variable lookup
 * - Topological sort for circular dependency detection
 */

import yaml from 'js-yaml';
import { promises as fs } from 'fs';
import path from 'path';
import { z } from 'zod';
import { IConfigurable } from '../core/interfaces.js';

/**
 * Configuration Schema using Zod
 */
const ConfigSchema = z.object({
  project_name: z.string().optional(),
  user_name: z.string().optional(),
  communication_language: z.string().default('English'),
  document_output_language: z.string().default('English'),
  output_folder: z.string().default('.bmad-design'),
  planning_artifacts: z.string().optional(),
  implementation_artifacts: z.string().optional(),
  project_knowledge: z.string().default('docs'),
  user_skill_level: z.enum(['beginner', 'intermediate', 'expert']).default('intermediate'),
  complexity_level: z.number().min(0).max(4).default(2)
}).passthrough(); // Allow additional fields

/**
 * Variable Dependency Graph Node
 * Used for topological sort and cycle detection
 */
class DependencyNode {
  constructor(key) {
    this.key = key;
    this.value = null;
    this.resolved = false;
    this.dependencies = new Set(); // Adjacent nodes
  }

  addDependency(depKey) {
    this.dependencies.add(depKey);
  }
}

/**
 * Configuration Manager with validation and variable resolution
 *
 * @class ConfigManager
 * @implements {IConfigurable}
 */
export class ConfigManager extends IConfigurable {
  /**
   * @param {Object} options - Configuration options
   * @param {string} options.projectRoot - Project root directory
   * @param {string} options.configPath - Path to config file
   * @param {Object} options.defaults - Default configuration values
   */
  constructor(options = {}) {
    super();

    this.projectRoot = options.projectRoot || process.cwd();
    this.configPath = options.configPath;
    this.defaults = options.defaults || {};

    // Configuration storage (HashMap for O(1) access)
    this._config = new Map();

    // Variable dependency graph
    this._dependencyGraph = new Map();

    // Resolved variables cache
    this._resolvedCache = new Map();

    // System variables
    this._systemVariables = new Map([
      ['date', () => new Date().toISOString()],
      ['timestamp', () => Date.now()],
      ['cwd', () => process.cwd()],
      ['project-root', () => this.projectRoot]
    ]);

    // Custom resolvers
    this._customResolvers = new Map();
  }

  /**
   * Configure with data
   * @param {Object} config - Configuration object
   * @returns {Promise<void>}
   */
  async configure(config) {
    // Validate configuration
    const validation = this.validate(config);
    if (!validation.valid) {
      throw new Error(`Configuration validation failed: ${validation.errors.join(', ')}`);
    }

    // Merge with defaults
    const merged = { ...this.defaults, ...config };

    // Store in Map
    for (const [key, value] of Object.entries(merged)) {
      this._config.set(key, value);
    }

    // Build dependency graph
    this._buildDependencyGraph();

    // Resolve variables
    await this._resolveVariables();
  }

  /**
   * Validate configuration
   * @param {Object} config - Configuration to validate
   * @returns {Object} Validation result
   */
  validate(config) {
    try {
      ConfigSchema.parse(config);
      return { valid: true, errors: [] };
    } catch (error) {
      return {
        valid: false,
        errors: error.errors.map(err => `${err.path.join('.')}: ${err.message}`)
      };
    }
  }

  /**
   * Load configuration from file
   * @param {string} filePath - Path to config file
   * @returns {Promise<void>}
   */
  async load(filePath = null) {
    const configFile = filePath || this.configPath;

    if (!configFile) {
      throw new Error('Config path not specified');
    }

    try {
      const content = await fs.readFile(configFile, 'utf8');
      const ext = path.extname(configFile);

      let config;
      if (ext === '.yaml' || ext === '.yml') {
        config = yaml.load(content);
      } else if (ext === '.json') {
        config = JSON.parse(content);
      } else {
        throw new Error(`Unsupported config format: ${ext}`);
      }

      await this.configure(config);
    } catch (error) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
      // File doesn't exist, use defaults
      await this.configure(this.defaults);
    }
  }

  /**
   * Save configuration to file
   * @param {string} filePath - Path to save config
   * @returns {Promise<void>}
   */
  async save(filePath = null) {
    const configFile = filePath || this.configPath;

    if (!configFile) {
      throw new Error('Config path not specified');
    }

    const config = this.getAll();
    const ext = path.extname(configFile);

    let content;
    if (ext === '.yaml' || ext === '.yml') {
      content = yaml.dump(config);
    } else if (ext === '.json') {
      content = JSON.stringify(config, null, 2);
    } else {
      throw new Error(`Unsupported config format: ${ext}`);
    }

    await fs.mkdir(path.dirname(configFile), { recursive: true });
    await fs.writeFile(configFile, content, 'utf8');
  }

  /**
   * Get configuration value
   * @param {string} key - Configuration key
   * @param {*} defaultValue - Default value
   * @returns {*} Configuration value
   *
   * Time Complexity: O(1)
   */
  get(key, defaultValue = undefined) {
    // Check resolved cache first
    if (this._resolvedCache.has(key)) {
      return this._resolvedCache.get(key);
    }

    // Check config map
    if (this._config.has(key)) {
      return this._config.get(key);
    }

    // Check system variables
    if (this._systemVariables.has(key)) {
      const resolver = this._systemVariables.get(key);
      return resolver();
    }

    return defaultValue;
  }

  /**
   * Set configuration value
   * @param {string} key - Configuration key
   * @param {*} value - Configuration value
   *
   * Time Complexity: O(1)
   */
  set(key, value) {
    this._config.set(key, value);
    this._resolvedCache.delete(key); // Invalidate cache
  }

  /**
   * Check if key exists
   * @param {string} key - Configuration key
   * @returns {boolean}
   *
   * Time Complexity: O(1)
   */
  has(key) {
    return this._config.has(key) ||
           this._resolvedCache.has(key) ||
           this._systemVariables.has(key);
  }

  /**
   * Get all configuration
   * @returns {Object} All configuration
   */
  getAll() {
    const config = {};

    // Merge resolved values
    for (const [key, value] of this._resolvedCache.entries()) {
      config[key] = value;
    }

    // Merge config map
    for (const [key, value] of this._config.entries()) {
      if (!(key in config)) {
        config[key] = value;
      }
    }

    return config;
  }

  /**
   * Resolve variable with dependencies
   * @param {string} key - Variable key
   * @returns {*} Resolved value
   */
  resolve(key) {
    // Check cache
    if (this._resolvedCache.has(key)) {
      return this._resolvedCache.get(key);
    }

    const value = this.get(key);

    if (typeof value !== 'string') {
      return value;
    }

    // Resolve template variables {variable}
    const resolved = value.replace(/\{([^}]+)\}/g, (match, varName) => {
      // Check for infinite recursion
      if (varName === key) {
        throw new Error(`Circular dependency detected: ${key} -> ${varName}`);
      }

      const resolvedValue = this.resolve(varName);
      return resolvedValue !== undefined ? resolvedValue : match;
    });

    // Cache result
    this._resolvedCache.set(key, resolved);
    return resolved;
  }

  /**
   * Build dependency graph for variables
   * @private
   */
  _buildDependencyGraph() {
    this._dependencyGraph.clear();

    for (const [key, value] of this._config.entries()) {
      if (typeof value !== 'string') continue;

      const node = new DependencyNode(key);
      node.value = value;

      // Find dependencies
      const matches = value.matchAll(/\{([^}]+)\}/g);
      for (const match of matches) {
        const depKey = match[1];
        node.addDependency(depKey);
      }

      this._dependencyGraph.set(key, node);
    }
  }

  /**
   * Resolve all variables using topological sort
   * Detects circular dependencies
   * @private
   *
   * Time Complexity: O(V + E) where V is variables, E is dependencies
   */
  async _resolveVariables() {
    this._resolvedCache.clear();

    // Topological sort for dependency resolution
    const visited = new Set();
    const visiting = new Set();

    const visit = (key) => {
      if (visited.has(key)) return;
      if (visiting.has(key)) {
        throw new Error(`Circular dependency detected involving: ${key}`);
      }

      visiting.add(key);

      const node = this._dependencyGraph.get(key);
      if (node) {
        // Visit dependencies first (DFS)
        for (const depKey of node.dependencies) {
          visit(depKey);
        }
      }

      visiting.delete(key);
      visited.add(key);

      // Resolve this variable
      try {
        const resolved = this.resolve(key);
        this._resolvedCache.set(key, resolved);
      } catch (error) {
        // If resolution fails, keep original value
        console.warn(`Failed to resolve ${key}: ${error.message}`);
      }
    };

    // Visit all nodes
    for (const key of this._dependencyGraph.keys()) {
      visit(key);
    }
  }

  /**
   * Register custom variable resolver
   * @param {string} name - Resolver name
   * @param {Function} resolver - Resolver function
   */
  registerResolver(name, resolver) {
    this._customResolvers.set(name, resolver);
  }

  /**
   * Get project paths
   * @returns {Object} Project paths
   */
  getPaths() {
    return {
      projectRoot: this.projectRoot,
      outputFolder: this.resolve('output_folder'),
      planningArtifacts: this.resolve('planning_artifacts'),
      implementationArtifacts: this.resolve('implementation_artifacts'),
      projectKnowledge: this.resolve('project_knowledge')
    };
  }

  /**
   * Export configuration for templates
   * @returns {Object} Template-ready configuration
   */
  exportForTemplate() {
    const config = this.getAll();

    // Add computed values
    config.date = new Date().toISOString().split('T')[0];
    config.timestamp = new Date().toISOString();
    config['project-root'] = this.projectRoot;

    return config;
  }
}

/**
 * Factory function
 */
export function createConfigManager(options = {}) {
  return new ConfigManager(options);
}

/**
 * Singleton instance
 */
let instance = null;

export function getConfigManager(options = {}) {
  if (!instance) {
    instance = new ConfigManager(options);
  }
  return instance;
}
