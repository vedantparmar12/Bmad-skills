/**
 * @file PatternMatcher.js
 * @description Optimized pattern matching using micromatch library instead of regex
 *
 * SOLID Principles:
 * - SRP: Single responsibility - pattern matching
 * - OCP: Open for extension through strategy pattern
 * - LSP: Implements IPatternMatcher interface
 * - DIP: Depends on abstraction (IPatternMatcher)
 *
 * Optimization:
 * - Uses micromatch for glob patterns (faster than regex for file patterns)
 * - Caches compiled patterns for reuse
 * - O(1) lookup for cached patterns
 *
 * DSA:
 * - HashMap for O(1) cache lookup
 * - LRU cache to prevent memory leaks
 */

import micromatch from 'micromatch';
import { IPatternMatcher } from '../core/interfaces.js';

/**
 * LRU Cache implementation
 * @class LRUCache
 * Time Complexity: O(1) for get/set
 * Space Complexity: O(n) where n is max size
 */
class LRUCache {
  constructor(maxSize = 100) {
    this.maxSize = maxSize;
    this.cache = new Map(); // HashMap for O(1) access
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
    // Remove if exists to update position
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }

    // Remove oldest if at capacity
    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }

    this.cache.set(key, value);
  }

  has(key) {
    return this.cache.has(key);
  }

  clear() {
    this.cache.clear();
  }
}

/**
 * Pattern matching strategies
 * Design Pattern: Strategy Pattern
 */
const STRATEGIES = {
  GLOB: 'glob',
  EXACT: 'exact',
  FUZZY: 'fuzzy',
  CONTAINS: 'contains'
};

/**
 * Optimized Pattern Matcher
 * Uses micromatch for glob patterns (faster and more powerful than regex)
 *
 * @class PatternMatcher
 * @implements {IPatternMatcher}
 */
export class PatternMatcher extends IPatternMatcher {
  /**
   * @param {Object} options - Configuration options
   * @param {number} options.cacheSize - Max cache size (default: 100)
   * @param {string} options.defaultStrategy - Default matching strategy
   */
  constructor(options = {}) {
    super();
    this.cache = new LRUCache(options.cacheSize || 100);
    this.defaultStrategy = options.defaultStrategy || STRATEGIES.GLOB;
    this.stats = {
      hits: 0,
      misses: 0,
      matches: 0,
      nonMatches: 0
    };
  }

  /**
   * Match pattern against input
   * @param {string} pattern - Pattern to match
   * @param {string|string[]} input - Input to match against
   * @param {Object} options - Match options
   * @returns {Object|null} Match result or null
   *
   * Time Complexity: O(1) for cached, O(n) for first match
   * Space Complexity: O(1)
   */
  match(pattern, input, options = {}) {
    const strategy = options.strategy || this.defaultStrategy;
    const cacheKey = `${strategy}:${pattern}:${input}`;

    // Check cache for O(1) lookup
    if (this.cache.has(cacheKey)) {
      this.stats.hits++;
      return this.cache.get(cacheKey);
    }

    this.stats.misses++;

    let result = null;

    switch (strategy) {
      case STRATEGIES.GLOB:
        result = this._matchGlob(pattern, input, options);
        break;
      case STRATEGIES.EXACT:
        result = this._matchExact(pattern, input);
        break;
      case STRATEGIES.FUZZY:
        result = this._matchFuzzy(pattern, input, options);
        break;
      case STRATEGIES.CONTAINS:
        result = this._matchContains(pattern, input, options);
        break;
      default:
        result = this._matchGlob(pattern, input, options);
    }

    // Cache result
    this.cache.set(cacheKey, result);

    if (result) {
      this.stats.matches++;
    } else {
      this.stats.nonMatches++;
    }

    return result;
  }

  /**
   * Test if pattern matches (returns boolean)
   * @param {string} pattern - Pattern to test
   * @param {string|string[]} input - Input to test against
   * @param {Object} options - Match options
   * @returns {boolean}
   */
  test(pattern, input, options = {}) {
    return this.match(pattern, input, options) !== null;
  }

