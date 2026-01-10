/**
 * BMad Design Skill - Integration Test
 *
 * This test validates the core functionality of the BMad Design Skill
 * by creating a complete design workflow for a sample project.
 */

import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { mkdir, rm } from 'fs/promises';
import {
  loadConfig,
  saveConfig,
  resolveVariables,
  mergeConfigs
} from '../lib/config.js';
import {
  renderTemplateFile,
  renderTemplate
} from '../lib/templates.js';
import {
  createDocument,
  updateDocument,
  saveState,
  loadState
} from '../lib/workflow.js';
import {
  fileExists,
  ensureDir,
  readMarkdown
} from '../lib/files.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..');
const testOutputDir = join(projectRoot, 'test-output');

// Test configuration
const testConfig = {
  project_name: 'E-Commerce Platform',
  author: 'Product Team',
  architect: 'Tech Lead',
  date: new Date().toISOString().split('T')[0],
  complexity_level: '2',
  sprint_duration: '2',
  team_size: '5',
  start_date: new Date().toISOString().split('T')[0],
  output_folder: testOutputDir
};

async function setup() {
  console.log('🧹 Cleaning up previous test outputs...');
  try {
    await rm(testOutputDir, { recursive: true, force: true });
  } catch (error) {
    // Directory might not exist, that's fine
  }

  await ensureDir(testOutputDir);
  console.log('✅ Test environment ready\n');
}

async function testConfigManagement() {
  console.log('📝 Test 1: Configuration Management');

  // Test saving and loading config
  const configPath = join(testOutputDir, 'config.yaml');
  await saveConfig(configPath, testConfig);
  console.log('  ✓ Config saved');

  const loadedConfig = await loadConfig(configPath);
  console.log('  ✓ Config loaded');

  // Test variable resolution
  const template = 'Project: {project_name}, Team: {team_size}';
  const resolved = resolveVariables(template, testConfig);
  const expected = 'Project: E-Commerce Platform, Team: 5';

  if (resolved === expected) {
    console.log('  ✓ Variable resolution works');
  } else {
    console.error(`  ✗ Variable resolution failed: ${resolved}`);
    throw new Error('Variable resolution test failed');
  }

  // Test config merging
  const override = { team_size: '10' };
  const merged = mergeConfigs(testConfig, override);
  if (merged.team_size === '10' && merged.project_name === 'E-Commerce Platform') {
    console.log('  ✓ Config merging works');
  } else {
    throw new Error('Config merging test failed');
  }

  console.log('✅ Configuration Management: PASSED\n');
}

async function testTemplateRendering() {
  console.log('📄 Test 2: Template Rendering');

  // Test simple template rendering
  const template = 'Hello {name}, your project is {project_name}!';
  const data = { name: 'World', project_name: testConfig.project_name };
  const rendered = renderTemplate(template, data);
  const expected = 'Hello World, your project is E-Commerce Platform!';

  if (rendered === expected) {
    console.log('  ✓ Simple template rendering works');
  } else {
    throw new Error('Template rendering test failed');
  }

  // Test template file rendering
  const prdPath = join(projectRoot, 'templates', 'prd-template.md');
  const prdContent = await renderTemplateFile(prdPath, testConfig);

  if (prdContent.includes('E-Commerce Platform')) {
    console.log('  ✓ Template file rendering works');
  } else {
    throw new Error('Template file rendering test failed');
  }

  console.log('✅ Template Rendering: PASSED\n');
}

async function testDocumentCreation() {
  console.log('📋 Test 3: Document Creation');

  await ensureDir(join(testOutputDir, 'planning-artifacts'));

  // Create PRD
  const prdTemplatePath = join(projectRoot, 'templates', 'prd-template.md');
  const prdOutputPath = join(testOutputDir, 'planning-artifacts', 'prd.md');

  const prdDoc = await createDocument(prdTemplatePath, prdOutputPath, testConfig);
  console.log('  ✓ PRD document created');

  if (await fileExists(prdOutputPath)) {
    console.log('  ✓ PRD file exists');
  } else {
    throw new Error('PRD file was not created');
  }

  // Read and verify frontmatter
  const prdMarkdown = await readMarkdown(prdOutputPath);
  if (prdMarkdown.data.status === 'draft') {
    console.log('  ✓ PRD frontmatter is correct');
  } else {
    throw new Error('PRD frontmatter is incorrect');
  }

  // Update document
  await updateDocument(prdOutputPath, { status: 'in-review' });
  const updatedPrd = await readMarkdown(prdOutputPath);
  if (updatedPrd.data.status === 'in-review') {
    console.log('  ✓ Document update works');
  } else {
    throw new Error('Document update test failed');
  }

  console.log('✅ Document Creation: PASSED\n');
}

async function testArchitectureDocument() {
  console.log('🏗️  Test 4: Architecture Document Creation');

  await ensureDir(join(testOutputDir, 'planning-artifacts', 'architecture'));

  const archTemplatePath = join(projectRoot, 'templates', 'architecture-template.md');
  const archOutputPath = join(testOutputDir, 'planning-artifacts', 'architecture', 'system-architecture.md');

  const archDoc = await createDocument(archTemplatePath, archOutputPath, testConfig);
  console.log('  ✓ Architecture document created');

  if (await fileExists(archOutputPath)) {
    console.log('  ✓ Architecture file exists');
  } else {
    throw new Error('Architecture file was not created');
  }

  console.log('✅ Architecture Document: PASSED\n');
}

