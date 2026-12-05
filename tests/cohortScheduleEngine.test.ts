import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OFFICIAL_WEEKDAY_COHORTS,
  OFFICIAL_ORGANIZATION_OPTIONS,
  normalizePersianSearchText,
  getTehranWeekdayIndex,
  classifyCohortIdByFirstEntryDate,
  groupUsersByWeekdayCohort,
  searchCohortsByQuery,
  resolveUniqueCohortByQuery,
  buildExpectedLearningSummary,
  computeOrbitCohortHighlights,
  isModuleReviewedByCohort,
  resolveEffectiveModuleCompletion,
  getDefaultCohortSchedules,
  sanitizeModuleIds,
  inferCohortIdFromOrganization,
  matchCohortOrganizationsForUserInput,
  isVerifyRouteUrl,
  getCleanedUrlAfterVerify,
  getVerificationShareUrl
} from '../src/utils/cohortScheduleEngine';

test('normalizePersianSearchText unifies Persian/Arabic forms and ZWNJ', () => {
  assert.equal(normalizePersianSearchText('مؤسسه حرا'), normalizePersianSearchText('موسسه حرا'));
  assert.equal(normalizePersianSearchText('پنج‌شنبه'), normalizePersianSearchText('پنج شنبه'));
  assert.equal(normalizePersianSearchText('كلاس عسلويه'), normalizePersianSearchText('کلاس عسلویه'));
});

test('getTehranWeekdayIndex classifies UTC timestamps accurately in Asia/Tehran timezone', () => {
  // 2026-11-22 is Sunday. At 21:00 UTC, Tehran (+03:30) is Monday 00:30!
  assert.equal(getTehranWeekdayIndex('2026-11-22T21:00:00Z'), 1);
  assert.equal(classifyCohortIdByFirstEntryDate('2026-11-22T21:00:00Z'), 'cohort_mon_hera');

  // Sunday midday Tehran -> طرح دماوند تیم عسلویه
  assert.equal(classifyCohortIdByFirstEntryDate('2026-11-22T10:00:00Z'), 'cohort_sun_damavand_asaluyeh');
  // Wednesday midday Tehran -> طرح دماوند تهران
  assert.equal(classifyCohortIdByFirstEntryDate('2026-11-25T10:00:00Z'), 'cohort_wed_damavand_tehran');
  // Thursday midday Tehran -> هلدینگ پایا سامان (موسسه دماوند)
  assert.equal(classifyCohortIdByFirstEntryDate('2026-11-26T10:00:00Z'), 'cohort_thu_paya_damavand');
  // Tuesday -> unmatched (null)
  assert.equal(classifyCohortIdByFirstEntryDate('2026-11-24T10:00:00Z'), null);
});

test('groupUsersByWeekdayCohort splits users by first entry weekday and respects manual overrides', () => {
  const sampleUsers = [
    { id: 'u1', email: 'a@x.com', fullName: 'کاربر دوشنبه', createdAt: '2026-11-23T08:00:00Z' },
    { id: 'u2', email: 'b@x.com', fullName: 'کاربر چهارشنبه', createdAt: '2026-11-25T08:00:00Z' },
    { id: 'u3', email: 'c@x.com', fullName: 'کاربر پنجشنبه', createdAt: '2026-11-26T08:00:00Z' },
    { id: 'u4', email: 'd@x.com', fullName: 'کاربر یکشنبه', createdAt: '2026-11-22T08:00:00Z' },
    { id: 'u5', email: 'e@x.com', fullName: 'کاربر سه‌شنبه', createdAt: '2026-11-24T08:00:00Z' },
    {
      id: 'u6',
      email: 'f@x.com',
      fullName: 'کاربر انتقال دستی',
      createdAt: '2026-11-24T08:00:00Z',
      weekdayCohortId: 'cohort_mon_hera',
      weekdayCohortManual: true
    }
  ];

  const grouped = groupUsersByWeekdayCohort(sampleUsers);
  assert.equal(grouped.byCohort.cohort_mon_hera.length, 2);
  assert.equal(grouped.byCohort.cohort_wed_damavand_tehran.length, 1);
  assert.equal(grouped.byCohort.cohort_thu_paya_damavand.length, 1);
  assert.equal(grouped.byCohort.cohort_sun_damavand_asaluyeh.length, 1);
  assert.equal(grouped.unmatched.length, 1);
  assert.equal(grouped.unmatched[0].id, 'u5');
});