  /**
   * Replace matched patterns
   * @param {string} pattern - Pattern to match
   * @param {string} input - Input string
   * @param {string|Function} replacement - Replacement
   * @param {Object} options - Replace options
   * @returns {string}
   */
  replace(pattern, input, replacement, options = {}) {
    const strategy = options.strategy || this.defaultStrategy;

    if (strategy === STRATEGIES.GLOB) {
      // For glob patterns, use micromatch to find matches
      const matches = micromatch([input], pattern, options);
      if (matches.length > 0) {
        return typeof replacement === 'function'
          ? replacement(input)
          : replacement;
      }
      return input;
    }

    // For other strategies, use standard string replace
    const regex = this._patternToRegex(pattern, strategy);
    return input.replace(regex, replacement);
  }

  /**
   * Glob pattern matching using micromatch
   * @private
   */
  _matchGlob(pattern, input, options) {
    const inputs = Array.isArray(input) ? input : [input];
    const matches = micromatch(inputs, pattern, {
      dot: true,
      matchBase: true,
      nocase: options.caseSensitive === false,
      ...options
    });

    if (matches.length === 0) return null;

    return {
      matched: true,
      matches: matches,
      pattern: pattern,
      strategy: STRATEGIES.GLOB
    };
  }

  /**
   * Exact string matching
   * @private
   */
  _matchExact(pattern, input) {
    const inputs = Array.isArray(input) ? input : [input];
    const matches = inputs.filter(item => item === pattern);

    if (matches.length === 0) return null;

    return {
      matched: true,
      matches: matches,
      pattern: pattern,
      strategy: STRATEGIES.EXACT
    };
  }

  /**
   * Fuzzy matching (simple implementation)
   * Uses Levenshtein-like distance algorithm
   * @private
   */
  _matchFuzzy(pattern, input, options = {}) {
    const threshold = options.threshold || 0.7;
    const inputs = Array.isArray(input) ? input : [input];

    const matches = inputs.filter(item => {
      const score = this._fuzzyScore(pattern.toLowerCase(), item.toLowerCase());
      return score >= threshold;
    });

    if (matches.length === 0) return null;

    return {
      matched: true,
      matches: matches,
      pattern: pattern,
      strategy: STRATEGIES.FUZZY
    };
  }

  /**
   * Contains matching
   * @private
   */
  _matchContains(pattern, input, options = {}) {
    const caseSensitive = options.caseSensitive !== false;
    const inputs = Array.isArray(input) ? input : [input];

    const matches = inputs.filter(item => {
      const itemStr = caseSensitive ? item : item.toLowerCase();
      const patternStr = caseSensitive ? pattern : pattern.toLowerCase();
      return itemStr.includes(patternStr);
    });

    if (matches.length === 0) return null;

    return {
      matched: true,
      matches: matches,
      pattern: pattern,
      strategy: STRATEGIES.CONTAINS
    };
  }

  /**
   * Calculate fuzzy match score
   * Simple similarity algorithm based on common characters
   * @private
   * Time Complexity: O(n*m) where n,m are string lengths
   */
  _fuzzyScore(pattern, input) {
    if (pattern === input) return 1.0;
    if (pattern.length === 0 || input.length === 0) return 0.0;

    let matches = 0;
    let patternIdx = 0;

    for (let i = 0; i < input.length && patternIdx < pattern.length; i++) {
      if (input[i] === pattern[patternIdx]) {
        matches++;
        patternIdx++;
      }
    }

    return matches / pattern.length;
  }

  /**
   * Convert pattern to regex
   * @private
   */
  _patternToRegex(pattern, strategy) {
    if (strategy === STRATEGIES.CONTAINS) {
      return new RegExp(this._escapeRegex(pattern), 'g');
    }
    return new RegExp(pattern, 'g');
  }

  /**
   * Escape regex special characters
   * @private
   */
  _escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /**
   * Get cache statistics
   * @returns {Object} Cache stats
   */
  getStats() {
    return {
      ...this.stats,
      cacheSize: this.cache.cache.size,
      hitRate: this.stats.hits / (this.stats.hits + this.stats.misses) || 0
    };
  }

  /**
   * Clear cache
   */
  clearCache() {
    this.cache.clear();
    this.stats = {
      hits: 0,
      misses: 0,
      matches: 0,
      nonMatches: 0
    };
  }
}

/**
 * Export strategies for external use
 */
export { STRATEGIES as PATTERN_STRATEGIES };

/**
 * Create default pattern matcher instance
 * Factory function for convenience
 */
export function createPatternMatcher(options = {}) {
  return new PatternMatcher(options);
}
