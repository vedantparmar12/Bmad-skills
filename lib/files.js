/**
 * Simple file operations
 * Using built-in fs/promises, no fancy libraries
 */

import { readFile, writeFile, mkdir, readdir, stat } from 'fs/promises';
import { join, dirname } from 'path';
import matter from 'gray-matter';

/**
 * Read file with frontmatter
 */
export async function readMarkdown(path) {
  const content = await readFile(path, 'utf8');
  return matter(content);
}

/**
 * Write file with frontmatter
 */
export async function writeMarkdown(path, frontmatter, content) {
  await mkdir(dirname(path), { recursive: true });
  const output = matter.stringify(content, frontmatter);
  await writeFile(path, output, 'utf8');
}

/**
 * Simple file search
 * Searches for files matching pattern (simple string includes)
 */
export async function findFiles(dir, pattern) {
  const results = [];

  async function search(currentDir) {
    try {
      const entries = await readdir(currentDir);

      for (const entry of entries) {
        const fullPath = join(currentDir, entry);
        const stats = await stat(fullPath);

        if (stats.isDirectory()) {
          // Skip node_modules, .git, etc.
          if (!entry.startsWith('.') && entry !== 'node_modules') {
            await search(fullPath);
          }
        } else if (stats.isFile()) {
          // Simple pattern matching (includes check)
          if (entry.includes(pattern) || fullPath.includes(pattern)) {
            results.push(fullPath);
          }
        }
      }
    } catch (error) {
      // Skip directories we can't read
    }
  }

  await search(dir);
  return results;
}

/**
 * Check if file exists
 */
export async function fileExists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

/**
 * Ensure directory exists
 */
export async function ensureDir(path) {
  await mkdir(path, { recursive: true });
}
