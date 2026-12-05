import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DisciplineId,
  EngineeringRoleId,
  IndustryTrackId
} from '../src/types/industryTrack';
import {
  DISCIPLINE_REGISTRY,
  getDisciplinePromptShowcase
} from '../src/data/disciplineExamplesRegistry';
import { ORBIT_MODULES_CATALOG } from '../src/data/orbitCurriculumCatalog';
import { getDatasetsForTrack } from '../src/data/engineering_sample_datasets';
import { getContractsForTrack } from '../src/data/engineering_sample_contracts';
import { getModuleExerciseDeck } from '../src/data/moduleExercises';
import {
  getWorkspaceAdaptation,
  resolveEffectiveDisciplineForTrack
} from '../src/utils/workspaceContextAdaptation';

const TRACKS: IndustryTrackId[] = [
  'CIVIL_INFRA',
  'ENERGY_PETRO',
  'GENERAL_EVERYDAY',
  'PAYA_SAMAN_PARS'
];

const ROLES: EngineeringRoleId[] = [
  'director',
  'lead_superintendent',
  'technical_engineer',
  'site_operator'
];

test('resolveEffectiveDisciplineForTrack coerces mismatched discipline to target track', () => {
  const civilFallback = resolveEffectiveDisciplineForTrack('CIVIL_INFRA', 'paya_portfolio_pmo');
  assert.equal(DISCIPLINE_REGISTRY[civilFallback].trackId, 'CIVIL_INFRA');

  const energyFallback = resolveEffectiveDisciplineForTrack('ENERGY_PETRO', 'civil_tbm_tunnel');
  assert.equal(DISCIPLINE_REGISTRY[energyFallback].trackId, 'ENERGY_PETRO');

  const everydayFallback = resolveEffectiveDisciplineForTrack('GENERAL_EVERYDAY', 'petro_process_safety');
  assert.equal(DISCIPLINE_REGISTRY[everydayFallback].trackId, 'GENERAL_EVERYDAY');

  const validSameTrack = resolveEffectiveDisciplineForTrack('PAYA_SAMAN_PARS', 'paya_kaveh_industrial_city');
  assert.equal(validSameTrack, 'paya_kaveh_industrial_city');
});

test('all 32 disciplines adapt cleanly across every role without missing prompts or formulas', () => {
  const allDisciplines = Object.keys(DISCIPLINE_REGISTRY) as DisciplineId[];
  assert.equal(allDisciplines.length, 32);

  for (const disciplineId of allDisciplines) {
    const trackId = DISCIPLINE_REGISTRY[disciplineId].trackId;
    const byRoleQuery = new Set<string>();

    for (const roleId of ROLES) {
      const ctx = getWorkspaceAdaptation(trackId, disciplineId, roleId);
      assert.equal(ctx.trackId, trackId);
      assert.equal(ctx.disciplineId, disciplineId);
      assert.equal(ctx.roleId, roleId);

      assert.ok(ctx.importRangeFormula.includes('IMPORTRANGE('));
      assert.ok(ctx.consolidatedQueryFormula.includes('=QUERY('));
      assert.ok(ctx.cleanCsvContent.split('\n').length >= 4);
      assert.ok(ctx.driveFolderGeneratorScript.includes('createFolder'));
      assert.ok(ctx.alertEmailCalendarScript.includes('GmailApp.sendEmail'));
      assert.ok(ctx.markdownCheatsheet.includes('#'));
      assert.ok(ctx.mermaidWorkflowSnippet.includes('flowchart LR'));
      assert.ok(ctx.readmeMd.includes(ctx.primaryStandardFa));
      assert.ok(ctx.staticDashboardHtml.includes('<!DOCTYPE html>'));
      assert.ok(ctx.masterOrchestrationPrompt.includes(ctx.cleanCsvFileName));

      byRoleQuery.add(ctx.consolidatedQueryFormula);

      const promptEntries = Object.entries(ctx.aiPrompts);
      assert.ok(promptEntries.length >= 16);
      for (const [key, promptText] of promptEntries) {
        assert.ok(
          promptText.trim().length >= 40,
          `Prompt ${key} too short for ${disciplineId}/${roleId}`
        );
      }
    }

    assert.ok(
      byRoleQuery.size >= 2,
      `Expected role-calibrated QUERY formulas for ${disciplineId}`
    );
  }
});