test('searchCohortsByQuery matches partial Persian org/project names cleanly', () => {
  const cohorts = getDefaultCohortSchedules();

  const hera = searchCohortsByQuery(cohorts, 'حرا');
  assert.equal(hera.length, 1);
  assert.equal(hera[0].id, 'cohort_mon_hera');

  const asaluyeh = searchCohortsByQuery(cohorts, 'عسلویه');
  assert.equal(asaluyeh.length, 1);
  assert.equal(asaluyeh[0].id, 'cohort_sun_damavand_asaluyeh');

  const paya = searchCohortsByQuery(cohorts, 'پایا');
  assert.equal(paya.length, 1);
  assert.equal(paya[0].id, 'cohort_thu_paya_damavand');

  const tehran = searchCohortsByQuery(cohorts, 'تهران');
  assert.equal(tehran.length, 1);
  assert.equal(tehran[0].id, 'cohort_wed_damavand_tehran');

  const damavand = searchCohortsByQuery(cohorts, 'دماوند');
  assert.equal(damavand.length, 2);

  const daneshmand = searchCohortsByQuery(cohorts, 'دانشمند');
  assert.equal(daneshmand.length, 1);
  assert.equal(daneshmand[0].id, 'cohort_thu_paya_damavand');

  assert.equal(OFFICIAL_WEEKDAY_COHORTS.length, 4);
});

test('resolveUniqueCohortByQuery blocks single-letter, ambiguous, and weekday enumeration without leaking other cohorts', () => {
  const cohorts = getDefaultCohortSchedules();

  // Single-letter or 2-letter fishing must NEVER leak any class
  assert.deepEqual(resolveUniqueCohortByQuery(cohorts, 'م'), { status: 'too_short', cohort: null });
  assert.deepEqual(resolveUniqueCohortByQuery(cohorts, 'حر'), { status: 'too_short', cohort: null });

  // Broad/shared terms must return ambiguous with cohort: null (zero leakage of other organizations)
  assert.deepEqual(resolveUniqueCohortByQuery(cohorts, 'موسسه'), { status: 'ambiguous', cohort: null });
  assert.deepEqual(resolveUniqueCohortByQuery(cohorts, 'دماوند'), { status: 'ambiguous', cohort: null });
  assert.deepEqual(resolveUniqueCohortByQuery(cohorts, 'طرح دماوند'), { status: 'ambiguous', cohort: null });

  // Weekday-only guesses must NOT enumerate corporate clients
  assert.deepEqual(resolveUniqueCohortByQuery(cohorts, 'دوشنبه'), { status: 'not_found', cohort: null });
  assert.deepEqual(resolveUniqueCohortByQuery(cohorts, 'یکشنبه'), { status: 'not_found', cohort: null });
  assert.deepEqual(resolveUniqueCohortByQuery(cohorts, 'پنجشنبه'), { status: 'not_found', cohort: null });

  // Uniquely identifying queries return ONLY that single matched cohort
  const hera = resolveUniqueCohortByQuery(cohorts, 'حرا');
  assert.equal(hera.status, 'matched');
  assert.equal(hera.cohort?.id, 'cohort_mon_hera');

  const tehran = resolveUniqueCohortByQuery(cohorts, 'طرح دماوند تهران');
  assert.equal(tehran.status, 'matched');
  assert.equal(tehran.cohort?.id, 'cohort_wed_damavand_tehran');

  const payaSanat = resolveUniqueCohortByQuery(cohorts, 'پایا صنعت');
  assert.equal(payaSanat.status, 'matched');
  assert.equal(payaSanat.cohort?.id, 'cohort_thu_paya_damavand');

  const daneshmandInst = resolveUniqueCohortByQuery(cohorts, 'موسسه دانشمند');
  assert.equal(daneshmandInst.status, 'matched');
  assert.equal(daneshmandInst.cohort?.id, 'cohort_thu_paya_damavand');

  const asaluyeh = resolveUniqueCohortByQuery(cohorts, 'عسلویه');
  assert.equal(asaluyeh.status, 'matched');
  assert.equal(asaluyeh.cohort?.id, 'cohort_sun_damavand_asaluyeh');

  // Unknown org
  assert.deepEqual(resolveUniqueCohortByQuery(cohorts, 'شرکت ناموجود'), { status: 'not_found', cohort: null });
});

