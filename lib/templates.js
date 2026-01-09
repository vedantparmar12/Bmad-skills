/**
 * Simple template rendering
 * No complex engines, just string replacement
 */

import { readFile } from 'fs/promises';

/**
 * Load template from file
 */
export async function loadTemplate(path) {
  return await readFile(path, 'utf8');
}

/**
 * Render template with data
 * Simple {key} replacement
 */
export function renderTemplate(template, data) {
  let result = template;

  for (const [key, value] of Object.entries(data)) {
    // Replace all occurrences of {key}
    const regex = new RegExp(`\\{${key}\\}`, 'g');
    result = result.replace(regex, value !== undefined ? String(value) : '');
  }

  return result;
}

/**
 * Render template from file
 */
export async function renderTemplateFile(path, data) {
  const template = await loadTemplate(path);
  return renderTemplate(template, data);
}