test('changing track, discipline, or role produces distinct Workspace outputs and isolated Everyday content', () => {
  const payaDirector = getWorkspaceAdaptation('PAYA_SAMAN_PARS', 'paya_portfolio_pmo', 'director');
  const energyOperator = getWorkspaceAdaptation('ENERGY_PETRO', 'petro_process_safety', 'site_operator');
  const everydayUser = getWorkspaceAdaptation('GENERAL_EVERYDAY', 'general_household_finance', 'site_operator');

  assert.notEqual(payaDirector.cleanCsvFileName, energyOperator.cleanCsvFileName);
  assert.notEqual(energyOperator.cleanCsvFileName, everydayUser.cleanCsvFileName);
  assert.notEqual(payaDirector.importRangeFormula, everydayUser.importRangeFormula);

  assert.equal(everydayUser.isEveryday, true);
  assert.ok(!everydayUser.cleanCsvContent.includes('Kaveh'));
  assert.ok(!everydayUser.readmeMd.includes('EPC+F'));
  assert.ok(!everydayUser.driveFolderGeneratorScript.includes('هلدینگ پایا'));
});

test('getDisciplinePromptShowcase differentiates roles for the same discipline', () => {
  const dirShowcase = getDisciplinePromptShowcase('civil_tbm_tunnel', 'director');
  const opShowcase = getDisciplinePromptShowcase('civil_tbm_tunnel', 'site_operator');
  assert.notEqual(dirShowcase.engineeredPromptFa, opShowcase.engineeredPromptFa);
});

test('datasets and contracts scope GENERAL_EVERYDAY to relatable household examples', () => {
  for (const track of TRACKS) {
    const datasets = getDatasetsForTrack(track);
    const contracts = getContractsForTrack(track);
    assert.ok(datasets.length >= 1, `Expected dataset for track ${track}`);
    assert.ok(contracts.length >= 1, `Expected contract for track ${track}`);
  }

  const everydayDatasets = getDatasetsForTrack('GENERAL_EVERYDAY');
  assert.ok(everydayDatasets.every((d) => d.trackIds?.includes('GENERAL_EVERYDAY')));

  const everydayContracts = getContractsForTrack('GENERAL_EVERYDAY');
  assert.ok(everydayContracts.every((c) => c.trackIds?.includes('GENERAL_EVERYDAY')));
});

test('Session 1 catalog has combined Microsoft + Google title, keeps Office EVM (1-2) Python-free before Workspace, and ends with Colab ML (1-7)', () => {
  const session1Modules = ORBIT_MODULES_CATALOG.filter((m) => m.sessionId === 's1');
  assert.equal(session1Modules.length, 7);
  assert.deepEqual(
    session1Modules.map((m) => [m.id, m.num]),
    [
      ['s1_ws_intro', '۱-۱'],
      ['s1_office_evm', '۱-۲'],
      ['s1_drive_archive', '۱-۳'],
      ['s1_sheets_forms', '۱-۴'],
      ['s1_calendar_docs', '۱-۵'],
      ['s1_apps_script', '۱-۶'],
      ['s1_colab_ml', '۱-۷']
    ]
  );
  assert.ok(session1Modules[0].sessionTitleFa.includes('مایکروسافت'));
  assert.ok(session1Modules[0].sessionTitleFa.includes('گوگل'));
  const officeEvm = session1Modules[1];
  assert.ok(!officeEvm.titleFa.includes('پایتون') && !officeEvm.subFa.includes('پایتون'));
  assert.ok(!officeEvm.titleEn.includes('Python'));
  const colabMod = session1Modules[6];
  assert.ok(colabMod.titleFa.includes('کولب') && colabMod.titleEn.includes('Scikit-Learn'));
});

test('Session 1 and Session 2 exercise decks replace legacy holding strings with active company, discipline and role context', () => {
  const everydayDeck = getModuleExerciseDeck('s1_drive_archive', {
    trackId: 'GENERAL_EVERYDAY',
    disciplineId: 'general_household_finance',
    roleId: 'site_operator'
  })!;
  assert.ok(!everydayDeck.exercises[0].scenarioFa.includes('شهر صنعتی کاوه'));
  assert.ok(!everydayDeck.exercises[0].scenarioFa.includes('۱۴ شرکت'));
  assert.ok(!everydayDeck.exercises[0].promptStarterFa.includes('هلدینگ'));

  const energyDeck = getModuleExerciseDeck('s2_git_dcc', {
    trackId: 'ENERGY_PETRO',
    disciplineId: 'petro_process_safety',
    roleId: 'director'
  })!;
  assert.ok(!energyDeck.exercises[0].scenarioFa.includes('EPC+F/BOT'));
  assert.ok(energyDeck.exercises[0].promptStarterFa.includes('HAZOP'));

  const officeDeck = getModuleExerciseDeck('s1_office_evm', {
    trackId: 'CIVIL_INFRA',
    disciplineId: 'civil_tbm_tunnel',
    roleId: 'lead_superintendent'
  })!;
  assert.equal(officeDeck.exercises.length, 2);
  assert.ok(officeDeck.exercises[0].promptStarterFa.includes('Option Explicit'));
});