async function testUXDocument() {
  console.log('🎨 Test 5: UX Design Document Creation');

  await ensureDir(join(testOutputDir, 'planning-artifacts', 'ux-design'));

  const uxTemplatePath = join(projectRoot, 'templates', 'ux-flows-template.md');
  const uxOutputPath = join(testOutputDir, 'planning-artifacts', 'ux-design', 'user-flows.md');

  const uxDoc = await createDocument(uxTemplatePath, uxOutputPath, testConfig);
  console.log('  ✓ UX design document created');

  if (await fileExists(uxOutputPath)) {
    console.log('  ✓ UX design file exists');
  } else {
    throw new Error('UX design file was not created');
  }

  console.log('✅ UX Design Document: PASSED\n');
}

async function testEpicsAndStories() {
  console.log('📊 Test 6: Epics and Stories Documents');

  await ensureDir(join(testOutputDir, 'planning-artifacts', 'epics-and-stories'));

  // Create Epics
  const epicsTemplatePath = join(projectRoot, 'templates', 'epics-template.md');
  const epicsOutputPath = join(testOutputDir, 'planning-artifacts', 'epics-and-stories', 'epics.md');

  await createDocument(epicsTemplatePath, epicsOutputPath, testConfig);
  console.log('  ✓ Epics document created');

  // Create Stories
  const storiesTemplatePath = join(projectRoot, 'templates', 'stories-template.md');
  const storiesOutputPath = join(testOutputDir, 'planning-artifacts', 'epics-and-stories', 'stories.md');

  await createDocument(storiesTemplatePath, storiesOutputPath, testConfig);
  console.log('  ✓ Stories document created');

  if (await fileExists(epicsOutputPath) && await fileExists(storiesOutputPath)) {
    console.log('  ✓ Both files exist');
  } else {
    throw new Error('Epics or Stories file was not created');
  }

  console.log('✅ Epics and Stories: PASSED\n');
}

async function testImplementationPlan() {
  console.log('📅 Test 7: Implementation Plan Creation');

  await ensureDir(join(testOutputDir, 'implementation-artifacts'));

  const implTemplatePath = join(projectRoot, 'templates', 'implementation-plan-template.md');
  const implOutputPath = join(testOutputDir, 'implementation-artifacts', 'implementation-plan.md');

  const implDoc = await createDocument(implTemplatePath, implOutputPath, testConfig);
  console.log('  ✓ Implementation plan created');

  if (await fileExists(implOutputPath)) {
    console.log('  ✓ Implementation plan file exists');
  } else {
    throw new Error('Implementation plan file was not created');
  }

  console.log('✅ Implementation Plan: PASSED\n');
}

async function testStateManagement() {
  console.log('💾 Test 8: State Management');

  const state = {
    workflow: 'design',
    version: '2.1.0',
    completed: new Date().toISOString(),
    project: testConfig.project_name,
    complexity_level: testConfig.complexity_level,
    status: 'ready_for_implementation',
    artifacts: [
      'prd.md',
      'user-flows.md',
      'system-architecture.md',
      'epics.md',
      'stories.md',
      'implementation-plan.md'
    ]
  };

  const statePath = join(testOutputDir, 'workflow-state.json');
  await saveState(statePath, state);
  console.log('  ✓ State saved');

  const loadedState = await loadState(statePath);
  if (loadedState && loadedState.workflow === 'design') {
    console.log('  ✓ State loaded correctly');
  } else {
    throw new Error('State loading test failed');
  }

  console.log('✅ State Management: PASSED\n');
}

async function testCompleteWorkflow() {
  console.log('🎯 Test 9: Complete Workflow Integration');

  // Verify all expected files exist
  const expectedFiles = [
    'planning-artifacts/prd.md',
    'planning-artifacts/architecture/system-architecture.md',
    'planning-artifacts/ux-design/user-flows.md',
    'planning-artifacts/epics-and-stories/epics.md',
    'planning-artifacts/epics-and-stories/stories.md',
    'implementation-artifacts/implementation-plan.md',
    'workflow-state.json'
  ];

  let allFilesExist = true;
  for (const file of expectedFiles) {
    const filePath = join(testOutputDir, file);
    if (!(await fileExists(filePath))) {
      console.error(`  ✗ Missing file: ${file}`);
      allFilesExist = false;
    } else {
      console.log(`  ✓ ${file}`);
    }
  }

  if (!allFilesExist) {
    throw new Error('Not all expected files were created');
  }

  console.log('✅ Complete Workflow: PASSED\n');
}

async function runAllTests() {
  console.log('🚀 Starting BMad Design Skill Integration Tests\n');
  console.log('='.repeat(60));
  console.log('\n');

  try {
    await setup();
    await testConfigManagement();
    await testTemplateRendering();
    await testDocumentCreation();
    await testArchitectureDocument();
    await testUXDocument();
    await testEpicsAndStories();
    await testImplementationPlan();
    await testStateManagement();
    await testCompleteWorkflow();

    console.log('='.repeat(60));
    console.log('\n🎉 All Tests PASSED!\n');
    console.log(`Test output saved to: ${testOutputDir}`);
    console.log('\nYou can review the generated documents to see the workflow in action.');
    console.log('\n✅ BMad Design Skill is working correctly!');

  } catch (error) {
    console.error('\n❌ TEST FAILED:', error.message);
    console.error('\nStack trace:', error.stack);
    process.exit(1);
  }
}

// Run tests
runAllTests();
