/**
 * Simple workflow execution
 * No state machines, just step-by-step execution
 */

import { loadConfig, resolveVariables } from './config.js';
import { readMarkdown, writeMarkdown, fileExists } from './files.js';
import { renderTemplateFile } from './templates.js';

/**
 * Execute a workflow
 */
export async function executeWorkflow(workflowPath, config) {
  const workflow = await loadConfig(workflowPath);

  console.log(`Starting workflow: ${workflow.name}`);

  const state = {
    phase: workflow.phases?.[0]?.name || 'discovery',
    step: 0,
    completed: []
  };

  // Execute phases
  for (const phase of workflow.phases || []) {
    console.log(`\nPhase: ${phase.name}`);

    // Execute steps in phase
    for (const step of phase.steps || []) {
      console.log(`  - ${step}`);
      state.step++;
      state.completed.push(step);
    }
  }

  return state;
}

/**
 * Create document from template
 */
export async function createDocument(templatePath, outputPath, data) {
  // Check if document already exists
  if (await fileExists(outputPath)) {
    const existing = await readMarkdown(outputPath);
    console.log(`Document exists: ${outputPath}`);
    return existing;
  }

  // Create new document from template
  const content = await renderTemplateFile(templatePath, data);

  const frontmatter = {
    created: new Date().toISOString(),
    version: '1.0',
    status: 'draft',
    ...data
  };

  await writeMarkdown(outputPath, frontmatter, content);
  console.log(`Created: ${outputPath}`);

  return { data: frontmatter, content };
}

/**
 * Update document
 */
export async function updateDocument(path, updates) {
  const doc = await readMarkdown(path);

  // Update frontmatter
  doc.data = { ...doc.data, ...updates, modified: new Date().toISOString() };

  // Write back
  await writeMarkdown(path, doc.data, doc.content);
  console.log(`Updated: ${path}`);

  return doc;
}

/**
 * Simple state management (just read/write JSON)
 */
export async function saveState(path, state) {
  const { writeFile, mkdir } = await import('fs/promises');
  const { dirname } = await import('path');

  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, JSON.stringify(state, null, 2), 'utf8');
}

export async function loadState(path) {
  const { readFile } = await import('fs/promises');

  try {
    const content = await readFile(path, 'utf8');
    return JSON.parse(content);
  } catch {
    return null;
  }
}
