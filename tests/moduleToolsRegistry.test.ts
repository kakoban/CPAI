import test from 'node:test';
import assert from 'node:assert/strict';
import { ORBIT_MODULES_CATALOG } from '../src/data/orbitCurriculumCatalog';
import {
  ENGINEERING_TOOL_IDS,
  findToolByUrl,
  getOrbitalToolGroups,
  getToolsForModule,
  GOOGLE_WORKSPACE_TOOL_IDS,
  MAJOR_AI_TOOL_IDS,
  MODULE_TOOLS_MAP
} from '../src/data/moduleToolsRegistry';

test('every catalog module and workbook resolves >= 3 logo tools cleanly', () => {
  assert.ok(ORBIT_MODULES_CATALOG.length >= 28);

  for (const mod of ORBIT_MODULES_CATALOG) {
    const byId = getToolsForModule(mod.id, mod.titleFa);
    const byNum = getToolsForModule(`ماژول ${mod.num}`, mod.titleFa);
    assert.ok(
      byId.length >= 3,
      `Expected >= 3 tools for module id ${mod.id}, got ${byId.length}`
    );
    assert.ok(
      byNum.length >= 3,
      `Expected >= 3 tools for module num ${mod.num}, got ${byNum.length}`
    );
    for (const tool of byNum) {
      assert.ok(MODULE_TOOLS_MAP[tool.id], `Unknown tool id ${tool.id}`);
      assert.ok(tool.nameFa.trim().length > 1);
      assert.ok(tool.url.startsWith('http') || tool.url.startsWith('#'));
    }
  }

  const workbookTools = getToolsForModule('workbook');
  assert.ok(workbookTools.length >= 4);
});

test('findToolByUrl resolves AI, Cloud, GitHub, and MCP portals cleanly', () => {
  assert.equal(findToolByUrl('https://claude.ai')?.id, 'claude');
  assert.equal(findToolByUrl('https://chatgpt.com')?.id, 'chatgpt');
  assert.equal(findToolByUrl('https://gemini.google.com')?.id, 'gemini');
  assert.equal(findToolByUrl('https://github.com')?.id, 'github');
  assert.equal(findToolByUrl('https://obsidian.md')?.id, 'obsidian');
  assert.equal(findToolByUrl('https://notebooklm.google.com')?.id, 'notebooklm');
  assert.equal(findToolByUrl('https://smithery.ai')?.id, 'mcp');
  assert.equal(findToolByUrl('https://mcp.so')?.id, 'mcp');
});

test('orbital dial curated groups expose all 8 core AI tools, 8 Google Workspace apps, and 8 engineering tools', () => {
  assert.equal(MAJOR_AI_TOOL_IDS.length, 8);
  assert.equal(GOOGLE_WORKSPACE_TOOL_IDS.length, 8);
  assert.equal(ENGINEERING_TOOL_IDS.length, 8);

  const groups = getOrbitalToolGroups('1-2', 'خودکارسازی اکسل و آفیس');
  assert.equal(groups.aiTools.length, 8);
  assert.equal(groups.workspaceTools.length, 8);
  assert.equal(groups.engineeringTools.length, 8);
  assert.ok(groups.moduleTools.length >= 3);

  const aiIds = new Set(groups.aiTools.map((t) => t.id));
  for (const id of ['chatgpt', 'claude', 'gemini', 'notebooklm', 'deepseek', 'perplexity']) {
    assert.ok(aiIds.has(id as never), `Missing core AI tool ${id}`);
  }

  const wsIds = new Set(groups.workspaceTools.map((t) => t.id));
  for (const id of ['drive', 'sheets', 'docs', 'forms', 'gmail', 'calendar', 'slides', 'apps_script']) {
    assert.ok(wsIds.has(id as never), `Missing Google Workspace tool ${id}`);
  }

  const colabModuleGroups = getOrbitalToolGroups('1-7', 'گوگل کولب');
  const colabModIds = new Set(colabModuleGroups.moduleTools.map((t) => t.id));
  assert.ok(colabModIds.has('colab'));
  assert.ok(colabModIds.has('sheets'));
});
