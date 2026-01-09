/**
 * Simple configuration management
 * No interfaces, no abstractions, just what we need
 */

import yaml from 'js-yaml';
import { readFile, writeFile, mkdir } from 'fs/promises';
import { dirname } from 'path';

/**
 * Load YAML config file
 */
export async function loadConfig(path) {
  try {
    const content = await readFile(path, 'utf8');
    return yaml.load(content);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return {}; // File doesn't exist, return empty config
    }
    throw error;
  }
}

/**
 * Save config to YAML file
 */
export async function saveConfig(path, config) {
  await mkdir(dirname(path), { recursive: true });
  const content = yaml.dump(config);
  await writeFile(path, content, 'utf8');
}

/**
 * Resolve variables in text
 * Simple string replacement: {variable} -> value
 */
export function resolveVariables(text, config) {
  if (typeof text !== 'string') return text;

  // Simple recursive resolution (max 10 levels to prevent infinite loops)
  let result = text;
  let maxDepth = 10;

  while (maxDepth-- > 0 && result.includes('{')) {
    const before = result;
    result = result.replace(/\{([^}]+)\}/g, (_, key) => {
      return config[key] !== undefined ? String(config[key]) : `{${key}}`;
    });

    // If nothing changed, we're done
    if (result === before) break;
  }

  return result;
}

/**
 * Get config value with default
 */
export function getConfig(config, key, defaultValue = undefined) {
  return config[key] !== undefined ? config[key] : defaultValue;
}

/**
 * Merge configs (simple Object.assign)
 */
export function mergeConfigs(...configs) {
  return Object.assign({}, ...configs);
}