test('buildExpectedLearningSummary aggregates outcomes strictly from valid admin module selections', () => {
  const sanitized = sanitizeModuleIds(['s2_markdown_mermaid', 'invalid_id', 's1_ws_intro', 's1_ws_intro', 's5_database_crud']);
  // Ordered canonically
  assert.deepEqual(sanitized, ['s1_ws_intro', 's2_markdown_mermaid', 's5_database_crud']);

  const summary = buildExpectedLearningSummary(
    ['s1_ws_intro', 's1_drive_archive', 'prompting'],
    ['s5_database_crud']
  );

  assert.equal(summary.totalReviewedModules, 3);
  assert.equal(summary.sessionGroups.length, 2);
  assert.equal(summary.sessionGroups[0].sessionId, 's1');
  assert.equal(summary.sessionGroups[1].sessionId, 's2');
  assert.equal(summary.nextModules.length, 1);
  assert.equal(summary.nextModules[0].id, 's5_database_crud');
  assert.ok(summary.totalExpectedOutcomes >= 6);
});

test('computeOrbitCohortHighlights identifies class day in Asia/Tehran and highlights admin-selected current sessions', () => {
  const wedCohort = getDefaultCohortSchedules().find((c) => c.id === 'cohort_wed_damavand_tehran')!;
  const cohortWithSchedule = {
    ...wedCohort,
    reviewedModules: ['s1_ws_intro', 's1_office_evm', 's1_drive_archive', 's1_sheets_forms', 's1_calendar_docs', 's1_apps_script', 's1_colab_ml'],
    nextModules: ['notebooklm', 'skills_lab'],
    instructorNote: 'لطفاً فایل قرارداد نمونه را همراه داشته باشید.'
  };

  // Wednesday in Asia/Tehran (2026-11-25T10:00:00Z -> Wed 13:30 Tehran)
  const onClassDay = computeOrbitCohortHighlights(cohortWithSchedule, '2026-11-25T10:00:00Z')!;
  assert.equal(onClassDay.isClassDayToday, true);
  assert.equal(onClassDay.nodeBadgeFa, 'جلسه امروز');
  assert.equal(onClassDay.primaryCurrentSessionId, 's_nlm');
  assert.deepEqual(onClassDay.currentSessionIds, ['s_nlm', 's3']);
  assert.equal(onClassDay.bySession.s1.isFullyReviewedByAdmin, true);
  assert.equal(onClassDay.bySession.s_nlm.isCurrentClassSession, true);
  assert.equal(onClassDay.bySession.s3.isCurrentClassSession, true);
  assert.equal(onClassDay.bySession.s2.isCurrentClassSession, false);
  assert.ok(onClassDay.bannerTitleFa.includes('امروز روز کلاس شماست'));

  // Thursday in Asia/Tehran -> NOT Wednesday class day
  const onOtherDay = computeOrbitCohortHighlights(cohortWithSchedule, '2026-11-26T10:00:00Z')!;
  assert.equal(onOtherDay.isClassDayToday, false);
  assert.equal(onOtherDay.nodeBadgeFa, 'جلسه هفته جاری');
  assert.equal(onOtherDay.primaryCurrentSessionId, 's_nlm');
  assert.ok(onOtherDay.bannerTitleFa.includes('چهارشنبه‌ها'));

  // Standalone Database & CRUD branch sits cleanly before Session 6 (s5)
  const dbAssigned = computeOrbitCohortHighlights(
    { ...wedCohort, reviewedModules: [], nextModules: ['s5_database_crud'] },
    '2026-11-25T10:00:00Z'
  )!;
  assert.equal(dbAssigned.primaryCurrentSessionId, 's_db');
  assert.deepEqual(dbAssigned.currentSessionIds, ['s_db']);
  assert.equal(dbAssigned.bySession.s_db.isCurrentClassSession, true);
  assert.equal(dbAssigned.bySession.s5.isCurrentClassSession, false);

  // Fallback when admin marked reviewed modules only (all s1 completed -> points to s_dcc Session 2)
  const reviewedOnly = computeOrbitCohortHighlights(
    {
      ...wedCohort,
      reviewedModules: ['s1_ws_intro', 's1_office_evm', 's1_drive_archive', 's1_sheets_forms', 's1_calendar_docs', 's1_apps_script', 's1_colab_ml'],
      nextModules: []
    },
    '2026-11-25T10:00:00Z'
  )!;
  assert.equal(reviewedOnly.primaryCurrentSessionId, 's_dcc');
  assert.deepEqual(reviewedOnly.currentSessionIds, []);

  // Null safety
  assert.equal(computeOrbitCohortHighlights(null), null);
});

