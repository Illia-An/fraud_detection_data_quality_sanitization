/** English UI copy — source of truth for MessageKey. */
export const en = {
  // —— Shell / nav ——
  'nav.sanitization': 'Sanitization',
  'nav.planner': 'Planner',
  'nav.ttsPlanner': 'TTS Planner',
  'nav.documentation': 'Documentation',
  'nav.about': 'About PoC',
  'nav.collapse': 'Collapse navigation',
  'nav.expand': 'Expand navigation',
  'nav.menu': 'menu',
  'brand.mobileTitle': 'Survey Sanitization PoC',

  'header.sanitization.title': 'Survey Sanitization',
  'header.sanitization.subtitle':
    'Estimate KPI impact after removing suspicious survey answers',
  'header.planner.title': 'Planner',
  'header.planner.subtitle':
    'Build a store improvement plan on the cleansed Q10012 baseline',
  'header.ttsPlanner.title': 'TTS Planner',
  'header.ttsPlanner.subtitle':
    'Build a store plan on monthly TTS minutes. Lower is better.',
  'header.documentation.title': 'Documentation',
  'header.documentation.subtitle':
    'Pipeline tiers, research reports, and API references',

  'api.checking': 'API: checking…',
  'api.offline': 'API: offline',
  'api.status': 'API: {status}',

  'lang.switchToHe': 'עברית',
  'lang.switchToEn': 'English',
  'lang.aria': 'Language',

  'color.system': 'System',
  'color.light': 'Light',
  'color.dark': 'Dark',

  'common.collapseControls': 'Collapse controls',
  'common.expandControls': 'Expand controls',
  'common.yes': 'Yes',
  'common.no': 'No',
  'common.close': 'Close',
  'common.store': 'Store',
  'common.storeN': 'Store {id}',
  'common.latest': 'latest',
  'common.running': 'Running…',
  'common.runningDots': 'Running...',

  // —— Sanitization: sample ——
  'sample.title': 'Survey data',
  'sample.subheader': 'Source for the scenario run',
  'sample.dataSource': 'Data source',
  'sample.source.db': 'Database (Q10012)',
  'sample.source.small': 'Synthetic — small',
  'sample.source.medium': 'Synthetic — medium',
  'sample.source.stress': 'Synthetic — stress',
  'sample.period': 'Period',
  'sample.period.ytd2026': '2026 YTD',
  'sample.period.from2025': '2025 – Present',
  'sample.period.custom': 'Custom Range',
  'sample.periodSyntheticHint':
    'Period applies to Database source only. Synthetic presets ignore the window.',
  'sample.processWindow': 'Process window: {from} → {to}. Click Run Scenario to apply.',
  'sample.from': 'From',
  'sample.to': 'To',
  'sample.fromAria': 'Period from date',
  'sample.toAria': 'Period to date',
  'sample.toEmptyHint': 'Empty = through latest',
  'sample.reloadDb': 'Reload from DB',
  'sample.metaLine': '{preset} · {rows} rows · {stores} stores · {months} months',
  'sample.loadingHint': 'Loading source, or pick a synthetic preset.',
  'sample.jsonPreview': 'JSON preview ({count} rows)',
  'sample.loaded': 'Loaded {preset}: {rows} rows, {stores} stores',
  'sample.dbFailFallback': '{error}. Falling back to synthetic small.',
  'sample.dbFailDefault': 'Failed to load from database',
  'sample.sampleFailDefault': 'Failed to load sample data',

  // —— Sanitization: config ——
  'config.title': 'Pipeline configuration',
  'config.subheader': 'Four-tier thresholds (SPEC)',
  'config.tier1.title': 'Tier 1 — BlackList',
  'config.tier1.label': 'BlackList filter (keep לא)',
  'config.tier1.aria': 'Tier 1 BlackList filter',
  'config.tier2.title': 'Tier 2 — Frequency',
  'config.tier2.label': 'Frequency (entity×store×day)',
  'config.tier2.aria': 'Tier 2 frequency filter',
  'config.tier2.threshold': 'Freq threshold',
  'config.tier3.title': 'Tier 3 — Always top-box',
  'config.tier3.label': 'Always top-box (optional)',
  'config.tier3.aria': 'Tier 3 always top-box',
  'config.tier3.minN': 'Always-5 min n',
  'config.tier4.title': 'Tier 4 — store×month',
  'config.tier4.label': 'Store×month anomaly',
  'config.tier4.aria': 'Tier 4 store-month filter',
  'config.tier4.minVolume': 'Min volume',
  'config.tier4.zHigh': 'Z high',
  'config.tier4.fiveMin': 'Five % min',

  'sanitization.controlsTitle': 'Sanitization controls',
  'sanitization.controlsSub': 'Four-tier thresholds (SPEC) · manual levers',
  'sanitization.section.manualTiers': 'Manual tiers',
  'sanitization.packs.title': 'Choose a question',
  'sanitization.packs.sub':
    'One click applies pipeline tiers and shows the answer on the canvas.',
  'sanitization.packs.apply': 'Show result',
  'sanitization.packs.disabledTip': 'Load survey data first (database or synthetic preset).',
  'sanitization.packs.standard.title': 'What does our usual cleaning do?',
  'sanitization.packs.standard.blurb':
    'SPEC baseline: blacklist, frequency, and always top-box — store×month off.',
  'sanitization.packs.withStoreMonth.title':
    'What if we also flag store×month outliers?',
  'sanitization.packs.withStoreMonth.blurb':
    'Same as usual rules plus Tier 4 store×month anomaly detection.',
  'sanitization.packs.coreOnly.title': 'What if we only use blacklist + frequency?',
  'sanitization.packs.coreOnly.blurb':
    'Core fraud filters only — always top-box tier disabled.',
  'sanitization.answer.chip': 'Active scenario: {label}',
  'sanitization.answer.chipTip': 'Jump to scenario questions',
  'sanitization.answer.undo': 'Undo',
  'sanitization.answer.undoTip': 'Restore the previous canvas scenario',
  'sanitization.answer.standard': 'Usual cleaning',
  'sanitization.answer.withStoreMonth': 'With store×month',
  'sanitization.answer.coreOnly': 'Blacklist + frequency',
  'sanitization.answer.manual': 'Manual run',
  'sanitization.glance.aria': 'Sanitization run summary',

  // —— Sanitization: run / results ——
  'sanitization.run': 'Run Scenario',
  'sanitization.waitingData':
    'Waiting for survey data (database sample or synthetic preset).',
  'sanitization.runFailed': 'Pipeline execution failed',
  'sanitization.runningAlert': 'Running scenario…',
  'sanitization.tiers23Skipped':
    'Tiers 2–3 were not applied (VIEW / blacklist-only source). KPI is not full sanitization.',
  'sanitization.snapshotLoaded': 'Snapshot loaded at {loadedAt}.',
  'sanitization.snapshotStale':
    'Snapshot may be stale (loaded at {loadedAt}; freshness SLA {maxDays} days). KPI may not reflect current survey data.',
  'sanitization.stepsTitle': 'Pipeline steps funnel',
  'sanitization.stepsHint': 'Row counts, top-box %, and Δ vs previous stage',
  'sanitization.largestDelta': 'Largest Δ vs prev: {hint}',

  'kpi.baselineNetwork': 'Baseline 5%',
  'kpi.finalNetwork': 'Final 5%',
  'kpi.finalNetworkHint': 'Whole period · response-weighted',
  'kpi.deltaNetwork': 'Network delta',
  'kpi.baselineStore': 'Store {id} baseline 5%',
  'kpi.finalStore': 'Store {id} final 5%',
  'kpi.finalStoreHint': 'Store months · response-weighted',
  'kpi.deltaStore': 'Store {id} delta',
  'kpi.telemetry': 'Run telemetry',
  'kpi.time': 'Time',
  'kpi.ram': 'RAM',
  'kpi.rows': 'Rows',

  'chart.title': 'Store impact',
  'chart.titleNetwork': 'Network impact',
  'sanitization.inspect.open': 'Inspect store',
  'sanitization.inspect.title': 'Inspect store',
  'sanitization.inspect.titlePrefix': 'Inspect ·',
  'sanitization.inspect.titleStore': 'Inspect store {id}',
  'sanitization.inspect.sub':
    'Store chart, YoY / scale controls, and flagged store×months for this run.',
  'sanitization.inspect.storeSelect': 'Inspect store',
  'sanitization.inspect.glanceSub': 'Store {id} snapshot · whole period · response-weighted',
  'sanitization.inspect.glanceSubEmpty': 'Select a store to see Baseline / Final / delta',
  'sanitization.inspect.glanceFlagged': 'Flagged months',
  'sanitization.inspect.flaggedPanelSub': '{count} flagged · expand for table',
  'sanitization.inspect.flaggedChip': 'Flagged · {count}',
  'sanitization.inspect.entryHint': 'Store detail and flagged months open in Inspect.',
  'chart.scopeAria': 'Chart scope',
  'chart.scopeStore': 'Store',
  'chart.scopeNetwork': 'Network',
  'chart.scopeStoreAria': 'Store scope',
  'chart.scopeNetworkAria': 'Network scope',
  'chart.timeAria': 'Chart time mode',
  'chart.timeline': 'Timeline',
  'chart.yoy': 'YoY',
  'chart.timelineAria': 'Timeline mode',
  'chart.yoyAria': 'Year over year mode',
  'chart.yScaleAria': 'Y-axis scale',
  'chart.fit': 'Fit',
  'chart.full': '0–100%',
  'chart.fitAria': 'Fit to data',
  'chart.fullAria': '0 to 100 percent',
  'chart.networkChip': 'Network aggregated',
  'chart.networkChipTip': 'Equal-mean network aggregate (each store weight 1/n)',
  'chart.yoyChip': 'YoY overlay',
  'chart.yoyChipTip': 'Actual + Final per year on shared Jan–Dec axis',
  'chart.flagged': 'Flagged',
  'chart.flaggedAria': 'Toggle flagged store×months on chart',
  'chart.flaggedTip': 'Show Tier 4 flagged months for this store (bands + markers). Click again to hide.',
  'chart.flaggedDisabledTip': 'No flagged months for this store in the current run.',
  'chart.storeDisabledTip': 'Network aggregated — store selector disabled',
  'chart.legend.actual': 'Actual',
  'chart.legend.tier1': 'After Tier 1 (BlackList)',
  'chart.legend.tier2': 'After Tier 2 (Frequency)',
  'chart.legend.tier3': 'After Tier 3 (Always top-box)',
  'chart.legend.tier4': 'After Tier 4 (Store×month)',
  'chart.tip.actual': 'Raw top-box rate before any sanitization tiers.',
  'chart.tip.tier1': 'After BlackList removals (known bad respondents / entities).',
  'chart.tip.tier2': 'After Frequency caps (repeat / burst response patterns).',
  'chart.tip.tier3': 'After Always top-box removals (constant 5 / all-top-box pattern).',
  'chart.tip.tier4': 'After Store×month outlier removals (final sanitized series).',
  'chart.legendHint': 'Hover legend labels for short tips.',

  'flagged.title': 'Flagged store×months',
  'flagged.subheaderPanel': 'Click a row to focus the chart',
  'flagged.subheaderDefault':
    'Tier 4 store×month cells — click a row to focus the store chart',
  'flagged.empty': 'No flagged store×months for this run.',
  'flagged.filterEmpty': 'No rows match this view or store search.',
  'flagged.filter': 'View',
  'flagged.filter.all': 'All flagged',
  'flagged.filter.highZ': 'High Z',
  'flagged.filter.highVolume': 'High volume',
  'flagged.chip.highZ': 'High Z · {count}',
  'flagged.chip.highVolume': 'High volume · {count}',
  'flagged.searchStore': 'Search store',
  'flagged.col.store': 'Store',
  'flagged.col.year': 'Year',
  'flagged.col.mo': 'Mo',
  'flagged.col.vol': 'Vol',
  'flagged.col.volume': 'Volume',
  'flagged.col.five': '5%',
  'flagged.col.z': 'z',
  'flagged.col.flag': 'Flag',
  'flagged.col.flagged': 'Flagged',

  'steps.col.step': 'Step',
  'steps.col.rowsIn': 'Rows in',
  'steps.col.rowsOut': 'Rows out',
  'steps.col.excluded': 'Excluded',
  'steps.col.topBox': 'Top-box %',
  'steps.col.delta': 'Δ vs prev',
  'steps.actual': 'Actual (baseline)',
  'steps.tier1': 'Tier 1 — BlackList',
  'steps.tier2': 'Tier 2 — Frequency',
  'steps.tier3': 'Tier 3 — Always top-box',
  'steps.tier4': 'Tier 4 — Store×month',
  'steps.skippedSuffix': '(skipped)',

  // —— Planner ——
  'planner.needSanitization':
    'Run Sanitization first. Plan Run stays disabled until a cleansed baseline exists.',
  'planner.goSanitization': 'Sanitization',
  'planner.leversTitle': 'Plan controls',
  'planner.leversSub': 'Q10012 top-box · equal-mean stores at reference month',
  'planner.section.goalTime': 'Goal & time',
  'planner.section.allocator': 'Manual levers',
  'planner.section.advancedControls': 'Advanced controls',
  'planner.exportDisclosure': 'Export & download',
  'planner.cleansed.section': 'Cleansed data slice',
  'planner.cleansed.summary':
    '{stores} stores · {rows} month-rows · last fact {lastFact} · source period {period}',
  'planner.cleansed.adoptedAt': 'Last update: {when}',
  'planner.cleansed.missing':
    'No cleansed panel in session. Run Sanitization first, then return here.',
  'planner.cleansed.stale':
    'Sanitization panel changed since you last adopted it. Refresh to use the new cleansed slice (clears live Slope simulation).',
  'planner.cleansed.refresh': 'Refresh panel',
  'planner.cleansed.resimulate': 'Re-simulate Slope',
  'planner.cleansed.resimulating': 'Re-simulating…',
  'planner.cleansed.openSanitization': 'Sanitization',
  'planner.cleansed.refreshed': 'Cleansed panel adopted. Run simulation to refresh Slope.',
  'planner.cleansed.resimOk': 'Slope simulation updated from the latest cleansed facts.',
  'planner.cleansed.resimFailed': 'Could not re-simulate Slope. Check the API and try again.',
  'planner.cleansed.resimNeedRun':
    'Panel adopted. Run a plan simulation first (or set target) before Re-simulate.',
  'planner.current': 'Current:',
  'planner.currentHint':
    'Equal mean of cleansed store scores at the reference month (not Final over the whole period)',
  'planner.dir.improve': 'Improve ↑',
  'planner.dir.invalid': 'Invalid ↓',
  'planner.dir.hold': 'Hold',
  'planner.target': 'Target (%)',
  'planner.horizon': 'Horizon (months)',
  'planner.targetHint': '0–100',
  'planner.horizonHint':
    '1–12 months · legacy equal-mean Run only (Slope uses Dec of planning year)',
  'planner.planningYear': 'Planning year',
  'planner.planningYearHint':
    'Horizon ends Dec of this year · as-of / Run baseline = last fact {lastFact}',
  'planner.referenceMonth': 'Reference month',
  'planner.referenceMonthHint': 'Plan baseline month · each store weighted equally',
  'planner.referenceMonthAdvancedHint':
    'Optional override for legacy equal-mean Run. Default follows last fact of the planning year.',
  'planner.advanced': 'Advanced allocator options',
  'planner.trajectory': 'Trajectory',
  'planner.traj.uniform': 'Uniform',
  'planner.traj.front': 'Front-loaded',
  'planner.traj.accel': 'Accelerated',
  'planner.allocationMode': 'Store allocation',
  'planner.allocationMode.historical': 'Historical dynamics',
  'planner.allocationMode.linear': 'Linear (equal weight)',
  'planner.allocationModeHint':
    'Historical weights stores by mean |MoM|; thin history falls back to equal weight.',
  'planner.priorityPower': 'Lift priority power',
  'planner.maxMonthly': 'Max monthly improve (%)',
  'planner.trajPower': 'Trajectory power',
  'planner.growthFactor': 'Growth factor',
  'planner.storesAtRef': 'Stores at reference ({count})',
  'planner.noStoresAtRef': 'No store scores for this reference month.',
  'planner.run': 'Run simulation',
  'planner.exportCsv': 'Export CSV',
  'planner.exportExcel': 'Export Excel',
  'planner.exportExcelDisabledTip': 'Run sanitization and a simulation first.',
  'planner.exportExcelFailed': 'Could not export the Excel report.',
  'planner.savePlan': 'Save Plan',
  'planner.savePlanTip':
    'Freeze the current baseline as a new server version (blue line). Simulation still updates live.',
  'planner.savePlanDisabledTip': 'Run a simulation first, then save a baseline version.',
  'planner.savePlanBlockedByPinsTip':
    'Finish the point drag first (release the marker), then Save freezes the edited Slope path.',
  'planner.savePlanWithPinsTip':
    'Save freezes the edited Slope plan path (store monthlies from the pin package), not the live simulation forecast.',
  'planner.savePlanFailed': 'Could not save the plan version.',
  'planner.savePlanSaved': 'Plan version saved.',
  'planner.versions.disclosure': 'Plan versions',
  'planner.versions.loading': 'Loading versions…',
  'planner.versions.loadFailed': 'Could not load plan versions.',
  'planner.versions.empty': 'No saved versions for this planning year yet. Save Plan to create one.',
  'planner.versions.original': 'Original',
  'planner.versions.updated': 'Updated',
  'planner.versions.active': 'Active',
  'planner.versions.setActive': 'Use for sim',
  'planner.versions.compare': 'Compare',
  'planner.versions.rowMeta':
    'Target {target}% · as-of {asOf} · {stores} stores · mean {mean}%',
  'planner.versions.compareTitle': 'Compare vs Original',
  'planner.versions.comparePair': '{baseline} → {selected}',
  'planner.versions.compareLoading': 'Loading compare…',
  'planner.versions.compareFailed': 'Could not load versions for compare.',
  'planner.versions.diffNetworkTarget': 'Network target Δ {delta} pp',
  'planner.versions.diffNetworkMean': 'Network mean at save Δ {delta} pp',
  'planner.versions.diffAsOf': 'As-of changed: {changed}',
  'planner.versions.diffStores':
    'Stores {baseline} → {selected} · implied changed {changed} · max |Δ| {maxImplied} pp',
  'planner.versions.diffMonthCells':
    'Month×store cells changed: {cells} · max |Δ| {max} pp',
  'planner.versions.yes': 'yes',
  'planner.versions.no': 'no',
  'planner.unreachableChip': '{count} stores: unrealistic implied targets',
  'planner.unreachableChipTip':
    'Not the same as Ahead/Behind or network EOY vs target. These stores need growth above a realistic history cap or above 100% monthly to hit their implied target. Monthly End plan is capped at 100%. Click to Inspect and apply a suggested store target.',
  'planner.unreachable.title': 'Implied store target may be unreachable',
  'planner.unreachable.body':
    'Suggested store target {implied}% → {suggested}%. Simulation will recompute with this limited adjustment (does not Save Plan).',
  'planner.unreachable.networkImpact': 'Network EOY impact if applied: {impact}',
  'planner.unreachable.reason': 'Reason: {reason}',
  'planner.unreachable.apply': 'Apply suggestion',
  'planner.unreachable.applyPending': 'Applying…',
  'planner.unreachable.applyFailed': 'Could not apply the suggested target.',
  'planner.atRisk.mayMiss': 'May miss',
  'planner.slope.actual': 'Fact',
  'planner.slope.plan': 'Plan',
  'planner.slope.planCum': 'Plan (cumulative)',
  'planner.slope.simulation': 'Simulation forecast',
  'planner.slope.cumActualSimYtd': 'Planning-year fact + forecast (cumulative)',
  'planner.slope.cumActualSimYtdForecast': 'Planning-year forecast (after cutover)',
  'planner.slope.cumActualSim': 'History cumulative',
  'planner.slope.requiredMonthly': 'Required monthly (to network target)',
  'planner.slope.requiredCumulative': 'Required cumulative (to network target)',
  'planner.slope.tip.actual':
    'Cleansed monthly fact through the last available fact month (black points). Not the same as Plan.',
  'planner.slope.tip.plan':
    'Network: monthly decomposition of the history-cum Plan to target. Store Inspect: that chain Plan allocated to stores (equal-weight mean tracks chain). Not the live Simulation forecast.',
  'planner.slope.tip.planCum':
    'Linear history cumulative path from cum-as-of (same point as History cumulative) to the network target by December. Fair compare to History cumulative — not the YTD series.',
  'planner.slope.tip.cumActualSimYtd':
    'Planning-year running mean only (not full history): solid through last fact, dashed after (forecast). This is the EOY forecast used vs Target. Same grain as Plan (cumulative).',
  'planner.slope.tip.simulation':
    'Live monthly forecast after the last fact month — grey dashed line with diamond markers; recalculates with new facts. May overlap Plan before Save.',
  'planner.slope.tip.cumActualSim':
    'Long-run running mean since data start (e.g. 2025-01). Context only — not the EOY planning-year verdict. Hidden by default.',
  'planner.slope.tip.requiredMonthly':
    'Not fact, not Simulation, and not this store’s implied target: monthly scores after the last fact that would carry the data-start running mean to the network target by Dec of the planning year. Often above a realistic cap — hidden by default.',
  'planner.slope.tip.requiredCumulative':
    'Running mean of fact from data start through the last fact, then required monthlies to the network target (not store implied). Hidden by default.',
  'planner.slope.panelCumulative': 'Cumulative path',
  'planner.slope.panelMonthly': 'Monthly levels',
  'planner.slope.panelCumulativeMeta':
    '{metric} · Planning-year cumulative plan / history since data start',
  'planner.slope.panelMonthlyMeta': '{metric} · Fact / monthly plan / simulation forecast',
  'planner.slope.legendShow': 'Show legend',
  'planner.slope.legendHide': 'Hide legend',
  'planner.slope.legendToggleAria': 'Show or hide Slope chart legend',
  'planner.slope.caption':
    'Two views of one plan: cumulative verdict (top) · monthly tempo (bottom) · each panel has its own legend · Plan freezes on Save · Simulation updates live.',
  'planner.slope.cutoverCaption':
    'Cutover: plotted fact through {factEnd} · forecast from {forecastStart} · declared as-of {declaredAsOf}',
  'planner.slope.cutoverCaptionNoFact':
    'Cutover: no plotted fact months · forecast from {forecastStart} · declared as-of {declaredAsOf}',
  'planner.slope.cutoverLine': '{month} cutover',
  'planner.slope.cutoverLegend': 'Cutover',
  'planner.slope.tip.cutover':
    'Vertical boundary after the last plotted fact month (may differ from declared as-of if that month has no fact yet): left = fact, right = plan / simulation forecast.',
  'planner.slope.eoyPlan': 'EOY plan {value}%',
  'planner.slope.eoySim': 'EOY forecast {value}%',
  'planner.slope.eoyTarget': 'Target {value}%',
  'planner.slope.endPlan': 'End plan {value}%',
  'planner.slope.endPlanCapped': 'End plan {value}% (capped at 100%)',
  'planner.slope.endPlanCappedTip':
    'Uncapped path needed ~{raw}% monthly to hit the cumulative target in the remaining months — clamped to 100% (same ceiling as solver). See yellow unreachable chip for stores above history/100% cap.',
  'planner.slope.yearHistory': '{year} history',
  'planner.slope.yearPlanning': '{year} planning year',
  'planner.slope.statusHint':
    'Three different reads — (1) Ahead/Behind = fact vs plan at cutover · (2) Year outcome = EOY planning-year forecast vs target {target}% · (3) Yellow chip = unrealistic store implied targets. Not the same verdict.',
  'planner.slope.dragHint':
    'Drag blue Plan markers after cutover (cumulative or monthly). Charts update while dragging; store allocation and At-risk refresh on release. Simulation is not editable.',
  'planner.slope.pinsDirty':
    'Slope plan path edited. Save Plan will freeze this path; Reset discards pin edits.',
  'planner.slope.allocating': 'Updating store plans from the network path…',
  'planner.slope.atRiskPending':
    'At-risk still shows the last committed Slope path — store scores refresh when you release the marker.',
  'planner.slope.resetPins': 'Reset plan path',
  'planner.slope.pinError': 'Plan edit rejected ({code}): {reason}',
  'planner.heroSubSlope':
    'Planning-year cumulative verdict · monthly tempo · history optional · cutover = last plotted fact',
  'planner.inspect.boostTitle': 'Boost / slope',
  'planner.inspect.boostGap': 'Gap to mean {gap} pp',
  'planner.inspect.boostSlope': 'Slope {slope} pp/mo',
  'planner.inspect.boostHint':
    'Positive gap = below mean → steeper boost. Mild/plateau when ahead.',
  'planner.inspect.factAsOfMonth': 'Fact ({month})',
  'planner.inspect.planAsOfMonth': 'Plan ({month})',
  'planner.inspect.factAsOfHint':
    'Cleansed fact for the monitoring as-of month — not the blue Plan point on the chart.',
  'planner.inspect.factAsOfHintAligned':
    'Fact As-Of = last plotted fact on the chart. Gap = fact vs plan at that month (Ahead/Behind). Plan end (monthly) ≠ EOY plan/forecast (cumulative on the top chart). Required lines (if shown) aim at the network target, not this store’s implied target.',
  'planner.inspect.glanceSubAligned':
    'Store snapshot · last plotted fact {factMonth} · declared as-of {declaredAsOf} · Lift follows monthly plan end (Estimate overrides End)',
  'planner.inspect.baselinePlanEnd': 'Baseline → End',
  'planner.inspect.eoyPlanCum': 'EOY plan',
  'planner.inspect.eoyForecast': 'EOY forecast',
  'planner.slope.lastFact': 'Last fact',
  'planner.revertDraft': 'Revert draft',
  'planner.revertDraftTip':
    'Restore the session baseline plan (before Apply / surplus edits). Closes Inspect.',
  'planner.revertDraftDisabledTip':
    'Nothing to revert — draft matches the session baseline.',
  'planner.packs.title': 'Choose a question',
  'planner.packs.sub':
    'Pick one — we set the path and run the plan. Target, horizon, and reference stay as you set them above.',
  'planner.packs.pathLeversSummary':
    'Matches Allocator: {trajectory} · priority {priority} · max monthly {maxMonthly} pp',
  'planner.packs.pathLeversAdvancedSuffix': ' · trajectory power {power} (Advanced)',
  'planner.packs.apply': 'Show plan',
  'planner.packs.disabledTip': 'Fix Run blockers first (baseline, target, stores).',
  'planner.packs.closeGap.title': 'How do we close the gap to Target?',
  'planner.packs.closeGap.blurb':
    'You’ll get a network plan that puts more improvement on stores furthest below Target.',
  'planner.packs.steady.title': 'What does even monthly progress look like?',
  'planner.packs.steady.blurb':
    'You’ll get a calm, even month-by-month path toward Target — easy to explain and monitor.',
  'planner.packs.frontLoaded.title': 'How do we improve more at the start?',
  'planner.packs.frontLoaded.blurb':
    'You’ll get a plan with stronger gains early in the horizon, lighter toward the end.',
  'planner.packs.result.applied': 'Answer ready · plan refreshed on the canvas.',
  'planner.answer.chip': 'Active answer: {label}',
  'planner.answer.undo': 'Undo',
  'planner.answer.undoTip': 'Restore the previous canvas answer',
  'planner.answer.closeGap': 'Close the gap',
  'planner.answer.steady': 'Steady path',
  'planner.answer.frontLoaded': 'Front-loaded',
  'planner.answer.liftBehind': 'Lift behind',
  'planner.answer.rebalance': 'Rebalance flat',
  'planner.answer.manual': 'Manual run',
  'planner.mix.title': 'Choose a store-mix question',
  'planner.mix.sub':
    'After a plan exists. Needs actuals at as-of with ahead and behind stores. Answer updates the draft — not a new Run.',
  'planner.mix.recipeSummary':
    'Uses top 10 ahead → top 10 behind · harvest 50% of ahead surplus from as-of → end.',
  'planner.mix.apply': 'Show adjustment',
  'planner.mix.disabledTip':
    'Run or Show plan first. Needs ahead + behind stores with actuals at as-of.',
  'planner.mix.liftBehind.title': 'How do we lift behind stores using ahead surplus?',
  'planner.mix.liftBehind.blurb':
    'You’ll get behind stores lifted from ahead surplus; network score may rise (leaders keep their plan).',
  'planner.mix.rebalance.title': 'How do we rebalance stores without raising the network?',
  'planner.mix.rebalance.blurb':
    'You’ll get a near zero-sum shift — ahead plans ease down, behind rise; network stays about flat.',
  'planner.mix.result':
    'Adjustment ready · pool {pool} pp · distributed {distributed} · leftover {leftover} · network Δ {delta} pp · {donors} → {receivers} ({mode})',
  'planner.exportDisabledTip': 'Run a simulation first to enable export.',
  'planner.planFailed': 'Plan request failed',
  'planner.emptyReady':
    'Set levers and Run simulation — canvas shows KPI strip, hero chart, and at-risk stores.',
  'planner.emptyWaiting': 'Waiting for cleansed baseline from Sanitization…',
  'planner.heroTitle': 'Hero evaluation',
  'planner.heroSub':
    'Cleansed fact left of as-of · draft forecast + cone from as-of · target marker',
  'planner.heroNeedPanel': 'Cleansed panel required for evaluation view.',
  'planner.heroNeedSimulation': 'Run simulation to show the Slope hero charts.',
  'planner.atRiskTitle': 'At-Risk Exception List',
  'planner.atRiskSub': 'Behind / Ahead / All · Inspect for store detail',
  'planner.atRisk.panel.exception': 'Exceptions at as-of',
  'planner.atRisk.panel.path': 'Store mix',
  'planner.deviations.disclosure': 'Period deviations & targets matrix',
  'planner.deviations.periodHint': 'Network plan vs cleansed fact by month (same labels as Slope).',
  'planner.deviations.matrixTitle': 'Store × month plan scores',
  'planner.deviations.matrixHint':
    'S1–S4 history-cum Plan (same grain as Slope / Inspect). At-risk Plan As-Of still uses solver monthly_target.',
  'planner.drivers.hint':
    'Click an underlined Δ (fact − plan) cell to open store drivers for that month.',
  'planner.drivers.title': 'Gap drivers · {month}',
  'planner.drivers.networkDelta': 'Network Δ {delta} pp (equal-weight mean)',
  'planner.drivers.emptyNoActual': 'No cleansed facts for this month — nothing to attribute.',
  'planner.drivers.emptyOnPlan': 'All stores on plan for this month — no drivers.',
  'planner.atRisk.donut.stores': 'stores',
  'planner.atRisk.chat.title': 'AI assistant',
  'planner.atRisk.chat.empty':
    'Ask about this plan, store mix, or behind stores. Connect your model when ready.',
  'planner.atRisk.chat.placeholder': 'Ask about this plan…',
  'planner.atRisk.chat.send': 'Send',
  'planner.atRisk.chat.stubReply':
    'AI is not connected yet — wire your model here to answer in project context.',
  'planner.reco.panelTitle': 'EOY recommendations',
  'planner.reco.empty': 'No rule-based recommendations for this as-of — network looks settled.',
  'planner.reco.apply': 'Apply',
  'planner.reco.applyNone': 'Advisory',
  'planner.reco.unreachable.title': 'Store #{storeId}: implied target may be unreachable',
  'planner.reco.unreachable.body':
    'Suggest implied {implied}% → {suggested}% (network impact ~{impact} pp). Open Inspect to Apply to draft simulation.',
  'planner.reco.liftBehind.title': 'Lift behind stores from ahead surplus',
  'planner.reco.liftBehind.body':
    '{behind} behind · {ahead} ahead — redistribute surplus into a new draft (does not Save Plan).',
  'planner.reco.inspectBehind.title': 'Store #{storeId} is behind plan',
  'planner.reco.inspectBehind.body':
    'Gap {gap} pp at as-of. Inspect to adjust Estimate / path toward EOY.',
  'planner.reco.holdAhead.title': 'Store #{storeId} is ahead — surplus available',
  'planner.reco.holdAhead.body':
    'Lead {lead} pp. Apply redistributes surplus to behind stores (draft only); or hold path until Save.',
  'planner.reco.statusQuo.title': 'Forecast if nothing changes',
  'planner.reco.statusQuo.body':
    'EOY forecast {eoy}% vs network target {target}%. Gap {gap} pp with current path held.',
  'planner.reco.consequence.draft':
    'Consequence: Apply updates the session draft only — frozen plan versions stay immutable until Save Plan.',
  'planner.reco.consequence.inspect':
    'Consequence: Inspect opens a sandbox; Apply there updates draft simulation, not the saved baseline.',
  'planner.reco.consequence.version':
    'Consequence: Holding ahead keeps the current draft; a new Save Plan is required to freeze any later edit.',
  'planner.deviations.filterKpi': 'KPI: {kpi}',
  'planner.deviations.filterYear': 'Year: {year}',
  'planner.deviations.filterStore': 'Filter stores',
  'planner.deviations.filterStoreHint': 'Type a store id to narrow heatmap rows (empty = all)',

  'planner.block.noBaseline':
    'Run Sanitization first to build a cleansed Q10012 baseline.',
  'planner.block.noStores':
    'No stores at the selected reference month — pick another period.',
  'planner.block.targetBelow':
    'Target must be at or above the current chain score (higher-is-better).',
  'planner.block.targetRange': 'Target must be between 0 and 100%.',
  'planner.block.capTight':
    'Required lift exceeds Months × Max monthly improve — raise the cap or horizon, or lower Target.',
  'planner.block.horizon': 'Months must be between 1 and 12.',
  'planner.block.running': 'Simulation is running…',

  'planner.baseline.ready': 'Baseline: Cleansed Q10012 · {rows}',
  'planner.baseline.missing': 'Baseline: Missing — run Sanitization',
  'planner.baseline.rowsScanned': '{count} rows scanned',
  'planner.baseline.panelCells': '{count} panel cells',
  'planner.baseline.auditAria': 'Baseline sanitization audit',
  'planner.baseline.auditTitle': 'Sanitization audit',
  'planner.baseline.noSteps': 'No pipeline steps in the last process result.',
  'planner.baseline.drop': 'drop {count}',
  'planner.baseline.panelMeta':
    'Panel {count} store×month · period {start}{end}',

  'planner.strip.aria': 'Planner context',
  'planner.strip.horizon': 'Horizon: {months} mo',
  'planner.strip.horizonLabel': 'Horizon',
  'planner.strip.horizonValue': '{months} mo',
  'planner.strip.target': 'Target: {target}%',
  'planner.strip.targetLabel': 'Target',

  'planner.kpi.projected': 'Projected network KPI',
  'planner.kpi.acceptedDraft': 'Accepted → draft',
  'planner.kpi.currentDraft': 'Current → draft final',
  'planner.kpi.horizon': 'Horizon',
  'planner.kpi.horizonMonths': '{count} mo',
  'planner.kpi.horizonDetail': 'Plan months after as-of',
  'planner.kpi.target': 'Target',
  'planner.kpi.targetDetail': 'Network goal',
  'planner.kpi.behind': 'Stores behind plan',
  'planner.kpi.asOf': 'As of {label}',
  'planner.kpi.feasibility': 'Feasibility',
  'planner.kpi.onPath': 'On path',
  'planner.kpi.mayMiss': 'May miss target',
  'planner.kpi.liftQuota': 'Required lift {lift} · quota N/A',

  'planner.atRisk.behindOnly': 'Behind Plan Only',
  'planner.atRisk.aheadOnly': 'Ahead Plan Only',
  'planner.atRisk.topGainers': 'Top Gainers',
  'planner.atRisk.topLaggards': 'Top Laggards',
  'planner.atRisk.all': 'All Stores',
  'planner.atRisk.filter': 'View',
  'planner.atRisk.asOf': 'As of',
  'planner.atRisk.behindChip': 'Behind {count}',
  'planner.atRisk.aheadChip': 'Ahead {count}',
  'planner.atRisk.col.store': 'Store ID',
  'planner.atRisk.col.actual': 'Fact As-Of',
  'planner.atRisk.col.target': 'Plan As-Of',
  'planner.atRisk.col.gap': 'Gap (pp)',
  'planner.atRisk.col.mom': 'MoM (pp)',
  'planner.atRisk.col.baselineEnd': 'Baseline → End',
  'planner.atRisk.col.streak': 'Behind streak',
  'planner.atRisk.col.gapShare': 'Gap share',
  'planner.atRisk.col.lift': 'Lift to end',
  'planner.atRisk.col.deficit': 'Error Budget Deficit',
  'planner.atRisk.col.volume': 'Volume',
  'planner.atRisk.col.action': 'Action',
  'planner.atRisk.storeId': 'Store #{id}',
  'planner.atRisk.empty': 'No stores match this filter.',
  'planner.atRisk.inspect': 'Inspect',
  'planner.atRisk.noFactsForAsOf':
    'No cleansed facts for {asOf}. Every store shows No actual — expected until that month lands.',
  'planner.atRisk.noFactsForAsOfWithLast':
    'No cleansed facts for {asOf}. Every store shows No actual — expected until that month lands. Last fact: {lastFact}.',
  'planner.atRisk.useLastFact': 'Use {lastFact}',
  'planner.atRisk.footer':
    'Gap = fact − plan at as-of ({asOf}). Right: store mix + EOY recommendations. Open Period deviations for drivers.',

  'planner.storePage.back': 'Back to Planner',
  'planner.storePage.title': 'Store #{id}',
  'planner.storePage.needSimulation':
    'Run simulation on Planner first — store Slope charts need the live allocate package.',
  'planner.inspect.openStore': 'Inspect store',
  'planner.inspect.titlePrefix': 'Inspect ·',
  'planner.inspect.storeSelect': 'Select store',
  'planner.inspect.glanceSub': 'As-of {asOf} · fact that month · End / Lift from Estimate',
  'planner.inspect.sandboxWarn':
    'Session sandbox what-if — draft only. Does not mutate the accepted plan, Export CSV, or DB.',
  'planner.inspect.estimateTitle': 'Estimate vs actual',
  'planner.inspect.estimateHint':
    'Edit last-month estimate → Recalculate (preview) → Apply to draft (even-split + Hero). Reset preview clears the what-if only; Revert draft on Planner restores the session baseline.',
  'planner.inspect.noProjection': 'No projection for this store.',
  'planner.inspect.asOfSuffix': ' · as of',
  'planner.inspect.estimate': 'estimate',
  'planner.inspect.actual': 'actual',
  'planner.inspect.recalculate': 'Recalculate',
  'planner.inspect.apply': 'Apply to draft',
  'planner.inspect.reset': 'Reset preview',
  'planner.inspect.appliedToast':
    'Applied to draft — Hero updated. Use Revert draft on Planner to restore the baseline.',
  'planner.inspect.done': 'Done',
  'planner.inspect.sandboxPanel': 'Estimate vs actual',
  'planner.inspect.sandboxPanelSub': 'Last month only · in range',
  'planner.inspect.poolPanel': 'Counterpart pool',
  'planner.inspect.viewPool': 'View pool',
  'planner.inspect.poolHint':
    'Even-split compensation across other stores. Recalculate = preview; Apply to draft updates the session plan and Hero. Session revert is on Planner.',
  'planner.inspect.historyPanel': 'Cleansed history (up to 12 months)',
  'planner.inspect.historyEmpty': 'No panel rows for this store.',
  'planner.inspect.auditPanel': 'Rule audit (network sanitization)',
  'planner.inspect.auditHint':
    'Tier toggles from last Sanitization run (not store-specific drop logs).',

  'planner.lens.title': 'Plan vs actual',
  'planner.lens.empty': 'No plan series for this store.',
  'planner.lens.gapCaption':
    'Store {id} · as of gap {gap} (positive = better than plan)',
  'planner.lens.aria': 'Plan vs actual gap',
  'planner.lens.legend.plan': 'Store plan',
  'planner.lens.legend.actual': 'Actual',
  'planner.lens.legend.chain': 'Chain',
  'planner.lens.legend.asOf': 'as of',

  'planner.storeHero.title': 'Store evaluation',
  'planner.storeHero.empty': 'No plan series for this store.',
  'planner.storeHero.actual': 'Cleansed fact',
  'planner.storeHero.cumulative': 'Cumulative actual',
  'planner.storeHero.planCumulative': 'Cumulative plan (if draft)',
  'planner.storeHero.plan': 'Draft simulation',
  'planner.storeHero.target': 'Target',
  'planner.storeHero.asOf': 'as-of',
  'planner.storeHero.unreachable':
    'Target unreachable: even 100% in every remaining month does not lift the average to the target.',

  'planner.hero.cone': 'Forecast cone',
  'planner.hero.coneSlack': 'Forecast cone (±slack)',
  'planner.hero.fact': 'Cleansed fact',
  'planner.hero.requiredMonthly': 'Required monthly (to network target)',
  'planner.hero.requiredCumulative': 'Required cumulative (to network target)',
  'planner.hero.cumulative': 'Cumulative actual',
  'planner.hero.windowCumulative': 'Path to target (−3 mo)',
  'planner.hero.planCumulative': 'Cumulative plan (if draft)',
  'planner.hero.draft': 'Draft simulation',
  'planner.hero.target': 'Target',
  'planner.hero.windowHandoff': '−3 mo window',
  'planner.hero.asOf': 'as-of',
  'planner.hero.tip.fact':
    'Monthly cleansed network equal-mean (fact) wherever the panel has it — continues after as-of when realized months exist. Planning handoff stays at as-of.',
  'planner.hero.tip.requiredMonthly':
    'Not fact: monthly scores after the last cleansed fact that carry the short-window (−3 mo) running mean to target. Recalculates when a new fact month appears. Stops at the plan target month.',
  'planner.hero.tip.requiredCumulative':
    'Running mean of cleansed fact from the −3 mo marker through the last fact, then required monthlies to target. Visible across that window. Path to target stays on as-of.',
  'planner.hero.tip.cumulative':
    'Running average of monthly fact scores from the start of the series to each month.',
  'planner.hero.tip.windowCumulative':
    'Short-window running average from as-of − 3 months, then a straight cumulative path that reaches the plan target by the end of the horizon (if the plan hits target).',
  'planner.hero.tip.planCumulative':
    'Absolute short-window running average from as-of with the draft’s monthly scores over the plan horizon (may miss target).',
  'planner.hero.tip.draft':
    'Monthly draft plan path from as-of; starts on absolute short-window cumulative (handoff).',
  'planner.hero.tip.target':
    'Network target — orange lands here at horizon end; green shows the draft’s own cumulative.',
  'planner.hero.tip.windowHandoff':
    'Start of the short window (as-of − 3 months) that required monthly / Path to target use as history. Vertical marker — not a score level.',
  'planner.hero.tip.cone':
    'Soft allocation slack around the draft (±pp) — not a statistical confidence interval.',
  'planner.hero.tip.asOf':
    'Plan cutover: draft / required / path-to-target start here. Realized cleansed fact may still appear after as-of when the panel has later months.',
  'planner.hero.viewModeAria': 'Hero chart mode',
  'planner.hero.viewLegacy': 'Legacy',
  'planner.hero.viewSlope': 'Slope',
  'planner.hero.viewLegacyAria': 'Classic evaluation Hero (fact, draft, required path)',
  'planner.hero.viewSlopeAria': 'Cumulative-slope Hero (plan, actual, simulation)',
  'planner.hero.caption':
    'Evaluation view · as-of ({asOf}) is plan cutover · realized fact may continue after as-of · forecast cone is allocation slack (±{slack} pp), not a statistical confidence interval. Scroll chart horizontally when needed · mouse wheel zooms · double-click resets. Click legend labels to show/hide series · hover for short tips.',
  'planner.hero.legendHide': 'Click to hide',
  'planner.hero.legendShow': 'Click to show',
  'planner.hero.modeAria': 'Required path mode',
  'planner.hero.modePlan': 'Plan (−3)',
  'planner.hero.modePressure': 'Pressure (YTD)',
  'planner.hero.modePlanAria': 'Plan required path from as-of with −3 month window',
  'planner.hero.modePressureAria':
    'YTD pressure to target from January through last cleansed fact',
  'planner.hero.pressureMonthly': 'Pressure monthly (to hit target)',
  'planner.hero.pressureCumulative': 'Pressure cumulative (if pressure monthly)',
  'planner.hero.yearStart': 'YTD start (Jan)',
  'planner.hero.lastFact': 'last fact',
  'planner.hero.tip.pressureMonthly':
    'Not fact: monthly scores after the last cleansed month that would make the year-to-date cumulative land on target. Recalculates when a new fact month appears.',
  'planner.hero.tip.pressureCumulative':
    'YTD running mean from January through last cleansed fact, then continues with pressure monthlies to land on target. Twin of Pressure monthly; history is fact-based, forward path is not.',
  'planner.hero.tip.yearStart':
    'January of the pressure year — start of YTD knowledge for the pressure pair. Vertical marker — not a score level.',
  'planner.hero.tip.lastFact':
    'Last cleansed fact month: pressure required curves start here. Moves right as new actual months appear.',
  'planner.hero.captionPressure':
    'Pressure view · YTD from {yearStart} · cutover at last cleansed fact ({lastFact}) · H through plan target month ({horizonEnd}) · required pair recalculates as new months appear · target {target}%. Scroll chart horizontally when needed · mouse wheel zooms · double-click resets. Click legend labels to show/hide series · hover for short tips.',
  'planner.hero.captionMin':
    'Evaluation view · as-of ({asOf}) is plan cutover · realized fact may continue after as-of · forecast cone is allocation slack (±{slack} min), not a statistical confidence interval. Scroll chart horizontally when needed · mouse wheel zooms · double-click resets. Click legend labels to show/hide series · hover for short tips.',
  'planner.hero.captionPressureMin':
    'Pressure view · YTD from {yearStart} · cutover at last fact ({lastFact}) · H through plan target month ({horizonEnd}) · required pair recalculates as new months appear · target {target}. Scroll chart horizontally when needed · mouse wheel zooms · double-click resets. Click legend labels to show/hide series · hover for short tips.',

  // —— Onboarding tour ——
  'nav.tour': 'Product tour',
  'onboarding.progress': 'Step {current} of {total}',
  'onboarding.start': 'Start tour',
  'onboarding.next': 'Next',
  'onboarding.back': 'Back',
  'onboarding.skipTour': 'Skip tour',
  'onboarding.exit': 'Exit tour',
  'onboarding.finish': 'Return to dashboard',
  'onboarding.welcome.title': 'From Data to KPI Plan',
  'onboarding.welcome.body':
    'Learn how to review cleaned survey data, build a 5% KPI plan, and plan TTS minutes.',
  'onboarding.workspace.title': 'Your analytics workspace',
  'onboarding.workspace.body':
    'Use the side navigation for Sanitization, Planner, TTS Planner, and Documentation.',
  'onboarding.sanitizationIntro.title': 'Understand your data quality',
  'onboarding.sanitizationIntro.body':
    'Choose a survey data source here, then run a scenario to see how filtering rules affect the dataset used for analysis.',
  'onboarding.sanitizationControls.title': 'Sanitization controls',
  'onboarding.sanitizationControls.body':
    'Manual tiers set how aggressively answers are filtered. Scenario packs fill these for you; edit here when you need a custom rule set, then Run Scenario. The tour never changes thresholds or runs the pipeline for you.',
  'onboarding.sanitizationResults.title': 'Understand what changed',
  'onboarding.sanitizationResults.body':
    'After a run, review KPI impact, the store chart, and pipeline steps. Excluded answers follow configured filters — not every exclusion is confirmed fraud.',
  'onboarding.sanitizationInspect.title': 'Inspect a store in detail',
  'onboarding.sanitizationInspect.body':
    'Open Inspect to drill into one store: flagged months, chart context, and how filtering changed the score. Use it when a network KPI shift needs a store-level explanation — excluded answers still follow rules, not a fraud verdict.',
  'onboarding.plannerEntry.title': 'Turn cleaned data into a plan',
  'onboarding.plannerEntry.body':
    'Open Planner to build a store improvement plan on the cleansed Q10012 baseline from Sanitization.',
  'onboarding.plannerHero.title': 'Understand your KPI plan',
  'onboarding.plannerHero.body':
    'The evaluation chart shows cleansed history, as-of cutover, required path to target, and your draft plan. Use the legend to focus on the series that matter.',
  'onboarding.plannerLevers.title': 'Plan controls and manual levers',
  'onboarding.plannerLevers.body':
    'Target, horizon, and monthly improve caps drive the draft. Start from packs or questions, then fine-tune Manual levers here before Run simulation. Advanced allocator options stay collapsed until you need them — the tour never runs a plan for you.',
  'onboarding.plannerAtRisk.title': 'Prioritize the At-risk list',
  'onboarding.plannerAtRisk.body':
    'After a simulation, the At-risk exception list ranks stores Behind or Ahead of plan at as-of. Expand it to filter Behind vs All Stores and scan gap, streak, and MoM — this is your attention queue, not the full network.',
  'onboarding.plannerInspect.title': 'Inspect a store from the plan',
  'onboarding.plannerInspect.body':
    'Click Inspect on a row to open the store drawer: evaluation hero, estimate vs actual, and optional sandbox what-if. Advancing the tour never applies a draft — Inspect is for reading and deliberate experiments only.',
  'onboarding.ttsPlannerEntry.title': 'Plan TTS minutes next',
  'onboarding.ttsPlannerEntry.body':
    'Open TTS Planner to allocate monthly service minutes from AP data.',
  'onboarding.ttsPlannerLevers.title': 'TTS plan controls',
  'onboarding.ttsPlannerLevers.body':
    'Minutes load from AP when the page opens. Set target, horizon, and manual levers here, then Run. Lower minutes are better. The tour never runs a plan for you.',
  'onboarding.ttsPlannerHero.title': 'Understand the TTS plan chart',
  'onboarding.ttsPlannerHero.body':
    'After a run, the evaluation chart shows history, as-of cutover, the required path, and your draft in minutes. Use the legend to focus on the series that matter.',
  'onboarding.ttsPlannerAtRisk.title': 'Prioritize TTS At-risk stores',
  'onboarding.ttsPlannerAtRisk.body':
    'After a simulation, At-risk ranks stores Behind or Ahead of the TTS plan at as-of. Expand it to scan gaps — this is your attention queue for minutes, not the full network.',
  'onboarding.ttsPlannerInspect.title': 'Inspect a store from the TTS plan',
  'onboarding.ttsPlannerInspect.body':
    'Click Inspect on a row to open the store drawer for that plan. Advancing the tour never applies a draft — Inspect is for reading and deliberate experiments only.',
  'ttsPlanner.needBaseline':
    'Reading TTS minutes from AP.',
  'ttsPlanner.loadSample': 'Load sample',
  'ttsPlanner.loadingSample': 'Loading sample…',
  'ttsPlanner.sampleFailed': 'Could not load the TTS sample.',
  'ttsPlanner.loadAp': 'Load from AP',
  'ttsPlanner.loadingAp': 'Loading from AP…',
  'ttsPlanner.apFailed': 'Could not read TTS minutes from AP.',
  'ttsPlanner.leversTitle': 'Plan controls',
  'ttsPlanner.leversSub':
    'TTS minutes · equal-mean stores at the reference month · lower is better',
  'ttsPlanner.section.goalTime': 'Goal & time',
  'ttsPlanner.section.allocator': 'Manual levers',
  'ttsPlanner.current': 'Current:',
  'ttsPlanner.direction': 'Lower is better',
  'ttsPlanner.dir.improve': 'Improve ↓',
  'ttsPlanner.dir.hold': 'Hold',
  'ttsPlanner.dir.invalid': 'Invalid ↑',
  'ttsPlanner.target': 'Target (min)',
  'ttsPlanner.horizon': 'Horizon (months)',
  'ttsPlanner.targetHint': '0–30',
  'ttsPlanner.horizonHint': '1–12 months',
  'ttsPlanner.referenceMonth': 'Reference month',
  'ttsPlanner.referenceMonthHint':
    'Plan baseline month · each store weighted equally',
  'ttsPlanner.advanced': 'Advanced allocator options',
  'ttsPlanner.trajectory': 'Trajectory',
  'ttsPlanner.traj.uniform': 'Uniform',
  'ttsPlanner.traj.front': 'Front-loaded',
  'ttsPlanner.traj.accel': 'Accelerated',
  'ttsPlanner.priorityPower': 'Lift priority power',
  'ttsPlanner.maxMonthly': 'Max monthly improve (min)',
  'ttsPlanner.storesAtRef': 'Stores at reference ({count})',
  'ttsPlanner.preset': 'Sample',
  'ttsPlanner.preset.small': 'Small',
  'ttsPlanner.preset.medium': 'Medium',
  'ttsPlanner.preset.stress': 'Stress',
  'ttsPlanner.packsTitle': 'Scenario packs',
  'ttsPlanner.packsLater': 'Packs apply after a simulation run.',
  'ttsPlanner.packs.closeGap.blurb':
    'You’ll get a network plan that puts more improvement on stores furthest above Target (more minutes).',
  'ttsPlanner.mixTitle': 'Store mix',
  'ttsPlanner.mixLater': 'Store-mix questions apply after a simulation run.',
  'ttsPlanner.mix.liftBehind.blurb':
    'You’ll get slower stores (more minutes) pulled down using surplus from stores already ahead of plan.',
  'ttsPlanner.mix.rebalance.blurb':
    'You’ll get a near zero-sum shift — ahead plans ease up in minutes, behind plans come down.',
  'ttsPlanner.mix.result':
    'Adjustment ready · pool {pool} min · distributed {distributed} · leftover {leftover} · network Δ {delta} min · {donors} → {receivers} ({mode})',
  'ttsPlanner.atRisk.col.gap': 'Gap (min)',
  'ttsPlanner.atRisk.col.mom': 'MoM (min)',
  'ttsPlanner.atRisk.footer':
    'Management by exception · Gap = plan − fact at as-of ({asOf}). Positive means fewer minutes than planned. A rise in minutes month to month is worse.',
  'ttsPlanner.run': 'Run simulation',
  'ttsPlanner.runLater': 'Simulation Run is connected in the next step.',
  'ttsPlanner.block.noBaseline': 'TTS minutes from AP are not loaded yet.',
  'ttsPlanner.exportCsv': 'Export CSV',
  'ttsPlanner.exportExcel': 'Save Excel report',
  'ttsPlanner.exportExcelDisabledTip': 'Load TTS minutes and run a simulation first.',
  'ttsPlanner.exportExcelFailed': 'Could not save the Excel report.',
  'ttsPlanner.revertDraft': 'Revert draft',
  'ttsPlanner.emptyWaiting': 'Waiting for TTS minutes from AP.',
  'ttsPlanner.kpi.current': 'Current',
  'ttsPlanner.kpi.target': 'Target',
  'ttsPlanner.kpi.required': 'Required',
  'ttsPlanner.heroTitle': 'Hero evaluation',
  'ttsPlanner.baseline.ready': 'Baseline · TTS minutes · {rows}',
  'ttsPlanner.heroEmpty': 'The evaluation chart appears after Run simulation.',
  'ttsPlanner.atRiskTitle': 'At risk',
  'ttsPlanner.atRiskEmpty': 'The store table appears after Run simulation.',
  'ttsPlanner.drawerTitle': 'Store',
  'ttsPlanner.drawerEmpty': 'The store drawer opens from a table row after a simulation.',
  'ttsPlanner.block.noStores': 'No stores at the selected reference month.',
  'ttsPlanner.block.targetAbove':
    'Target must be at or below the current chain (lower is better).',
  'ttsPlanner.block.targetRange': 'Target must be between 0 and 30 minutes.',
  'ttsPlanner.block.capTight':
    'Required reduction exceeds Months × Max monthly improve — raise the cap or horizon, or raise Target.',
  'ttsPlanner.block.horizon': 'Months must be between 1 and 12.',
  'ttsPlanner.block.running': 'Simulation is running…',
  'ttsPlanner.planFailed': 'TTS plan request failed',
  'ttsPlanner.legend.history': 'History',
  'ttsPlanner.legend.plan': 'Plan · down is better',
  'ttsPlanner.legend.target': 'Target',
  'ttsPlanner.kpi.final': 'Final',

  'onboarding.complete.title': "You're ready to get started",
  'onboarding.complete.body':
    'You know how to tune Sanitization and both planners, review results, use Inspect, and navigate At-risk. Restart this tour anytime from the navigation menu.',
} as const;

export type MessageKey = keyof typeof en;
