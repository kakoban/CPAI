import test from 'node:test';
import assert from 'node:assert/strict';
import { ORBIT_MODULES_CATALOG } from '../src/data/orbitCurriculumCatalog';
import {
  findToolByUrl,
  getToolsForModule,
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