test('resolveEffectiveModuleCompletion marks admin-reviewed cohort modules as done and non-uncheckable for students', () => {
  const cohort = {
    ...getDefaultCohortSchedules()[0],
    reviewedModules: ['s1_ws_intro', 's2_markdown_mermaid'],
    nextModules: ['s2_git_dcc']
  };

  assert.equal(isModuleReviewedByCohort('s1_ws_intro', cohort), true);
  assert.equal(isModuleReviewedByCohort('s2_git_dcc', cohort), false);
  assert.equal(isModuleReviewedByCohort('nonexistent_mod', cohort), false);

  // Student viewing an admin-reviewed module: done=true, locked=true, canUserToggle=false
  const studentReviewed = resolveEffectiveModuleCompletion({
    moduleId: 's1_ws_intro',
    sessionId: 's1',
    localCompletedModules: {},
    localCompletedSessions: {},
    cohort,
    isAdmin: false
  });
  assert.equal(studentReviewed.isCompleted, true);
  assert.equal(studentReviewed.isReviewedByCohort, true);
  assert.equal(studentReviewed.isLockedByAdminCohort, true);
  assert.equal(studentReviewed.canUserToggle, false);

  // Student viewing a non-reviewed module: done=false, locked=false, canUserToggle=true
  const studentUnreviewed = resolveEffectiveModuleCompletion({
    moduleId: 's2_git_dcc',
    sessionId: 's_dcc',
    localCompletedModules: {},
    localCompletedSessions: {},
    cohort,
    isAdmin: false
  });
  assert.equal(studentUnreviewed.isCompleted, false);
  assert.equal(studentUnreviewed.isLockedByAdminCohort, false);
  assert.equal(studentUnreviewed.canUserToggle, true);

  // Admin retains toggle ability even on cohort-reviewed modules
  const adminReviewed = resolveEffectiveModuleCompletion({
    moduleId: 's1_ws_intro',
    sessionId: 's1',
    localCompletedModules: {},
    localCompletedSessions: {},
    cohort,
    isAdmin: true
  });
  assert.equal(adminReviewed.isCompleted, true);
  assert.equal(adminReviewed.isLockedByAdminCohort, false);
  assert.equal(adminReviewed.canUserToggle, true);
});

test('OFFICIAL_ORGANIZATION_OPTIONS and inferCohortIdFromOrganization classify confirmed organizations cleanly', () => {
  assert.equal(OFFICIAL_ORGANIZATION_OPTIONS.length, 4);
  const thuOption = OFFICIAL_ORGANIZATION_OPTIONS.find(
    (o) => o.cohortId === 'cohort_thu_paya_damavand'
  );
  assert.ok(thuOption);
  assert.ok(thuOption.titleFa.includes('پایا صنعت'));
  assert.ok(thuOption.titleFa.includes('دانشمند'));
  assert.equal(thuOption.recommendedTrack, 'PAYA_SAMAN_PARS');

  assert.equal(
    inferCohortIdFromOrganization('هلدینگ پایا صنعت — موسسه دانشمند'),
    'cohort_thu_paya_damavand'
  );
  assert.equal(inferCohortIdFromOrganization('موسسه دانشمند'), 'cohort_thu_paya_damavand');
  assert.equal(inferCohortIdFromOrganization('دانشمند'), 'cohort_thu_paya_damavand');
  assert.equal(inferCohortIdFromOrganization('پایا'), 'cohort_thu_paya_damavand');
  assert.equal(inferCohortIdFromOrganization('سامان'), 'cohort_thu_paya_damavand');
  // Reverse superset: cohort keyword contained inside longer user company name
  assert.equal(
    inferCohortIdFromOrganization('شرکت توسعه فناوری و هوش مصنوعی دانشمند ایرانیان'),
    'cohort_thu_paya_damavand'
  );
  assert.equal(
    inferCohortIdFromOrganization('شرکت عمرانی و تونل‌سازی حرا البرز'),
    'cohort_mon_hera'
  );
  assert.equal(
    inferCohortIdFromOrganization('طرح دماوند', 'دفتر مرکزی تهران'),
    'cohort_wed_damavand_tehran'
  );
  assert.equal(
    inferCohortIdFromOrganization('طرح دماوند', 'کارگاه عسلویه'),
    'cohort_sun_damavand_asaluyeh'
  );
  // Word boundary & ambiguity guards
  assert.equal(inferCohortIdFromOrganization('دماوند'), null);
  assert.equal(inferCohortIdFromOrganization('سامانه مالی پارس'), null);
  assert.equal(inferCohortIdFromOrganization('پایانه مسافربری شرق'), null);
  assert.equal(inferCohortIdFromOrganization('هلدینگ'), null);
  assert.equal(inferCohortIdFromOrganization('موسسه'), null);
  assert.equal(inferCohortIdFromOrganization('موسسه حرا'), 'cohort_mon_hera');
  assert.equal(inferCohortIdFromOrganization('طرح دماوند — تیم عسلویه'), 'cohort_sun_damavand_asaluyeh');
  assert.equal(inferCohortIdFromOrganization('طرح دماوند — تهران'), 'cohort_wed_damavand_tehran');
  assert.equal(inferCohortIdFromOrganization('شرکت نمونه مستقل'), null);
});

test('matchCohortOrganizationsForUserInput blocks generic stopwords while loading exact distinctive org matches', () => {
  const cohorts = getDefaultCohortSchedules();

  // Generic words must NEVER dump all holdings/institutes
  assert.deepEqual(matchCohortOrganizationsForUserInput(cohorts, 'هلدینگ'), {
    status: 'generic',
    matches: []
  });
  assert.deepEqual(matchCohortOrganizationsForUserInput(cohorts, 'موسسه'), {
    status: 'generic',
    matches: []
  });
  assert.deepEqual(matchCohortOrganizationsForUserInput(cohorts, 'شرکت'), {
    status: 'generic',
    matches: []
  });
  assert.deepEqual(matchCohortOrganizationsForUserInput(cohorts, 'تهران'), {
    status: 'generic',
    matches: []
  });

  // Distinctive keywords load ONLY matching cohorts
  const daneshmand = matchCohortOrganizationsForUserInput(cohorts, 'دانشمند');
  assert.equal(daneshmand.status, 'matched');
  assert.equal(daneshmand.matches.length, 1);
  assert.equal(daneshmand.matches[0].id, 'cohort_thu_paya_damavand');

  const paya = matchCohortOrganizationsForUserInput(cohorts, 'پایا');
  assert.equal(paya.status, 'matched');
  assert.equal(paya.matches.length, 1);
  assert.equal(paya.matches[0].id, 'cohort_thu_paya_damavand');

  const saman = matchCohortOrganizationsForUserInput(cohorts, 'سامان');
  assert.equal(saman.status, 'matched');
  assert.equal(saman.matches.length, 1);
  assert.equal(saman.matches[0].id, 'cohort_thu_paya_damavand');

  // Typing "دماوند" loads ONLY Damavand classes (never Paya or Hera)
  const damavand = matchCohortOrganizationsForUserInput(cohorts, 'دماوند');
  assert.equal(damavand.status, 'matched');
  assert.equal(damavand.matches.length, 2);
  assert.ok(damavand.matches.every((m) => m.id.includes('damavand') && !m.id.includes('paya')));

  // Adding تهران narrows Damavand down to strictly Tehran
  const damavandTehran = matchCohortOrganizationsForUserInput(cohorts, 'دماوند تهران');
  assert.equal(damavandTehran.status, 'matched');
  assert.equal(damavandTehran.matches.length, 1);
  assert.equal(damavandTehran.matches[0].id, 'cohort_wed_damavand_tehran');

  // Unknown company cleanly returns not_found with zero matches
  assert.deepEqual(matchCohortOrganizationsForUserInput(cohorts, 'کاکوبان'), {
    status: 'not_found',
    matches: []
  });
});

test('verify URL routing helpers detect, clean, and generate shareable verification links', () => {
  assert.equal(isVerifyRouteUrl('/verify', ''), true);
  assert.equal(isVerifyRouteUrl('/verify-profile', ''), true);
  assert.equal(isVerifyRouteUrl('/', '?verify=1'), true);
  assert.equal(isVerifyRouteUrl('/', '?page=verify'), true);
  assert.equal(isVerifyRouteUrl('/', '?page=0'), false);

  assert.equal(getCleanedUrlAfterVerify('/verify', ''), '/');
  assert.equal(getCleanedUrlAfterVerify('/', '?verify=1&page=verify'), '/');
  assert.equal(getCleanedUrlAfterVerify('/', '?verify=1&foo=bar'), '/?foo=bar');
  assert.equal(getVerificationShareUrl('https://example.ir/'), 'https://example.ir/verify');
});


