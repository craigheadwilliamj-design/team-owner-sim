// Headless tests for season-desk.html. Run: node test/run.js
'use strict';
const fs = require('fs');
const path = require('path');
const assert = require('assert/strict');
// A failing deepEqual on two whole saves makes node print a diff so large the run is killed. Big values instead fail
// with the first paths where they differ.
{
  const deepEqual = assert.deepEqual;
  const diffs = (a, b, at = '', out = []) => {
    if (out.length >= 12) return out;
    if (a && b && typeof a === 'object' && typeof b === 'object' && Array.isArray(a) === Array.isArray(b)) {
      for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diffs(a[k], b[k], at + '.' + k, out);
    } else if (!Object.is(a, b)) out.push(at + ': ' + JSON.stringify(a)?.slice(0, 120) + ' vs ' + JSON.stringify(b)?.slice(0, 120));
    return out;
  };
  assert.deepEqual = (a, b, msg) => {
    try { deepEqual(a, b, msg); } catch (e) {
      if ((JSON.stringify(a)?.length ?? 0) < 2000) throw e;
      throw new assert.AssertionError({ message: (msg ? msg + '\n' : '') + diffs(a, b).join('\n') });
    }
  };
}
const { loadGame, memoryStorage } = require('./harness');

const GAME = path.join(__dirname, '..', 'season-desk.html');
const FIX = path.join(__dirname, 'fixtures');
const v1Save = fs.readFileSync(path.join(FIX, 'v1-save.json'), 'utf8');
const v1Copy = fs.readFileSync(path.join(FIX, 'v1-copy.html'), 'utf8');
const v2Save = fs.readFileSync(path.join(FIX, 'v2-save.json'), 'utf8');
const v3Save = fs.readFileSync(path.join(FIX, 'v3-save.json'), 'utf8');
const v4Save = fs.readFileSync(path.join(FIX, 'v4-save.json'), 'utf8');
const v5Save = fs.readFileSync(path.join(FIX, 'v5-save.json'), 'utf8');
const v6Save = fs.readFileSync(path.join(FIX, 'v6-save.json'), 'utf8');
const v7Save = fs.readFileSync(path.join(FIX, 'v7-save.json'), 'utf8');
const v8Save = fs.readFileSync(path.join(FIX, 'v8-save.json'), 'utf8');
const v9Save = fs.readFileSync(path.join(FIX, 'v9-save.json'), 'utf8');
const v10Save = fs.readFileSync(path.join(FIX, 'v10-save.json'), 'utf8');
const v11Save = fs.readFileSync(path.join(FIX, 'v11-save.json'), 'utf8');
const v12Save = fs.readFileSync(path.join(FIX, 'v12-save.json'), 'utf8');
const v13Save = fs.readFileSync(path.join(FIX, 'v13-save.json'), 'utf8');
const v14Save = fs.readFileSync(path.join(FIX, 'v14-save.json'), 'utf8');
const v15Save = fs.readFileSync(path.join(FIX, 'v15-save.json'), 'utf8');
const v16Save = fs.readFileSync(path.join(FIX, 'v16-save.json'), 'utf8');
const v17Save = fs.readFileSync(path.join(FIX, 'v17-save.json'), 'utf8');
const v18Save = fs.readFileSync(path.join(FIX, 'v18-save.json'), 'utf8');
const v19Save = fs.readFileSync(path.join(FIX, 'v19-save.json'), 'utf8');
const v20Save = fs.readFileSync(path.join(FIX, 'v20-save.json'), 'utf8');
const v21Save = fs.readFileSync(path.join(FIX, 'v21-save.json'), 'utf8');
const v22Save = fs.readFileSync(path.join(FIX, 'v22-save.json'), 'utf8');
const v23Save = fs.readFileSync(path.join(FIX, 'v23-save.json'), 'utf8');
const v24Save = fs.readFileSync(path.join(FIX, 'v24-save.json'), 'utf8');
const v25Save = fs.readFileSync(path.join(FIX, 'v25-save.json'), 'utf8');
const v26Save = fs.readFileSync(path.join(FIX, 'v26-save.json'), 'utf8');
const v27Save = fs.readFileSync(path.join(FIX, 'v27-save.json'), 'utf8');
const v28Save = fs.readFileSync(path.join(FIX, 'v28-save.json'), 'utf8');
const v29Save = fs.readFileSync(path.join(FIX, 'v29-save.json'), 'utf8');
const v30Save = fs.readFileSync(path.join(FIX, 'v30-save.json'), 'utf8');
const v31Save = fs.readFileSync(path.join(FIX, 'v31-save.json'), 'utf8');
const v32Save = fs.readFileSync(path.join(FIX, 'v32-save.json'), 'utf8');
const v33Save = fs.readFileSync(path.join(FIX, 'v33-save.json'), 'utf8');
const v34Save = fs.readFileSync(path.join(FIX, 'v34-save.json'), 'utf8');
const v35Save = fs.readFileSync(path.join(FIX, 'v35-save.json'), 'utf8');
const v36Save = fs.readFileSync(path.join(FIX, 'v36-save.json'), 'utf8');
const v37Save = fs.readFileSync(path.join(FIX, 'v37-save.json'), 'utf8');
const v38Save = fs.readFileSync(path.join(FIX, 'v38-save.json'), 'utf8');
const v39Save = fs.readFileSync(path.join(FIX, 'v39-save.json'), 'utf8');
const v40Save = fs.readFileSync(path.join(FIX, 'v40-save.json'), 'utf8');
const v41Save = fs.readFileSync(path.join(FIX, 'v41-save.json'), 'utf8');
const v42Save = fs.readFileSync(path.join(FIX, 'v42-save.json'), 'utf8');
const v43Save = fs.readFileSync(path.join(FIX, 'v43-save.json'), 'utf8');
const v44Save = fs.readFileSync(path.join(FIX, 'v44-save.json'), 'utf8');
const v45Save = fs.readFileSync(path.join(FIX, 'v45-save.json'), 'utf8');
const v46Save = fs.readFileSync(path.join(FIX, 'v46-save.json'), 'utf8');
const v47Save = fs.readFileSync(path.join(FIX, 'v47-save.json'), 'utf8');
const v48Save = fs.readFileSync(path.join(FIX, 'v48-save.json'), 'utf8');
const v49Save = fs.readFileSync(path.join(FIX, 'v49-save.json'), 'utf8');
const v50Save = fs.readFileSync(path.join(FIX, 'v50-save.json'), 'utf8');
const v51Save = fs.readFileSync(path.join(FIX, 'v51-save.json'), 'utf8');
const v53Save = fs.readFileSync(path.join(FIX, 'v53-save.json'), 'utf8');
const v54Save = fs.readFileSync(path.join(FIX, 'v54-save.json'), 'utf8');
const v55Save = fs.readFileSync(path.join(FIX, 'v55-save.json'), 'utf8');
const v56Save = fs.readFileSync(path.join(FIX, 'v56-save.json'), 'utf8');
const v57Save = fs.readFileSync(path.join(FIX, 'v57-save.json'), 'utf8');
const v58Save = fs.readFileSync(path.join(FIX, 'v58-save.json'), 'utf8');
const v59Save = fs.readFileSync(path.join(FIX, 'v59-save.json'), 'utf8');
const v60Save = fs.readFileSync(path.join(FIX, 'v60-save.json'), 'utf8');
const v61Save = fs.readFileSync(path.join(FIX, 'v61-save.json'), 'utf8');
const v62Save = fs.readFileSync(path.join(FIX, 'v62-save.json'), 'utf8');
const v63Save = fs.readFileSync(path.join(FIX, 'v63-save.json'), 'utf8');
const mainV43Save = fs.readFileSync(path.join(FIX, 'main-v43-save.json'), 'utf8'); // made by the build that numbered Edmonton and Ottawa v44
const mainV44Save = fs.readFileSync(path.join(FIX, 'main-v44-save.json'), 'utf8');
const NAMES = ['officeEntry','officeAnswer','officeJump','officeState','officeOptions','officeStep','officeStats','officeWrite', 'STARTING_STADIUMS', 'startingLease', 'soleOwner', 'ensureEntity', 'clubOwner', 'relocationOut', 'qualityRanking', 'stadiumQuality', 'leaseTerm', 'leaseUsed', 'exitCost', 'outsHtml', 'LEASE_OUT', 'QUALITY_BOTTOM', 'START_LEASE_TERM', 'MILESTONES', 'SCHEMES', 'schemeFit', 'effRating', 'presEff', 'sponsorFactor', 'leakFactor', 'presidentOf', 'presidentPick', 'STAFF_QUESTIONS', 'INTERVIEW_LIMIT', 'GM_TRAITS', 'PRESIDENT_TRAITS', 'landLeakChance', 'pointsPerWeek', 'coachProfile', 'traitMods', 'COACH_TRAITS', 'COACH_QUESTIONS', 'INTERVIEW_QUESTIONS', 'coachKnown', 'flawsOf', 'FLAW_LIMIT', 'returnToPool', 'coachRep', 'venueOf', 'siteGo', 'DECIDED', 'homeBuildCosts', 'officialById', 'aiMoveCandidates', 'relocationTerms', 'openHomeSites', 'homeOffersOf', 'homeOfferOf', 'leasesAt', 'aiReplaceAge', 'localMetro', 'aiHomeNeed', 'AI_HOME_LEAD', 'aiFundOf', 'aiFundsYear', 'aiSpend', 'aiRoom', 'aiLimit', 'aiIncome', 'aiDesign', 'aiHomeDesign', 'AI_PHILOSOPHIES', 'aiCapitalPlans', 'aiCapitalYear', 'AI_RENO_MAX', 'AI_CITY_SHARE', 'RENOVATION_LEASE_YEARS', 'aiTenantsYear', 'existingMoveCandidates', 'existingMoveProposal', 'scheduleMoveIn', 'processMoveIns', 'aiMoveInOf', 'rivalBuildingsPanel', 'aiHomeBuilds', 'aiHomeBuildOf', 'payRepair', 'homeSite', 'mintStadium', 'ownerFor', 'DEBT_LIMIT', 'homeMetro', 'marketCoords', 'aiSeatTarget', 'HOME_SHARES', 'AI_HOME_AGE', 'applyPreset', 'setPolicy', 'newPolicy', 'setOperator', 'managementYear', 'answerProposal', 'refreshAlerts', 'briefingPanel', 'propertyReport', 'REPORT_KEEP', 'repairAll', 'ageStadium', 'partnerValue', 'dispositionsYear', 'keepScore', 'catchUpWear', 'replacedOn', 'cityDisposition', 'demolitionCost', 'demolishStadium', 'tempHome', 'repurpose', 'answerClaim', 'CLAIM_SHARE', 'formerBuildings', 'otherPropertyWeek', 'formerAction', 'formerTerms', 'stadiumProfile', 'heritageOf', 'historyPanel', 'newLegacy', 'ownerLegacy', 'record', 'WEAR_PARTS', 'setVenueStrategy', 'strategyOf', 'eventsSummary', 'bookEvents', 'ROUTINE_EVENTS', 'REGULAR_WEEKS', 'bookOf', 'MAJOR_EVENTS', 'majorBidBlock', 'majorFailures', 'awardMajor', 'majorCandidates', 'bidMajor', 'withdrawMajorBid', 'majorTake', 'majorsYear', 'cupAward', 'hostMajor', 'oneOffEntry', 'LINE_LABELS', 'RECEIPT_LINES', 'CONDITIONAL_LINES', 'exposureOf', 'sellPartner', 'partnerBlock', 'partnerValue', 'partnersWeek', 'businessYear', 'startDevelopment', 'devPlan', 'developmentsWeek', 'devAcres', 'districtOf', 'devYear', 'makeVenues', 'businessPanel', 'COLLEGES', 'makeOrgs', 'ORG_SPORTS', 'LEASE_PRESETS', 'tenantProspects', 'tenantBlock', 'tenantInterest', 'offerLease', 'signTenant', 'endOrgLease', 'terminateLease', 'tenantWeek', 'tenancyTake', 'leaseTerms', 'eventConfig', 'revenueMix', 'orgsYear', 'orgLeasesAt', 'clubLeasesAt', 'busyDays', 'CALENDAR_DAYS', 'tenantUse', 'tenantsPanel', 'fieldWide', 'homeLockers', 'orgReserve', 'moveIn', 'conditionOf', 'conditionWord', 'modernityOf', 'modernityParts', 'ageStadium', 'ageStadiums', 'catchUpWear', 'wearOf', 'newWear', 'MAINTENANCE', 'STAFFING', 'WEAR_PARTS', 'setMaintenance', 'setStaffing', 'buildingUpkeep', 'partCost', 'ticketInventory', 'parkingSpacesOf', 'transitShare', 'premiumSales', 'eventCost', 'capitalForecast', 'renovationReturns', 'stadiumAdvice', 'operationsPanel', 'controlsHome', 'gameDaySales', 'legacyLots', 'repairAll', 'renewPart', 'applyAction', 'leaveBuilding', 'projectDef', 'capacityOf', 'installPart', 'buildingParts', 'seatLayout', 'stadiumChecks', 'landUseOf', 'stadiumShape', 'componentEffects', 'clubSeatsOf', 'hasPart', 'footprintAcres', 'homeBuildSite', 'recordSiteOf', 'newStadiumPlan', 'marketById', 'rngFor', 'offersOf', 'offerById', 'siteById', 'siteRatings', 'claimSite', 'homeOf', 'homeLease', 'propertyProblems', 'moveIn', 'refreshTier', 'settleHome', 'ownedUpkeep', 'leaseRent', 'aiBids', 'ownerLean', 'ownerView', 'ownerAge', 'reachOutRival', 'nameHeir', 'cancelSuccession', 'healthCheck', 'moveDepth', 'currentOrder', 'coachOrder', 'claimClub', 'FORTUNES', 'fortuneOf', 'ownerUi:()=>ownerUi', 'ownerSetupOpen', 'customizeClub', 'undoCustom', 'setLogo', 'clearLogo', 'logoOk', 'teamsView', 'chipHtml', 'badge', 'teamsUi:()=>teamsUi', 'rebrandClub', 'marketNames', 'marketNameHolder', 'freeMarketNames', 'brandBlock', 'brandPlan', 'brandLift', 'brandView', 'brandOf', 'BRAND_NICKNAME_COST', 'BRAND_LOOK_COST', 'BRAND_MOOD_HIT', 'waitingItems', 'justDecided', 'relocationTerms', 'stadiumUi:()=>stadiumUi', 'setBridge', 'buildOf', 'startBuild', 'resolveVote', 'moveImpact', 'STADIUM_DESIGNS', 'stadiumCost', 'costEstimate', 'constructionIndex', 'COST', 'QUALITY', 'PRESET_SPECS', 'specOf', 'specOk', 'designOk', 'designOf', 'designChoice', 'saveDesign', 'deleteDesign', 'designOptions', 'prestigeOf', 'MAX_DESIGNS', 'propertyValue', 'propertyPosition', 'propertyDeals', 'propertyDeal', 'propertyWeek', 'rentFor', 'propertyPanel', 'loansOn', 'propertyDebt', 'PROPERTY_LTV', 'accrueConstructionLoans', 'clubStake', 'resolveRelocationVote', 'fileRelocation', 'announceHomeBuild', 'processHomeBuild', 'withdrawHomeBuild', 'syncNewProjects', 'jumpTo', 'undrawnDebt', 'debtRoom', 'operatingCapacity', 'closedSeats', 'renovationPlan', 'renovationTerms', 'startRenovation', 'renovationBlock', 'RENOVATION_ACTIONS', 'projectById', 'liveProjects', 'processDevelopment', 'renovationPanel', 'projectsPanel', 'installedOf', 'busyActions', 'cancelRenovations', 'designerPanel', 'designerChange', 'stadiumView', 'designSeats', 'namingValue', 'openTalks', 'counterDeal', 'signDeal', 'walkDeal', 'dealOf', 'cityMood', 'siteHold', 'retentionOffer', 'acceptCity', 'STAY_SEASONS', 'buyLand', 'cancelLand', 'sellLand', 'landPrice', 'landBlock', 'landLeakChance', 'LAND_RESALE', 'tempHome', 'TEMP_HOMES', 'processBuilds', 'delayBuilds', 'BUILD_SEASONS', 'gate', 'rightsContext', 'leagueUi:()=>leagueUi', 'aiRelocations', 'aiMoveCandidates', 'fileRelocation', 'withdrawRelocation', 'relocationBlock', 'relocationCosts', 'realignmentPlan', 'applyIdentity', 'relocationLean', 'freeNicknames', 'groups', 'KNOWN_MARKETS', 'RELOCATION_FILING', 'LEGACY_COLLEGES', 'COLLEGE_TIERS', 'collegeTier', 'makeSlate', 'openRenewals', 'contestFor', 'stationRange', 'bidCap', 'shiftFans', 'OPEN_MARKETS', 'RELOCATION_MARKETS', 'clubCap', 'clubsIn', 'marketRoom', 'TWO_CLUB_MARKETS', 'openSecondSlots', 'SHARE_RESIST', 'mapLabels', 'sponsorLogoBody', 'save', 'saveMessage', 'storageKey', 'newSave', 'playWeek', 'upgrade', 'validateSave', 'readSaveFile',
  'embeddableJson', 'tradeQuote', 'counterTrade', 'resolveOffer', 'ownedPicks', 'pickKey', 'describeEvent',
  'rosterView', 'ownershipDesk', 'cur', 'clubs', 'SCHEMA_VERSION', 'eventTag', 'crestHtml',
  'authorizeVisit', 'cancelVisit', 'commissionStudy', 'stadiumView', 'relocationView', 'ownershipDesk', 'siteById', 'officialById',
  'fundProject', 'askCity', 'acceptCity', 'declineCity', 'cityBlock', 'cityLeverage', 'projectCost', 'projectBlock', 'projectDef', 'PROJECTS', 'gate', 'declineProject', 'startNaming', 'approveNaming', 'declineNaming', 'financesView', 'facilitiesView', 'financeUi', 'setLossPolicy', 'injuryFactor', 'payroll', 'levelOf', 'tierOf', 'setCafeteria', 'clubAppeal', 'hasFamily', 'cafeteriaNet', 'appealParts', 'canFund', 'investFacilities', 'facilityNamingOffer', 'signFacilityNaming', 'declineFacilityNaming', 'appealStanding', 'leagueAppeal', 'clubTiers', 'setGameDay', 'defaultGameDay', 'ticketsOpen', 'typicalSeat', 'typicalParking', 'parkingSpaces', 'SEAT_TIERS', 'MENU',
  'ensureContest', 'submitBid', 'withdrawBid', 'lockRights', 'unlockRights', 'settleInterim', 'setPlayerVote', 'staffView', 'callOwner', 'setPlayerVote', 'ownerLean', 'coverage', 'coverageText', 'slotFor', 'voronoiCells', 'mapPoints', 'leagueView', 'drawMap',
  'standings', 'advance', 'jumpTo', 'jumpTargets', 'advanceLabel', 'weekLabel', 'now', 'seedsFor', 'playoffStatus', 'draftOrder', 'draftAvailable', 'ownerPick', 'simToMyPick', 'draftView', 'scoreboard', 'bracketView', 'bracketOf', 'bracketUi', 'MILESTONES', 'SEASON_TICKS', 'personnel',
  'restructure', 'restructureSavings', 'releaseCost', 'trueGrade', 'scoutProspect', 'toggleWatch', 'setScoutAssign', 'scoutingReport', 'pointsPerWeek', 'rookieFrom', 'draftUi', 'priceFor', 'aiTradeIdea', 'leagueView', 'rivalFactor', 'executeTrade', 'gmTradeIdea', 'aiOfferIdea', 'needsCall', 'tradeRead', 'tradeDispute', 'proposeTrade', 'tradeWindow', 'processTradeTalk', 'starterIds', 'tradeSummary', 'activesFor', 'inactivesFor', 'moveDepth', 'resetDepth', 'toggleActive', 'placeOnIR', 'activateFromIR', 'canReturn', 'promote', 'releasePractice', 'fillPractice', 'poachPractice', 'practiceOf', 'rosterCount', 'rosterAlerts', 'manageRoster', 'depthView', 'staffReview', 'trackStarts', 'evaluateCommitment', 'finishMedicalWeek', 'clubUnits', 'devFactor', 'perceivedGrade', 'fireStaff', 'interview', 'hire', 'staffView', 'setDirective', 'propose', 'expireProposals', 'footballPriorities', 'approveProposal', 'declineProposal', 'bestFor', 'negotiationView', 'carousel', 'fillOpenings', 'hcOf', 'gmOf', 'weekLines', 'tradeFactor', 'developPlayers', 'rngFor', 'utility', 'agentRead', 'counterTerms', 'priorityFor', 'askFor', 'tagPlayer', 'tagAmount', 'exerciseOption', 'optionAmount', 'limitFor', 'prepayToFloor', 'termsNeeded', 'contractSurplus', 'marketValue', 'salaryScale', 'positions', 'pickWorth', 'pickOverall', 'slotValue', 'franchiseIds', 'sellerPremium', 'heldStarter', 'playerValue', 'pickPackage', 'stayVerdict', 'underpaid', 'reworkBudget', 'staffRework', 'resignExpiring', 'aiMakeRoom', 'majorPlayer', 'reportInjury', 'medicalHtml', 'aroundLeagueHtml', 'aroundLeague', 'injuryRisk', 'ageOneYear', 'durabilityOf', 'retireChance', 'injuryAgeRisk', 'makeDraft', 'INJURIES', 'INJURY_RATE', 'injure', 'seasonLeft', 'campInjuries', 'finishMedicalWeek', 'describeEvent', 'contractDemands', 'processAgency', 'nextYearCommitted', 'reworkHit', 'careerWeeksMissed', 'healWeek', 'releasePlayer', 'reworkContract', 'HOLDOUT_WEEKS', 'clubAppeal', 'leagueAppeal', 'hasFamily', 'priorityFor', 'CAP_FLOOR', 'capHit', 'capRoom', 'committed', 'deadIfCut', 'ownerRelease', 'extendPlayer', 'extensionTerms', 'makeOffer', 'withdrawOffer', 'setGmHandles', 'rookieTerms', 'contractsView', 'contractsUi', 'termsHit', 'tradeQuote',
  'playGame', 'rngFor', 'statLine', 'statEdge', 'statText', 'statNote', 'statLeaders', 'perceivedRating', 'tradeValue', 'leadersView', 'broadcastView', 'bcDrive', 'canWatch', 'bc', 'broadcast:()=>broadcastGame',
  'live:()=>({save,saveMessage})', 'inkable', 'contrast', 'setTeamColors', 'routeOf', 'routeFromHash', 'hashOf', 'navHtml', 'SECTIONS', 'VIEWS', 'ownersView', 'marketsView', 'newsView', 'newsUi', 'depthUi', 'DEPTH_PANES', 'dueBy', 'scoreboardCells', 'confirmHtml', 'pendingItems', 'tradesView', 'urgency', 'findPlayer', 'findPlayers', 'playerView', 'showPlayer', 'playerFromHash', 'card:()=>({cardPlayer,cardTab})', 'draftBook', 'corkBoard', 'clipboard', 'draftGroupOf', 'clubView', 'clubsView', 'clubFromHash', 'standingsView', 'setClub:(id,t)=>{selected=id;clubTab=t;}', 'setCard:(id,t)=>{cardPlayer=id;cardTab=t||"overview";}'];
NAMES.push('MAP', 'MAP_INSETS', 'insetAt', 'project');
NAMES.push('siteWeek', 'answerSiteIssue', 'recoverTime', 'recoverable', 'setSitePayer', 'constructionPanel', 'projectProgress', 'phaseIndex', 'phasesOf', 'WORK_ISSUES', 'slipBehindBuilds', 'openSiteIssues', 'overtimeRate', 'issueTerms', 'openingLocked', 'BUILD_FLOAT', 'ISSUE_WEEKS', 'SEASON_TICKS', 'workWeek', 'openHomeStadium');
NAMES.push('aiHomeBuilds', 'aiHomeNeed', 'aiHomeBuildOf', 'processAiHomeBuilds', 'openAiHomeStadiums', 'delayAiHomeBuilds', 'clubStadiumText', 'AI_HOME_FROM', 'newStadiumSection', 'homeBuildTerms', 'announceHomeBuild', 'withdrawHomeBuild', 'homeBuildCosts', 'homeBuildBlock', 'ballotLean', 'openHomeStadium', 'delayHomeBuild', 'HOME_SITES', 'HOME_BOND_SEASONS', 'REFERENDUM_WEEKS', 'leaseRent');
NAMES.push('menuActionsHtml', 'menuPanelHtml', 'menuUi', 'hasSave', 'startNewGame', 'openMenu', 'closeMenu', 'menu:()=>menuOpen', 'pending:()=>pendingImport',
  'possessive', 'V32_BY_NAME', 'CHAMPIONSHIP', 'CLUB_ART', 'defaultArt', 'logoSrc', 'wordmarkHtml', 'franchiseArt', 'artRetired', 'artNoteHtml', 'claimPickerHtml', 'pickClaim', 'matchupHtml', 'championCardHtml', 'brandPreviewHtml', 'teamInk', 'teamVars',
  'kitsOf', 'kitsOk', 'kitSvg', 'kitHex', 'gameKits', 'defaultKits', 'brandDraftOf', 'syncKits', 'cleanKits', 'cloneKits', 'altFrom', 'kitInput', 'kitAction', 'brandUi', 'BRAND_KIT_COST', 'ALT_KIT_LIFT', 'ALT_KIT_LIFTS', 'nextOwnerGame', 'confirmHtml', 'setWear:v=>{wearPick=v}', 'broadcastGame:()=>broadcastGame', 'playWeek', 'UNI', 'kitHover', 'cleanKitSet', 'kitNumber', 'subLogoOf', 'kitLogos', 'SCHEMA_VERSION', 'MILESTONES', 'CUP_WEEK', 'PRESEASON_TICKS', 'scheduleBody', 'makePreseason', 'clubView', 'brandBlock', 'CONFERENCES', 'divisionName', 'confName', 'groups', 'teamName', 'byId', 'applyIdentity', 'upgrade', 'validateSave', 'league', 'ROUND_NAMES',
  'startPatch', 'approvePatch', 'declinePatch', 'patchValue', 'patchPanel', 'SPONSOR_POOL', 'CATEGORY_LABEL', 'eligibleSponsors', 'sponsoredName', 'SHADY_MOOD_HIT', 'newLeagueYear', 'sponsorYear', 'processRivalPatches', 'rivalPatchChance', 'leaguePatchesHtml', 'processRivalNaming', 'rivalNamingChance', 'ageRivalNaming', 'sponsorOf', 'REAL_HOMES', 'HONOREES', 'HONOR_FORMATS', 'finalName', 'cupHost', 'finalLabel', 'CUP_HOSTS', 'ngaTitle', 'CLUB_HISTORY', 'recordOf', 'historyBody', 'playedSeasons', 'liveSeason', 'cupOf', 'clubView', 'selectClub:id=>{selected=id;}', 'setClubTab:k=>{clubTab=k;}', 'seasonReview', 'processCollapses', 'collapseSponsor', 'collapseChance', 'sponsorDeals', 'COLLAPSE_SCANDAL_MOOD', 'financeEventText', 'processNaming', 'honorStadium', 'rollHonoree', 'honorName', 'HONOR_MOOD', 'CLUB_RATINGS_2025', 'startingRatings', 'UNIT_BAND', 'STAFF_BAND', 'ratingRows', 'ratingsView', 'setRatings:(k,c)=>{ratingsSort=k;ratingsConf=c;}', 'SECTIONS', 'ownHistoryView', 'navigate', 'tab:()=>tab', 'hashOf', 'esc');
// The page ships with art for the clubs that have it (CLUB_ART). Tests start from none and add what they need, so
// they do not shift as more art lands; 'club art: the shipped list' checks the real one.
const loadWithArt = opts => loadGame(GAME, { exportNames: NAMES, ...opts });
const load = opts => { const g = loadWithArt(opts); for (const k of Object.keys(g.api.CLUB_ART)) delete g.api.CLUB_ART[k]; return g; };
// The v70 build, the last on the 18-week calendar. Tests that carry a save from an older build and check it plays out
// the same compare against it: v71 changed the season itself (20 weeks, 18 games, a 52-tick clock), on purpose.
const loadV70 = () => { const g = loadGame(path.join(FIX, 'v70-season-desk.html'), { exportNames: NAMES }); for (const k of Object.keys(g.api.CLUB_ART ?? {})) delete g.api.CLUB_ART[k]; return g; };
// A club's home as one record (the game's venueOf view over its stadium and lease); any loaded build reads any save.
const venueApi = load().api;
const venue = (S, id) => venueApi.venueOf(S, id);
const venueEntries = S => venueApi.clubs.map(t => [t.id, venue(S, t.id)]);
const playSeason = (api, S) => { while (api.cur(S).completed < api.cur(S).weeks.length) api.playWeek(S); return S; };

// v31 adds the cafeteria, a tier on every project, and two new team facilities; v32 adds the other clubs'
// facilities, wear clocks, the analytics department and facility naming. Upgrade tests that compare whole saves
// set those aside.
const untier = y => {
  delete y.facilities;
  if (!y.finance) return;
  delete y.finance.cafeteria; delete y.finance.facilityNaming;
  y.finance.projects = y.finance.projects.filter(p => !['equipment', 'family', 'analytics'].includes(p.id));
  for (const p of y.finance.projects) { delete p.level; delete p.installed; }
};

// v37 adds a new stadium at home and the season of a lost ballot. Upgrade tests that compare whole saves set those aside.
// v38 adds the other clubs' new stadiums at home, and v39 the owner's game-day prices.
// v41 adds Honolulu, Halifax and Anchorage, v52 Edmonton and Ottawa, and v53 Memphis: their broadcast records, contests,
// officials and sites. v53 also gives Chicago and San Francisco offers for a second club.
// v44 adds the jersey patch, empty until the owner sells it; v45 the other clubs' patches.
const V41_MARKETS = ['honolulu', 'halifax', 'anchorage', 'edmonton', 'ottawa', 'memphis', 'chicago', 'san-francisco'];
// v57 splits site offers into permanent land (world.sites, from a curated roster) and offers on it (world.offers),
// and opens Hampton Roads, Milwaukee and Raleigh to relocation. Upgrade tests from before it compare each offer with
// its land's facts, leave out the names and transit labels the roster replaced, and set the new markets aside.
const V57_MARKETS = ['hampton-roads', 'milwaukee', 'raleigh'];
// v60 makes construction development projects (world.projects): builds name theirs, a stadium improvement under
// way keeps its weeks there, and parts record when they were installed. Upgrade tests from before set those aside.
const unproject = y => {
  if (!y || typeof y !== 'object') return y;
  const W = y.world;
  for (const p of y.finance?.projects ?? []) if (p.projectId) { const P = W?.projects?.[p.projectId]; if (P) p.weeksLeft = P.schedule.weeks - P.schedule.done; delete p.projectId; }
  for (const b of [...(y.builds ?? []), y.stadium?.homeBuild, ...(y.homeBuilds ?? [])]) if (b) delete b.projectId;
  if (W) { delete W.projects; delete W.nextProjectId; for (const st of Object.values(W.stadiums ?? {})) delete st.components?.installed; }
  // v61: buildings' books, property loans, one property deal a season, and borrowing marked as taken up front.
  if (W) { delete W.loans; delete W.nextLoanId; for (const st of Object.values(W.stadiums ?? {})) delete st.books; }
  // v62: each building's wear and maintenance policy, the parking it has off its own land, and game-day staffing.
  if (W) for (const st of Object.values(W.stadiums ?? {})) { delete st.wear; if (st.maintenance) st.maintenance = 'routine'; if (st.components?.outside) delete st.components.outside.lots; }
  if (y.stadium) delete y.stadium.ops;
  // v63: outside organizations and the owner's tenant offers.
  if (W) delete W.orgs;
  // v68: the owner's city puts its own sites on the table for a new stadium at home.
  if (W) { if (W.offers) W.offers = W.offers.filter(o => !o.home); if (W.markets) W.markets = W.markets.filter(m => !m.home); }
  if (y.stadium) delete y.stadium.tenancy;
  // v64: competing venues, major events, developments, and the owner's partner tries.
  if (W) { delete W.venues; delete W.majors; delete W.developments; delete W.nextDevelopmentId; }
  if (y.stadium) delete y.stadium.business;
  // v65: permanent names, scheduled dispositions, the city's claims and the owner's legacy counters.
  if (W) for (const st of Object.values(W.stadiums ?? {})) { delete st.permanentName; st.disposition = null; }
  if (y.stadium) delete y.stadium.claims;
  delete y.legacy;
  // v67: AI owners' property accounts and moves into standing stadiums.
  if (W) { delete W.aiFunds; delete W.moveIns; }
  // v66: management policy, alerts, proposals and property reports.
  if (y.stadium) { delete y.stadium.policy; delete y.stadium.alerts; delete y.stadium.proposals; delete y.stadium.reports; }
  if (y.stadium) { delete y.stadium.propertySeason; if (y.stadium.application?.paid) delete y.stadium.application.paid.upfront; if (y.stadium.homeBuild?.paid) delete y.stadium.homeBuild.paid.upfront; }
  return y;
};
const unsite = y => {
  unproject(y);
  const W = y?.world;
  if (!W?.sites) return y;
  if (!Array.isArray(W.sites)) {
    const land = W.sites;
    W.sites = W.offers.filter(o => !V57_MARKETS.includes(o.marketId)).map(o => {
      const x = { ...o, acres: land[o.siteId].acres, maxSeats: land[o.siteId].maxSeats, infraTrue: land[o.siteId].infraTrue, issue: land[o.siteId].issue };
      delete x.siteId; return x;
    });
    delete W.offers;
    W.markets = W.markets.filter(m => !V57_MARKETS.includes(m.id));
  }
  for (const st of Object.values(W.stadiums ?? {})) delete st.siteId;
  for (const x of W.sites) { delete x.name; delete x.transit; }
  if (y.stadium) { delete y.stadium.designs; delete y.stadium.nextDesignId; } // v59's saved designs
  return y;
};
const sitesAsBefore = y => unsite(JSON.parse(JSON.stringify(y))).world.sites;
const unmarket = y => {
  unsite(y);
  if (y?.league?.markets) for (const id of V41_MARKETS) delete y.league.markets[id];
  if (Array.isArray(y?.league?.contests)) y.league.contests = y.league.contests.filter(c => !V41_MARKETS.includes(c.marketId));
  if (y?.world) { y.world.markets = y.world.markets.filter(m => !V41_MARKETS.includes(m.id)); y.world.sites = y.world.sites.filter(x => !V41_MARKETS.includes(x.marketId) && !/-\d+$/.test(x.id)); } // and v45's reopened offers in a two-club market
  return y;
};
// v54 retires free agents past retirement age (36, or 39 for kickers, punters, snappers and quarterbacks).
const unretire = y => {
  if (!Array.isArray(y?.fa?.pool)) return y;
  y.fa.pool = y.fa.pool.filter(p => p.age - (['K', 'P', 'LS', 'QB'].includes(p.pos) ? 3 : 0) < 36);
  for (const id of Object.keys(y.fa.offers ?? {})) if (!y.fa.pool.some(p => p.id === id)) delete y.fa.offers[id];
  return y;
};
// v55 keeps constant dollars: a save whose cap had grown has its cap money rebased to today's dollars. Upgrade tests
// that compare whole saves rebase the old copy the same way (a no-op on a save already in today's dollars).
let capApi = null;
const rebaseCap = y => { if (y?.cap) { (capApi ??= loadGame(GAME, { exportNames: ['rebaseCapMoney'] }).api).rebaseCapMoney(y); unV75(y); } return y; };
// v47 brings in the league's record: real stadium names, opening years and seats, and the record's naming deals.
// Upgrade tests from before it compare everything else.
// v54 splits each club's lease record into a stadium and a lease. Upgrade tests from before it compare the club's
// home as one record, and a left-behind building by name and seats.
const unproperty = y => {
  const W = y?.world;
  if (!W?.stadiums) return y;
  const legacy = Object.fromEntries(venueApi.clubs.filter(t => W.homes[t.id]).map(t => { const v = JSON.parse(JSON.stringify(venue(y, t.id))); delete v.siteId; return [t.id, v]; })); // v57's sites
  for (const m of W.markets) if (m.leftBehind?.stadiumId) { const st = W.stadiums[m.leftBehind.stadiumId]; m.leftBehind = { stadium: st.name, capacity: venueApi.capacityOf(st) }; }
  for (const b of y.builds ?? []) if (b.temp) delete b.temp.stadiumId;
  delete W.stadiums; delete W.homes; delete W.entities; delete W.nextStadiumId; delete W.nextLeaseId;
  W.leases = legacy;
  return y;
};
const unrecord = y => {
  unproject(y);
  unproperty(y);
  if (y?.league) delete y.league.naming;
  for (const L of Object.values(y?.world?.leases ?? {})) { delete L.stadium; delete L.opened; delete L.capacity; }
  if (y?.finance?.naming?.deal) delete y.finance.naming.deal.originalName;
  if (y?.stadium) { delete y.stadium.honoredSeason; delete y.stadium.designs; delete y.stadium.nextDesignId; } // v48, and v59's saved designs
  if (y?.league) delete y.league.collapsed; // v49
  delete y?.cupHosts; // v51
  unmarket(y); // v52 and v53
  unretire(y); // v54
  rebaseCap(y); // v55
  // v51: the final is the Leagues' Cup, numbered by season, wherever its name was written.
  const final = v => { if (!v || typeof v !== 'object') return; for (const [k, x] of Object.entries(v)) if (typeof x === 'string') v[k] = x.replace(/NGA Championship|Leagues’ Cup(?: [IVXLC]+)?/g, 'FINAL'); else final(x); };
  final(y);
  return y;
};
// v71 lengthened the season (20 weeks, a 52-tick clock): an upgraded save has its clock two ticks later from the
// Wild Card round on, and a season in progress two open weeks at the end. Upgrade tests that compare whole saves
// read an upgraded copy back on the old clock (pre71), so each still checks only its own step.
const V71_KEYS = new Set(['tick', 'week', 'expiresWeek', 'dueWeek', 'voteWeek', 'deadlineWeek', 'startedWeek', 'filedWeek', 'due', 'ordered']);
// v72 gave head coaches careers and hidden traits; unV72 takes them off again so older upgrade tests compare their own step.
// v73 gave every lease its term; unV73 takes it off again so older upgrade tests compare their own step.
// v74 turned talks into negotiations; unV74 puts the old empty talks back so older upgrade tests compare their own step.
// v76 recalibrated the salary scale to its steeper curve and dated player agency (cap.agencySince); unV75 sets both aside on both sides so older upgrade
// tests compare their own step.
const unV75 = y => { if (y?.cap) { delete y.cap.scale; delete y.cap.agencySince; } return y; };
const unV74 = y => {
  y = unV75(y);
  if (!(y?.migrations ?? []).some(m => m.from === 73) || !y.stadium) return y;
  delete y.stadium.deals; delete y.stadium.cities; y.stadium.talks = null;
  return y;
};
const unV73 = y => {
  y = unV74(y);
  if (!(y?.migrations ?? []).some(m => m.from === 72)) return y;
  for (const L of Object.values(y.world?.leases ?? {})) delete L.term;
  return y;
};
const unV72 = y => {
  y = unV73(y);
  if (!(y?.migrations ?? []).some(m => m.from === 71)) return y;
  for (const C of Object.values(y.staff?.clubs ?? {})) for (const p of [C?.hc, C?.gm]) if (p) for (const k of ['career', 'traits', 'revealed', 'scheme']) delete p[k];
  if (y.staff?.president) y.staff.president = { name: y.staff.president.name };
  if (y.staff?.market) delete y.staff.market.president;
  for (const c of [...(y.staff?.market?.hc ?? []), ...(y.staff?.market?.gm ?? [])]) {
    delete c.career; delete c.traits; delete c.scheme;
    if (c.interview?.asked) c.interview = { statements: c.interview.statements, commitments: c.interview.commitments };
  }
  return y;
};
const pre71 = x => {
  const y = unV72(JSON.parse(JSON.stringify(x)));
  if (!(y?.schemaVersion >= 71) || !(y.migrations ?? []).some(m => m.from === 70)) return y;
  const walk = v => {
    if (Array.isArray(v)) return v.forEach(walk);
    if (!v || typeof v !== 'object') return;
    for (const [k, n] of Object.entries(v)) {
      if (typeof n === 'number' && V71_KEYS.has(k) && !(k === 'due' && 'reason' in v) && Number.isInteger(n) && n >= 21) v[k] = n - 2;
      else if (n && typeof n === 'object') walk(n);
    }
  };
  walk(y);
  for (const p of [...Object.values(y.rosters ?? {}).flat(), ...(y.practice ? Object.values(y.practice).flat() : [])]) if (p?.ir && Number.isInteger(p.ir.since) && p.ir.since >= 21) p.ir.since -= 2;
  for (const s of y.seasons ?? []) while (s.weeks.length > 18 && !s.weeks[s.weeks.length - 1].length) s.weeks.pop();
  y.migrations = y.migrations.filter(m => m.from !== 70);
  return y;
};
const unhome = y => { if (y?.stadium) { delete y.stadium.homeBuild; delete y.stadium.ballotSeason; } delete y.homeBuilds; if (y?.finance) { delete y.finance.gameDay; delete y.finance.patch; } if (y?.league) { delete y.league.patches; delete y.league.naming; } return unmarket(y); };

// v33 renames the conferences (Charter, Union -> AGC, NGC) and the final (Championship Game -> NGA Championship).
// Upgrade tests that compare whole saves put the old copy in those terms too.
const nga = y => {
  const conf = { Charter: 'AGC', Union: 'NGC' };
  const walk = v => {
    if (Array.isArray(v)) return v.forEach(walk);
    if (!v || typeof v !== 'object') return;
    for (const [k, x] of Object.entries(v)) {
      if (k === 'conference' && conf[x]) v[k] = conf[x];
      else if (k === 'division' && typeof x === 'string') v[k] = x.replace(/^(Charter|Union) /, (_, c) => conf[c] + ' ');
      else if (k === 'seeds' && x && typeof x === 'object' && !Array.isArray(x)) v[k] = Object.fromEntries(Object.entries(x).map(([c, ids]) => [conf[c] ?? c, ids]));
      else if (k === 'finish' && typeof x === 'string') v[k] = x.replace(/Championship Game$/, 'NGA Championship');
      else if (k === 'name' && x === 'Championship Game') v[k] = 'NGA Championship';
      else walk(x);
    }
  };
  walk(y);
  return y;
};

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

// ---- 1. Save wrapper, migrations, validation on every load ----------------
test('a new save validates', () => {
  const { api } = load();
  assert.deepEqual(api.validateSave(api.save), []);
  assert.equal(api.save.schemaVersion, api.SCHEMA_VERSION);
});

test('schedule: 18 games per club, two byes, nobody twice in a week, division home and away', () => {
  const { api } = load();
  for (let n = 0; n < 50; n++) {
    const s = api.cur(api.newSave());
    const count = {}, division = {};
    for (const week of s.weeks) {
      const seen = new Set();
      for (const g of week) {
        for (const id of [g.home, g.away]) { assert(!seen.has(id)); seen.add(id); count[id] = (count[id] || 0) + 1; }
        const [h, a] = [g.home, g.away].map(id => api.clubs.find(t => t.id === id));
        if (h.conference === a.conference && h.division === a.division) division[g.home + '>' + g.away] = true;
      }
    }
    assert(Object.values(count).every(c => c === 18));
    assert.equal(Object.keys(division).length, 8 * 12); // each ordered pair inside each division, once
    assert.equal(s.weeks.length, 20);
    for (const t of api.clubs) {
      assert.equal(s.weeks.filter(w => !w.some(g => g.home === t.id || g.away === t.id)).length, 2, 'two byes');
      assert.equal(s.weeks.flat().filter(g => g.home === t.id).length, 9, 'nine at home');
    }
  }
});

test('v1 browser save migrates on boot, keeps progress, and keeps a backup', () => {
  const storage = memoryStorage({ 'cgl.regular-season.v1.default': v1Save });
  const { api } = load({ storage });
  const old = JSON.parse(v1Save);
  assert.match(api.saveMessage, /Upgraded this browser save from format v1/);
  assert.equal(api.save.club, old.office.club);
  assert.equal(api.cur().completed, old.completed);
  assert.deepEqual(pre71(api.save).seasons[api.save.seasonIndex].weeks, old.weeks);
  assert.equal(storage.getItem('cgl.save.default.before-v' + api.SCHEMA_VERSION), v1Save);
  assert.equal(storage.getItem('cgl.regular-season.v1.default'), v1Save, 'old key left untouched');
  assert.equal(JSON.parse(storage.getItem('cgl.save.default')).schemaVersion, api.SCHEMA_VERSION);
  assert.equal(api.save.offer.status, 'opening', 'open quote carried over');
});

test('second boot reads the migrated save, not the legacy key', () => {
  const storage = memoryStorage({ 'cgl.regular-season.v1.default': v1Save });
  const first = load({ storage }).api;
  const s = first.save;
  first.playWeek(s);
  storage.setItem('cgl.save.default', JSON.stringify(s));
  const second = load({ storage }).api;
  assert.equal(second.cur().completed, JSON.parse(v1Save).completed + 1);
  assert.equal(second.saveMessage, 'Saved in this browser.');
});

test('v1 staff sentences become structured events and read the same', () => {
  const { api } = load();
  const S = api.upgrade(JSON.parse(v1Save)).save;
  const old = JSON.parse(v1Save).office.notes;
  assert.equal(S.events.length, old.length);
  assert(S.events.every(e => e.type !== 'legacy'), 'every v1 sentence parsed');
  const trades = S.events.filter(e => e.type === 'trade');
  assert.equal(trades.length, 3);
  const swap = trades.find(e => e.outgoing);
  assert.equal(swap.seller, 'club-21');
  assert.equal(swap.pick.round, 2);
  assert(swap.incoming.id, 'incoming player linked to a roster id');
  // Newest-first notes map to oldest-first events with identical wording
  // (the hand-added pre-labelling note gains a position label).
  const rendered = [...S.events].reverse().map(api.describeEvent);
  old.forEach((n, i) => {
    if (/^Acquired [A-Z][a-z]/.test(n.text)) assert.match(rendered[i], /^Acquired [A-Z]+ /);
    else assert.equal(rendered[i], n.text.replace(/(?<=from |with )[A-Z][A-Za-z ]+?(?=( for |\.$))/, name => api.teamName(api.V32_BY_NAME.get(name)))); // clubs go by their NGA names
  });
});

test('v1 downloaded season copy imports through Load save', () => {
  const { api } = load();
  const S = api.readSaveFile(v1Copy);
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert.equal(api.cur(S).completed, JSON.parse(v1Save).completed);
});

test('opening a v1 copy file boots it into its own slot', () => {
  const embedded = v1Copy.match(/id="initialSeason"[^>]*>([\s\S]*?)<\/script>/)[1];
  const { api } = load({ embedded });
  const old = JSON.parse(v1Save);
  assert.equal(api.storageKey, 'cgl.save.' + old.saveId + '.' + old.completed);
  assert.equal(api.cur().completed, old.completed);
});

test('every load path validates: corrupt browser save is set aside, not run', () => {
  const bad = JSON.parse(v1Save); bad.weeks[0][0].home = 'club-99';
  const storage = memoryStorage({ 'cgl.save.default': JSON.stringify({ ...load().api.save, seasons: 'nope' }), 'cgl.regular-season.v1.default': JSON.stringify(bad) });
  const { api } = load({ storage });
  assert.match(api.saveMessage, /could not be opened because No seasons are recorded\. It was set aside/);
  assert.match(api.saveMessage, /A new season has started\./);
  assert([...storage.data.keys()].some(k => k.startsWith('cgl.save.default.unreadable-')));
  assert.equal(api.cur().completed, 0);
  assert.throws(() => api.upgrade(bad), /unknown club/);
});

test('saves from a newer build are refused with a clear reason', () => {
  const { api } = load();
  assert.throws(() => api.upgrade({ ...api.save, schemaVersion: 99 }), /newer build/);
  assert.throws(() => api.upgrade({ hello: 1 }), /not a league save/);
});

// ---- 2. Structured events, escaping ---------------------------------------
test('hostile and punctuated names are escaped on render', () => {
  const { api } = load();
  const p = api.save.rosters['club-01'][0]; // rosterView shows the selected club, club-01 on boot
  p.name = '<img src=x onerror=alert(1)> "Guarantees" & Co';
  const html = api.rosterView();
  assert(!html.includes('<img'));
  assert(html.includes('&lt;img src=x onerror=alert(1)&gt; &quot;Guarantees&quot; &amp; Co'));
});

test('season copies survive names containing </script> and quotes', () => {
  const { api } = load();
  const S = api.save;
  S.rosters['club-01'][0].name = 'Bo "The Closer" </script><b>Jones';
  const page = '<html><script id="initialSeason" type="application/json">' + api.embeddableJson(S) + '</script></html>';
  assert.equal(api.readSaveFile(page).rosters['club-01'][0].name, 'Bo "The Closer" </script><b>Jones');
});

test('import still rejects prototype-polluting keys', () => {
  const { api } = load();
  const page = '<script id="initialSeason">{"__proto__":{"x":1}}</script>';
  assert.throws(() => api.readSaveFile(page), /invalid season data/);
});

// ---- 3. Seeded randomness --------------------------------------------------
test('same seed, same season; different seed, different season', () => {
  const { api } = load();
  const a = playSeason(api, api.newSave(12345)), b = playSeason(api, api.newSave(12345)), c = playSeason(api, api.newSave(54321));
  assert.equal(JSON.stringify(a), JSON.stringify(b));
  assert.notEqual(JSON.stringify(a.seasons), JSON.stringify(c.seasons));
});

test('reloading mid-season does not change what happens next', () => {
  const { api } = load();
  const S = api.newSave(777); S.club = 'club-06';
  for (let i = 0; i < 5; i++) api.playWeek(S);
  const reloaded = api.upgrade(JSON.parse(JSON.stringify(S))).save;
  playSeason(api, S); playSeason(api, reloaded);
  assert.equal(JSON.stringify(S), JSON.stringify(reloaded));
});

// ---- 4. Overtime and seller roster needs -----------------------------------
test('ties are rare once overtime exists', () => {
  const { api } = load();
  let games = 0, ties = 0, ot = 0;
  for (let n = 1; n <= 300; n++) {
    for (const g of playSeason(api, api.newSave(n)).seasons[0].weeks.flat()) {
      games++; if (g.ot) ot++; if (g.score[0] === g.score[1]) ties++;
    }
  }
  console.log(`      ${games} games · overtime ${(100 * ot / games).toFixed(1)}% · ties ${(100 * ties / games).toFixed(2)}%`);
  assert(ties / games < 0.01);
});

test('a club will not sell its only kicker for a pick, but will take a kicker back', () => {
  const { api } = load();
  const S = api.newSave(42); S.club = 'club-06';
  const theirK = S.rosters['club-29'].find(p => p.pos === 'K');
  const ourK = S.rosters['club-06'].find(p => p.pos === 'K');
  api.tradeQuote(S, 'club-29', theirK.id);
  assert.equal(S.offer.status, 'needsDepth');
  assert.equal(S.offer.firm, false);
  api.counterTrade(S, 'none', api.pickKey(api.ownedPicks(S)[0]));
  assert.equal(S.offer.status, 'needsDepth', 'a better pick does not change the answer');
  api.counterTrade(S, ourK.id, api.pickKey(api.ownedPicks(S)[0]));
  assert.notEqual(S.offer.status, 'needsDepth');
  assert(S.offer.firm);
  api.resolveOffer(S, true);
  assert.equal(S.rosters['club-29'].filter(p => p.pos === 'K').length, 1);
  assert.equal(S.rosters['club-06'].filter(p => p.pos === 'K')[0].id, theirK.id);
  assert.equal(S.events.at(-1).type, 'trade');
});

test('ordinary depth trades still go through', () => {
  const { api } = load();
  const S = api.newSave(44); S.club = 'club-06';
  const wr = S.rosters['club-32'].filter(p => p.pos === 'WR').sort((a, b) => a.rating - b.rating)[0];
  api.tradeQuote(S, 'club-32', wr.id);
  assert.equal(S.offer.status, 'opening');
  api.resolveOffer(S, true);
  assert(S.rosters['club-06'].some(p => p.id === wr.id));
});



// ---- Stadium talks ---------------------------------------------------------
// The Stadium page shows one section at a time; tests read every section together.
const stadiumAll = api => ['overview', 'construction', 'building', 'property', 'business', 'renovate', 'newstadium', 'history'].map(v => api.stadiumView(v)).join('');
const owned = (seed = 11, club = 'club-06') => { const { api } = load(); const S = api.newSave(seed); S.club = club; return { api, S }; };
// The same seeded save, made the page's live save so views (stadiumView, financesView) render it.
const ownedLive = (seed = 11, club = 'club-06') => {
  const { api, S } = owned(seed, club);
  for (const k of Object.keys(api.save)) delete api.save[k];
  Object.assign(api.save, S);
  return { api, S: api.save };
};
const plan = (o = {}) => ({ who: 'president', discretion: 'quiet', ask: 'landTerms', signal: 'serious', ...o });

test('v2 save upgrades with markets, sites and leases, and nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v2Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert.equal(S.world.markets.filter(m => !m.home).length, 28, 'v57 adds Hampton Roads, Milwaukee and Raleigh');
  assert.equal(offers(S).length, 56);
  assert.equal(Object.keys(S.world.leases).length, 32);
  assert(offers(S).every(x => x.expiresWeek > old.seasons[0].completed), 'deadlines start after the current week');
  const without = (v, keys) => JSON.parse(JSON.stringify(v, (k, x) => (keys.includes(k) ? undefined : x)));
  for (const k of ['saveId', 'club', 'picks', 'events', 'revision']) assert.deepEqual(S[k], old[k], k);
  assert.deepEqual(without(pre71(S).seasons, ['tick']), old.seasons, 'seasons, apart from the new clock');
  assert.deepEqual(without(S.rosters, ['potential', 'contract']), old.rosters, 'rosters, apart from new potential ratings and contracts');
});

test('v2 browser save upgrades on boot and keeps a backup', () => {
  const storage = memoryStorage({ 'cgl.save.default': v2Save });
  const { api } = load({ storage });
  assert.match(api.saveMessage, new RegExp('from format v2 to v' + api.SCHEMA_VERSION));
  assert.equal(storage.getItem('cgl.save.default.before-v' + api.SCHEMA_VERSION), v2Save);
  assert.equal(api.save.club, 'club-06');
});

test('compare two sites, authorize a visit, advance, and get a report that follows the instructions', () => {
  const { api, S } = owned();
  const site = offers(S).find(x => x.kind === 'edge');
  const offer = site.publicOffer, parking = site.parking, warmth = api.officialById(S, site.sponsor).warmth;
  assert.equal(api.authorizeVisit(S, site.id, plan({ who: 'both', ask: 'publicMoney', signal: 'serious' })), 'invalid', 'money is for talks now');
  assert.equal(api.authorizeVisit(S, site.id, plan({ who: 'both', ask: 'landTerms', signal: 'serious' })), 'ok');
  assert.equal(api.authorizeVisit(S, offers(S)[0].id, plan()), 'busy', 'one visit a week');
  api.playWeek(S);
  const e = S.events.at(-1);
  assert.equal(e.type, 'visitReport');
  const text = api.describeEvent(e);
  assert.match(text, /together/);
  assert.match(text, /serious about moving/);
  assert.match(text, /kept it quiet/);
  assert.equal(site.publicOffer, offer, 'a visit does not move the money');
  assert(api.officialById(S, site.sponsor).warmth > warmth, 'going in person and serious warms them');
  assert(site.parking > parking);
  assert.match(text, new RegExp('parking share rose from \\$' + parking + 'M to \\$' + site.parking + 'M'));
  const fact = S.stadium.knowledge[0];
  assert.deepEqual(fact.knownBy.slice(0, 3), ['owner', 'president', site.sponsor]);
});

test('each priority changes what the visit gets', () => {
  const run = ask => { const { api, S } = owned(21); const site = offers(S)[2]; const before = { ...site }; api.authorizeVisit(S, site.id, plan({ ask })); api.playWeek(S); return { before, site, e: S.events.at(-1) }; };
  const l = run('landTerms'); assert(l.site.parking > l.before.parking);
  const h = run('listen'); assert(h.site.infraKnown); assert.equal(h.e.revealed.infra, h.site.infraTrue);
});

test('quiet visits by the president rarely leak; open visits with the owner usually do', () => {
  const leaks = p => { let n = 0; for (let seed = 1; seed <= 200; seed++) { const { api, S } = owned(seed); api.authorizeVisit(S, offers(S)[0].id, plan(p)); api.playWeek(S); if (S.events.find(e => e.type === 'visitReport').leaked) n++; } return n / 200; };
  const quiet = leaks({ who: 'president', discretion: 'quiet' }), loud = leaks({ who: 'owner', discretion: 'open' });
  console.log(`      leak rate · quiet president ${(quiet * 100).toFixed(0)}% · open owner ${(loud * 100).toFixed(0)}%`);
  assert(quiet < 0.15 && loud > 0.5);
});

test('a leak tells the press and the home city, and lowers home mood', () => {
  for (let seed = 1; seed < 50; seed++) {
    const { api, S } = owned(seed);
    api.authorizeVisit(S, offers(S)[0].id, plan({ who: 'owner', discretion: 'open' }));
    api.playWeek(S);
    const e = S.events.find(x => x.type === 'visitReport');
    if (!e.leaked) continue;
    assert(S.stadium.knowledge[0].knownBy.includes('press') && S.stadium.knowledge[0].knownBy.includes('home'));
    assert(S.stadium.homeAware && S.stadium.homeMood < 60);
    assert.match(api.describeEvent(e), /Cincinnati papers/);
    return;
  }
  assert.fail('no leak in 50 seeds');
});

test('a feasibility study reports true costs after two weeks', () => {
  const { api, S } = owned(5);
  const site = offers(S).find(x => x.issue) ?? offers(S)[0];
  assert.equal(api.commissionStudy(S, site.id), 'ok');
  api.playWeek(S);
  assert(!site.infraKnown);
  api.playWeek(S);
  assert(site.infraKnown && site.issueKnown);
  const e = S.events.find(x => x.type === 'studyReport');
  assert.equal(e.infra, site.infraTrue);
  if (site.issue) assert.match(api.describeEvent(e), new RegExp(site.issue.text));
});

test('sites no longer lapse: a whole season later every untaken site is still open', () => {
  const { api, S } = owned(8);
  const open = offers(S).filter(x => x.status === 'open').map(x => x.id);
  api.commissionStudy(S, open[0]);
  api.jumpTo(S, api.SEASON_TICKS + 1);
  for (const id of open) { const x = api.offerById(S, id); assert(x.status === 'open' || x.status === 'taken', id + ' is ' + x.status); }
  assert(!S.events.some(e => e.type === 'siteExpired'));
  assert(!api.pendingItems(S).some(x => x.id.startsWith('site-')));
});


test('the relocation page acts on one site, picked under Working on; Compare is only for comparing', () => {
  const { api, S } = readyLive();
  const ui = api.stadiumUi();
  const open = offers(S).filter(x => x.status === 'open');
  const pick = open[open.length - 1];
  ui.focus = pick.id;
  const html = api.relocationView();
  assert(html.includes('id="focusSite"') && html.includes('Working on'));
  for (const old of ['visitSite', 'talkSite', 'landSite', 'relocSite']) assert(!html.includes('id="' + old + '"'), old + ' is gone');
  assert.equal(ui.plan.site, pick.id); assert.equal(ui.talks.site, pick.id); assert.equal(ui.reloc.site, pick.id); assert.equal(ui.land.site, pick.id);
  assert(html.includes('Filing for the') && html.includes('only for comparing') && html.includes('data-focus='));
  assert(html.indexOf('Compare sites') < html.indexOf('Working on'), 'the comparison table sits above the site you are working on');
  // A site that has gone falls back to an open one.
  ui.focus = 'nowhere';
  api.relocationView();
  assert(open.some(x => x.id === ui.focus) && ui.reloc.site === ui.focus);
});


test('cancelling a planned visit leaves no trace in who knows', () => {
  const { api, S } = owned();
  api.authorizeVisit(S, offers(S)[1].id, plan());
  api.cancelVisit(S);
  assert.equal(S.stadium.knowledge.length, 0);
  assert.equal(S.stadium.visits.length, 0);
});

test('stadium pages render, with hostile official names escaped', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  S.world.markets[0].officials[0].name = '<b>Boss</b> "Hogg"';
  api.authorizeVisit(S, offers(S)[0].id, plan());
  const html = api.relocationView() + api.ownershipDesk();
  assert(!html.includes('<b>Boss'));
  assert(html.includes('Compare sites') && html.includes('Who knows') && html.includes('Visit to San Antonio this week'));
});


// ---- Money and authority ---------------------------------------------------
const mandate = (o = {}) => ({ minAnnual: 6, maxYears: 25, exclude: [], authority: 'sign', ...o });
const playAll = (api, S) => { while (api.cur(S).completed < api.cur(S).weeks.length) api.playWeek(S); };

test('v3 save upgrades with finances, and stadium talks survive', () => {
  const { api } = load();
  const old = JSON.parse(v3Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert.deepEqual(S.stadium, { ...old.stadium, application: null, coolingUntil: 0, city: { status: 'none' }, land: [], landBuy: null, deals: {}, cities: {}, stayUntil: 0, homeBuild: null, ballotSeason: 0, honoredSeason: 0, designs: [], nextDesignId: 1, propertySeason: 0, ops: { staffing: 'standard' }, tenancy: { offers: {}, folded: [] }, business: { tried: {} }, claims: [], policy: { preset: null, tenants: [], autoTenants: false, autoPartners: false, mandate: { minRent: 1, maxYears: 5 } }, alerts: {}, proposals: [], reports: [] });
  assert.deepEqual(S.world.markets.slice(0, old.world.markets.length), old.world.markets);
  assert.deepEqual(sitesAsBefore(S).slice(0, old.world.sites.length), sitesAsBefore(old));
  const homes = S => Object.fromEntries(venueEntries(S).map(([id, L]) => { const x = JSON.parse(JSON.stringify(L)); delete x.stadium; delete x.opened; delete x.capacity; delete x.siteId; return [id, x]; }));
  assert.deepEqual(homes(S), unrecord(JSON.parse(JSON.stringify(old))).world.leases);
  assert.equal(S.finance.ledger.length, 0);
  assert(S.finance.projects.every(p => p.status === 'proposed'));
  api.playWeek(S);
  assert.equal(S.finance.ledger.length, 1, 'reports start with the next played week');
});

test('every week posts an operating report, and the books balance', () => {
  const { api, S } = owned(31);
  const start = { club: S.finance.clubCash, owner: S.finance.ownerCash };
  playAll(api, S);
  const F = S.finance;
  assert.equal(F.ledger.length, 20);
  const result = F.ledger.reduce((a, x) => a + x.result, 0), income = F.ledger.reduce((a, x) => a + x.ownerIncome, 0);
  const borrowed = F.ledger.reduce((a, x) => a + x.borrowed, 0);
  assert(Math.abs(start.club + result + borrowed - F.clubCash) < 0.05, 'club cash = start + results + shortfall borrowing');
  assert(Math.abs(start.owner + income - F.ownerCash) < 0.05, 'owner cash = start + distributions');
  const homeWeeks = F.ledger.filter(x => x.lines.tickets > 0).length;
  assert(homeWeeks >= 8 && homeWeeks <= 9);
  for (const x of F.ledger) for (const v of Object.values(x.lines)) assert(Number.isFinite(v));
  console.log(`      season result ${result.toFixed(1)}M · receipts ${F.ledger.reduce((a, x) => a + Object.values(x.lines).filter(v => v > 0).reduce((p, v) => p + v, 0), 0).toFixed(0)}M`);
});

test('funding a project: club account, borrowing, or the owner personally', () => {
  const { api, S } = owned(32);
  const F = S.finance;
  F.clubCash = 50;
  assert.equal(api.fundProject(S, 'plane', 'club'), 'clubShort');
  const owner = F.ownerCash;
  assert.equal(api.fundProject(S, 'plane', 'owner'), 'ok');
  assert.equal(F.ownerCash, Math.round((owner - 85) * 100) / 100);
  assert.equal(F.contributions.capital, 85);
  const fact = S.stadium.knowledge.at(-1);
  assert.equal(fact.kind, 'ownerFunding');
  assert(fact.knownBy.includes('league'), 'the league finance committee knows the owner paid');
  const debt = F.debt;
  assert.equal(api.fundProject(S, 'upgrade', 'debt'), 'ok');
  assert.equal(F.debt, debt, 'a stadium package borrows as the work is done');
  assert.equal(api.undrawnDebt(S), 60, 'and the approved borrowing counts against the limit at once');
  F.debt = 440;
  assert.equal(api.fundProject(S, 'facility', 'debt'), 'debtLimit');
  api.declineProject(S, 'facility');
  assert.equal(F.projects.find(p => p.id === 'facility').status, 'declined');
});

test('projects take effect when built: the plane cuts travel and injuries', () => {
  const { api, S } = owned(33);
  const before = api.injuryFactor(S);
  api.fundProject(S, 'plane', 'owner');
  for (let i = 0; i < 3; i++) api.playWeek(S);
  assert.equal(S.finance.projects.find(p => p.id === 'plane').status, 'building');
  api.playWeek(S);
  assert.equal(S.finance.projects.find(p => p.id === 'plane').status, 'active');
  assert(S.events.some(e => e.type === 'projectDone'));
  api.playWeek(S);
  const last = S.finance.ledger.at(-1).lines;
  assert.equal(last.travel, -Math.round(3 / 20 * 100) / 100);
  assert(api.injuryFactor(S) < before);
});

test('v17 save upgrades to v18: new stadium and facility projects join as proposals, old ones keep their status', () => {
  const { api } = load();
  const old = JSON.parse(v17Save);
  const before = Object.fromEntries(old.finance.projects.map(p => [p.id, p]));
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  // v31 gives every project a tier: 1 for what was built, 0 for the rest.
  for (const p of S.finance.projects) assert.equal(p.level, p.status === 'active' ? 1 : 0);
  const untiered = S.finance.projects.map(({ level, ...p }) => p);
  assert.deepEqual(untiered.slice(0, old.finance.projects.length), JSON.parse(v17Save).finance.projects, 'existing projects untouched, in order');
  assert.deepEqual(S.finance.projects.map(p => p.id).sort(), api.PROJECTS.map(d => d.id).sort());
  for (const p of untiered) assert.deepEqual(p, before[p.id] ?? { id: p.id, status: 'proposed' });
  assert.equal(S.finance.projects.find(p => p.id === 'upgrade').status, 'active');
  assert.deepEqual(S.stadium.city, { status: 'none' }, 'no talks with the city yet');
  assert.deepEqual(api.validateSave(S), []);
  api.playWeek(S);
});

test('stadium improvements: suites and plaza raise game-day money, the upper deck adds seats', () => {
  const { api, S } = owned(34);
  const L = venue(S, 'club-06'), base = api.gate(S, 'club-06'), st = api.homeOf(S, 'club-06');
  for (const id of ['suites', 'plaza']) { S.finance.projects.find(p => p.id === id).status = 'active'; api.installPart(st, api.projectDef(id).part); }
  const better = api.gate(S, 'club-06');
  assert(better.premium > base.premium * 1.2);
  assert(better.concessions > base.concessions * 1.07);
  assert(better.attendance >= base.attendance);
  rebuild(api, S, 'club-06', 70000); S.finance.clubCash = 500;
  assert.equal(api.fundProject(S, 'seats', 'club'), 'ok');
  // Problems on site can cost it weeks (the staff take the slow answer when nobody decides).
  for (let i = 0; i < 70 && S.finance.projects.find(p => p.id === 'seats').status !== 'active'; i++) api.advance(S);
  assert.equal(S.finance.projects.find(p => p.id === 'seats').status, 'active');
  assert.equal(L.capacity, 76000);
  assert(S.events.some(e => e.type === 'projectDone' && e.project === 'seats'));
  const full = owned(35).S;
  rebuild(api, full, 'club-06', 78000);
  assert(api.projectBlock(full, api.projectDef('seats')));
  assert.equal(api.fundProject(full, 'seats', 'owner'), 'unavailable');
});

test('a renovation costs more for a worn stadium, modernizes it and extends the lease', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  const L = venue(S, 'club-06'), def = api.projectDef('renovation');
  L.condition = 'Modern';
  assert(api.projectBlock(S, def));
  assert.equal(api.fundProject(S, 'renovation', 'owner'), 'unavailable');
  assert(stadiumAll(api).includes('The stadium is already modern.'));
  L.condition = 'Serviceable';
  const mid = api.projectCost(S, def);
  L.condition = 'Worn';
  assert(api.projectCost(S, def) > mid);
  const years = L.yearsLeft, owner = S.finance.ownerCash = 1000;
  assert.equal(api.fundProject(S, 'renovation', 'owner'), 'ok');
  assert.equal(S.finance.ownerCash, owner - 240);
  assert.equal(S.finance.capitalLog.at(-1).amount, 240);
  // 30 weeks, a slip of up to six, and any weeks lost to problems on site (this save's id, and so its luck, is new each run)
  for (let i = 0; i < 70 && L.condition !== 'Modern'; i++) api.advance(S);
  assert.equal(L.condition, 'Modern');
  assert(L.yearsLeft >= years + 10 - 1, 'ten years added, less any league year that turned during the work');
  assert(api.projectBlock(S, def), 'nothing left to renovate');
  assert(S.events.some(e => e.type === 'projectDone' && e.project === 'renovation'));
});

test('the city pays part of a renovation: leverage gets money, strings come attached, and the owner funds the rest', () => {
  const { api, S } = ownedLive(11);
  const L = venue(S, 'club-06');
  Object.assign(L, { condition: 'Worn', yearsLeft: 2 });
  S.stadium.homeAware = true; S.stadium.homeMood = 70; // a credible threat, and goodwill to spend
  assert.equal(api.askCity(S, { ask: .9, approach: 'threat' }), 'invalid');
  const mood = S.stadium.homeMood;
  assert.equal(api.askCity(S, { ask: .5, approach: 'threat' }), 'ok');
  assert.equal(S.stadium.homeMood, mood - 8, 'a threat costs goodwill at home');
  assert(S.stadium.knowledge.some(f => f.kind === 'cityThreat' && f.knownBy.includes('press')));
  assert.equal(api.askCity(S, { ask: .5, approach: 'threat' }), 'busy');
  assert.equal(api.fundProject(S, 'renovation', 'owner'), 'unavailable', 'no funding while the city decides');
  api.advance(S); api.advance(S);
  const C = S.stadium.city;
  assert.equal(C.status, 'offer');
  assert.equal(C.offer.share, .5, 'with this much leverage the city meets the ask');
  assert.equal(C.offer.amount, 120);
  assert.equal(C.offer.extraYears, 10);
  assert(S.events.some(e => e.type === 'cityOffer'));
  assert(api.pendingItems(S).some(x => x.id === 'city'));
  assert(stadiumAll(api).includes('Review city funding'));
  assert.equal(api.acceptCity(S), 'ok');
  assert.equal(api.projectCost(S, api.projectDef('renovation')), 120);
  S.finance.ownerCash = 500;
  assert.equal(api.fundProject(S, 'renovation', 'owner'), 'ok');
  assert.equal(S.finance.ownerCash, 380);
  assert.deepEqual([S.finance.capitalLog.at(-1).amount, S.finance.capitalLog.at(-1).city], [120, 120]);
  assert.equal(C.status, 'committed');
  assert.deepEqual(api.validateSave(S), []);
  const years = L.yearsLeft;
  for (let i = 0; i < 45 && venue(S, 'club-06').condition !== 'Modern'; i++) api.advance(S); // 30 weeks of work, and any slip
  assert.equal(venue(S, 'club-06').condition, 'Modern');
  assert(L.yearsLeft >= years + 20 - 1, 'the usual ten years plus the city’s ten');
  assert.equal(S.stadium.city.status, 'none');
  assert.equal(api.cityBlock(S), 'nothing');
});

test('the city calls a bluff: a threat with nowhere to go and no reason to pay gets nothing, once a season', () => {
  const bluff = (api, S) => {
    Object.assign(venue(S, 'club-06'), { condition: 'Serviceable', yearsLeft: 14 });
    S.stadium.homeMood = 55;
    assert(!api.cityLeverage(S).credible);
    assert.equal(api.askCity(S, { ask: .75, approach: 'threat' }), 'ok');
    api.advance(S); api.advance(S);
  };
  // Not luck: with no lease pressure, a sour city and a threat that backfires, the most the city will put up
  // is well short of half the 75% asked, whatever the dice say. The threat does make the city aware, so in
  // some leagues it comes back the same week with a retention offer of its own; that is not an answer to the ask.
  for (let seed = 1; seed <= 30; seed++) {
    const { api, S } = owned(seed);
    bluff(api, S);
    const e = S.events.find(x => x.type === 'cityRefused');
    assert(e && e.bluff, 'seed ' + seed + ': the bluff is called');
    assert(!S.events.some(x => x.type === 'cityOffer'), 'seed ' + seed + ': no offer for the ask');
    const C = S.stadium.city;
    assert(C.status === 'none' || (C.status === 'offer' && C.offer.retention && S.events.some(x => x.type === 'cityRetention')), 'seed ' + seed + ': ' + C.status);
  }
  const { api, S } = ownedLive(2); // a league where the city does not follow up with a retention offer
  bluff(api, S);
  assert(S.events.find(x => x.type === 'cityRefused')?.bluff);
  assert.equal(S.stadium.city.status, 'none');
  assert.equal(api.askCity(S, { ask: .25, approach: 'partner' }), 'season');
  assert(stadiumAll(api).includes('next season'));
  assert.equal(api.fundProject(S, 'renovation', 'debt'), 'ok', 'the owner can still pay for it all');
});

test('a city offer lapses, or can be turned down, and nothing changes hands', () => {
  for (const how of ['lapse', 'decline']) {
    const { api, S } = owned(11);
    Object.assign(venue(S, 'club-06'), { condition: 'Worn', yearsLeft: 4 });
    assert.equal(api.askCity(S, { ask: .25, approach: 'partner' }), 'ok');
    api.advance(S); api.advance(S);
    assert.equal(S.stadium.city.status, 'offer');
    if (how === 'decline') assert.equal(api.declineCity(S), 'ok');
    else for (let i = 0; i < 4; i++) api.advance(S);
    assert.equal(S.stadium.city.status, 'none');
    assert(S.events.some(x => x.type === (how === 'decline' ? 'cityDeclined' : 'cityLapsed')));
    assert.equal(api.projectCost(S, api.projectDef('renovation')), 240);
  }
});

// ---- A new stadium at home ---------------------------------------------------
// A plan on the first of the city's open sites (opened here: owned() sets the club without claiming it).
const homeSiteOf = (api, S) => { if (!S.world.offers.some(o => o.home === S.club)) api.openHomeSites(S); return S.world.offers.find(o => o.home === S.club && o.status === 'open').id; };
const homePlan = (api, S, o = {}) => ({ site: homeSiteOf(api, S), design: 'standard', ballot: false, campaign: 'none', funding: 'mix', ...o });

test('home stadium: built privately it breaks ground now, holds the club home, and opens as the club’s own', () => {
  const { api, S } = ownedLive(11);
  homeSiteOf(api, S);
  S.finance.ownerCash = 2000; S.finance.debt = 0;
  const L = venue(S, 'club-06');
  Object.assign(L, { condition: 'Worn', yearsLeft: 8 });
  S.finance.naming = { status: 'none' };
  api.stadiumUi().home.ballot = false;
  const html = stadiumAll(api);
  assert(html.indexOf('Full renovation') < html.indexOf('id="new-stadium"'), 'a section of the Stadium page, after the renovation');
  assert(html.includes('Break ground') && html.includes('Replacing ' + L.stadium));
  assert.deepEqual(api.SECTIONS.find(x => x.id === 'business').views.map(([id]) => id), ['finances', 'stadium', 'newstadium', 'relocation', 'facilities', 'brand']);
  assert.equal(api.routeOf('newstadium'), 'newstadium');
  const T = api.homeBuildTerms(S, homePlan(api, S));
  assert.equal(typeof T, 'object');
  assert.equal(T.costs.publicMoney, 0);
  assert(T.costs.buyout > 0, 'built privately, the club buys out the years left on the old lease');
  assert.equal(T.paid.debt, 450, 'borrows what the league allows first');
  const cash = S.finance.ownerCash, mood = S.stadium.homeMood;
  assert.equal(api.announceHomeBuild(S, homePlan(api, S)), 'ok');
  const H = S.stadium.homeBuild, n = api.cur(S).number;
  assert.equal(H.status, 'building');
  assert.equal(H.opens, n + 1 + api.BUILD_SEASONS);
  assert.equal(S.finance.ownerCash, Math.round((cash - T.paid.owner) * 100) / 100);
  assert(S.finance.debt < 450, 'the borrowing for the building is drawn as it goes up');
  assert.equal(Math.round((S.finance.debt + api.undrawnDebt(S)) * 100) / 100, 450, 'and all of it counts against the limit now');
  assert(S.stadium.homeMood > mood, 'the fans like hearing it');
  assert.equal(api.relocationBlock(S), 'homeBuild', 'no move while it goes up');
  assert.equal(api.cityBlock(S), 'nothing', 'no renovation to ask the city for');
  assert(api.projectBlock(S, api.projectDef('upgrade')), 'nothing more goes into the old building');
  assert.equal(api.projectBlock(S, api.projectDef('facility')), null, 'team facilities are not the building');
  assert.equal(api.announceHomeBuild(S, homePlan(api, S)), 'busy');
  assert(api.waitingItems(S).some(x => x.id === 'homebuild'));
  assert(stadiumAll(api).includes('Under construction'));
  assert.equal(api.waitingItems(S).find(x => x.id === 'homebuild').route, 'construction');
  assert.deepEqual(api.validateSave(S), []);
  // Skip to the rollover before it opens.
  const old = L.stadium;
  S.finance.naming = { status: 'signed', deal: { company: 'Test Bank', annual: 10, years: 5 } };
  H.opens = api.cur(S).number + 1;
  api.openHomeStadium(S);
  const N = venue(S, 'club-06');
  assert.equal(N.stadium, H.stadium);
  assert.notEqual(N.stadium, old);
  assert.deepEqual([N.condition, N.capacity, N.owned, N.design], ['Modern', H.seats, true, 'standard']);
  assert(api.leaseRent(N) < 4, 'an owned building costs upkeep, not rent');
  assert.equal(S.finance.naming.status, 'none', 'the old sponsor’s name stays with the old building');
  assert.equal(S.stadium.homeBuild, null);
  assert.equal(S.stadium.stayUntil, 0, 'no strings');
  assert.notEqual(api.relocationBlock(S), 'homeBuild');
  const e = S.events.find(x => x.type === 'homeStadiumOpened');
  assert(e && api.describeEvent(e, S).includes('no rent'));
  assert.equal(api.relocationCosts(S, offers(S).find(x => x.status === 'open')).exit, 0, 'nothing to buy out if it ever moves');
  assert(stadiumAll(api).includes('the club owns it'));
  assert.deepEqual(api.validateSave(S), []);
});

test('home stadium: public money goes on the ballot; a yes builds it on a long lease and a promise to stay', () => {
  const { api, S } = ownedLive(11);
  S.finance.ownerCash = 2000; S.finance.debt = 0;
  S.stadium.homeMood = 100;
  const plan = homePlan(api, S, { ballot: true, campaign: 'allout', design: 'showpiece' });
  const T = api.homeBuildTerms(S, plan);
  assert.equal(T.costs.buyout, 0, 'the city folds the old lease into the new one');
  assert(T.costs.publicMoney > 0 && T.costs.campaign === 8);
  assert.equal(api.announceHomeBuild(S, plan), 'ok');
  const H = S.stadium.homeBuild;
  assert.equal(H.status, 'vote');
  assert(api.waitingItems(S).some(x => x.id === 'ballot'));
  assert(stadiumAll(api).includes('On the ballot'));
  assert(stadiumAll(api).includes('Take it off the ballot'));
  assert.deepEqual(api.validateSave(S), []);
  for (let i = 0; i < api.REFERENDUM_WEEKS; i++) api.advance(S);
  const e = S.events.find(x => x.type === 'homeBallot');
  assert(e && e.passed, 'a club the city loves gets its yes');
  assert.equal(H.status, 'building');
  assert.equal(H.opens, H.approved + 2 + api.BUILD_SEASONS, 'a showpiece takes a season longer');
  H.opens = api.cur(S).number + 1;
  api.openHomeStadium(S);
  const N = venue(S, 'club-06');
  assert.deepEqual([N.owned, N.yearsLeft, N.design], [undefined, 30, 'showpiece'], 'the usual 30-year lease, unless talks agreed a longer one');
  assert.equal(S.stadium.stayUntil, H.opens + api.HOME_BOND_SEASONS);
  assert.deepEqual(api.validateSave(S), []);
});

test('home stadium: the voters can say no; the money comes back less the campaign, and no second ballot that season', () => {
  const { api, S } = ownedLive(11);
  S.finance.ownerCash = 2000; S.finance.debt = 0;
  S.stadium.homeMood = 0;
  const plan = homePlan(api, S, { ballot: true, campaign: 'modest', funding: 'owner' });
  const cash = S.finance.ownerCash;
  assert.equal(api.announceHomeBuild(S, plan), 'ok');
  assert(cash - S.finance.ownerCash > 300, 'our share is set aside');
  for (let i = 0; i < api.REFERENDUM_WEEKS; i++) api.advance(S);
  const e = S.events.find(x => x.type === 'homeBallot');
  assert(e && !e.passed, 'a sour city votes it down');
  assert.equal(S.stadium.homeBuild, null);
  assert.equal(S.finance.debt, 0);
  assert(Math.abs(S.finance.ownerCash - (cash - 3)) < 20, 'only the campaign is gone (give or take the club’s own business those weeks)');
  assert.equal(api.homeBuildTerms(S, plan), 'season');
  assert.equal(typeof api.homeBuildTerms(S, homePlan(api, S)), 'object', 'building it privately is still open');
  assert.deepEqual(api.validateSave(S), []);
});

test('home stadium: taken off the ballot, blocked while moving or talking to the city, refused when the owner is short', () => {
  const { api, S } = owned(11);
  S.finance.ownerCash = 2000; S.finance.debt = 0;
  assert.equal(api.announceHomeBuild(S, homePlan(api, S, { ballot: true, campaign: 'allout' })), 'ok');
  assert.equal(api.withdrawHomeBuild(S), 'ok');
  assert.equal(S.finance.ownerCash, 1992, 'the campaign is spent');
  assert.equal(S.finance.debt, 0);
  assert.equal(api.withdrawHomeBuild(S), 'unavailable');
  assert.equal(api.homeBuildTerms(S, homePlan(api, S, { ballot: true, campaign: 'door-to-door' })), 'invalid');
  S.stadium.city = { status: 'talks', ask: .5, approach: 'partner', dueWeek: 5 };
  assert.equal(api.homeBuildTerms(S, homePlan(api, S)), 'city');
  S.stadium.city = { status: 'none' };
  S.finance.ownerCash = 0; S.finance.debt = 450;
  assert.equal(api.homeBuildTerms(S, homePlan(api, S)), 'short');
  S.stadium.application = { status: 'pending' };
  assert.equal(api.homeBuildBlock(S), 'moving');
});

test('v36 save upgrades to v37: no new stadium under way at home, no ballot lost, and nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v36Save);
  const S = api.upgrade(JSON.parse(v36Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 36 && m.to === 37));
  assert.deepEqual([S.stadium.homeBuild, S.stadium.ballotSeason], [null, 0]);
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.subLogos; delete y.migrations; unhome(y); return unrecord(y); };
  assert.deepEqual(strip(S), strip(old));
});


test('AI clubs build at home: a worn building with its lease running out gets replaced, never the owner’s club', () => {
  const { api, S } = owned(11);
  for (const [id, L] of venueEntries(S)) Object.assign(L, id === 'club-01' || id === 'club-06' ? { condition: 'Worn', yearsLeft: 2, opened: 1968 } : { condition: 'Modern', yearsLeft: 20, opened: 2015 });
  assert(api.aiHomeNeed(S, 'club-01') > 2);
  assert.equal(api.aiHomeNeed(S, 'club-06'), 0, 'the owner decides for the owner’s club');
  assert.equal(api.aiHomeNeed(S, 'club-02'), 0, 'a modern building on a long lease is fine');
  api.aiHomeBuilds(S);
  assert.equal(S.homeBuilds.length, 0, 'not in the first season');
  const s = api.cur(S);
  let B = null;
  for (let n = api.AI_HOME_FROM; n < 30 && !B; n++) { s.number = n; api.aiHomeBuilds(S); B = api.aiHomeBuildOf(S, 'club-01'); }
  assert(B, 'sooner or later the club announces');
  assert(!S.homeBuilds.some(x => x.club === 'club-06'));
  assert.equal(api.aiHomeNeed(S, 'club-01'), 0, 'one at a time');
  assert(!api.aiMoveCandidates(S).some(x => x.club === 'club-01'), 'a club building at home is not looking to move');
  const e = S.events.find(x => x.type === 'aiHomeBuild');
  assert(e && api.describeEvent(e, S).includes(B.stadium));
  assert.deepEqual(api.validateSave(S), []);
  if (B.status === 'vote') {
    s.tick = B.voteWeek;
    api.processAiHomeBuilds(S);
    const v = S.events.find(x => x.type === 'aiHomeBallot');
    assert(v && api.describeEvent(v, S).includes(B.stadium));
    assert.equal(B.status, v.passed || v.alone ? 'building' : 'failed');
    if (B.status === 'failed') { assert.equal(api.aiHomeNeed(S, 'club-01'), 0, 'turned down, it waits'); return; }
  }
  assert(api.clubStadiumText(S, 'club-01', false).includes(B.stadium + ' opens season ' + B.opens));
  B.opens = s.number + 1;
  api.openAiHomeStadiums(S);
  const L = venue(S, 'club-01');
  assert.deepEqual([L.stadium, L.capacity, L.condition, L.design], [B.stadium, B.seats, 'Modern', typeof B.design === 'string' ? B.design : B.design.base]); // an AI design is kept by its base
  if (B.share) assert.equal(L.stayUntil, s.number + 1 + 10, 'public money buys a promise to stay');
  else assert(L.owned);
  assert.equal(api.aiHomeBuildOf(S, 'club-01'), null);
  assert.equal(api.aiHomeNeed(S, 'club-01'), 0, 'a new building needs nothing');
  assert(!api.aiMoveCandidates(S).some(x => x.club === 'club-01'));
  assert.deepEqual(api.validateSave(S), []);
});

test('AI clubs build at home: ballots go both ways across leagues, and a turned-down club sometimes builds it anyway', () => {
  const seen = new Set();
  for (let seed = 1; seed <= 40; seed++) {
    const { api, S } = owned(seed);
    for (const L of venueEntries(S).map(([, L]) => L)) Object.assign(L, { condition: 'Worn', yearsLeft: 2, opened: 1965 });
    api.cur(S).number = 3;
    api.aiHomeBuilds(S);
    const B = S.homeBuilds[0];
    if (!B) continue;
    seen.add(B.status === 'building' ? 'private' : 'ballot');
    if (B.status === 'vote') { api.processAiHomeBuilds(S, true); const v = S.events.find(x => x.type === 'aiHomeBallot'); seen.add(v.passed ? 'yes' : v.alone ? 'alone' : 'no'); }
    assert.deepEqual(api.validateSave(S), [], 'seed ' + seed);
  }
  for (const k of ['private', 'ballot', 'yes', 'no']) assert(seen.has(k), k);
});

test('taking over a club mid-build: its new stadium becomes the owner’s, already paid for', () => {
  const { api } = load();
  const S = api.newSave(11);
  S.homeBuilds.push({ club: 'club-06', status: 'building', stadium: 'Cincinnati Park', location: 'downtown', design: 'standard', share: .25, seats: 65000, leaseYears: 30, announced: 1, approved: 1, opens: 4, delayed: false });
  assert.equal(api.claimClub(S, 'club-06', { name: 'Test Owner', fortune: 'family' }), 'ok');
  const H = S.stadium.homeBuild;
  assert.deepEqual([H.status, H.stadium, H.opens, H.paid.owner], ['building', 'Cincinnati Park', 4, 0]);
  assert.equal(S.homeBuilds.length, 0);
  assert.deepEqual(api.validateSave(S), []);
});

test('v37 save upgrades to v38: no other club is building at home yet, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v37Save);
  const S = api.upgrade(JSON.parse(v37Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 37 && m.to === 38));
  assert.deepEqual(S.homeBuilds, []);
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.subLogos; delete y.migrations; delete y.homeBuilds; delete y.finance.gameDay; delete y.finance.patch; if (y.league) { delete y.league.patches; delete y.league.naming; } return unrecord(unmarket(y)); };
  assert.deepEqual(strip(S), strip(old));
});

test('team facilities: the development center speeds growth, and the Finances page groups both kinds', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  const before = api.devFactor(S, 'club-06'), other = api.devFactor(S, 'club-01');
  S.finance.projects.find(p => p.id === 'devcenter').status = 'active';
  assert(Math.abs(api.devFactor(S, 'club-06') - before * 1.1) < 1e-9);
  assert.equal(api.devFactor(S, 'club-01'), other, 'only the owner’s club');
  S.finance.projects.find(p => p.id === 'rehab').status = 'active';
  assert.equal(api.injuryFactor(S), 1, 'rehab shortens absences, it does not prevent injuries');
  const html = api.facilitiesView(), stadium = stadiumAll(api);
  assert(html.indexOf('Team facilities') < html.indexOf('Player development center'));
  assert(!html.includes('Upper-deck expansion') && !api.financesView().includes('Player development center'), 'each on its own page');
  assert(stadium.indexOf('Full renovation') < stadium.indexOf('Stadium renovation'));
  assert(!stadium.includes('Upper-deck expansion') && !stadium.includes('data-fundopen="seats"'), 'the old part packages live in Renovate now');
});

test('loss policy: borrow by default, or the owner covers the shortfall', () => {
  for (const policy of ['borrow', 'owner']) {
    const { api, S } = owned(34);
    api.setLossPolicy(S, policy);
    S.finance.clubCash = 0;
    const p = S.rosters['club-06'].find(x => api.restructureSavings(S, x));
    assert.equal(api.restructure(S, p.id, 'club'), 'ok'); // a cash bonus the club cannot cover
    const x = S.finance.ledger.at(-1);
    assert(x.result < 0 && x.lines.signingBonuses < 0);
    if (policy === 'borrow') assert(x.borrowed > 0 && x.ownerOperating === 0);
    else assert(x.ownerOperating > 0 && S.finance.contributions.operating > 0);
  }
});

test('trades change payroll', () => {
  const { api, S } = owned(35);
  const before = api.payroll(S, 'club-06');
  const qb = S.rosters['club-32'].filter(p => p.pos === 'QB').sort((a, b) => b.rating - a.rating)[0];
  const ours = S.rosters['club-06'].filter(p => p.pos === 'QB').sort((a, b) => a.rating - b.rating)[0];
  S.rosters['club-06'].push(qb); S.rosters['club-32'].splice(S.rosters['club-32'].indexOf(qb), 1);
  S.rosters['club-06'].splice(S.rosters['club-06'].indexOf(ours), 1); S.rosters['club-32'].push(ours);
  assert(api.payroll(S, 'club-06') > before);
});

test('delegated naming rights: the president signs within the mandate without asking', () => {
  const { api, S } = owned(36);
  const old = venue(S, 'club-06').stadium;
  assert.equal(api.startNaming(S, mandate({ authority: 'sign' })), 'ok');
  api.playWeek(S);
  assert.equal(S.finance.naming.status, 'signed');
  const d = S.finance.naming.deal;
  assert(d.delegated && d.annual >= 6 && d.years <= 25);
  assert.equal(venue(S, 'club-06').stadium, d.newName);
  assert.match(api.describeEvent(S.events.find(e => e.type === 'namingSigned')), new RegExp('Inside your terms.*' + old + ' becomes'));
  api.playWeek(S);
  assert.equal(S.finance.ledger.at(-1).lines.namingRights, Math.round(d.annual / 20 * 100) / 100);
  const fact = S.stadium.knowledge.find(f => f.kind === 'namingTalks');
  assert(fact.knownBy.includes('press'), 'a signed deal is public');
});

test('report-first mandate brings the offer to the owner, who can sign or decline', () => {
  const { api, S } = owned(37);
  api.startNaming(S, mandate({ authority: 'report' }));
  api.playWeek(S);
  assert.equal(S.finance.naming.status, 'awaiting');
  assert.equal(S.finance.naming.outside, false);
  api.approveNaming(S);
  assert.equal(S.finance.naming.status, 'signed');
  assert.equal(S.finance.naming.deal.delegated, false);
});

test('an impossible mandate comes back after three rounds with the best offer and the reason', () => {
  const { api, S } = owned(38);
  api.startNaming(S, mandate({ minAnnual: 60, authority: 'sign' }));
  api.playWeek(S); api.playWeek(S);
  assert.equal(S.finance.naming.status, 'negotiating');
  api.playWeek(S);
  const N = S.finance.naming;
  assert.equal(N.status, 'awaiting');
  assert(N.outside);
  assert.match(N.offer.reason, /below your \$60M floor/);
  assert.match(api.describeEvent(S.events.at(-1)), /nobody met your terms/);
  api.playWeek(S); api.playWeek(S);
  assert.equal(S.finance.naming.status, 'none', 'unanswered offers lapse');
});

test('excluded categories are never signed', () => {
  for (let seed = 40; seed < 70; seed++) {
    const { api, S } = owned(seed);
    const all = Object.keys({ bank: 1, insurance: 1, airline: 1, telecom: 1, sportsbook: 1, crypto: 1, energy: 1, grocery: 1 });
    api.startNaming(S, mandate({ exclude: ['sportsbook', 'crypto'] }));
    for (let i = 0; i < 3; i++) api.playWeek(S);
    const N = S.finance.naming;
    if (N.status === 'signed') assert(!['sportsbook', 'crypto'].includes(N.deal.category));
    if (N.status === 'awaiting' && N.outside && ['sportsbook', 'crypto'].includes(N.offer.category)) assert.match(N.offer.reason, /ruled out/);
    assert(all.length === 8);
  }
});

// The sponsor pool and the jersey patch (v44).
test('sponsor pool: only companies in business, big enough, and national or local to the club are asked', () => {
  const { api, S } = owned(71);
  assert.equal(api.sponsorYear(S), 2026);
  const pool = api.SPONSOR_POOL;
  assert(pool.length > 200 && pool.every(x => x.company && api.CATEGORY_LABEL[x.category] && ['major', 'mid', 'local'].includes(x.size)));
  assert.equal(new Set(pool.map(x => x.company)).size, pool.length, 'every company once');
  const big = api.eligibleSponsors(S, ['major', 'mid']), any = api.eligibleSponsors(S, ['major', 'mid', 'local']);
  assert(big.every(x => x.size !== 'local' && x.from <= 2026 && x.to >= 2026 && (!x.markets.length || x.markets.includes('cincinnati'))));
  assert(!big.some(x => x.category === 'tobacco') && !big.some(x => x.company === 'Ledgerly'), 'gone by 2026');
  assert(any.some(x => x.company === 'Three-Way Chili House'), 'Cincinnati’s own businesses come calling');
  assert(!any.some(x => x.company === "Sully's Wing Shack" || x.markets.includes('buffalo')), 'Buffalo’s do not');
});

test('jersey patch: signed within the mandate, it pays every week and goes on the jersey', () => {
  const { api, S } = owned(72);
  assert.equal(api.startPatch(S, mandate({ minAnnual: 1, maxYears: 25 })), 'invalid', 'patch terms are short');
  assert.equal(api.startPatch(S, mandate({ minAnnual: 1, maxYears: 8 })), 'ok');
  api.playWeek(S);
  assert.equal(S.finance.patch.status, 'signed');
  const d = S.finance.patch.deal;
  assert(d.delegated && d.years <= 8 && d.annual >= 1);
  assert.notEqual(d.company, S.finance.naming.deal?.company);
  api.playWeek(S);
  assert.equal(S.finance.ledger.at(-1).lines.jerseyPatch, Math.round(d.annual / 20 * 100) / 100);
  assert.match(api.describeEvent(S.events.find(e => e.type === 'patchSigned')), new RegExp(d.company + ' goes on our jerseys'));
  const kits = api.kitsOf('club-06');
  const ours = api.kitSvg(api.brandOf('club-06'), kits, 'home', { logos: api.kitLogos('club-06', S) });
  assert(ours.includes('kit-patch') && ours.includes(api.sponsorLogoBody(d.company, 'patch')), 'the sponsor’s patch logo is on the jersey');
  const bare = api.clubs.map(t => t.id).find(id => id !== 'club-06' && !S.league.patches?.[id]);
  assert(!api.kitSvg(api.brandOf(bare), api.kitsOf(bare), 'home', { logos: api.kitLogos(bare, S) }).includes('kit-patch'), 'a club without a deal has none');
  assert.match(api.patchPanel(S), /on our jerseys/);
});

test('jersey patch: a report-first mandate waits for the owner, who can turn it down', () => {
  const { api, S } = owned(73);
  api.startPatch(S, mandate({ minAnnual: 1, maxYears: 5, authority: 'report' }));
  api.playWeek(S);
  assert.equal(S.finance.patch.status, 'awaiting');
  assert.match(api.patchPanel(S), /signPatch/);
  api.declinePatch(S);
  assert.equal(S.finance.patch.status, 'none');
  assert.match(api.describeEvent(S.events.at(-1)), /passing on their jersey patch offer/);
});

test('selling out: a shady sponsor pays more and costs goodwill at home; a clean one does not', () => {
  for (const [company, category, shady] of [['Overtime Bet', 'sportsbook', true], ['Granite Life', 'insurance', false]]) {
    const { api, S } = owned(74);
    const mood = S.stadium.homeMood;
    S.finance.patch = { status: 'awaiting', offer: { company, category, annual: 6, years: 5 }, outside: false, expiresWeek: 9, factId: null };
    api.approvePatch(S);
    assert.equal(S.finance.patch.deal.soldOut, shady);
    assert.equal(S.stadium.homeMood, mood - (shady ? api.SHADY_MOOD_HIT : 0));
  }
});

test('jersey patch: the deal runs its term, then the patch comes off', () => {
  const { api, S } = owned(75);
  S.finance.patch = { status: 'signed', deal: { company: 'Granite Life', category: 'insurance', annual: 6, years: 1, season: 1, week: 1, delegated: true } };
  api.newLeagueYear(S, api.rngFor(S.rng));
  assert.equal(S.finance.patch.status, 'none');
  assert.match(api.describeEvent(S.events.find(e => e.type === 'patchEnded')), /Granite Life.*run out/);
});

test('a company on one of the club’s deals is not asked for another, and sponsor names never repeat their last word', () => {
  const { api, S } = owned(76);
  S.finance.naming = { status: 'signed', deal: { company: 'Riverline Bank', category: 'bank', annual: 10, years: 10 } };
  assert(!api.eligibleSponsors(S, ['major', 'mid']).some(x => x.company === 'Riverline Bank'));
  assert.equal(api.sponsoredName('Blockfield', 'Cincinnati Field'), 'Blockfield Stadium');
  assert.equal(api.sponsoredName('Granite Life', 'Cincinnati Field'), 'Granite Life Field');
});

// Takes the record's naming deals off, as if no club had sold its stadium's name.
const unnamed = S => { for (const [id, d] of Object.entries(S.league.naming)) venue(S, id).stadium = d.originalName; S.league.naming = {}; return S; };

test('the title game through history: the NGA Championship, the Caldwell Trophy from 1951, the Leagues’ Cup', () => {
  const { api } = load();
  assert.deepEqual([api.ngaTitle(1950), api.ngaTitle(1951), api.ngaTitle(1971)], ['NGA Championship', 'Caldwell Trophy', 'Caldwell Trophy']);
  assert.deepEqual([api.finalName(1), api.finalName(5), api.finalName(10)], ['Leagues’ Cup LXI', 'Leagues’ Cup LXV', 'Leagues’ Cup LXX']);
  const S = api.save; S.club = 'club-06';
  const gb = api.historyBody(S, 'club-23').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  assert(gb.includes('NGA Championship · 1948') && gb.includes('Caldwell Trophy · 1951') && gb.includes('Leagues’ Cup XII · 1977'));
  assert(gb.includes('1951 Green Bay Pikes') && gb.includes('Won the Caldwell Trophy'));
  const chi = api.historyBody(S, 'club-21').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  assert(chi.includes('Won the Caldwell Trophy; won the Leagues’ Cup'), 'the late sixties: the NGA title, then the Cup against the AFL');
  assert(!chi.includes('NGA championship'));
});

test('the Cups already awarded go to their hosts; LXIV waits on the Grizzlies’ new stadium; later ones go to the best stadium free', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  assert.deepEqual(Object.keys(api.CUP_HOSTS), ['61', '62', '63', '64', '65']);
  const h = season => api.cupHost(S, season);
  assert.deepEqual([h(1).club, h(1).city, h(1).stadium], ['club-25', 'Atlanta', venue(S, 'club-25').stadium]);
  assert.deepEqual([h(2).city, h(3).city, h(5).city], ['Las Vegas', 'Miami Gardens', 'Minneapolis']);
  assert.equal(api.finalLabel(S, 1), 'Leagues’ Cup LXI · ' + venue(S, 'club-25').stadium + ', Atlanta');
  // LXIV: Inglewood only if the Grizzlies have opened their new stadium by the 2029 season.
  assert.notEqual(h(4).club, 'club-30', 'not in the old Coliseum');
  assert(venue(S, h(4).club).condition === 'Modern');
  Object.assign(venue(S, 'club-30'), { stadium: 'Grizzlies Stadium', opened: 2028, condition: 'Modern' });
  assert.deepEqual([h(4).club, h(4).city, h(4).stadium], ['club-30', 'Inglewood', 'Grizzlies Stadium']);
  venue(S, 'club-30').opened = 2030;
  assert.notEqual(h(4).club, 'club-30', 'opening for 2030 is too late');
  // After LXV the league picks the biggest modern stadium that has not hosted in the last three seasons.
  const pick = h(6);
  assert(pick && venue(S, pick.club).condition === 'Modern');
  S.cupHosts = { 3: pick.club };
  assert.notEqual(h(6).club, pick.club);
});

test('2026 ratings: a new league starts every club where its 2025 season left it', () => {
  const { api } = load();
  const R = api.CLUB_RATINGS_2025, start = api.startingRatings(), ids = Object.keys(R);
  assert.equal(ids.length, 32);
  // One scale for offense and defense, onto the game's band, in the record's order.
  for (const a of ids) for (const b of ids) for (const [i, k] of [[0, 'offense'], [1, 'defense']])
    if (R[a][i] > R[b][i]) assert(start[a][k] >= start[b][k], a + ' ' + k + ' above ' + b);
  const all = ids.flatMap(id => [start[id].offense, start[id].defense]);
  assert.deepEqual([Math.min(...all), Math.max(...all)], api.UNIT_BAND);
  assert.equal(start['club-14'].offense, api.UNIT_BAND[1], 'Kansas City has the best unit');
  assert.equal(start['club-12'].defense, api.UNIT_BAND[0], 'Tennessee has the worst');
  const corr = (xs, ys) => { const m = a => a.reduce((x, y) => x + y) / a.length, mx = m(xs), my = m(ys);
    let c = 0, a = 0, b = 0; xs.forEach((x, i) => { c += (x - mx) * (ys[i] - my); a += (x - mx) ** 2; b += (ys[i] - my) ** 2; }); return c / Math.sqrt(a * b); };
  for (const seed of [11, 12]) {
    const S = api.newSave(seed);
    assert.deepEqual(api.validateSave(S), []);
    for (const id of ids) { const u = api.personnel(S.rosters[id]); assert.deepEqual(S.seasons[0].ratings[id], { offense: u.offense, defense: u.defense }, id); }
    // The players on the field rate the same way, whatever the draw.
    for (const [i, k] of [[0, 'offense'], [1, 'defense']])
      assert(corr(ids.map(id => api.personnel(S.rosters[id])[k]), ids.map(id => R[id][i])) > .97, seed + ' ' + k);
    // Organization goes to the head coach, competence to the GM.
    const avg = p => { const v = Object.values(p.ratings); return v.reduce((x, y) => x + y) / v.length; };
    assert(avg(api.hcOf(S, 'club-14')) > avg(api.hcOf(S, 'club-12')) + 15, 'Kansas City’s coach over Tennessee’s');
    assert(avg(api.gmOf(S, 'club-14')) > avg(api.gmOf(S, 'club-12')) + 15, 'and its GM');
    for (const id of ids) for (const p of [api.hcOf(S, id), api.gmOf(S, id)]) for (const v of Object.values(p.ratings)) assert(v >= 40 && v <= 95);
  }
});

test('ratings tab: every club ranked by the column chosen, with staff, change since preseason and 2025', () => {
  const { api, S } = ownedLive(11);
  const rows = api.ratingRows(S);
  assert.equal(rows.length, 32);
  assert(rows.every(r => r.change === 0), 'nothing has changed in the preseason');
  const kc = rows.find(r => r.id === 'club-14');
  assert.equal(kc.hc, Math.round(Object.values(api.hcOf(S, 'club-14').ratings).reduce((a, x) => a + x) / Object.values(api.hcOf(S, 'club-14').ratings).length));
  assert.deepEqual(kc.y2025, api.CLUB_RATINGS_2025['club-14']);
  const order = html => [...html.matchAll(/data-id="(club-\d+)"/g)].map(m => m[1]);
  let html = api.ratingsView(S);
  assert.equal(order(html).length, 32);
  assert.equal(order(html)[0], 'club-14', 'Kansas City on top');
  assert.match(html, /<tr class="me">/);
  api.setRatings('gm', 'NGC');
  html = api.ratingsView(S);
  const ngc = order(html), gm = id => rows.find(r => r.id === id).gm;
  assert.equal(ngc.length, 16);
  assert(ngc.every(id => api.byId.get(id).conference === 'NGC'));
  for (let i = 1; i < ngc.length; i++) assert(gm(ngc[i - 1]) >= gm(ngc[i]), 'ranked by GM');
  api.setRatings('overall', 'All');
  assert(api.SECTIONS.find(x => x.id === 'around').views.some(([id]) => id === 'ratings'));
});

test('club history on the Desk: the owner’s own club, one click from the desk, without the directory', () => {
  const { api, S } = ownedLive(11);
  assert.deepEqual(api.SECTIONS.find(x => x.id === 'desk').views.map(([id]) => id), ['desk', 'history', 'owner']);
  const html = api.ownHistoryView(S);
  assert.equal(html, '<div class="crumbs"><button data-id="club-06">Club page</button></div>' + html.slice(html.indexOf('<small>')));
  assert(html.includes(api.historyBody(S, 'club-06')), 'the same record as the club page');
  assert(html.includes(api.esc(api.teamName('club-06'))));
  api.navigate('history');
  assert.equal(api.tab(), 'history');
  assert.equal(api.hashOf('history'), '#desk/history');
  S.club = null;
  assert.match(api.ownHistoryView(S), /Buy a franchise/);
});

test('club history: the league’s record for every club, 1923-2025', () => {
  const { api } = load();
  assert.equal(Object.keys(api.CLUB_HISTORY).length, 32);
  const sum = id => { const R = api.recordOf(id); return { n: R.seasons.length, w: R.seasons.reduce((a, x) => a + x.w, 0), l: R.seasons.reduce((a, x) => a + x.l, 0), t: R.seasons.reduce((a, x) => a + x.t, 0), cups: R.cups.filter(c => c[1]).length, nga: R.nga.length }; };
  assert.deepEqual(sum('club-06'), { n: 76, w: 419, l: 693, t: 44, cups: 0, nga: 0 });
  assert.deepEqual(sum('club-08'), { n: 103, w: 820, l: 562, t: 47, cups: 6, nga: 6 });
  assert.deepEqual([sum('club-23').cups, sum('club-23').nga, sum('club-21').nga], [7, 7, 9]);
  let cups = 0; for (const id of Object.keys(api.CLUB_HISTORY)) cups += sum(id).cups;
  assert.equal(cups, 60, 'every Cup from I to LX has one winner among the 32');
  assert.deepEqual(api.recordOf('club-08').names, ['Brooklyn Bombers', 'Pittsburgh Riveters']);
  assert.equal(api.cupOf(1966), 'Leagues’ Cup I');
  assert.equal(api.cupOf(2025), 'Leagues’ Cup LX');
  for (const id of Object.keys(api.CLUB_HISTORY)) for (const x of api.recordOf(id).seasons) assert(x.year >= 1923 && x.year <= 2025 && x.w + x.l + x.t > 0, id + ' ' + x.year);
});

test('the History tab: titles, Cup games, names, homes and every season by decade', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  const h = api.historyBody(S, 'club-08');
  const text = h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  assert(text.includes('6 Leagues’ Cups') && text.includes('6 NGA titles') && text.includes('820–562–47 All-time (.590)'));
  assert(text.includes('Leagues’ Cup IV · 1969 season Won Beat Buffalo Thunder 23–0'));
  assert(text.includes('Leagues’ Cup LIII · 2018 season Lost Lost to Green Bay Pikes 9–21'));
  assert(text.includes('1923–1956 Brooklyn Bombers') && text.includes('1957– Pittsburgh Riveters'));
  assert(text.includes('1923–1956 Flatbush Field') && text.includes('2022– Lattice Telecom Field'), 'homes, the current one open');
  assert.equal((h.match(/<details/g) || []).length, 11, 'eleven decades, 1920s to 2020s');
  assert.equal((h.match(/<details class="fullreport" open/g) || []).length, 1);
  assert(h.indexOf('2020s') < h.indexOf('1920s'), 'newest first');
  assert(text.includes('1985 Pittsburgh Riveters AGC Central · 1st 12–4–0 — Lost the Leagues’ Cup seed 2'), 'points not on record before 1990');
  // The club page has the tab.
  api.selectClub('club-08'); api.setClubTab('history');
  assert(api.clubView().includes('aria-selected="true">History') && api.clubView().includes('Flatbush Field'));
  // A club that never won says so.
  assert(api.historyBody(S, 'club-06').includes('None yet.'));
});

test('seasons played in the save join the record on every club’s history page', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  playSeason(api, S);
  const s = api.cur(S); s.postseason = s.postseason ?? null;
  api.seasonReview(S);
  const e = S.history.at(-1);
  assert.equal(Object.keys(e.table).length, 32, 'the whole league’s line');
  for (const [id, row] of Object.entries(e.table)) {
    assert.equal(row[0], api.teamName(id));
    assert.equal(row[1] + row[2] + row[3], s.weeks.length - 2, 'a full season: two byes');
  }
  const P = api.playedSeasons(S, 'club-17');
  assert.equal(P.length, 1);
  assert.equal(P[0].year, 2026);
  const text = api.historyBody(S, 'club-17').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  assert(text.includes('2026 Dallas Toros'), 'the 2026 season heads the table');
  const before = api.recordOf('club-17').seasons.length;
  assert(text.includes((before + 1) + ' Seasons'));
  // A save from before v50 kept only the owner's club.
  delete e.table;
  assert.equal(api.playedSeasons(S, 'club-17').length, 0);
  assert.equal(api.playedSeasons(S, 'club-06').length, 1);
});

test('the history table moves every week, opens a new decade with its first game and keeps the Cup final', () => {
  const { api, S } = owned(7);
  const text = () => api.historyBody(S, 'club-06').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const season = () => { const n = api.cur(S).number; for (let g = 0; g < 80 && api.cur(S).number === n; g++) api.advance(S); };
  for (let i = 0; i < 4; i++) season();
  assert.equal(api.cur(S).number, 5, 'the 2030 season, not yet started');
  assert.equal(api.liveSeason(S, 'club-06'), null, 'nothing before the first game');
  assert(text().indexOf('2020s') < text().indexOf('2010s') && !text().includes('2030s'));
  api.advance(S);
  const one = api.liveSeason(S, 'club-06');
  assert.equal(one.year, 2030); assert.equal(one.w + one.l + one.t, 1);
  assert(text().includes('Season by season 2030s · ' + one.w + '–' + one.l + '–' + one.t), 'a new decade, open and on top');
  assert(text().includes('2030 so far') && text().includes('In progress · 1 of'));
  assert.equal((api.historyBody(S, 'club-06').match(/<details class="fullreport" open/g) || []).length, 1);
  while (api.cur(S).completed < api.cur(S).weeks.length) api.advance(S);
  while (api.cur(S).tick < 24) api.advance(S);
  const done = api.liveSeason(S, 'club-06');
  assert(!done.live && done.finish !== 'live', 'the season is over: its real finish');
  api.advance(S);
  assert.equal(api.liveSeason(S, 'club-06'), null, 'filed at the review');
  assert.equal(api.playedSeasons(S, 'club-06').filter(x => x.year === 2030).length, 1, 'once, not twice');
  // A Cup final played in the save reads like the record's: the opponent and the score.
  for (let i = 0; i < 8; i++) season();
  const finals = api.clubs.flatMap(t => api.playedSeasons(S, t.id).filter(x => x.finish === 'K').map(x => [t.id, x]));
  assert(finals.length >= 8 && finals.every(([, x]) => x.final && x.final.us > x.final.them));
  const [id, x] = finals[0];
  assert(api.historyBody(S, id).includes(api.esc('Beat ' + x.final.opp + ' ' + x.final.us + '–' + x.final.them)));
});

test('a sponsor that collapses takes its name off every building and jersey, and is gone from the pool', () => {
  const { api, S } = owned(101);
  const lease = venue(S, 'club-06'), home = lease.stadium;
  // A shady company on the owner's stadium and a rival's jerseys; a clean one on a rival's stadium.
  const shady = 'CoinHarbor Exchange', rival = Object.entries(S.league.naming).find(([, d]) => d.company !== shady);
  const [rid, rd] = rival;
  for (const [id, d] of Object.entries(S.league.naming)) if (d.company === shady) { venue(S, id).stadium = d.originalName; delete S.league.naming[id]; }
  lease.stadium = 'CoinHarbor Exchange Stadium';
  S.finance.naming = { status: 'signed', deal: { company: shady, category: 'crypto', annual: 14, years: 10, season: 1, week: 1, originalName: home, newName: 'CoinHarbor Exchange Stadium' } };
  S.league.patches['club-17'] = { company: shady, category: 'crypto', annual: 6, years: 4, season: 1, week: 1 };
  const mood = S.stadium.homeMood;
  api.collapseSponsor(S, shady, () => 0);
  assert.equal(lease.stadium, home, 'the old name goes back up');
  assert.equal(S.finance.naming.status, 'none');
  assert(!S.league.patches['club-17']);
  assert.equal(S.league.collapsed[shady].why, 'collapsed in a fraud scandal');
  assert.equal(S.stadium.homeMood, Math.max(0, mood - api.COLLAPSE_SCANDAL_MOOD), 'a scandal on our building costs goodwill');
  const ev = S.events.find(e => e.type === 'sponsorCollapsed');
  assert(ev && /is .+ again\. That is \$14M a year we will not see/.test(api.financeEventText(ev)));
  assert(S.league.news.some(n => n.text === shady + ' collapsed in a fraud scandal. Its name comes off CoinHarbor Exchange Stadium and Dallas Toros’ jerseys'));
  assert(!api.eligibleSponsors(S, ['major', 'mid', 'local']).some(x => x.company === shady), 'gone for good');
  api.collapseSponsor(S, rd.company, () => .99);
  assert.equal(venue(S, rid).stadium, rd.originalName);
  assert(!S.league.naming[rid]);
  assert.notEqual(S.league.collapsed[rd.company].why, 'collapsed in a fraud scandal');
  assert.deepEqual(api.validateSave(S), []);
});

test('a collapsing sponsor drops out of talks, and an offer waiting on the owner is gone', () => {
  const { api, S } = owned(102);
  api.startNaming(S, mandate({ minAnnual: 1, authority: 'report' }));
  const [first] = S.finance.naming.bidders;
  api.collapseSponsor(S, first.company, () => .99);
  assert.equal(S.finance.naming.status, 'negotiating');
  assert(!S.finance.naming.bidders.some(b => b.company === first.company));
  for (let i = 0; i < 4 && S.finance.naming.status === 'negotiating'; i++) api.processNaming(S);
  assert.equal(S.finance.naming.status, 'awaiting');
  const offer = S.finance.naming.offer.company;
  api.collapseSponsor(S, offer, () => .99);
  assert.equal(S.finance.naming.status, 'none');
  assert(api.financeEventText(S.events.filter(e => e.type === 'sponsorCollapsed').at(-1)).endsWith('Their offer is off the table.'));
});

test('collapses are rare, likelier for shady sponsors and crypto, and steady for a seed', () => {
  const { api } = owned(103);
  const c = (reputation, category) => api.collapseChance({ reputation, category });
  assert(c('clean', 'bank') < c('neutral', 'payments') && c('neutral', 'payments') < c('shady', 'lending') && c('shady', 'lending') < c('shady', 'crypto'));
  assert(c('shady', 'crypto') * 50 < .2, 'even a shady crypto exchange usually lasts the season');
  const run = seed => { const { api: a, S } = owned(seed); for (let t = 0; t < 50; t++) { S.seasons.at(-1).tick = t; a.processCollapses(S); } return S.league.collapsed; };
  assert.deepEqual(run(104), run(104));
  let n = 0; for (const seed of [105, 106, 107, 108, 109, 110]) n += Object.keys(run(seed)).length;
  assert(n >= 1 && n <= 15, 'a handful over six seasons: ' + n);
});

test('naming the stadium for someone: rolled or typed, once a season, never over a sponsor', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  assert(api.HONOREES.length >= 150 && new Set(api.HONOREES).size === api.HONOREES.length);
  const rolls = [0, 1, 2, 3, 4].map(n => api.rollHonoree(S, n));
  assert.deepEqual(rolls, [0, 1, 2, 3, 4].map(n => api.rollHonoree(S, n)), 'a roll is seeded, not random');
  assert(rolls.every(x => api.HONOREES.includes(x)) && new Set(rolls).size > 1);
  assert.equal(api.honorName('Walt Kessler', 'memorial'), 'Walt Kessler Memorial Stadium');
  assert.equal(api.honorName('Walt Kessler', 'field'), 'Kessler Field');
  let html = stadiumAll(api);
  assert(html.includes('Or name it for someone') && html.includes('rollHonoree') && html.includes('honorName'));
  assert.equal(api.honorStadium(S, 'Walt <b>', 'memorial'), 'invalid');
  assert.equal(api.honorStadium(S, 'Walt Kessler', 'nope'), 'invalid');
  const mood = S.stadium.homeMood, was = venue(S, 'club-06').stadium;
  assert.equal(api.honorStadium(S, '  Ida Mae   Fontaine ', 'memorial'), 'ok');
  assert.equal(venue(S, 'club-06').stadium, 'Ida Mae Fontaine Memorial Stadium');
  assert.equal(S.stadium.homeMood, Math.min(100, mood + api.HONOR_MOOD));
  assert(S.league.news.some(n => n.text === was + ' is now Ida Mae Fontaine Memorial Stadium: the Centurions name their stadium for Ida Mae Fontaine'));
  assert(S.events.some(e => e.type === 'stadiumHonored'));
  assert.equal(api.honorStadium(S, 'Walt Kessler', 'field'), 'season', 'once a season');
  assert(stadiumAll(api).includes('It can be renamed next season'));
  assert.deepEqual(api.validateSave(S), []);
  // Selling it later takes the memorial name down, and the crowd notices.
  S.stadium.honoredSeason = 0;
  api.startNaming(S, mandate({ minAnnual: 1, authority: 'sign' }));
  for (let i = 0; i < 4 && S.finance.naming.status !== 'signed'; i++) api.processNaming(S);
  assert.equal(S.finance.naming.status, 'signed');
  assert(S.finance.naming.deal.memorial && S.finance.naming.deal.originalName === 'Ida Mae Fontaine Memorial Stadium');
  assert.equal(api.honorStadium(S, 'Walt Kessler', 'field'), 'sponsor', 'not over a sponsor');
  assert(!stadiumAll(api).includes('Or name it for someone'));
});

test('a new league opens in the homes the record gives, with the record’s naming deals', () => {
  const { api, S } = owned(90);
  const H = api.REAL_HOMES;
  assert.equal(Object.keys(H).length, 32);
  for (const [id, [name, opened, capacity, lease, deal]] of Object.entries(H)) {
    const L = venue(S, id);
    assert.equal(L.stadium, deal ? deal[2] : name, id);
    assert.equal(L.opened, opened);
    assert.equal(L.capacity, api.STARTING_STADIUMS[id][0], id + ': the starting stadium’s seats');
    if (deal && id !== 'club-06') assert.deepEqual([S.league.naming[id].company, S.league.naming[id].originalName, S.league.naming[id].years], [deal[0], name, deal[4]]);
  }
  assert.equal(venue(S, 'club-04').stadium, 'Willets Point Stadium');
  assert.equal(venue(S, 'club-04').capacity, 55000);
  assert.equal(venue(S, 'club-04').condition, 'Serviceable', 'sixty years old, patched up in 2003, and still not much');
  assert.equal(venue(S, 'club-18').stadium, 'Keystone Federal Stadium');
  assert.equal(venue(S, 'club-30').stadium, 'Memorial Coliseum');
  assert.deepEqual([venue(S, 'club-23').yearsLeft, api.homeLease(S, 'club-23').term], [31, 100], 'the 100-year lease from 1957');
  assert.equal(new Set(Object.values(S.league.naming).map(d => d.company)).size, Object.keys(S.league.naming).length);
  assert.deepEqual(api.validateSave(S), []);
  const { api: a2 } = load();
  const T = a2.newSave(90);
  assert.equal(a2.claimClub(T, 'club-17', { name: 'New Owner', fortune: 'family' }), 'ok');
  assert.equal(T.finance.naming.deal.newName, 'Ironwood Savings Stadium');
  assert.equal(T.finance.naming.deal.signedYear, 2013);
  Object.assign(a2.save, T);
  assert(stadiumAll(a2).includes('It came with the club, signed in 2013.'));
});

test('starting stadiums (William, Dec 13): real designs, the approved leases, and only eligible clubs in the bottom quarter', () => {
  const { api, S } = owned(90);
  const row = id => api.STARTING_STADIUMS[id];
  for (const t of api.clubs) {
    const st = api.homeOf(S, t.id), L = api.homeLease(S, t.id), [seats, roof, surface, suites, finish, renovated, own, forTwo, signed, term] = row(t.id);
    assert.deepEqual([api.capacityOf(st), st.components.roof, st.components.field.surface, st.components.hospitality.suites, st.components.quality.seating],
      [seats, roof, surface, suites, finish], t.id);
    assert.equal(api.installedOf(st).hospitality, renovated ?? st.opened, t.id + ': the last renovation refitted the suites');
    assert.equal(st.components.rooms.lockers, forTwo ? 3 : 2, t.id);
    if (own) assert.deepEqual([L.yearsLeft, L.term], [99, 99]);
    else assert.deepEqual([L.yearsLeft, L.term], [signed + term - 2026, term], t.id);
  }
  // William's tiers: every eligible club starts free, the borderline ones come free 2028-31, the secure ones in the 2030s or later.
  S.seasons[S.seasonIndex].number = 2; // the 2027 league year, so the lockout does not hide anything
  const out = id => api.relocationOut(S, id);
  const ELIGIBLE = ['club-04', 'club-01', 'club-14', 'club-30', 'club-16', 'club-11', 'club-27', 'club-28', 'club-21', 'club-12'];
  const BORDERLINE = ['club-05', 'club-06', 'club-07', 'club-08', 'club-13', 'club-19', 'club-32', 'club-22', 'club-09'];
  const SECURE = ['club-10', 'club-15', 'club-17', 'club-24', 'club-25', 'club-31', 'club-29'];
  for (const id of ELIGIBLE) assert(out(id).free && !out(id).owned, id);
  for (const id of BORDERLINE) assert(!out(id).free && out(id).freeIn >= 2 && out(id).freeIn <= 5, id + ' ' + JSON.stringify(out(id)));
  for (const id of SECURE) assert(!out(id).free && out(id).freeIn >= 10, id);
  assert(!out('club-23').free && out('club-23').freeIn === 6, 'the Pikes come free in 2032');
  const bottom = api.qualityRanking(S).slice(-8).map(x => api.clubs.find(t => api.homeOf(S, t.id).id === x.st.id).id);
  assert(bottom.every(id => ELIGIBLE.includes(id) || id === 'club-20'), 'the bottom quarter is eligible clubs only: ' + bottom);
  assert.deepEqual(['club-02', 'club-03', 'club-18', 'club-20', 'club-26'].map(id => out(id).owned), [true, true, true, true, true]);
  assert.deepEqual(api.validateSave(S), []);
});

test('rival clubs sell their stadiums’ names over the season, one stadium per sponsor', () => {
  const { api, S } = owned(91);
  unnamed(S);
  for (let i = 0; i < 20; i++) api.playWeek(S);
  const N = S.league.naming, ids = Object.keys(N);
  assert(ids.length >= 4 && ids.length <= 20, 'some sell in the first season, not all: ' + ids.length);
  assert(!N['club-06'], 'the owner sells their own');
  assert.equal(new Set(Object.values(N).map(d => d.company)).size, ids.length, 'one stadium per sponsor');
  for (const [id, d] of Object.entries(N)) {
    const x = api.sponsorOf(d.company), o = S.league.owners[id];
    assert(x && x.size !== 'local');
    if (x.reputation === 'shady') assert(o.tradition < .2, 'a traditionalist does not take shady money');
    if (/Memorial/.test(d.originalName)) assert(o.tradition < 0, 'a traditionalist keeps a Memorial Stadium');
    assert.equal(venue(S, id).stadium, d.newName, 'the building carries the name');
    assert(d.newName.startsWith(d.company) && d.years >= 8 && d.annual > 0);
  }
  const [, d] = Object.entries(N)[0];
  assert(S.league.news.some(n => n.text === d.originalName + ' will become ' + d.newName + ' under a ' + d.years + '-year naming deal'));
  assert.deepEqual(api.validateSave(S), []);
});

test('sponsor-friendly owners sell the stadium’s name sooner than traditionalists, and the owner’s bidders leave rivals’ sponsors out', () => {
  const { api, S } = owned(92);
  unnamed(S);
  assert(api.rivalNamingChance({ sponsorAffinity: .3, tradition: -.5 }) > api.rivalNamingChance({ sponsorAffinity: -.3, tradition: .5 }));
  assert(api.rivalNamingChance({ sponsorAffinity: .3, tradition: -.5 }) < api.rivalPatchChance({ sponsorAffinity: .3, tradition: -.5 }), 'slower than a patch');
  const rivals = Object.keys(S.league.owners).filter(id => id !== 'club-06');
  api.eligibleSponsors(S, ['major', 'mid']).slice(0, rivals.length).forEach((company, i) => {
    S.league.naming[rivals[i]] = { company: company.company, category: company.category, annual: 9, years: 10, season: 1, week: 1, originalName: 'Old', newName: venue(S, rivals[i]).stadium };
  });
  const named = new Set(Object.values(S.league.naming).map(d => d.company));
  api.startNaming(S, mandate({ minAnnual: 1 }));
  assert(S.finance.naming.bidders.every(b => !named.has(b.company)));
});

test('naming deals run out at the turn of the league year: renewed, or the old name comes back, the owner’s too', () => {
  const { api, S } = owned(93);
  unnamed(S);
  const rivals = Object.keys(S.league.owners).filter(id => id !== 'club-06').slice(0, 12);
  const pool = api.eligibleSponsors(S, ['major', 'mid']);
  const old = {};
  rivals.forEach((id, i) => {
    const L = venue(S, id), x = pool.find(c => !c.markets.length && !Object.values(S.league.naming).some(d => d.company === c.company));
    old[id] = L.stadium;
    const newName = api.sponsoredName(x.company, L.stadium);
    S.league.naming[id] = { company: x.company, category: x.category, annual: 10, years: 1, season: 1, week: 1, originalName: L.stadium, newName };
    L.stadium = newName;
  });
  const lease = venue(S, 'club-06'), home = lease.stadium;
  lease.stadium = 'Granite Life Stadium';
  S.finance.naming = { status: 'signed', deal: { company: 'Granite Life', category: 'insurance', annual: 12, years: 1, season: 1, week: 1, originalName: home, newName: 'Granite Life Stadium' } };
  api.newLeagueYear(S, api.rngFor(S.rng));
  let renewed = 0, reverted = 0;
  for (const id of rivals) {
    const d = S.league.naming[id];
    if (d) { renewed++; assert(d.years >= 8 && d.annual > 10 && venue(S, id).stadium === d.newName); }
    else { reverted++; assert.equal(venue(S, id).stadium, old[id]); }
  }
  assert(renewed && reverted, 'some stay on, some leave: ' + renewed + '/' + reverted);
  assert(S.league.news.some(n => / is .+ again: .+ naming deal has run out/.test(n.text)) && S.league.news.some(n => /keeps its name on/.test(n.text)));
  assert.equal(S.finance.naming.status, 'none');
  assert.equal(lease.stadium, home, 'the owner’s stadium takes back its name');
  assert(S.events.some(e => e.type === 'namingEnded' && e.company === 'Granite Life'));
});

test('a rival that moves leaves its sponsor’s name behind, and a new owner takes over the club’s naming deal', () => {
  const { api, S } = owned(94);
  unnamed(S);
  const L = venue(S, 'club-17');
  S.league.naming['club-17'] = { company: 'Overtime Bet', category: 'sportsbook', annual: 9, years: 10, season: 1, week: 1, originalName: L.stadium, newName: 'Overtime Bet Stadium' };
  L.stadium = 'Overtime Bet Stadium';
  S.league.owners['club-17'].sponsorAffinity = -.3; S.league.owners['club-17'].tradition = .5;
  api.processRivalNaming(S);
  assert(S.league.naming['club-17'], 'still there while it plays there');
  venue(S, 'club-17').stadium = 'Somewhere New Field'; // the building it plays in now carries another name
  api.processRivalNaming(S);
  assert(!S.league.naming['club-17'] || S.league.naming['club-17'].originalName === 'Somewhere New Field');
  const { api: a2 } = load();
  const T = unnamed(a2.newSave(95)), TL = venue(T, 'club-06');
  T.league.naming['club-06'] = { company: 'Riverline Bank', category: 'bank', annual: 11, years: 12, season: 1, week: 1, originalName: TL.stadium, newName: 'Riverline Bank Stadium' };
  TL.stadium = 'Riverline Bank Stadium';
  assert.equal(a2.claimClub(T, 'club-06', { name: 'New Owner', fortune: 'family' }), 'ok');
  assert.equal(T.finance.naming.status, 'signed');
  assert.equal(T.finance.naming.deal.company, 'Riverline Bank');
  assert(!T.league.naming['club-06']);
  assert.deepEqual(a2.validateSave(T), []);
});

test('Stadium page lists the names around the league', () => {
  const { api } = load();
  const S = unnamed(api.save); S.club = 'club-06';
  let html = stadiumAll(api);
  assert(html.includes('No other club has sold its stadium’s name yet'));
  S.league.naming['club-17'] = { company: 'Overtime Bet', category: 'sportsbook', annual: 14.2, years: 12, season: 1, week: 2, originalName: 'Dallas Field', newName: 'Overtime Bet Field' };
  html = stadiumAll(api);
  assert(html.includes('1 of 31 other stadiums carry a sponsor’s name') && html.includes('Overtime Bet Field') && html.includes('was Dallas Field') && html.includes('shady'));
});

test('rival clubs sign jersey patches as the season goes, each sponsor on one club only', () => {
  const { api, S } = owned(81);
  for (let i = 0; i < 12; i++) api.playWeek(S);
  const P = S.league.patches, ids = Object.keys(P);
  assert(ids.length >= 8 && ids.length < 31, 'most clubs sign within a season, not all at once: ' + ids.length);
  assert(!P['club-06'], 'the owner sells their own');
  assert.equal(new Set(Object.values(P).map(d => d.company)).size, ids.length, 'one club per sponsor');
  for (const [id, d] of Object.entries(P)) {
    const x = api.SPONSOR_POOL.find(c => c.company === d.company), o = S.league.owners[id];
    assert(x && x.size !== 'local' && (!x.markets.length || x.markets.includes(api.byId.get(id).marketId)));
    if (x.reputation === 'shady') assert(o.tradition < .2, 'a traditionalist does not take shady money');
    assert(d.years >= 3 && d.years <= 8 && d.annual > 0);
  }
  const [id, d] = Object.entries(P)[0];
  assert(S.league.news.some(n => n.text.startsWith(api.teamName(id) + ' put ' + d.company + ' on their jerseys')));
  assert(api.kitSvg(api.brandOf(id), api.kitsOf(id), 'home', { logos: api.kitLogos(id, S) }).includes('kit-patch'), 'their jerseys show it');
  assert.deepEqual(api.validateSave(S), []);
});

test('sponsor-friendly owners sign sooner than traditionalists', () => {
  const { api } = owned(82);
  assert(api.rivalPatchChance({ sponsorAffinity: .3, tradition: -.5 }) > api.rivalPatchChance({ sponsorAffinity: -.3, tradition: .5 }));
  assert(api.rivalPatchChance({ sponsorAffinity: -.3, tradition: .5 }) > 0, 'even the old guard sells eventually');
});

test('a company on a rival’s jersey is not offered the owner’s, and the owner’s sponsor is not offered a rival’s', () => {
  const { api, S } = owned(83);
  const taken = api.eligibleSponsors(S, ['major', 'mid']).slice(0, 40).map(x => x.company);
  const rivals = Object.keys(S.league.owners).filter(id => id !== 'club-06');
  taken.slice(0, rivals.length).forEach((company, i) => { S.league.patches[rivals[i]] = { company, category: 'bank', annual: 5, years: 4, season: 1, week: 1 }; });
  const onJerseys = new Set(Object.values(S.league.patches).map(d => d.company));
  api.startPatch(S, mandate({ minAnnual: 1, maxYears: 8 }));
  assert(S.finance.patch.bidders.every(b => !onJerseys.has(b.company)));
  const { api: api2, S: T } = owned(84);
  T.finance.patch = { status: 'signed', deal: { company: 'Granite Life', category: 'insurance', annual: 6, years: 5 } };
  for (let i = 0; i < 20; i++) api2.processRivalPatches(T), T.seasons.at(-1).tick++;
  assert(!Object.values(T.league.patches).some(d => d.company === 'Granite Life'));
});

test('rival patches run out at the turn of the league year, and a new owner takes over the club’s deal', () => {
  const { api, S } = owned(85);
  S.league.patches['club-17'] = { company: 'Overtime Bet', category: 'sportsbook', annual: 9, years: 1, season: 1, week: 3 };
  S.league.patches['club-19'] = { company: 'Riverline Bank', category: 'bank', annual: 8, years: 4, season: 1, week: 3 };
  api.newLeagueYear(S, api.rngFor(S.rng));
  assert(!S.league.patches['club-17'] && S.league.patches['club-19'].years === 3);
  assert(S.league.news.some(n => /Dallas Toros’ patch deal with Overtime Bet has run out/.test(n.text)));
  const { api: a2 } = load();
  const T = a2.newSave(86);
  T.league.patches['club-06'] = { company: 'Riverline Bank', category: 'bank', annual: 8, years: 4, season: 1, week: 1 };
  assert.equal(a2.claimClub(T, 'club-06', { name: 'New Owner', fortune: 'family' }), 'ok');
  assert.equal(T.finance.patch.status, 'signed');
  assert.equal(T.finance.patch.deal.company, 'Riverline Bank');
  assert(!T.league.patches['club-06']);
});

test('Brand page sells the jersey patch', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  let html = api.brandView();
  assert(html.includes('Jersey patch') && html.includes('delegatePatch') && html.includes('No other club has signed one yet'));
  S.league.patches['club-17'] = { company: 'Overtime Bet', category: 'sportsbook', annual: 9.5, years: 5, season: 1, week: 2 };
  html = api.brandView();
  assert(html.includes('1 of 31 clubs have a patch') && html.includes('Dallas Toros') && html.includes('shady'));
  assert(!/<script|onerror=/i.test(html));
});

test('v38 save upgrades to v39: the owner starts at typical game-day prices with no game sold, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v38Save);
  const S = api.upgrade(JSON.parse(v38Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 38 && m.to === 39));
  const G = S.finance.gameDay;
  assert.equal(G.last, null);
  assert.equal(G.seats.lower, api.typicalSeat('club-06', api.SEAT_TIERS[0]));
  assert.equal(G.menu.beer, 12);
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.subLogos; delete y.migrations; delete y.finance.gameDay; delete y.finance.patch; if (y.league) { delete y.league.patches; delete y.league.naming; } return unrecord(unmarket(y)); };
  assert.deepEqual(strip(S), strip(old));
  S.finance.gameDay.menu.beer = -1;
  assert(api.validateSave(S).some(e => /game-day/.test(e)));
});

test('v39 save upgrades to v40: the alternate becomes the first of three, old designs look the same, no secondary logos yet', () => {
  const { api } = load();
  const old = JSON.parse(v39Save);
  const S = api.upgrade(JSON.parse(v39Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 39 && m.to === 40));
  assert.deepEqual(api.validateSave(S), []);
  assert.deepEqual(S.subLogos, {});
  const was = old.brands.find(b => b.club === 'club-06').to.kits, now = S.brands.find(b => b.club === 'club-06').to.kits;
  assert(was.alt && !('alt' in now) && now.alt2 === null && now.alt3 === null);
  assert.equal(now.alt1.helmet.shell, '#2d6cdf');
  assert.equal(now.home.helmet.decal, 'Flames', 'carried on to today’s designs');
  for (const set of ['home', 'away', 'alt1']) {
    assert.equal(now[set].name, '');
    assert.deepEqual([now[set].helmet.cage, now[set].helmet.logo.scale, now[set].jersey.collar, now[set].jersey.nf, now[set].jersey.noutline === 'Double', now[set].jersey.logo, now[set].socks.bands],
      ['Standard (approved)', 100, 0, 0, false, '', 'None'], set + ' wears what it wore');
  }
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; delete y.subLogos; delete y.brands; delete y.finance.patch; if (y.league) { delete y.league.patches; delete y.league.naming; } return unrecord(unmarket(y)); };
  assert.deepEqual(strip(S), strip(old), 'only brand records change');
  api.applyIdentity(S);
  assert.equal(api.kitsOf('club-01').alt1.jersey.base, old.brands.find(b => b.club === 'club-01').to.kits.alt.jersey.base);
});

test('v40 save upgrades to v41: Honolulu, Halifax and Anchorage join as unclaimed relocation markets, nothing else moves', () => {
  const { api } = load();
  const old = JSON.parse(v40Save);
  const S = api.upgrade(JSON.parse(v40Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 40 && m.to === 41));
  assert.deepEqual(api.validateSave(S), []);
  const added = ['honolulu', 'halifax', 'anchorage'];
  const later = ['edmonton', 'ottawa', 'memphis']; // v44's and v45's
  assert.deepEqual(Object.keys(S.league.markets).sort(), [...Object.keys(old.league.markets), ...added, ...later].sort());
  for (const [id, M] of Object.entries(old.league.markets)) assert.deepEqual(S.league.markets[id], M, id + ' is as it was');
  for (const id of added) {
    const M = S.league.markets[id];
    assert.equal(M.holder, null, id + ' starts unclaimed');
    assert.equal(Object.keys(M.fans).length, 2, id + ': the two nearest clubs have a following');
    assert(S.league.contests.some(c => c.marketId === id && c.status === 'open'), id + ' is up now');
  }
  assert.deepEqual(S.world.markets.filter(m => !m.home).slice(0, old.world.markets.length), old.world.markets);
  assert.deepEqual(sitesAsBefore(S).slice(0, old.world.sites.length), sitesAsBefore(old));
  assert.deepEqual(S.world.markets.filter(m => !m.home).slice(old.world.markets.length).map(m => m.id), [...added, ...later, 'chicago', 'san-francisco', ...V57_MARKETS]);
  const sites = sitesAsBefore(S).slice(old.world.sites.length);
  assert.equal(sites.length, 16);
  assert(sites.every(x => x.status === 'open' && x.expiresWeek > api.cur(S).tick));
  assert.deepEqual(S.world.markets.filter(m => !m.home).find(m => m.id === 'halifax').officials.map(o => o.title), ['Mayor', 'Premier']);
  const strip = x => { const y = pre71(x); for (const k of ['schemaVersion', 'migrations', 'league', 'world']) delete y[k]; delete y.finance.patch; if (y.league) { delete y.league.patches; delete y.league.naming; } return unrecord(y); };
  assert.deepEqual(strip(S), strip(old), 'only the league and world records change');
  api.playWeek(S);
});

test('the map: Alaska and Hawaii in boxes at lower left, Halifax on the main map, labels in their place', () => {
  const { api } = load();
  const inBox = ([x, y], b) => x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h;
  const [alaska, hawaii] = api.MAP_INSETS;
  assert(inBox(api.project(61.22, -149.9), alaska), 'Anchorage is drawn in the Alaska box');
  assert(inBox(api.project(21.31, -157.86), hawaii), 'Honolulu is drawn in the Hawaii box');
  for (const m of api.OPEN_MARKETS.filter(m => !['honolulu', 'anchorage'].includes(m.id))) {
    assert.equal(api.insetAt(m.lat, m.lon), null, m.id + ' is on the main map');
    const [x, y] = api.project(m.lat, m.lon);
    assert(x > 0 && x < api.MAP.w && y > 0 && y < api.MAP.h, m.id + ' is on the canvas');
    assert(!api.MAP_INSETS.some(b => inBox([x, y], b)), m.id + ' is not under a box');
  }
  const labels = api.mapLabels(api.mapPoints(api.save), s => s.length * 6.5);
  const within = (a, b) => a.x >= b.x && a.x + a.w <= b.x + b.w && a.y >= b.y && a.y + a.h <= b.y + b.h;
  const meets = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  for (const l of labels) {
    const own = api.MAP_INSETS.find(b => b.id === l.p.inset);
    if (own) assert(within(l.box, own), l.text + ' stays in its box');
    else assert(!api.MAP_INSETS.some(b => meets(l.box, b)), l.text + ' stays out of the boxes');
  }
  assert.deepEqual(labels.filter(l => l.p.inset).map(l => l.text).sort(), ['Anchorage', 'Honolulu']);
});

// Plays until the owner's club has played a home game, and returns that week's ledger entry.
const homeGame = (api, S) => {
  for (let i = 0; i < 6; i++) {
    const before = S.finance.gameDay?.last?.week;
    api.playWeek(S);
    if (S.finance.gameDay?.last && S.finance.gameDay.last.week !== before) return S.finance.ledger.at(-1);
  }
  throw new Error('no home game');
};

test('game day: typical prices leave the city alone, and the home game is reported line by line', () => {
  const { api, S } = owned(23); // a seed whose first home game draws a typical crowd (v72's coach traits moved seed 21's to 38,675);
  const entry = homeGame(api, S), L = S.finance.gameDay.last;
  assert.equal(L.mood, 0, 'typical prices neither warm nor sour the city');
  assert(L.attendance > 40000 && L.attendance <= venue(S, 'club-06').capacity);
  assert.equal(Object.values(L.seats).reduce((a, [n]) => a + n, 0), L.attendance);
  assert(entry.lines.tickets > 3 && entry.lines.concessions > .5 && entry.lines.parking > .3);
  assert(Math.abs(Object.values(L.menu).reduce((a, [, m]) => a + m, 0) - entry.lines.concessions) < .05, 'concessions are what the stands made after food costs');
  const per = (entry.lines.concessions + entry.lines.parking) / L.attendance * 1e6;
  assert(per > 22 && per < 40, 'food and parking bring in about what they used to: ' + per.toFixed(1) + ' a fan');
  assert.deepEqual(api.validateSave(S), []);
});

test('game day: a higher price sells fewer, and gouging sours the city and makes the news', () => {
  const { api, S } = owned(22);
  const base = api.gate(S, 'club-06').detail, water = base.menu.find(x => x.id === 'water');
  assert.equal(api.setGameDay(S, 'menu', 'water', 12.5), 'ok');
  const dear = api.gate(S, 'club-06').detail, w2 = dear.menu.find(x => x.id === 'water');
  assert(w2.sold < water.sold * .3, 'fans stop buying $12.50 water');
  for (const T of api.SEAT_TIERS) api.setGameDay(S, 'seat', T.id, Math.round(api.typicalSeat('club-06', T) * 1.5));
  const D = api.gate(S, 'club-06').detail;
  assert(D.attendance < base.attendance, 'dear seats sell fewer');
  assert(D.mood < 0);
  homeGame(api, S);
  assert(S.league.news.some(n => /steepest|complaints/.test(n.text)), 'the prices make the news');
  const flagged = S.league.news.filter(n => /steepest|complaints/.test(n.text)).length;
  homeGame(api, S);
  assert.equal(S.league.news.filter(n => /steepest|complaints/.test(n.text)).length, flagged, 'once a season');
});

test('game day: seat prices lock for the season, food and parking do not, and bad prices are refused', () => {
  const { api, S } = owned(23);
  const T = api.SEAT_TIERS[3], typ = api.typicalSeat('club-06', T);
  assert(api.ticketsOpen(S));
  assert.equal(api.setGameDay(S, 'seat', T.id, typ + 5), 'ok');
  assert.equal(api.setGameDay(S, 'seat', T.id, typ * 10), 'invalid');
  api.playWeek(S);
  assert.equal(api.setGameDay(S, 'seat', T.id, typ), 'locked');
  assert.equal(api.setGameDay(S, 'menu', 'hotdog', 8.25), 'ok');
  assert.equal(api.setGameDay(S, 'menu', 'hotdog', 8.1), 'invalid', 'quarter dollars');
  assert.equal(api.setGameDay(S, 'general', 'lot', 40), 'ok');
  assert.equal(api.setGameDay(S, 'share', 'lot', .55), 'invalid');
  assert.equal(api.setGameDay(S, 'supplier', 'caviar'), 'invalid');
  assert.equal(api.setGameDay(S, 'supplier', 'local'), 'ok');
  while (api.cur(S).tick < 24) api.advance(S);
  assert.equal(api.setGameDay(S, 'seat', T.id, typ), 'ok', 'open again after the playoffs');
});

test('game day: the premium lot and the supplier change what sells', () => {
  const { api, S } = owned(24);
  api.setGameDay(S, 'share', 'lot', 0);
  assert.equal(api.gate(S, 'club-06').detail.parking.premSold, 0);
  api.setGameDay(S, 'share', 'lot', .5);
  const P = api.gate(S, 'club-06').detail.parking;
  assert(P.premSold < P.premSpaces, 'half the lot premium is more than the market wants');
  const beer = () => api.gate(S, 'club-06').detail.menu.find(x => x.id === 'beer');
  const std = beer();
  api.setGameDay(S, 'supplier', 'local');
  assert(beer().sold > std.sold && beer().cost > std.cost);
  api.setGameDay(S, 'supplier', 'budget');
  assert(beer().sold < std.sold && beer().cost < std.cost);
});

test('finances: the game-day panes carry a slider a price, and seat sliders lock in season', () => {
  const { api, S } = ownedLive(25);
  let html = api.financesView();
  for (const T of api.SEAT_TIERS) assert(html.includes('data-gd="seat:' + T.id + '"'));
  for (const M of api.MENU) assert(html.includes('data-gd="menu:' + M.id + '"'));
  assert(html.includes('data-gd="share:lot"') && html.includes('data-gdsupplier="local"'));
  assert(!/data-gd="seat:lower"[^>]*disabled/.test(html));
  api.playWeek(S);
  html = api.financesView();
  assert(/data-gd="seat:lower"[^>]*disabled/.test(html) && !/data-gd="menu:beer"[^>]*disabled/.test(html));
});

test('finances page renders every state without raw markup', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  let html = api.financesView();
  assert(html.includes('Operating report') && html.includes('Player cafeteria'));
  assert(!html.includes('delegateNaming') && !html.includes('Team facilities'), 'Finances is money, budgets and prices');
  assert(stadiumAll(api).includes('Naming rights') && stadiumAll(api).includes('delegateNaming'));
  api.startNaming(S, mandate({ minAnnual: 60 }));
  for (let i = 0; i < 3; i++) api.playWeek(S);
  html = api.financesView() + stadiumAll(api) + api.facilitiesView() + api.ownershipDesk();
  assert(html.includes('Pending decisions') && html.includes('Naming-rights offer from') && html.includes('Compare offers'));
  assert(!/<script|onerror/i.test(html));
});


// ---- Owners, press and markets ---------------------------------------------
// Puts Columbus (held by Cleveland) up for renewal this season.
const columbusUp = (api, S) => {
  S.league.markets.columbus.renewal = api.cur(S).number;
  S.league.contests = S.league.contests.filter(c => c.marketId !== 'columbus');
  api.openRenewals(S);
  return api.contestFor(S, 'columbus');
};
const contested = (seed, bid = { annual: 12, years: 7, lobby: true }) => {
  const { api, S } = owned(seed);
  columbusUp(api, S);
  if (bid) assert.equal(api.submitBid(S, 'columbus', bid.annual, bid.years, bid.lobby), 'ok');
  return { api, S };
};
const liveContest = () => { const { api } = load(); const S = api.save; S.club = 'club-06'; columbusUp(api, S); api.submitBid(S, 'columbus', 12, 7, true); return { api, S }; };
const untilMeeting = (api, S) => { while (!S.league.meeting && api.cur(S).completed < 20) api.playWeek(S); };
const untilVote = (api, S) => { while (S.league.meeting.status !== 'decided') api.playWeek(S); };
const untilDecided = (api, S, id = 'columbus') => { const C = api.contestFor(S, id); while (C.status === 'open') api.playWeek(S); return C; };

test('v4 save upgrades: owners, markets with renewal seasons, and this season’s renewals', () => {
  const { api } = load();
  const old = JSON.parse(v4Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  const { cafeteria, facilityNaming, gameDay, patch, ...F } = S.finance; // v31 and v32 add the cafeteria, project tiers and facility naming; v39 game-day prices; v44 the jersey patch
  if (old.finance.naming.deal) { assert.equal(F.naming.deal.originalName, 'Ohio Valley Stadium', 'v47: the record names the building under the sponsor'); F.naming = { ...F.naming, deal: { ...F.naming.deal, originalName: old.finance.naming.deal.originalName } }; }
  assert.deepEqual({ ...F, projects: F.projects.slice(0, old.finance.projects.length).map(({ level, ...p }) => p) }, old.finance, 'v18 adds projects after the original four');
  assert.equal(Object.keys(S.league.owners).length, 32);
  assert.equal(S.league.rules.firstRefusal, false);
  const season = api.cur(S).number;
  const due = Object.entries(S.league.markets).filter(([, M]) => !M.holder || M.renewal <= season).map(([id]) => id).sort();
  assert.deepEqual(S.league.contests.map(c => c.marketId).sort(), due);
  assert(due.includes('austin'), 'unclaimed markets are open');
  assert(S.league.contests.every(c => c.deadlineWeek > old.seasons[0].completed));
});

test('Cincinnati contests Columbus against Cleveland and control changes hands', () => {
  const { api, S } = contested(51);
  const fansBefore = { ...S.league.markets.columbus.fans };
  const C = untilDecided(api, S);
  assert.equal(C.winner, 'club-06', 'a max offer with a station visit wins');
  const M = S.league.markets.columbus;
  assert.equal(M.holder, 'club-06');
  assert.equal(M.fee, 12);
  assert.equal(M.renewal, api.cur(S).number + 7, 'the deal runs seven seasons');
  assert.deepEqual(api.mapPoints(S).find(p => p.id === 'columbus').holders, ['club-06'], 'the map cell now belongs to Cincinnati');
  assert(M.fans['club-07'] >= fansBefore['club-07'] - 5, 'Cleveland keeps most of its fans: control and preference are separate');
  assert.match(S.league.owners['club-07'].memory.at(-1).text, /took the Columbus broadcast rights/);
  assert.match(api.describeEvent(S.events.find(e => e.type === 'rightsWon')), /Cleveland Bulldogs’ \$/);
  assert(S.league.news.some(n => /win Columbus TV rights/.test(n.text)));
});

test('a low offer loses, and with no offer Cleveland renews quietly', () => {
  const low = contested(52, { annual: 1, years: 3, lobby: false });
  assert.equal(untilDecided(low.api, low.S).winner, 'club-07');
  assert(low.S.events.some(e => e.type === 'rightsLost'));
  const none = contested(53, null);
  const C = untilDecided(none.api, none.S);
  assert.equal(C.winner, 'club-07');
  assert(none.S.league.markets.columbus.renewal > none.api.cur(none.S).number);
  assert(!none.S.events.some(e => /^rights/.test(e.type)), 'nothing for the owner’s inbox');
});

test('a market you hold and do not bid on is lost', () => {
  const { api, S } = owned(54);
  Object.assign(S.league.markets.columbus, { holder: 'club-06', fee: 5 });
  columbusUp(api, S);
  const C = untilDecided(api, S);
  assert.notEqual(S.league.markets.columbus.holder, 'club-06');
  assert.equal(C.winner, S.league.markets.columbus.holder);
  assert.match(api.describeEvent(S.events.find(e => e.type === 'rightsLapsed')), /Columbus/);
});

test('kickoff windows: both Ohio clubs air in Columbus at different times, only the holder on a conflict', () => {
  const { api, S } = contested(54);
  let both = 0, conflict = 0;
  for (let w = 0; w < 20; w++) {
    const rows = api.coverage(S, 'columbus', w), cin = rows.find(r => r.id === 'club-06'), cle = rows.find(r => r.id === 'club-07');
    if (!cin.slot || !cle.slot) continue;
    if (cin.slot === cle.slot) { conflict++; assert(cle.airs && !cin.airs); assert.match(api.coverageText(S, 'columbus', w), /sees Cleveland, not you/); }
    else { both++; assert(cle.airs && cin.airs); assert.match(api.coverageText(S, 'columbus', w), /Both games air/); }
  }
  assert(both > 0 && conflict > 0, `both ${both}, conflict ${conflict}`);
});

test('fans shift: the holder gains, a blacked-out rival loses, and with no undecided fans left the holder takes them from rivals', () => {
  const { api, S } = contested(55);
  untilDecided(api, S);
  S.league.meeting = null; // no vote to hand Columbus back mid-test
  const at = { ...S.league.markets.columbus.fans };
  while (api.cur(S).completed < 20) api.playWeek(S);
  const end = S.league.markets.columbus.fans;
  assert(end['club-06'] > at['club-06'] + 4, `Cincinnati ${at['club-06']} → ${end['club-06']}`);
  assert(end['club-07'] < at['club-07'], `Cleveland ${at['club-07']} → ${end['club-07']}`);
  const M = S.league.markets.columbus;
  M.fans = { 'club-06': 50, 'club-07': 48 };
  const w = [...Array(20).keys()].find(i => { const r = api.coverage(S, 'columbus', i); return r.every(x => x.slot && x.airs); });
  api.shiftFans(S, 'columbus', w);
  assert(M.fans['club-06'] > 50 && M.fans['club-07'] < 48, 'the holder takes fans from a rival even when both games air');
});

test('first refusal: once it is a rule, a holder keeps its market by matching an offer within a quarter of its own', () => {
  let matched = 0, beaten = 0;
  for (let seed = 60; seed < 90 && !(matched && beaten); seed++) {
    const { api, S } = owned(seed);
    S.league.rules.firstRefusal = true;
    const [, hi] = api.stationRange(S, 'columbus');
    columbusUp(api, S);
    api.submitBid(S, 'columbus', Math.round((hi + 0.5) * 2) / 2, 7, true);
    const C = untilDecided(api, S);
    if (C.matched) {
      matched++;
      assert.equal(S.league.markets.columbus.holder, 'club-07');
      assert.equal(S.league.markets.columbus.fee, C.bid.annual, 'Cleveland pays what we offered');
      assert(C.bid.annual <= C.bids['club-07'].annual * 1.25);
      assert.match(api.describeEvent(S.events.find(e => e.type === 'rightsLost')), /first refusal/);
    } else if (C.winner === 'club-06') { beaten++; assert(C.bid.annual > C.bids['club-07'].annual * 1.25); }
  }
  assert(matched && beaten, `matched ${matched}, beaten ${beaten}`);
});

test('deals run out: every season the due markets come up, and the league map changes without the owner', () => {
  const { S, api } = owned(77); // the owner makes no offers
  const start = Object.fromEntries(Object.entries(S.league.markets).map(([id, M]) => [id, M.holder]));
  for (let season = 1; season <= 4; season++) {
    const n = api.cur(S).number, due = Object.entries(S.league.markets).filter(([, M]) => !M.holder || M.renewal <= n).map(([id]) => id).sort();
    assert.deepEqual(S.league.contests.map(c => c.marketId).sort(), due, 'season ' + n);
    api.jumpTo(S, 6);
    assert(S.league.contests.every(c => c.status === 'decided'));
    assert(Object.values(S.league.markets).every(M => !M.holder || M.renewal > n), 'every held deal runs past this season');
    api.jumpTo(S, api.SEASON_TICKS + 1);
  }
  const changed = Object.keys(start).filter(id => S.league.markets[id].holder !== start[id]);
  assert(changed.length >= 3, 'changed hands: ' + changed.join(', '));
  assert(S.league.news.some(n => /claim the unclaimed|win .* TV rights from/.test(n.text)));
});

test('the bid cap follows the price: Mexico City takes far more than $12M', () => {
  const { api, S } = owned(56);
  S.league.markets['mexico-city'].renewal = 1; api.openRenewals(S);
  const [, hi] = api.stationRange(S, 'mexico-city');
  assert(hi > 12 && api.bidCap(S, 'mexico-city') >= hi);
  assert.equal(api.submitBid(S, 'mexico-city', Math.ceil(hi), 5, false), 'ok');
  assert.equal(api.submitBid(S, 'mexico-city', api.bidCap(S, 'mexico-city') + 1, 5, false), 'invalid');
  assert.equal(api.submitBid(S, 'columbus', 5, 5, false), api.contestFor(S, 'columbus') ? 'ok' : 'closed');
});

test('the losing owner calls a vote, and it would hand Columbus back', () => {
  const { api, S } = liveContest();
  untilMeeting(api, S);
  const V = S.league.meeting;
  assert.equal(V.sponsor, 'club-07');
  assert(V.reversal);
  assert.match(api.leagueView(), /Columbus would go back to Cleveland/);
  assert(S.events.some(e => e.type === 'meetingCalled'));
});

test('lobbying: calls reveal where owners stand, promises move them and are remembered', () => {
  const { api, S } = contested(56);
  untilMeeting(api, S);
  const V = S.league.meeting, target = Object.keys(S.league.owners).find(id => id !== 'club-06' && id !== V.sponsor);
  const before = api.ownerLean(S, target);
  assert.equal(api.callOwner(S, target, true), 'ok');
  assert(api.ownerLean(S, target) < before - 0.5, 'a promise moves them toward your side');
  assert(target in V.revealed);
  assert.equal(S.league.promises.length, 1);
  assert.match(S.league.owners[target].memory.at(-1).text, /promised to back their next proposal/);
  assert.equal(api.callOwner(S, V.sponsor, false), 'unavailable');
  while (V.callsLeft > 0) api.callOwner(S, Object.keys(S.league.owners).find(id => id !== 'club-06' && id !== V.sponsor), false);
  assert.equal(api.callOwner(S, target, false), 'noCalls');
});

test('casting your vote on first refusal moves the meeting off the desk to In progress, and you lobby the way you voted', () => {
  const { api, S } = contested(60);
  untilMeeting(api, S);
  const V = S.league.meeting;
  assert(V && !V.kind, 'a first-refusal meeting is called');
  const item = api.pendingItems(S).find(x => x.id === 'vote');
  assert.deepEqual(item.actions.slice(0, 2), [['Vote no', 'movevote', 'no'], ['Vote yes', 'movevote', 'yes']]);
  api.setPlayerVote(S, 'yes');
  assert(!api.pendingItems(S).some(x => x.id === 'vote'));
  const w = api.waitingItems(S).find(x => x.id === 'vote');
  assert(w && w.title === 'League vote on first refusal' && w.detail.includes('You vote yes.')); // any political deadline comes first
  const other = Object.keys(S.league.owners).find(id => id !== V.sponsor && id !== 'club-06' && S.league.owners[id].relation !== 0);
  const before = api.ownerLean(S, other);
  api.setPlayerVote(S, 'no');
  assert(api.ownerLean(S, other) !== before, 'your vote decides which way your relationships pull');
  untilVote(api, S);
  assert.equal(V.votes['club-06'], 'no');
  assert(!api.waitingItems(S).some(x => x.id === 'vote'));
});

test('the vote counts every owner; a pass returns Columbus to Cleveland and makes first refusal a rule', () => {
  let passedOnce = false, failedOnce = false;
  for (let seed = 60; seed < 90 && !(passedOnce && failedOnce); seed++) {
    const { api, S } = contested(seed);
    untilMeeting(api, S);
    untilVote(api, S);
    const V = S.league.meeting;
    assert.equal(Object.keys(V.votes).length, 32);
    assert.equal(V.votes['club-07'], 'yes');
    assert.equal(V.votes['club-06'], 'no');
    if (V.passed) {
      passedOnce = true;
      assert.equal(S.league.markets.columbus.holder, 'club-07');
      assert.deepEqual(api.mapPoints(S).find(p => p.id === 'columbus').holders, ['club-07']);
      assert.equal(S.league.rules.firstRefusal, true);
    } else {
      failedOnce = true;
      assert.equal(S.league.markets.columbus.holder, 'club-06');
      assert.equal(S.league.rules.firstRefusal, false);
      assert.match(S.league.owners['club-07'].memory.at(-1).text, /block/);
    }
    assert(S.league.news.some(n => /first-refusal rule/.test(n.text)));
  }
  assert(passedOnce && failedOnce, 'votes go both ways across seeds');
});

test('owners who resent subsidies hear about the plane you paid for', () => {
  const { api } = load();
  const S = api.upgrade(JSON.parse(v4Save)).save; // this save's owner paid for the plane personally
  api.playWeek(S);
  const resentful = Object.entries(S.league.owners).filter(([id, o]) => id !== 'club-06' && o.subsidy < -0.3);
  assert(resentful.length > 0);
  for (const [, o] of resentful) assert(o.memory.some(m => /team plane personally/.test(m.text)));
  const others = Object.entries(S.league.owners).filter(([id, o]) => o.subsidy >= -0.3);
  for (const [, o] of others) assert(!o.memory.some(m => /team plane/.test(m.text)));
});

test('owning out-of-market rights shows up in the books', () => {
  const { api, S } = contested(57);
  untilDecided(api, S);
  api.playWeek(S);
  assert.notEqual(S.finance.ledger.at(-1).lines.marketRights, 0);
});

test('voronoi cells: one per market, each contains its own city, and they tile the map', () => {
  const { api } = load();
  const pts = api.mapPoints(api.save), cells = api.voronoiCells(pts.map(p => [p.x, p.y]), api.MAP.w, api.MAP.h);
  assert.equal(cells.length, 56);
  const area = poly => Math.abs(poly.reduce((a, [x, y], i) => { const [x2, y2] = poly[(i + 1) % poly.length]; return a + x * y2 - x2 * y; }, 0)) / 2;
  const inside = (poly, [px, py]) => poly.every(([x, y], i) => { const [x2, y2] = poly[(i + 1) % poly.length]; return (x2 - x) * (py - y) - (y2 - y) * (px - x) >= -1e-6; }) || poly.every(([x, y], i) => { const [x2, y2] = poly[(i + 1) % poly.length]; return (x2 - x) * (py - y) - (y2 - y) * (px - x) <= 1e-6; });
  pts.forEach((p, i) => assert(inside(cells[i], [p.x, p.y]), p.id));
  assert(Math.abs(cells.reduce((a, c) => a + area(c), 0) - api.MAP.w * api.MAP.h) < 1);
});

test('league page renders with owners, map and headlines, escaped', () => {
  const { api, S } = liveContest();
  untilMeeting(api, S);
  S.league.owners['club-01'].name = '<img src=x> Boss';
  const html = api.leagueView();
  assert(html.includes('marketMap') && html.includes('League meeting') && html.includes('Headlines') && html.includes('Promise support'));
  assert(!html.includes('<img src=x>'));
});


// ---- Calendar, postseason, offseason, draft --------------------------------
const toTick = (api, S, t) => { while (api.now(S) < t) api.advance(S); };
const regular = (api, S) => { while (api.cur(S).completed < 20) api.advance(S); };

test('v5 save upgrades to v6: the clock, potential and a draft class', () => {
  const { api } = load();
  const old = JSON.parse(v5Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert.equal(api.cur(S).tick, old.seasons[0].completed);
  assert(Object.values(S.rosters).flat().every(p => p.potential >= p.rating));
  assert.equal(S.draft.status, 'scouting');
  assert.equal(S.draft.prospects.length, 400);
  assert.equal(S.league.markets.columbus.holder, old.league.markets.columbus.holder);
  toTick(api, S, 25);
  assert.equal(S.history.length, 1, 'the migrated season finishes and is reviewed');
});

test('calendar labels run from the regular season through August', () => {
  const { api } = load();
  assert.equal(api.weekLabel(5), 'Week 5');
  assert.equal(api.weekLabel(21), 'the Wild Card round');
  assert.equal(api.weekLabel(24), 'the Leagues’ Cup');
  assert.equal(api.weekLabel(25), 'February Week 1');
  assert.equal(api.weekLabel(30), 'March Week 2');
  assert.equal(api.weekLabel(36), 'April Week 4');
  assert.equal(api.weekLabel(52), 'August Week 4');
});

test('postseason: seven seeds a conference, thirteen games, no ties, a champion', () => {
  const { api, S } = owned(101);
  regular(api, S);
  const seeds = api.seedsFor(S);
  for (const c of ['AGC', 'NGC']) {
    assert.equal(seeds[c].length, 7);
    const winners = new Set(api.standings(S).filter(rows => api.clubs.find(t => t.id === rows[0].id).conference === c).map(rows => rows[0].id));
    assert.deepEqual(new Set(seeds[c].slice(0, 4)), winners, 'division winners take seeds 1-4');
  }
  assert.equal(api.advanceLabel(S), 'Play the Wild Card round →');
  for (let i = 0; i < 4; i++) api.advance(S);
  const P = api.cur(S).postseason;
  assert.deepEqual(P.rounds.map(r => r.games.length), [6, 4, 2, 1]);
  for (const g of P.rounds.flatMap(r => r.games)) assert.notEqual(g.score[0], g.score[1]);
  assert(P.champion);
  assert(P.rounds[3].games[0].neutral);
  assert.equal(api.weekLabel(api.now(S)), 'the Leagues’ Cup');
  api.advance(S);
  assert.equal(api.weekLabel(api.now(S)), 'February Week 1');
  assert.equal(S.history[0].champion, P.champion);
});

test('a home playoff game shows up in the books', () => {
  for (let seed = 102; seed < 240; seed++) {
    const { api, S } = owned(seed);
    regular(api, S);
    const seeds = api.seedsFor(S), i = seeds[api.clubs.find(t => t.id === 'club-06').conference].indexOf('club-06');
    if (i < 1 || i > 3) continue; // seeds 2-4 host a Wild Card game
    api.advance(S);
    const entry = S.finance.ledger.at(-1);
    assert(entry.playoff && entry.lines.tickets > 0);
    assert(S.events.some(e => e.type === 'playoffResult'));
    return;
  }
  assert.fail('no seed hosted a playoff game');
});

test('jump ahead stops at the draft; skipping past it lets the GM draft', () => {
  const a = owned(110);
  regular(a.api, a.S);
  a.api.jumpTo(a.S, a.api.MILESTONES.draft);
  assert.equal(a.api.now(a.S), a.api.MILESTONES.draft);
  assert.equal(a.S.draft.status, 'live');
  const b = owned(110);
  regular(b.api, b.S);
  b.api.jumpTo(b.S, b.api.MILESTONES.otas);
  assert.equal(b.S.draft.status, 'done');
  assert(b.S.events.some(e => e.type === 'draftUnattended'));
  assert(b.S.rosters['club-06'].some(p => p.drafted?.season === 1));
});

test('the owner can take over the board and make the pick', () => {
  const { api, S } = owned(111);
  regular(api, S);
  api.jumpTo(S, 36);
  api.simToMyPick(S);
  const slot = S.draft.order[S.draft.pick];
  assert.equal(slot.owner, 'club-06');
  const choice = api.draftAvailable(S.draft)[10];
  assert.equal(api.ownerPick(S, choice.id), 'ok');
  const rookie = S.rosters['club-06'].find(p => p.name === choice.name && p.drafted);
  assert(rookie && rookie.drafted.overall === slot.overall);
  assert.equal(S.draft.picks.at(-1).by, 'owner');
  assert.equal(api.ownerPick(S, api.draftAvailable(S.draft)[0].id), 'notYourPick');
});

test('draft order: worst record first, champion last, traded picks honored', () => {
  const { api, S } = owned(112);
  const pick = S.picks.find(p => p.origin === 'club-29' && p.round === 1);
  pick.owner = 'club-06'; // Arizona's first now belongs to Cincinnati
  regular(api, S);
  for (let i = 0; i < 4; i++) api.advance(S);
  const order = api.draftOrder(S);
  assert.equal(order.length, 224);
  assert.equal(order[31].origin, api.cur(S).postseason.champion);
  const nonPlayoff = api.clubs.map(t => t.id).filter(id => api.playoffStatus(S, id).seed < 0);
  assert(nonPlayoff.includes(order[0].origin));
  assert.equal(order.find(x => x.origin === 'club-29' && x.round === 1).owner, 'club-06');
});

test('new league year: players age, leases tick down, lapsed offers return', () => {
  const { api, S } = owned(113);
  api.authorizeVisit(S, offers(S)[0].id, plan());
  regular(api, S);
  const ages = Object.fromEntries(Object.values(S.rosters).flat().map(p => [p.id, p.age]));
  const lease = venue(S, 'club-06').yearsLeft;
  toTick(api, S, 30);
  const survivors = Object.values(S.rosters).flat().filter(p => p.id in ages);
  assert(survivors.every(p => p.age === ages[p.id] + 1));
  assert(survivors.length < Object.keys(ages).length, 'some players retire');
  assert.equal(venue(S, 'club-06').yearsLeft, Math.max(0, lease - 1));
  assert(offers(S).every(x => x.status === 'open'), 'expired offers come back');
  assert.match(api.describeEvent(S.events.find(e => e.type === 'leagueYear'), S), /new league year/);
});

test('stadium talks and studies keep running in the offseason', () => {
  const { api, S } = owned(114);
  regular(api, S);
  toTick(api, S, 32);
  const site = offers(S).find(x => x.status === 'open');
  assert.equal(api.authorizeVisit(S, site.id, plan()), 'ok');
  api.advance(S);
  assert(S.events.some(e => e.type === 'visitReport' && e.week === 33));
});

test('final cuts leave every club at 53 with every position covered', () => {
  const { api, S } = owned(115);
  regular(api, S);
  api.jumpTo(S, 52);
  for (const t of api.clubs) {
    assert.equal(S.rosters[t.id].length, 53, t.id);
    for (const [pos, , starters] of [['QB', 3, 1], ['K', 1, 1], ['P', 1, 1], ['LS', 1, 1], ['OT', 4, 2], ['CB', 6, 2]])
      assert(S.rosters[t.id].filter(p => p.pos === pos).length >= starters, t.id + ' ' + pos);
  }
});

test('season 2 opens with a new schedule, and deadlines carry over', () => {
  const { api, S } = owned(116);
  regular(api, S);
  toTick(api, S, 47);
  const site = offers(S).find(x => x.status === 'open');
  assert.equal(api.openTalks(S, site.id), 'ok');
  assert.equal(api.counterDeal(S, site.id, { ask: 500, leaseYears: 30, ownership: 'city', fund: 0, local: false, share: 0 }), 'ok');
  api.dealOf(S, site.id).dueWeek = 57;
  api.jumpTo(S, api.SEASON_TICKS + 1);
  assert.equal(api.cur(S).number, 2);
  assert.equal(api.cur(S).tick, 0);
  assert.equal(api.cur(S).completed, 0);
  assert.equal(api.dealOf(S, site.id).dueWeek, 5);
  assert.equal(site.status, 'open');
  assert.equal(S.draft.season, 2);
  assert.equal(api.advanceLabel(S), 'Advance to Week 1 →');
  api.advance(S);
  assert.equal(api.cur(S).completed, 1);
  assert(S.seasons[0].postseason.champion, 'season 1 is preserved');
});

test('jumping is never locked: from Week 3 straight to the season 2 opener', () => {
  const { api, S } = owned(117);
  for (let i = 0; i < 3; i++) api.advance(S);
  assert(api.jumpTargets(S).some(([t]) => t === 53));
  api.jumpTo(S, 53);
  assert.equal(api.cur(S).number, 2);
  assert.equal(S.draftHistory.length, 1);
  assert.deepEqual(api.validateSave(S), []);
});

test('two seasons are deterministic from the same seed', () => {
  const run = () => { const { api, S } = owned(118); api.jumpTo(S, 53); api.jumpTo(S, 22); return JSON.stringify(S.seasons) + JSON.stringify(S.rosters); };
  assert.equal(run(), run());
});

test('five seasons stay stable: ratings, ages and roster sizes', () => {
  const { api, S } = owned(119);
  const avg = () => { const all = Object.values(S.rosters).flat(); return all.reduce((a, p) => a + p.rating, 0) / all.length; };
  const start = avg();
  for (let n = 0; n < 5; n++) api.jumpTo(S, 53);
  const all = Object.values(S.rosters).flat();
  assert(Math.abs(avg() - start) < 2.5, `avg rating ${start.toFixed(1)} -> ${avg().toFixed(1)}`);
  const age = all.reduce((a, p) => a + p.age, 0) / all.length;
  assert(age > 25.5 && age < 29, `avg age ${age.toFixed(1)}`);
  assert.deepEqual(api.validateSave(S), []);
  assert(all.every(p => !p.stats || (p.stats.length <= 3 && p.stats.every((L, i) => !i || L.season > p.stats[i - 1].season))), 'three seasons of stats at most, oldest first');
  console.log(`      five seasons · avg rating ${start.toFixed(1)} → ${avg().toFixed(1)} · save ${Math.round(JSON.stringify(S).length / 1024)}KB`);
});

test('draft and playoff views render', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  assert.match(api.draftView(), /Big board/);
  regular(api, S);
  api.advance(S);
  api.jumpTo(S, 36);
  assert.match(api.draftView(), /On the clock/);
  api.simToMyPick(S);
  assert.match(api.draftView(), /Your pick/);
});


// ---- Contracts and the salary cap ------------------------------------------
test('v6 save upgrades to v7: every player under contract, every club near the cap', () => {
  const { api } = load();
  const old = JSON.parse(v6Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  const all = Object.values(S.rosters).flat();
  assert(all.every(p => p.contract && p.contract.yearsLeft >= 1 && p.contract.salary > 0));
  for (const t of api.clubs) { const room = api.capRoom(S, t.id); assert(room >= 0 && room <= S.cap.limit * 0.15, t.id + ' room ' + room); }
  assert.deepEqual(S.fa.pool, []);
  assert.equal(api.cur(S).completed, old.seasons.at(-1).completed);
});

test('release: salary comes off; this year takes dead money, and guarantees are still owed', () => {
  const { api, S } = owned(201);
  api.jumpTo(S, 32); // March: inside the window where all dead money hits at once
  const p = S.rosters['club-06'].filter(x => x.contract.yearsLeft >= 2).sort((a, b) => b.contract.prorated - a.contract.prorated)[0];
  const before = api.committed(S, 'club-06'), cost = api.releaseCost(S, p), hit = api.capHit(p);
  assert(!cost.split && cost.deadLater === 0);
  api.ownerRelease(S, p.id);
  assert(!S.rosters['club-06'].includes(p));
  assert(Math.abs(api.committed(S, 'club-06') - (before - hit + cost.deadNow)) < 0.02);
  assert.match(api.describeEvent(S.events.at(-1), S), /Dead money/);
});

test('restructure: cap room now, cash now, more cap later; the owner can pay it', () => {
  const { api, S } = owned(202);
  const p = S.rosters['club-06'].find(x => api.restructureSavings(S, x));
  const r = api.restructureSavings(S, p), room = api.capRoom(S, 'club-06'), owner = S.finance.ownerCash, later = p.contract.prorated;
  assert.equal(api.restructure(S, p.id, 'owner'), 'ok');
  assert(Math.abs(api.capRoom(S, 'club-06') - (room + r.savings)) < 0.02, 'clears cap this year');
  assert(Math.abs(S.finance.ownerCash - (owner - r.amount)) < 0.02, 'the owner pays the bonus');
  assert(p.contract.prorated > later, 'later years carry more');
  assert(S.stadium.knowledge.some(f => f.kind === 'ownerFunding' && f.project === 'bonus' && f.knownBy.includes('league')));
});

test('extension: a final-year player signs on, the bonus is paid, and the cap is checked', () => {
  const { api, S } = owned(203);
  const p = S.rosters['club-06'].find(x => x.contract.yearsLeft === 1 && x.rating >= 65);
  const t = api.extensionTerms(S, p);
  assert.equal(api.extendPlayer(S, p.id, 'club'), 'ok');
  assert.equal(p.contract.yearsLeft, t.years + 1);
  if (t.bonus) assert(S.finance.ledger.at(-1).lines.signingBonuses <= -t.bonus + 0.01);
  const q = S.rosters['club-06'].find(x => x.contract.yearsLeft === 1 && x.id !== p.id);
  S.cap.dead['club-06'] = S.cap.limit; // no room at all
  assert.equal(api.extendPlayer(S, q.id, 'club'), 'capShort');
});

test('rookie deals follow the draft slot', () => {
  const { api } = load();
  const S = api.newSave(204);
  assert(api.termsHit(api.rookieTerms(S, 1)) > api.termsHit(api.rookieTerms(S, 32)));
  assert(api.termsHit(api.rookieTerms(S, 32)) > api.termsHit(api.rookieTerms(S, 200)));
  assert.equal(api.rookieTerms(S, 200).salary, S.cap.minSalary);
  S.club = 'club-06';
  api.jumpTo(S, 38);
  const rookies = S.rosters['club-06'].filter(p => p.drafted?.season === 1);
  assert(rookies.length > 0 && rookies.every(p => p.contract.kind === 'rookie' && p.contract.yearsLeft === 4));
  assert(S.finance.ledger.some(x => x.week === api.MILESTONES.draft && x.lines.signingBonuses < 0), 'rookie bonuses paid in draft week');
});

test('the cap year turns at March Week 2: the cap holds in constant dollars, deals lose a year, expired players hit the market', () => {
  const { api, S } = owned(205);
  api.jumpTo(S, 29);
  const limit = S.cap.limit, scale = S.cap.scale, minSalary = S.cap.minSalary, expiring = new Map(Object.values(S.rosters).flat().filter(p => p.contract.yearsLeft === 1).map(p => [p.id, p.contract]));
  api.advance(S); // March Week 2
  assert.deepEqual([S.cap.limit, S.cap.scale, S.cap.minSalary], [limit, scale, minSalary], 'receipts and costs do not inflate, so neither does the cap');
  const now = new Map(Object.values(S.rosters).flat().map(p => [p.id, p.contract]));
  assert([...expiring].every(([id, c]) => now.get(id) !== c), 'no expired deal is still in force; some players re-signed on the open market');
  assert(S.fa.pool.length > 0 && S.fa.pool.every(p => p.ask && !p.contract));
  assert(S.events.some(e => e.type === 'capYear'));
});

test('the GM re-signs keepers by default; with the owner in charge, nobody is kept automatically', () => {
  const on = owned(206); on.api.jumpTo(on.S, 29);
  const e1 = on.S.events.find(e => e.type === 'resignings');
  assert(e1.byGm && e1.kept.length > 0);
  const off = owned(206); off.api.setGmHandles(off.S, false); off.api.jumpTo(off.S, 29);
  const e2 = off.S.events.find(e => e.type === 'resignings');
  assert(!e2.byGm && e2.kept.length === 0 && e2.leaving.length > 0);
});

test('free agency: the owner makes an offer and the player decides when the week advances', () => {
  const { api, S } = owned(207);
  api.setGmHandles(S, false);
  api.jumpTo(S, 30);
  const p = S.fa.pool.filter(x => api.termsHit(x.ask) < api.capRoom(S, 'club-06')).sort((a, b) => b.rating - a.rating)[0];
  assert.equal(api.makeOffer(S, p.id, 'club'), 'ok');
  api.advance(S);
  const e = S.events.find(x => (x.type === 'faSigned' || x.type === 'faLost') && x.player.id === p.id);
  assert(e, 'the player made a decision');
  if (e.type === 'faSigned') assert(S.rosters['club-06'].some(x => x.id === p.id));
  assert(!S.fa.pool.some(x => x.id === p.id));
});

test('trades respect the cap', () => {
  const { api, S } = owned(208);
  S.cap.dead['club-06'] = api.capRoom(S, 'club-06') - 1; // about $1M of room left
  const star = S.rosters['club-17'].sort((a, b) => api.capHit(b) - api.capHit(a)).find(p => !p.out && S.rosters['club-17'].filter(x => x.pos === p.pos).length > 2);
  api.tradeQuote(S, 'club-17', star.id);
  assert.equal(S.offer.status, 'capShort');
});

test('every club opens each season at 53 and under the cap; the owner is forced into compliance if needed', () => {
  // Seed 209 once sent Tampa Bay into a cap spiral: re-signings that ignored next
  // year's dead money, cuts that turned salary into dead money, and final cuts of
  // guaranteed rookies. No club should carry more than a fifth of the cap in dead money.
  const { api, S } = owned(209);
  for (let n = 0; n < 4; n++) {
    api.jumpTo(S, 53);
    for (const t of api.clubs) {
      assert.equal(S.rosters[t.id].length >= 53, true, t.id);
      assert(api.capRoom(S, t.id) >= -0.01, t.id + ' over by ' + -api.capRoom(S, t.id));
      if (t.id !== 'club-06') assert((S.cap.dead[t.id] ?? 0) < S.cap.limit * 0.2, t.id + ' carries ' + S.cap.dead[t.id] + ' in dead money');
    }
  }
  api.jumpTo(S, 52); // after final cuts
  S.cap.dead['club-06'] = (S.cap.dead['club-06'] ?? 0) + api.capRoom(S, 'club-06') + 20; // $20M over
  api.jumpTo(S, 53);
  assert(api.capRoom(S, 'club-06') >= -0.01);
  assert(S.events.some(e => e.type === 'capCompliance'));
});

test('contracts page renders the cap sheet, expiring deals, free agents and the release check', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  let html = api.contractsView();
  assert(html.includes('Cap sheet') && html.includes('Expiring contracts') && html.includes('Free agency opens'));
  api.jumpTo(S, 31);
  html = api.contractsView();
  assert(html.includes('Offer asking terms'));
  assert(!/<script|onerror/i.test(html));
});


test('contracts page: one pane at a time, and releasing or negotiating opens over the page', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  api.contractsUi.pane = 'sheet';
  let html = api.contractsView();
  assert(/id="cp-expiring" role="tabpanel" hidden/.test(html) && /id="cp-sheet" role="tabpanel">/.test(html), 'only the cap sheet shows');
  assert(html.includes('Where the cap goes') && !html.includes('id="contractPane"'));
  const p = S.rosters['club-06'][0];
  api.contractsUi.confirm = { playerId: p.id };
  html = api.contractsView();
  assert(html.includes('id="contractPane"') && html.includes('id="confirmRelease"') && html.includes('Release ' + p.pos));
  api.contractsUi.confirm = null; api.contractsUi.pane = null;
});

// ---- Contracts phase 2: negotiation, guarantees, tags, options, floor -------
const hasPriority = (api, list, pr) => list.find(p => api.priorityFor(p) === pr);

test('v7 save upgrades to v8: guarantees, rookie options, carryover and tag books', () => {
  const { api } = load();
  const S = api.upgrade(JSON.parse(v7Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.cap.deadNext && S.cap.carry && S.cap.tags);
  const firsts = Object.values(S.rosters).flat().filter(p => p.contract.kind === 'rookie' && p.drafted?.round === 1);
  assert(firsts.length > 0 && firsts.every(p => p.contract.option && p.contract.gYears === p.contract.yearsLeft));
  assert(S.fa.pool.every(p => p.ask.gYears !== undefined));
});

test('negotiation: the asking terms work, a lowball does not, and priorities change the read', () => {
  const { api, S } = owned(301);
  api.jumpTo(S, 31);
  const p = S.fa.pool.filter(x => x.ask.years >= 2 && api.priorityFor(x) !== 'winning').sort((a, b) => b.rating - a.rating)[0];
  assert(api.agentRead(S, p, p.ask, 'club-06', p.ask).u >= 0.95); // winners-first players mark down weak teams, so test a different priority
  assert.equal(api.agentRead(S, p, { ...p.ask, salary: p.ask.salary * 0.6, bonus: 0 }, 'club-06', p.ask).verdict, 'no');
  const roster = Object.values(S.rosters).flat();
  const sec = hasPriority(api, roster, 'security'), mon = hasPriority(api, roster, 'money');
  const gain = q => { const ask = api.askFor(S, q), base = { ...ask, gYears: 0, bonus: 0 }, safe = { ...base, gYears: base.years };
    return api.utility(S, q, safe, 'club-06', ask) - api.utility(S, q, base, 'club-06', ask); };
  assert(gain(sec) > gain(mon), 'security-minded players value guarantees more');
});

test('extension negotiation: a low offer gets a counter, and accepting the counter signs him', () => {
  const { api, S } = owned(304);
  const p = S.rosters['club-06'].find(x => x.contract.yearsLeft === 1 && x.rating >= 65);
  const ask = api.extensionTerms(S, p), low = { ...ask, salary: Math.round(ask.salary * 0.75 * 10) / 10 };
  assert.equal(api.extendPlayer(S, p.id, 'club', low), 'refused');
  const counter = api.counterTerms(S, p, low, 'club-06', ask);
  assert(counter.salary > low.salary);
  assert.equal(api.extendPlayer(S, p.id, 'club', counter), 'ok');
  assert.equal(p.contract.yearsLeft, counter.years + 1);
});

test('free agency: a rich offer beats the market', () => {
  // A contender can still outbid 1.4x now and then (about one league in seven); try a few.
  let api, S, p, years;
  for (const seed of [303, 305, 306]) {
    ({ api, S } = owned(seed));
    api.setGmHandles(S, false);
    api.jumpTo(S, 30);
    p = S.fa.pool.filter(x => api.termsHit(x.ask) * 1.4 < api.capRoom(S, 'club-06')).sort((a, b) => b.rating - a.rating)[0];
    years = p.ask.years;
    const rich = { salary: Math.round(p.ask.salary * 1.4 * 100) / 100, years, bonus: Math.round(p.ask.bonus * 1.4 * 100) / 100, gYears: years };
    assert.equal(api.makeOffer(S, p.id, 'club', rich), 'ok');
    api.advance(S);
    if (S.rosters['club-06'].some(x => x.id === p.id)) break;
  }
  assert(S.rosters['club-06'].some(x => x.id === p.id), 'he signs with us');
  assert(S.events.some(e => e.type === 'faSigned' && e.player.id === p.id && e.terms.gYears === years));
});

test('guaranteed salary is owed in cash when a player is released', () => {
  const { api, S } = owned(304);
  api.jumpTo(S, 32);
  const p = S.rosters['club-06'].sort((a, b) => b.contract.salary - a.contract.salary)[0];
  Object.assign(p.contract, { yearsLeft: 3, gYears: 2 }); // two guaranteed years left
  const cost = api.releaseCost(S, p);
  assert(cost.owed >= p.contract.salary - 0.01, 'at least this season’s salary is owed');
  api.ownerRelease(S, p.id);
  assert(S.finance.ledger.at(-1).lines.releasePay <= -cost.owed + 0.01);
  assert(cost.deadNow >= cost.owed);
});

test('June 1: later releases split dead money across two cap years', () => {
  const { api, S } = owned(305);
  api.jumpTo(S, 43); // June Week 3
  const p = S.rosters['club-06'].filter(x => x.contract.yearsLeft >= 3 && x.contract.prorated > 0.5)[0];
  const cost = api.releaseCost(S, p);
  assert(cost.split && cost.deadLater > 0);
  api.ownerRelease(S, p.id);
  assert.equal(S.cap.deadNext['club-06'], cost.deadLater);
  api.jumpTo(S, 53); api.jumpTo(S, 30); // next league year
  assert(S.cap.dead['club-06'] >= cost.deadLater - 0.01, 'deferred dead money lands in the new cap year');
});

test('unused room carries over, up to the limit', () => {
  const { api, S } = owned(306);
  api.jumpTo(S, 29);
  const room = api.capRoom(S, 'club-06');
  api.advance(S);
  assert.equal(S.cap.carry['club-06'], Math.round(Math.max(0, Math.min(25, room)) * 100) / 100);
  assert.equal(api.limitFor(S, 'club-06'), Math.round((S.cap.limit + S.cap.carry['club-06']) * 100) / 100);
});

test('franchise tag: one player, February to March, one year at the top-five average', () => {
  const { api, S } = owned(307);
  api.setGmHandles(S, false);
  const p = S.rosters['club-06'].filter(x => x.contract.yearsLeft === 1 && x.age < 30).sort((a, b) => b.rating - a.rating)[0];
  assert.equal(api.tagPlayer(S, 'club-06', p.id), 'closed');
  api.jumpTo(S, 26);
  const amount = api.tagAmount(S, p.pos);
  assert.equal(api.tagPlayer(S, 'club-06', p.id), 'ok');
  const q = S.rosters['club-06'].find(x => x.contract.yearsLeft === 1 && x.id !== p.id);
  if (q) assert.equal(api.tagPlayer(S, 'club-06', q.id), 'used');
  api.jumpTo(S, 30);
  assert(S.rosters['club-06'].includes(p), 'tagged player stays');
  assert.equal(p.contract.kind, 'tag');
  assert.equal(p.contract.salary, amount);
  assert.equal(p.contract.yearsLeft, 1);
  assert.equal(p.contract.gYears, 1);
});

test('fifth-year option: first-round rookies can be kept a year at a set price', () => {
  const { api, S } = owned(308);
  api.jumpTo(S, 38); // after the draft
  const p = S.rosters['club-06'].find(x => x.contract.option);
  assert(p, 'a first-round rookie has an option');
  p.contract.yearsLeft = 1; p.contract.gYears = 1; // fast-forward to his final rookie year
  const amount = api.optionAmount(S, p);
  assert.equal(api.exerciseOption(S, 'club-06', p.id), 'ok');
  assert.equal(p.contract.yearsLeft, 2);
  api.jumpTo(S, 53); api.jumpTo(S, 30);
  assert.equal(p.contract.yearsLeft, 1);
  assert(Math.abs(p.contract.salary - amount) < 0.01);
});

test('salary floor: the GM prepays to reach it; an owner in charge is warned, then pays the gap', () => {
  const squeeze = S => { for (const p of S.rosters['club-06']) { p.contract.salary = S.cap.minSalary; p.contract.prorated = 0; } };
  const gm = owned(309);
  squeeze(gm.S);
  for (const p of gm.S.rosters['club-06'].slice(0, 20)) p.contract.yearsLeft = Math.max(3, p.contract.yearsLeft);
  for (let p of gm.S.rosters['club-06'].slice(0, 20)) p.contract.salary = 6;
  while (gm.api.cur(gm.S).completed < 20) gm.api.advance(gm.S);
  assert(gm.S.events.some(e => e.type === 'salaryPrepaid' && e.byGm));
  assert(gm.api.committed(gm.S, 'club-06') >= gm.api.CAP_FLOOR * gm.S.cap.limit - 0.05);
  const me = owned(310);
  me.api.setGmHandles(me.S, false);
  squeeze(me.S);
  me.api.jumpTo(me.S, 25);
  assert(me.S.events.some(e => e.type === 'floorWarning'));
  const e = me.S.events.find(x => x.type === 'floorShortfall');
  assert(e && e.shortfall > 0);
  assert(me.S.finance.ledger.some(x => x.lines.floorShortfall < 0));
});

test('trade prices weigh contracts: a bargain costs more than the same player overpaid', () => {
  const { api, S } = owned(311);
  const p = S.rosters['club-17'].filter(x => x.pos === 'WR').sort((a, b) => b.rating - a.rating)[0];
  const value = api.marketValue(S, p);
  p.contract = { ...p.contract, salary: S.cap.minSalary, prorated: 0, yearsLeft: 3 };
  const cheap = api.termsNeeded(p, null, S);
  p.contract = { ...p.contract, salary: value * 2, prorated: 0, yearsLeft: 3 };
  const dear = api.termsNeeded(p, null, S);
  assert(cheap > dear + 20, `bargain ${cheap} vs overpaid ${dear}`);
});

test('contracts page shows negotiation, tag and option controls', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06'; api.setGmHandles(S, false);
  api.jumpTo(S, 26);
  const html = api.contractsView();
  assert(html.includes('Franchise tag') && html.includes('data-negotiate') && html.includes('Salary floor'));
  assert(!/<script|onerror/i.test(html));
});


// ---- Coaches and front office ----------------------------------------------
test('v8 save upgrades to v9: every club has a head coach and a GM', () => {
  const { api } = load();
  const old = JSON.parse(v8Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  for (const t of api.clubs) { assert(S.staff.clubs[t.id].hc.ratings.offense); assert(S.staff.clubs[t.id].gm.ratings.scouting); }
  assert.equal(S.staff.president.name, old.staff.president.name);
  assert.deepEqual(S.staff.directives, { focus: 'none', approach: 'gm', approvalOver: null, tradeAuthority: 'all', rosterMoves: 'gm' });
  assert.equal(api.cur(S).completed, old.seasons.at(-1).completed);
});

test('the coach shapes the units: scheme sets the pass rate, ratings move the numbers', () => {
  const { api, S } = owned(401);
  const hc = api.hcOf(S, 'club-06');
  Object.assign(hc.style, { offense: 'pass' }); hc.ratings.offense = 90;
  const pass = api.clubUnits(S, 'club-06');
  Object.assign(hc.style, { offense: 'run' }); hc.ratings.offense = 40;
  const run = api.clubUnits(S, 'club-06');
  assert(pass.passRate > run.passRate);
  assert(pass.passing > run.passing + 3);
});

test('lineups: youth coaches start the younger of two close players; a promised QB starts', () => {
  const { api, S } = owned(402);
  const hc = api.hcOf(S, 'club-06'), wrs = S.rosters['club-06'].filter(p => p.pos === 'WR').sort((a, b) => b.rating - a.rating);
  wrs.forEach((p, i) => { p.rating = i < 2 ? 90 : 50; p.age = 27; delete p.out; }); // two clear starters, the rest far behind
  const [a, b] = [wrs[2], wrs[3]]; // the battle for the third spot
  a.rating = 75; a.age = 32; b.rating = 74; b.age = 22;
  hc.style.lineup = 'veteran';
  assert(api.clubUnits(S, 'club-06').chart.WR.slice(0, 3).includes(a));
  hc.style.lineup = 'youth';
  assert(api.clubUnits(S, 'club-06').chart.WR.slice(0, 3).includes(b));
  const qb3 = S.rosters['club-06'].filter(p => p.pos === 'QB').sort((x, y) => x.rating - y.rating)[0];
  hc.qbStarter = qb3.id;
  assert.equal(api.clubUnits(S, 'club-06').chart.QB[0], qb3);
});

test('development coaches grow young players faster', () => {
  const grow = dev => { const { api, S } = owned(403); for (const t of api.clubs) api.hcOf(S, t.id).ratings.development = dev;
    const young = Object.values(S.rosters).flat().filter(p => p.age <= 23); const before = young.reduce((a, p) => a + p.rating, 0);
    api.developPlayers(S, api.rngFor({ state: 5 })); return young.reduce((a, p) => a + p.rating, 0) - before; };
  assert(grow(90) > grow(40));
});

test('better scouting reads the draft board more accurately', () => {
  const { api, S } = owned(404);
  const err = scouting => { api.gmOf(S, 'club-06').ratings.scouting = scouting;
    return S.draft.prospects.slice(0, 80).reduce((a, p) => a + Math.abs(api.perceivedGrade(S, 'club-06', p) - Math.round(.55 * p.potential + .45 * p.rating)), 0); };
  assert(err(90) < err(45));
});

test('a better negotiator pays less in trades and contracts', () => {
  const { api, S } = owned(405);
  const p = S.rosters['club-17'].sort((a, b) => b.rating - a.rating)[0], mine = S.rosters['club-06'].find(x => x.contract.yearsLeft === 1);
  api.gmOf(S, 'club-06').ratings.negotiation = 90;
  const good = [api.termsNeeded(p, null, S), api.extensionTerms(S, mine).salary];
  api.gmOf(S, 'club-06').ratings.negotiation = 35;
  const bad = [api.termsNeeded(p, null, S), api.extensionTerms(S, mine).salary];
  assert(good[0] < bad[0] && good[1] < bad[1]);
});

test('firing pays out the contract and installs an interim; interviews talk about your roster', () => {
  const { api, S } = owned(406);
  const old = api.hcOf(S, 'club-06'), cost = old.contract.salary * old.contract.years;
  assert.equal(api.fireStaff(S, 'hc'), 'ok');
  assert(api.hcOf(S, 'club-06').interim);
  assert(S.finance.ledger.at(-1).lines.staffBuyout <= -cost + 0.01);
  const c = S.staff.market.hc[0];
  api.interview(S, 'hc', c.id);
  const names = S.rosters['club-06'].map(p => p.name);
  assert(c.interview.statements.some(t => names.some(n => t.includes(n))), 'mentions real players');
  assert.equal(api.hire(S, 'hc', c.id), 'ok');
  assert.equal(api.hcOf(S, 'club-06'), c);
  assert.deepEqual(c.commitments, c.interview.commitments);
  assert.equal(api.hire(S, 'hc', S.staff.market.hc[0].id), 'filled');
});

test('the February review checks promises against what happened', () => {
  const { api, S } = owned(409);
  api.fireStaff(S, 'hc');
  const c = S.staff.market.hc.find(x => x.style.lineup !== 'merit'); // merit coaches may call QB an open competition
  api.interview(S, 'hc', c.id); api.hire(S, 'hc', c.id);
  c.commitments.push({ type: 'needPosition', pos: 'LS' }); // a request the GM will not fill
  api.jumpTo(S, 25);
  const e = S.events.find(x => x.type === 'staffReview');
  assert(e);
  const coach = e.report.find(x => x.role === 'hc');
  assert(coach.results.some(x => /start at QB/.test(x.text)));
  assert(coach.results.some(x => x.blame === 'gm'), 'an unfilled request is blamed on the GM');
  assert.match(api.describeEvent(e, S), /blames the GM/);
});

test('a coach hired after the season is not judged on the games before him', () => {
  const { api, S } = ownedLive(408);
  api.jumpTo(S, 26);
  api.fireStaff(S, 'hc');
  const c = S.staff.market.hc[0]; api.interview(S, 'hc', c.id); api.hire(S, 'hc', c.id);
  const W = { type: 'wins', target: 10 }, Q = { type: 'qbStarter', playerId: api.clubUnits(S, 'club-06').chart.QB[0].id, name: 'Our QB' };
  c.commitments.push(W, Q);
  for (const k of c.commitments) {
    const ev = api.evaluateCommitment(S, k, c);
    if (['wins', 'qbStarter', 'youth', 'needPosition', 'defense'].includes(k.type)) assert.equal(ev.status, 'pending', k.type + ': ' + ev.text);
  }
  const html = api.staffView();
  assert(html.includes('Not started') && html.includes('no games in charge yet'));
  assert(!/Promised 10 wins; got/.test(html));
  const n = api.cur(S).number;
  for (let g = 0; g < 200 && !(api.cur(S).number > n && api.cur(S).completed >= 3); g++) api.advance(S);
  const row = api.standings(S).flat().find(x => x.id === 'club-06');
  assert.equal(api.evaluateCommitment(S, W, c).text, 'Promised 10 wins; got ' + row.w + '.');
  assert.match(api.evaluateCommitment(S, Q, c).text, / of 3\.$/);
});

test('a coach hired midseason answers for his own games, against his share of the win target', () => {
  const { api, S } = owned(412);
  while (api.cur(S).completed < 9) api.advance(S);
  const before = api.standings(S).flat().find(x => x.id === 'club-06'), led = before.w + before.l + before.t;
  api.fireStaff(S, 'hc');
  const c = S.staff.market.hc[0]; api.interview(S, 'hc', c.id); api.hire(S, 'hc', c.id);
  const W = { type: 'wins', target: 12 }, Q = { type: 'qbStarter', playerId: api.clubUnits(S, 'club-06').chart.QB[0].id, name: 'Our QB' };
  c.commitments.push(W, Q);
  while (api.cur(S).completed < 20) api.advance(S);
  const row = api.standings(S).flat().find(x => x.id === 'club-06'), games = row.w + row.l + row.t;
  const share = Math.round(12 * (games - led) / games);
  const wins = api.evaluateCommitment(S, W, c);
  assert.equal(wins.text, 'Promised 12 wins (' + share + ' over his ' + (games - led) + ' games); got ' + (row.w - before.w) + '.');
  const qb = api.evaluateCommitment(S, Q, c);
  assert.match(qb.text, new RegExp(' of ' + (S.staff.track.games - c.since.games) + '\\.$'));
  assert(S.staff.track.games - c.since.games < S.staff.track.games);
});

const v69Save = fs.readFileSync(path.join(FIX, 'v69-save.json'), 'utf8');
test('v69 save upgrades to v70: a coach hired after the season stops inheriting its results', () => {
  const { api } = load();
  const old = JSON.parse(v69Save), S = api.upgrade(JSON.parse(v69Save)).save;
  api.applyIdentity(S);
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 69 && m.to === 70));
  const hc = api.hcOf(S, 'club-06');
  assert.equal(hc.since.games, S.staff.track.games);
  assert(hc.commitments.length);
  for (const k of hc.commitments) if (k.type === 'wins') assert.equal(api.evaluateCommitment(S, k, hc).status, 'pending');
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; delete y.staff.clubs['club-06'].hc.since; return y; };
  assert.deepEqual(strip(S), strip(old));
});

// v71: 18 games and two byes over 20 weeks, two preseason games in August, and a 52-tick clock (William, Dec 12).
const v70Save = fs.readFileSync(path.join(FIX, 'v70-save.json'), 'utf8');
const v70MidSave = fs.readFileSync(path.join(FIX, 'v70-midseason-save.json'), 'utf8');
test('v70 save upgrades to v71 in the offseason: the clock and every deadline move two ticks, and the next season is the new one', () => {
  const { api } = load();
  const old = JSON.parse(v70Save), S = api.upgrade(JSON.parse(v70Save)).save;
  api.applyIdentity(S);
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 70 && m.to === 71));
  assert.equal(old.seasons[0].tick, 28);
  assert.equal(api.cur(S).tick, 30);
  assert.equal(api.weekLabel(api.cur(S).tick), 'March Week 2', 'the same week of the calendar');
  assert.equal(api.cur(S).weeks.length, 18, 'a season already played keeps its schedule');
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; return y; };
  assert.deepEqual(strip(S), strip(old), 'nothing moves but the clock');
  const was = loadV70().api;
  assert(S.events.some(e => e.week > 20));
  S.events.forEach((e, i) => assert.equal(api.weekLabel(e.week), was.weekLabel(old.events[i].week), 'records keep their weeks'));
  S.league.news.forEach((e, i) => assert.equal(api.weekLabel(e.week), was.weekLabel(old.league.news[i].week)));
  assert.deepEqual(api.validateSave(S), []);
  api.jumpTo(S, api.SEASON_TICKS + 1);
  const s = api.cur(S);
  assert.equal(s.number, 2);
  assert.equal(s.weeks.length, 20);
  for (const t of api.clubs) assert.equal(s.weeks.flat().filter(g => g.home === t.id || g.away === t.id).length, 18);
  assert.equal(s.preseason.weeks.flat().filter(g => g.home === 'club-06' || g.away === 'club-06').length, 2);
  assert.deepEqual(api.validateSave(S), []);
});

test('v70 save upgrades to v71 midseason: the season keeps its 17 games, two open weeks come before the playoffs', () => {
  const { api } = load();
  const old = JSON.parse(v70MidSave), S = api.upgrade(JSON.parse(v70MidSave)).save;
  api.applyIdentity(S);
  const s = api.cur(S);
  assert.equal(s.tick, 9);
  assert.equal(s.weeks.length, 20);
  assert.deepEqual(s.weeks.slice(0, 18), old.seasons[0].weeks);
  assert.deepEqual(s.weeks.slice(18), [[], []]);
  assert.deepEqual(api.validateSave(S), []);
  while (s.completed < s.weeks.length) api.advance(S);
  assert.equal(s.tick, 20);
  for (const t of api.clubs) assert.equal(api.standings(S).flat().filter(x => x.id === t.id).map(x => x.w + x.l + x.t)[0], 17);
  api.advance(S);
  assert.equal(s.postseason.rounds.length, 1, 'then the Wild Card round');
  assert.equal(s.tick, 21);
  assert.deepEqual(api.validateSave(S), []);
});

// v72: coach interviews are preset questions, and head coaches have careers and hidden traits (William, Dec 13).
const v71Save = fs.readFileSync(path.join(FIX, 'v71-save.json'), 'utf8');
const FLAWS = api => Object.keys(api.COACH_TRAITS).filter(k => !api.COACH_TRAITS[k].good && !api.COACH_TRAITS[k].mask);
test('head coaches have careers and two to four hidden traits; long careers only for good coaches with at most one flaw', () => {
  const { api } = load();
  let proven = 0;
  for (const seed of [1, 2, 3, 4, 5, 6]) {
    const S = api.newSave(seed);
    for (const c of [...api.clubs.map(t => api.hcOf(S, t.id)), ...S.staff.market.hc]) {
      assert(c.traits.length >= 2 && c.traits.length <= 4, c.name + ' has 2-4 traits');
      assert(c.traits.every(t => api.COACH_TRAITS[t]));
      assert.equal(c.career.w + c.career.l + c.career.t, c.career.seasons * 18);
      if (c.career.seasons >= 5) {
        proven++;
        assert(Math.min(...Object.values(c.ratings)) >= 68, c.name + ' is proven, so his ratings are good');
        assert(api.flawsOf(c).length <= 1);
      }
      assert.deepEqual(api.coachProfile(c).traits, c.traits, 'the profile follows from the coach');
    }
  }
  assert(proven > 5, 'some coaches have long careers');
});

test('a coach interview is four preset questions that uncover ratings as ranges, styles and traits', () => {
  const { api, S } = owned(406);
  api.fireStaff(S, 'hc');
  const c = S.staff.market.hc.find(x => !x.traits.includes('smooth'));
  assert.equal(api.coachKnown(c, { candidate: true }).ratings.offense, undefined, 'ratings are hidden before the interview');
  assert.equal(api.interview(S, 'hc', c.id, 'offense'), 'ok');
  const [lo, hi] = c.interview.ranges.offense;
  assert(lo <= c.ratings.offense && c.ratings.offense <= hi && hi - lo <= 16, 'the answer narrows offense to a range around the truth');
  assert(c.interview.styles.offense && !c.interview.styles.defense, 'and shows his offense, not his defense');
  assert(api.SCHEMES[c.scheme.offense] && c.interview.answers[0].text.includes(api.SCHEMES[c.scheme.offense].say), 'he describes his actual playbook');
  assert.equal(api.interview(S, 'hc', c.id, 'offense'), 'asked');
  for (const q of ['defense', 'draft', 'room', 'refs']) assert.equal(api.interview(S, 'hc', c.id, q), 'ok');
  assert.equal(c.interview.asked.length, api.INTERVIEW_QUESTIONS);
  assert.equal(api.interview(S, 'hc', c.id, 'gameday'), 'done', 'out of time after five');
  assert(c.interview.traits.every(t => c.traits.includes(t)), 'only real traits are uncovered');
  assert.equal(c.interview.answers.length, 5);
  assert(/early/.test(c.interview.answers[2].text), 'the draft answer names what he wants early');
  if (c.career.seasons >= 3) assert(c.interview.traits.length >= 1, 'references always turn up something on a proven coach');
});

test('the interview room lists the questions, and the candidate card shows only what was uncovered', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  api.fireStaff(S, 'hc');
  const c = S.staff.market.hc[0];
  let html = api.staffView();
  assert(html.includes('data-room="' + c.id + '"') && html.includes('smeter unk'));
  assert(!html.includes('data-ask='), 'no room open yet');
  api.interview(S, 'hc', c.id, 'develop');
  html = api.staffView();
  assert(html.includes('Continue interview (4 left)'));
  assert(!/<script|onerror/i.test(html));
});

test('traits change how a team plays: strengths help, and too many flaws make the team worse', () => {
  const { api, S } = owned(52);
  const hc = api.hcOf(S, 'club-14');
  const base = { ...hc, traits: [] }, units = c => { S.staff.clubs['club-14'].hc = c; return api.clubUnits(S, 'club-14'); };
  const plain = units(base), caller = units({ ...base, traits: ['playcaller'] }), mess = units({ ...base, traits: ['predictable', 'soft', 'volatile'] });
  assert(caller.offense > plain.offense, 'a gifted play-caller scores more');
  assert(mess.offense < plain.offense && mess.defense < plain.defense, 'a coach with three flaws hurts both sides');
  const two = units({ ...base, traits: ['predictable', 'soft'] });
  assert(mess.defense < two.defense - 1, 'the third flaw costs more than its own effect');
  assert(api.traitMods({ traits: ['clutch'] }).gameday > 0 && api.traitMods({ traits: ['clock'] }).gameday < 0);
  assert(api.traitMods({ traits: ['stubborn'] }).trust > api.traitMods({ traits: ['teamplayer'] }).trust);
  S.staff.clubs['club-14'].hc = hc;
});

test('a hired coach shows what the interview found until his first review, then everything', () => {
  const { api, S } = owned(408);
  api.fireStaff(S, 'hc');
  const c = S.staff.market.hc[0];
  api.interview(S, 'hc', c.id, 'offense');
  assert.equal(api.hire(S, 'hc', c.id), 'ok');
  assert(c.commitments.length > 0, 'he still makes promises without the roster question');
  assert.equal(c.revealed, false);
  assert.equal(api.coachKnown(c).full, false);
  api.jumpTo(S, 25);
  assert.equal(c.revealed, true);
  assert(api.coachKnown(c).full);
  const e = S.events.find(x => x.type === 'coachRevealed');
  assert(e && api.describeEvent(e, S).includes(c.name));
});

test('fired AI coaches with a career return to the pool, and careers grow each season', () => {
  const { api, S } = owned(409);
  const hc = api.hcOf(S, 'club-14'), before = hc.career.seasons;
  hc.record = { w: 10, l: 8, t: 0 }; hc.career.seasons = Math.max(2, before);
  const n = S.staff.market.hc.length;
  api.returnToPool(S, hc);
  assert.equal(hc.career.seasons, Math.max(2, before) + 1, 'the season is banked');
  if (n < 10 && hc.age < 68) assert(S.staff.market.hc.includes(hc));
});

test('GM interviews: four of eight questions; his traits change scouting, trades and how many prospects his staff sees', () => {
  const { api, S } = owned(410);
  api.fireStaff(S, 'gm');
  const g = S.staff.market.gm.find(x => !x.traits.includes('smooth'));
  assert.equal(api.coachKnown(g, { candidate: true }).ratings.scouting, undefined);
  assert.equal(api.interview(S, 'gm', g.id, 'board'), 'ok');
  const [lo, hi] = g.interview.ranges.scouting;
  assert(lo <= g.ratings.scouting && g.ratings.scouting <= hi);
  for (const q of ['plan', 'roster', 'trades']) assert.equal(api.interview(S, 'gm', g.id, q), 'ok');
  assert(g.interview.styles.philosophy && g.interview.commitments.length > 0);
  assert.equal(api.interview(S, 'gm', g.id, 'cap'), 'done', 'four questions for a GM');
  const plain = { ...g, traits: [] };
  assert.equal(api.effRating({ ...plain, traits: ['bargainer'] }, 'negotiation'), g.ratings.negotiation + 8);
  assert.equal(api.effRating({ ...plain, traits: ['whisperer'] }, 'scouting'), g.ratings.scouting + 8);
  assert(api.effRating({ ...plain, traits: ['overpays', 'lazy', 'bridges'] }, 'scouting') < g.ratings.scouting, 'three flaws cost everything');
  assert.equal(api.hire(S, 'gm', g.id), 'ok');
  g.traits = []; const base = api.pointsPerWeek(S);
  g.traits = ['tireless']; assert.equal(api.pointsPerWeek(S), base + 1, 'a tireless staff scouts one more a week');
  g.traits = ['lazy']; assert.equal(api.pointsPerWeek(S), base - 1);
});

test('team president: a real hire with hidden ratings; sponsors, City Hall, leaks and his own picks follow from him', () => {
  const { api, S } = owned(411);
  const P = api.presidentOf(S);
  assert(P.role === 'president' && P.ratings && P.traits.length >= 2 && P.revealed, 'the president you start with is known');
  assert.equal(api.fireStaff(S, 'president'), 'ok');
  assert(api.presidentOf(S).interim && S.staff.market.president.length === 6);
  const c = S.staff.market.president.find(x => !x.traits.includes('smooth'));
  for (const q of ['sponsors', 'city', 'quiet']) assert.equal(api.interview(S, 'president', c.id, q), 'ok');
  assert.equal(api.interview(S, 'president', c.id, 'hiring'), 'done', 'three questions for a president');
  assert(c.interview.ranges.business && c.interview.ranges.politics && c.interview.ranges.discretion);
  assert.equal(api.hire(S, 'president', c.id), 'ok');
  assert.equal(api.presidentOf(S), c);
  assert.deepEqual(S.staff.market.president, [], 'the search closes');
  c.traits = []; c.ratings = { business: 70, politics: 70, discretion: 70, judgment: 70 };
  assert.equal(api.sponsorFactor(S), 1);
  c.ratings.business = 85; assert(api.sponsorFactor(S) > 1.05);
  c.traits = ['leaky']; assert(api.leakFactor(S) > 1.1);
  c.traits = ['tightlipped']; assert(api.leakFactor(S) < .9);
  // Judgment: a sharp president hires on ability, a poor one on reputation.
  const pool = S.staff.market.hc.slice(0, 6), best = [...pool].sort((a, b) => (b.ratings.offense + b.ratings.defense + b.ratings.development * .6 + b.ratings.gameday * .6) - (a.ratings.offense + a.ratings.defense + a.ratings.development * .6 + a.ratings.gameday * .6))[0];
  c.traits = []; c.ratings.judgment = 100;
  assert.equal(api.presidentPick(S, 'hc', pool), best);
  const html = (() => { const g = load(); const T = g.api.save; T.club = 'club-06'; g.api.fireStaff(T, 'president'); return g.api.staffView(); })();
  assert(html.includes('Team president search') && html.includes('(acting)'));
});

test('a coach’s scheme fits some rosters better than others', () => {
  const { api, S } = owned(412);
  const sch = api.SCHEMES.airraid, chart = api.clubUnits(S, 'club-06').chart;
  const set = v => { for (const pos of sch.needs) chart[pos].forEach(p => { p.rating = v; }); };
  set(60); const weak = api.schemeFit(chart, sch);
  set(90); const strong = api.schemeFit(chart, sch);
  assert(weak < 0 && strong > 0 && strong <= .6 && weak >= -.6, 'weak starters cost, strong ones help: ' + weak + ' / ' + strong);
  const hc = api.hcOf(S, 'club-06');
  const was = hc.scheme.offense;
  for (const pos of ['OG', 'C', 'RB']) chart[pos].forEach(p => { p.rating = 55; }); // great passers, a weak run game
  hc.scheme.offense = 'airraid'; hc.style.offense = 'pass';
  const a = api.clubUnits(S, 'club-06'); hc.scheme.offense = 'powerrun';
  const b = api.clubUnits(S, 'club-06');
  assert.notEqual(a.passing, b.passing, 'the playbook changes the offense');
  hc.scheme.offense = was;
});

const v73Save = fs.readFileSync(path.join(FIX, 'v73-save.json'), 'utf8');
test('v73 save upgrades to v74: talks under way become an open sheet, a visit asking for time listens instead, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v73Save), S = api.upgrade(JSON.parse(v73Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 73 && m.to === 74));
  const T = old.stadium.talks, site = api.offerById(S, T.siteId);
  assert(!('talks' in S.stadium));
  assert.deepEqual(S.stadium.deals, { [T.siteId]: { marketId: site.marketId, status: 'open', round: 0, base: site.publicOffer, sheet: { amount: site.publicOffer, leaseYears: 30, ownership: 'city', fund: 0, local: false, share: 0 } } });
  assert.deepEqual(S.stadium.cities, {});
  assert.equal(S.stadium.visits[0].ask, 'listen');
  const strip = x => { const y = unV75(JSON.parse(JSON.stringify(x))); delete y.stadium.talks; delete y.stadium.deals; delete y.stadium.cities; for (const v of y.stadium.visits) delete v.ask; delete y.schemaVersion; delete y.migrations; return y; };
  assert.deepEqual(strip(S), strip(old));
  assert.deepEqual(api.validateSave(S), []);
  api.applyIdentity(S);
  for (let i = 0; i < 3; i++) api.advance(S);
  assert.deepEqual(api.validateSave(S), []);
});

const v72Save = fs.readFileSync(path.join(FIX, 'v72-save.json'), 'utf8');
test('v72 save upgrades to v73: every lease records its term, and nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v72Save), S = api.upgrade(JSON.parse(v72Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 72 && m.to === 73));
  for (const [id, L] of Object.entries(S.world.leases)) {
    const was = old.world.leases[id];
    assert.equal(L.yearsLeft, was.yearsLeft);
    assert.equal(L.term, was.org || was.temporary ? was.yearsLeft : Math.max(api.START_LEASE_TERM, was.yearsLeft), id);
    const { term, ...rest } = L;
    assert.deepEqual(rest, was);
  }
  assert.deepEqual(S.rosters, old.rosters);
  assert.deepEqual(api.validateSave(S), []);
  api.applyIdentity(S);
  for (let i = 0; i < 3; i++) api.advance(S);
  assert.deepEqual(api.validateSave(S), []);
});

test('v71 save upgrades to v72: every head coach gets a career and traits, an earlier interview keeps its answer', () => {
  const { api } = load();
  const old = JSON.parse(v71Save), S = api.upgrade(JSON.parse(v71Save)).save;
  api.applyIdentity(S);
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 71 && m.to === 72));
  for (const t of api.clubs) {
    const hc = api.hcOf(S, t.id);
    assert(hc.traits.length >= 2 && hc.career && hc.revealed);
    assert.deepEqual(hc.traits, api.coachProfile(hc).traits);
  }
  const was = old.staff.market.hc.find(c => c.interview), now = S.staff.market.hc.find(c => c.id === was.id);
  assert.deepEqual(now.interview.asked, ['roster']);
  assert.deepEqual(now.interview.commitments, was.interview.commitments);
  assert.equal(now.contract.salary, was.contract.salary, 'salaries are left alone');
  for (const t of api.clubs) assert(api.gmOf(S, t.id).traits.length >= 2, 'GMs get traits too');
  const P = S.staff.president;
  assert.equal(P.name, old.staff.president.name, 'the same president');
  assert.deepEqual(P.traits, []);
  assert.equal(api.sponsorFactor(S), 1, 'an average president: the business carries on as it was');
  assert.equal(api.leakFactor(S), 1);
  const strip = x => { const y = unV72(JSON.parse(JSON.stringify(x))); delete y.schemaVersion; delete y.migrations; return y; };
  assert.deepEqual(strip(S), strip(old), 'nothing else changes');
  assert.deepEqual(api.validateSave(S), []);
  api.interview(S, 'hc', now.id, 'offense');
  assert.equal(now.interview.asked.length, 2);
  api.jumpTo(S, 12);
  assert.deepEqual(api.validateSave(S), []);
});

test('preseason: two exhibitions in August, home once and away once, that sell cheaper tickets and count for nothing else', () => {
  const { api, S } = ownedLive(712);
  api.jumpTo(S, api.CUP_WEEK);
  const rows = JSON.stringify(api.standings(S));
  api.jumpTo(S, api.MILESTONES.camp);
  const P = api.cur(S).nextPreseason;
  assert.equal(P.season, 2);
  assert.equal(P.weeks.length, 2);
  for (const t of api.clubs) {
    const mine = P.weeks.map(w => w.filter(g => g.home === t.id || g.away === t.id));
    assert(mine.every(w => w.length === 1), t.id + ' plays once a week');
    assert.equal(mine.flat().filter(g => g.home === t.id).length, 1, t.id + ' hosts one');
  }
  assert(api.scheduleBody('club-06').includes('Preseason 2027'));
  assert.deepEqual(api.PRESEASON_TICKS.map(api.weekLabel), ['August Week 2', 'August Week 3']);
  api.jumpTo(S, api.PRESEASON_TICKS[1]);
  assert(P.weeks.flat().every(g => g.score), 'both weeks played');
  assert(S.league.news.some(e => /^Preseason: /.test(e.text)));
  assert.equal(JSON.stringify(api.standings(S)), rows, 'the standings do not move');
  const pre = S.finance.ledger.filter(x => x.preseason);
  assert.equal(pre.length, 2, 'each game in the books');
  const home = pre.find(x => x.lines.tickets > 0), away = pre.find(x => !x.lines.tickets);
  assert(home && away, 'one gate at home, a share of one away');
  assert(away.lines.visitorShare > 0 && home.lines.visitorShare < 0);
  const regular = S.finance.ledger.filter(x => x.season === 1 && !x.preseason && !x.playoff && x.lines.tickets > 0);
  assert(home.lines.tickets < Math.min(...regular.map(x => x.lines.tickets)), 'less than any game that counts');
  assert(Math.abs(home.result - Object.values(home.lines).reduce((a, v) => a + v, 0)) < .02);
  api.jumpTo(S, api.SEASON_TICKS + 1);
  assert.equal(api.cur(S).preseason, P, 'the new season keeps its preseason');
  assert(!S.seasons[0].nextPreseason);
  assert.equal(api.cur(S).preseason.season, api.cur(S).number);
  assert(api.scheduleBody('club-06').includes('P2'));
  assert.deepEqual(api.validateSave(S), []);
});

test('approvals: big GM signings wait for the owner, and approving sends the offer', () => {
  const { api, S } = owned(408); // about one seed in six draws no signing worth asking about
  api.setDirective(S, 'approvalOver', 2);
  api.setDirective(S, 'approach', 'win-now'); // so the GM chases veterans too
  api.jumpTo(S, 29);
  let P; for (let i = 0; i < 10 && !P; i++) { api.advance(S); P = S.staff.proposals.find(x => x.kind === 'fa' && S.fa.pool.some(p => p.id === x.playerId)); }
  assert(P, 'the GM asked first');
  assert(api.termsHit(P.terms) > 2);
  assert(!S.rosters['club-06'].some(p => p.id === P.playerId));
  assert.equal(api.approveProposal(S, P.id), 'ok');
  assert(S.fa.offers[P.playerId]);
  const Q = S.staff.proposals[0];
  if (Q) { api.declineProposal(S, Q.id); assert(!S.staff.proposals.includes(Q)); }
});

test('focus: the owner’s priority shows up on the GM’s draft board', () => {
  let focused = 0, unfocused = 0;
  for (let seed = 410; seed < 430; seed++) {
    const { api, S } = owned(seed);
    const pool = S.draft.prospects;
    if (api.bestFor(S, 'club-06', pool).pos === 'QB') unfocused++;
    api.setDirective(S, 'focus', 'QB');
    if (api.bestFor(S, 'club-06', pool).pos === 'QB') focused++;
  }
  assert(focused > unfocused, `QB first ${focused} vs ${unfocused}`);
});

test('the coach objects to trading away one of his starters', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  const starter = api.clubUnits(S, 'club-06').chart.WR[0];
  const target = S.rosters['club-17'].filter(p => p.pos === 'CB').sort((a, b) => a.rating - b.rating)[0];
  api.tradeQuote(S, 'club-17', target.id);
  S.offer.draftOut = starter.id;
  assert.match(api.negotiationView(S), /does not want to lose/);
});

test('the carousel: AI clubs replace staff after bad years and hire from the shared pool', () => {
  const { api, S } = owned(431);
  api.jumpTo(S, 24);
  for (const t of api.clubs) if (t.id !== 'club-06') api.hcOf(S, t.id).hired = { season: 0 };
  api.advance(S); // February Week 1: review and firings
  assert(S.staff.openings.length > 0);
  api.fireStaff(S, 'hc');
  const fav = S.staff.market.hc[0];
  api.interview(S, 'hc', fav.id);
  for (const o of S.staff.openings) o.role = 'hc';
  let guard = 0; while (S.staff.market.hc.includes(fav) && guard++ < 20) api.fillOpenings(S, api.rngFor({ state: guard }));
  if (!S.staff.market.hc.includes(fav)) assert(S.events.some(e => e.type === 'candidateLost'));
  api.jumpTo(S, 33);
  assert.equal(S.staff.openings.length, 0, 'every opening is filled by April');
});

test('staff salaries are part of football operations in the books', () => {
  const { api, S } = owned(432);
  const g = api.cur(S).weeks[0].find(x => x.home === 'club-06' || x.away === 'club-06');
  const base = api.weekLines(S, g).footballOps;
  api.hcOf(S, 'club-06').contract.salary += 9;
  assert(api.weekLines(S, g).footballOps < base - 0.4);
});

test('staff page renders cards, instructions and a candidate search', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  let html = api.staffView();
  assert(html.includes('Head coach') && html.includes('instructions to the GM'));
  api.fireStaff(S, 'gm');
  html = api.staffView();
  assert(html.includes('General manager search') && html.includes('data-room'));
  assert(!/<script|onerror/i.test(html));
});


// ---- Depth chart, game day, injured reserve, practice squad ------------------
test('v9 save upgrades to v10: practice squads, depth chart and IR books', () => {
  const { api } = load();
  const S = api.upgrade(JSON.parse(v9Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  for (const t of api.clubs) assert.equal(api.practiceOf(S, t.id).length, 16);
  assert.deepEqual(S.depth, { order: {}, inactive: [], active: [], overrides: 0 });
  assert.equal(S.staff.directives.rosterMoves, 'gm');
  assert(Object.values(S.staff.clubs).every(c => c.hc.trust === 70));
});

test('game day: 48 dress, inactives do not play, and the owner can force either way', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  const act = api.activesFor(S, 'club-06');
  assert(act.length <= 48);
  const sitting = api.inactivesFor(S, 'club-06');
  assert(sitting.length >= 1);
  const chart = Object.values(api.clubUnits(S, 'club-06').chart).flat();
  assert(sitting.every(p => !chart.includes(p)), 'inactive players are not on the game chart');
  api.toggleActive(S, sitting[0].id);
  assert(api.activesFor(S, 'club-06').includes(sitting[0]));
  const starter = api.clubUnits(S, 'club-06').chart.WR[0];
  api.toggleActive(S, starter.id);
  assert(!api.activesFor(S, 'club-06').includes(starter));
});

test('the owner can overrule the coach’s depth chart, and the coach keeps count', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  const hc = api.hcOf(S, 'club-06'), trust = hc.trust;
  hc.traits = []; // a plain coach: a team player shrugs off half of it, a stubborn one takes it harder
  const qbs = api.clubUnits(S, 'club-06').chart.QB, backup = qbs[1];
  assert.equal(api.moveDepth(S, backup.id, -1), 'ok');
  assert.equal(api.clubUnits(S, 'club-06').chart.QB[0], backup);
  assert.equal(S.depth.overrides, 1);
  assert(hc.trust < trust);
  api.resetDepth(S);
  assert.equal(api.clubUnits(S, 'club-06').chart.QB[0], qbs[0]);
  for (let i = 0; i < 24; i++) { const q = api.clubUnits(S, 'club-06').chart.QB; api.moveDepth(S, q[1].id, -1); } // every other swap restores his choice
  assert(S.events.some(e => e.type === 'coachUnhappy'));
});

test('benching the quarterback the coach promised to start is blamed on the owner', () => {
  const { api, S } = owned(11); // a fixed league: in a random one the starter can go down long enough to undo the bench
  api.fireStaff(S, 'hc');
  const c = S.staff.market.hc[0]; api.interview(S, 'hc', c.id); api.hire(S, 'hc', c.id);
  const promise = c.commitments.find(x => x.type === 'qbStarter') ?? (c.commitments.push({ type: 'qbStarter', playerId: api.clubUnits(S, 'club-06').chart.QB[0].id, name: 'him' }), c.commitments.at(-1));
  c.qbStarter = promise.playerId;
  const other = S.rosters['club-06'].find(p => p.pos === 'QB' && p.id !== promise.playerId);
  S.depth.order.QB = [other.id, promise.playerId];
  while (api.cur(S).completed < 20) api.advance(S);
  api.staffReview(S);
  const e = S.events.at(-1), res = e.report.find(x => x.role === 'hc').results.find(x => /start at QB/.test(x.text));
  assert.equal(res.blame, 'owner');
  assert.match(api.describeEvent(e, S), /your call/);
});

test('injured reserve: the GM moves a long-term injury off the 53 and fills the spot', () => {
  const { api, S } = owned(501);
  const p = S.rosters['club-06'].find(x => x.pos === 'WR');
  p.out = 10;
  api.manageRoster(S, api.rngFor({ state: 1 }));
  assert(p.ir, 'on IR');
  assert.equal(api.rosterCount(S, 'club-06'), 53, 'replacement promoted or signed');
  assert(S.events.some(e => e.type === 'rosterMoves'));
  for (let i = 0; i < 10; i++) api.advance(S);
  assert(!p.ir, 'back from IR once healthy');
  assert(S.irReturns.counts['club-06'] >= 1, 'his return is counted (other injuries may add more)');
  assert.equal(api.rosterCount(S, 'club-06'), 53);
});

test('an owner running the roster gets alerts instead of automatic moves', () => {
  const { api, S } = owned(502);
  api.setDirective(S, 'rosterMoves', 'owner');
  const p = S.rosters['club-06'].find(x => x.pos === 'OT');
  p.out = 9;
  api.manageRoster(S, api.rngFor({ state: 2 }));
  assert(!p.ir);
  assert(api.rosterAlerts(S).some(a => /injured reserve/.test(a)));
  const ps = api.practiceOf(S, 'club-06')[0];
  assert.equal(api.promote(S, 'club-06', ps.id), 'rosterFull');
  assert.equal(api.placeOnIR(S, 'club-06', p.id), 'ok');
  assert.equal(api.promote(S, 'club-06', ps.id), 'ok');
  assert(S.rosters['club-06'].includes(ps) && ps.contract.kind === 'minimum');
});

test('practice squads: cheap, on the cap, refilled from young cuts, expired each league year', () => {
  const { api, S } = owned(503);
  const before = api.committed(S, 'club-06');
  api.releasePractice(S, 'club-06', api.practiceOf(S, 'club-06')[0].id);
  assert(api.committed(S, 'club-06') < before, 'practice salaries count against the cap');
  api.jumpTo(S, 30);
  assert(api.clubs.every(t => api.practiceOf(S, t.id).length === 0), 'deals expire at the league year');
  api.jumpTo(S, 52);
  for (const t of api.clubs) { const ps = api.practiceOf(S, t.id); assert(ps.length === 16 && ps.every(p => p.age <= 26 && p.contract.kind === 'practice'), t.id); }
});

test('other clubs can poach practice-squad players', () => {
  const { api, S } = owned(504);
  const star = api.practiceOf(S, 'club-06')[0]; star.rating = 70;
  api.poachPractice(S, () => 0);
  assert(!api.practiceOf(S, 'club-06').includes(star));
  assert(S.events.some(e => e.type === 'practicePoached'));
});

test('depth chart page renders roster, IR and practice squad', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  const p = S.rosters['club-06'].find(x => x.pos === 'S'); p.out = 8; api.placeOnIR(S, 'club-06', p.id);
  p.name = '<img src=x> Safety';
  const html = api.depthView();
  assert(html.includes('Practice squad') && html.includes('Injured reserve') && html.includes('data-depth'));
  assert(!html.includes('<img src=x>'));
});


// ---- Auto-hire, GM trade proposals, offers from other clubs ------------------
const advanceUntil = (api, S, cond, weeks = 20) => { for (let i = 0; i < weeks && !cond(); i++) api.advance(S); return cond(); };

test('v10 save upgrades to v11, and an open job is filled after four weeks', () => {
  const { api } = load();
  const S = api.upgrade(JSON.parse(v10Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert.equal(S.staff.directives.tradeAuthority, 'all');
  assert(api.hcOf(S, 'club-06').interim && api.hcOf(S, 'club-06').vacantSince);
  for (let i = 0; i < 4; i++) api.advance(S);
  assert(!api.hcOf(S, 'club-06').interim, 'the president hired someone');
  const e = S.events.find(x => x.type === 'autoHired');
  assert(e && /president/.test(api.describeEvent(e, S)));
  assert(api.hcOf(S, 'club-06').commitments.length > 0, 'his interview promises are on record');
});

test('the GM brings trade ideas, and approving one makes the trade', () => {
  const { api, S } = owned(604); // about one seed in ten draws no idea before the deadline
  assert(advanceUntil(api, S, () => S.staff.proposals.some(P => P.kind === 'trade')), 'the GM proposed something');
  const P = S.staff.proposals.find(x => x.kind === 'trade');
  assert.match(api.tradeSummary(S, P), /^Trade for /);
  assert(api.tradeRead(S, P.trade).text.length > 10);
  const res = api.approveProposal(S, P.id);
  if (res === 'ok') {
    assert(S.rosters['club-06'].some(p => p.id === P.trade.targetId));
    for (const k of P.trade.picks) assert.equal(S.picks.find(p => p.origin === k.origin && p.round === k.round).owner, P.trade.seller);
    assert(S.events.some(e => e.type === 'trade'));
  }
});

test('with authority, the GM trades on his own; first-round picks and starters still need a call under the middle setting', () => {
  const { api, S } = owned(602);
  api.setDirective(S, 'tradeAuthority', 'none');
  api.setDirective(S, 'approach', 'win-now'); // a rebuilding GM rightly refuses to buy veterans with early picks
  assert(advanceUntil(api, S, () => S.events.some(e => (e.type === 'trade' || e.type === 'tradeAway') && e.by === 'gm'), 80), 'the GM made a deal'); // AI clubs compete for targets now
  api.setDirective(S, 'tradeAuthority', 'big');
  const seller = S.rosters['club-17'][0];
  assert.equal(api.needsCall(S, { buyer: 'club-06', seller: 'club-17', targetId: seller.id, outId: null, picks: [{ origin: 'club-06', round: 1 }] }), true);
  const backup = S.rosters['club-06'].find(p => !api.starterIds(S, 'club-06').has(p.id));
  assert.equal(api.needsCall(S, { buyer: 'club-06', seller: 'club-17', targetId: seller.id, outId: backup.id, picks: [{ origin: 'club-06', round: 5 }] }), false);
});

test('other clubs make offers; accepting sends the player away for their picks', () => {
  // About three leagues in four see an offer within 30 weeks; try a few seeds rather than depend on one.
  let api, S;
  for (const seed of [603, 605, 606, 607, 608]) {
    ({ api, S } = owned(seed));
    if (advanceUntil(api, S, () => S.staff.proposals.some(P => P.kind === 'offer'), 30)) break;
  }
  assert(S.staff.proposals.some(P => P.kind === 'offer'), 'an offer arrived');
  const P = S.staff.proposals.find(x => x.kind === 'offer');
  assert.match(api.tradeSummary(S, P), / offer /);
  assert.match(api.tradeRead(S, P.trade).text, /cap room/);
  assert.equal(api.approveProposal(S, P.id), 'ok');
  assert(!S.rosters['club-06'].some(p => p.id === P.trade.targetId));
  for (const k of P.trade.picks) assert.equal(S.picks.find(p => p.origin === k.origin && p.round === k.round).owner, 'club-06');
  assert(S.events.some(e => e.type === 'tradeAway'));
});

test('an offer the GM likes for a starter the coach wants is brought to the owner as a consult', () => {
  const { api, S } = ownedLive(603);
  api.setDirective(S, 'tradeAuthority', 'none');
  const starters = api.starterIds(S, 'club-06');
  const p = S.rosters['club-06'].find(x => starters.has(x.id) && x.pos === 'OG');
  const rich = { buyer: 'club-21', seller: 'club-06', targetId: p.id, outId: null, picks: [{ origin: 'club-21', round: 1 }, { origin: 'club-21', round: 2 }] };
  const D = api.tradeDispute(S, rich);
  assert(D, 'the GM likes it and the coach does not');
  assert.match(D.gm.text, /I would take it/);
  assert.match(D.hc.text, /Keep him/);
  assert(!/does not want to lose/.test(D.gm.text), 'the coach speaks for himself');
  const bench = S.rosters['club-06'].find(x => !starters.has(x.id) && x.pos === 'OG');
  assert.equal(api.tradeDispute(S, { ...rich, targetId: bench.id }), null, 'no dispute over a backup');
  assert.equal(api.tradeDispute(S, { ...rich, picks: [{ origin: 'club-21', round: 7 }] }), null, 'no dispute when the GM does not like the price either');
  api.proposeTrade(S, 'offer', rich);
  const P = S.staff.proposals.at(-1);
  const item = api.pendingItems(S).find(x => x.id === 'p' + P.id);
  assert.match(item.title, /need you to settle a trade/);
  assert(item.consult && item.actions[0][0].startsWith('Side with'));
  const html = api.staffView();
  assert.match(html, /need a ruling/);
  assert.match(html, /trade without you, but he will not overrule his coach/);
  api.declineProposal(S, P.id);
  assert(S.rosters['club-06'].some(x => x.id === p.id));
  assert(S.events.some(e => e.type === 'calendarNote' && /You sided with Coach .*stays/.test(e.text)));
});

test('unanswered trade proposals and offers expire after a week', () => {
  const { api, S } = owned(604);
  assert(advanceUntil(api, S, () => S.staff.proposals.some(P => P.kind === 'trade' || P.kind === 'offer'), 30));
  const P = S.staff.proposals.find(x => x.kind === 'trade' || x.kind === 'offer');
  api.advance(S);
  assert(!S.staff.proposals.includes(P));
  assert(S.events.some(e => e.type === 'tradeExpired'));
});

test('trade deadline after Week 10; trading reopens at the new league year', () => {
  const { api, S } = owned(605);
  for (let i = 0; i < 11; i++) api.advance(S);
  assert(!api.tradeWindow(S));
  const target = S.rosters['club-17'].find(p => p.pos === 'WR');
  api.tradeQuote(S, 'club-17', target.id);
  assert.equal(S.offer, null);
  assert.equal(api.executeTrade(S, { buyer: 'club-06', seller: 'club-17', targetId: target.id, picks: [] }), 'closed');
  const before = S.staff.proposals.filter(P => P.trade).length;
  api.advance(S);
  assert.equal(S.staff.proposals.filter(P => P.trade && P.week === api.now(S)).length, 0, 'no new trade talk after the deadline');
  api.jumpTo(S, 30);
  assert(api.tradeWindow(S));
  assert(before >= 0);
});

test('executeTrade checks the cap and both rosters', () => {
  const { api, S } = owned(606);
  const k = S.rosters['club-17'].find(p => p.pos === 'K');
  assert.equal(api.executeTrade(S, { buyer: 'club-06', seller: 'club-17', targetId: k.id, picks: [] }), 'depth', 'a club keeps its only kicker');
  const big = S.rosters['club-17'].sort((a, b) => api.capHit(b) - api.capHit(a))[0];
  S.cap.dead['club-06'] = api.capRoom(S, 'club-06');
  assert.equal(api.executeTrade(S, { buyer: 'club-06', seller: 'club-17', targetId: big.id, picks: [] }), 'cap');
});


test('rivals pay a premium: division +20%, conference +8%, nothing across conferences', () => {
  const { api, S } = owned(701); // Cincinnati: Charter North
  assert.equal(api.rivalFactor('club-06', 'club-07'), 1.2);   // Cleveland, same division
  assert.equal(api.rivalFactor('club-06', 'club-01'), 1.08);  // Buffalo, same conference
  assert.equal(api.rivalFactor('club-06', 'club-21'), 1);     // Chicago, other conference
  const p = S.rosters['club-07'].filter(x => x.pos === 'WR').sort((a, b) => b.rating - a.rating)[0];
  const div = api.termsNeeded(p, null, S, 'club-07'), conf = api.termsNeeded(p, null, S, 'club-01'), other = api.termsNeeded(p, null, S, 'club-21');
  assert(div > conf && conf > other, `${div} > ${conf} > ${other}`);
  const mine = S.rosters['club-06'].filter(x => x.pos === 'DE').sort((a, b) => b.rating - a.rating)[0];
  const offer = buyer => ({ buyer, seller: 'club-06', targetId: mine.id, outId: null, picks: [{ origin: buyer, round: 2 }] });
  const fromRival = api.tradeRead(S, offer('club-07')), fromAfar = api.tradeRead(S, offer('club-21'));
  assert(fromRival.ratio < fromAfar.ratio, 'the same picks are worth less coming from a rival');
  assert.match(fromRival.text, /division rival/);
  api.tradeQuote(S, 'club-07', p.id);
  assert.match(api.negotiationView(S), /division rival, so they want a premium/);
});


test('AI clubs trade with each other inside the window, on the same rules', () => {
  const { api, S } = owned(702);
  api.jumpTo(S, 53);
  const tx = S.league.transactions.filter(x => x.season === 1);
  assert(tx.length >= 5, `${tx.length} trades`);
  assert(tx.every(x => x.week <= 10 || x.week >= 28), 'nothing between the deadline and the league year');
  const players = tx.map(x => x.player.id);
  assert.equal(new Set(players).size, players.length, 'nobody is flipped twice in a season');
  for (const t of api.clubs) { assert.equal(api.rosterCount(S, t.id), 53); assert(api.capRoom(S, t.id) >= -0.01); }
  const p = S.rosters['club-08'].sort((a, b) => b.rating - a.rating)[0];  // Pittsburgh, Charter North
  assert(api.priceFor(S, 'club-07', 'club-08', p, null) > api.priceFor(S, 'club-21', 'club-08', p, null), 'division rivals pay more');
});

test('in-season trades keep both clubs at 53', () => {
  const { api, S } = owned(703);
  for (let i = 0; i < 9; i++) api.advance(S);
  for (const t of api.clubs) assert.equal(api.rosterCount(S, t.id), 53, t.id);
  assert(S.league.transactions.length > 0);
});


// ---- Scouting and the college wire --------------------------------------------
test('v11 save upgrades to v12: prospect traits, a wire, and the owner’s scouting', () => {
  const { api } = load();
  const S = api.upgrade(JSON.parse(v11Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.draft.prospects.every(p => p.workEthic && p.durability && p.athletic && Array.isArray(p.notes) && ['JR', 'SR'].includes(p.year)));
  assert.deepEqual(S.draft.wire, []);
  assert(S.scouting.points >= 2 && S.scouting.assign === 'gm');
});

test('v13 save upgrades to v14: twelve more open markets and renewals, nothing else moves', () => {
  const { api } = load();
  const old = JSON.parse(v13Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert.equal(Object.keys(S.league.markets).length, 26, 'and v41, v44 and v45 add six more');
  for (const [id, M] of Object.entries(old.league.markets)) { const { renewal, fee, ...rest } = S.league.markets[id], { fee: oldFee, ...was } = M; assert.deepEqual(rest, was, id); assert(renewal > 1, id + ' renews in a later season'); assert(fee >= 1, id + ' fee follows market size'); }
  assert.equal(old.league.contest.status, 'decided');
  assert.equal(S.league.markets.columbus.renewal, 6, 'Cleveland renewed Columbus for five seasons');
  assert.equal(S.league.contest, undefined);
  const open = S.league.contests.filter(c => c.status === 'open').map(c => c.marketId);
  for (const id of ['austin', 'calgary', 'guadalajara', 'monterrey', 'vancouver']) assert(open.includes(id), id + ': unclaimed markets open now');
  for (const id of open) { const M = S.league.markets[id]; assert(!M.holder || M.renewal <= api.cur(S).number, id + ' is due'); }
  assert(S.league.contests.every(c => c.deadlineWeek === api.cur(S).tick + 4 || c.status === 'decided'));
  assert.deepEqual(S.world.markets.slice(0, 8), old.world.markets);
  assert.deepEqual(sitesAsBefore(S).slice(0, 16), sitesAsBefore(old));
  const added = sitesAsBefore(S).slice(16);
  assert.equal(added.length, 34, 'two sites in each of the nine new relocation markets, v41\u2019s three, v44\u2019s two and v45\u2019s three');
  assert(added.every(x => x.status === 'open' && x.expiresWeek > api.cur(S).tick));
  for (const m of api.OPEN_MARKETS.filter(m => !m.relocation)) assert(!S.world.markets.some(x => x.id === m.id), m.id + ': TV-only markets have no stadium sites');
  assert(V57_MARKETS.every(id => S.world.markets.some(m => m.id === id)), 'v57 opens Hampton Roads, Milwaukee and Raleigh to relocation');
  api.playWeek(S);
});

test('v51 -> v52 from a v43 save: Edmonton and Ottawa join as unclaimed relocation markets, nothing else moves', () => {
  const { api } = load();
  const old = JSON.parse(mainV43Save);
  const S = api.upgrade(JSON.parse(mainV43Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 51 && m.to === 52));
  assert.deepEqual(api.validateSave(S), []);
  const added = ['edmonton', 'ottawa'];
  assert.deepEqual(Object.keys(S.league.markets).sort(), [...Object.keys(old.league.markets), ...added, 'memphis'].sort()); // and v45's Memphis
  for (const [id, M] of Object.entries(old.league.markets)) assert.deepEqual(S.league.markets[id], M, id + ' is as it was');
  for (const id of added) {
    const M = S.league.markets[id];
    assert.equal(M.holder, null, id + ' starts unclaimed');
    assert.equal(Object.keys(M.fans).length, 2, id + ': the two nearest clubs have a following');
    assert(S.league.contests.some(c => c.marketId === id && c.status === 'open'), id + ' is up now');
  }
  assert.deepEqual(S.world.markets.filter(m => !m.home).slice(0, old.world.markets.length), old.world.markets);
  assert.deepEqual(sitesAsBefore(S).slice(0, old.world.sites.length), sitesAsBefore(old));
  assert.deepEqual(S.world.markets.filter(m => !m.home).slice(old.world.markets.length).map(m => m.id), [...added, 'memphis', 'chicago', 'san-francisco', ...V57_MARKETS]);
  assert.equal(sitesAsBefore(S).length - old.world.sites.length, 10);
  assert.deepEqual(S.world.markets.filter(m => !m.home).find(m => m.id === 'ottawa').officials.map(o => o.title), ['Mayor', 'Premier']);
  const strip = x => { const y = pre71(x); for (const k of ['schemaVersion', 'migrations', 'league', 'world']) delete y[k]; delete y.finance.patch; return unrecord(y); };
  assert.deepEqual(strip(S), strip(old), 'only the league and world records change, and what v44 to v51 add');
  api.playWeek(S);
});

test('a v44 save from the build that numbered Edmonton and Ottawa v44 upgrades: Memphis joins with Tennessee holding its rights, Chicago and San Francisco take offers for a second club', () => {
  const { api } = load();
  const old = JSON.parse(mainV44Save);
  assert.equal(old.schemaVersion, 44);
  const S = api.upgrade(JSON.parse(mainV44Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 43 && m.to === 44) && S.migrations.some(m => m.from === 52 && m.to === 53), 'it takes the jersey patches and everything after');
  assert.deepEqual(S.finance.patch, { status: 'none' });
  assert.deepEqual(api.validateSave(S), []);
  assert.deepEqual(Object.keys(S.league.markets).sort(), [...Object.keys(old.league.markets), 'memphis'].sort());
  for (const [id, M] of Object.entries(old.league.markets)) assert.deepEqual(S.league.markets[id], M, id + ' is as it was');
  const M = S.league.markets.memphis;
  assert.equal(M.holder, 'club-12', 'Tennessee holds Memphis');
  assert(M.renewal > api.cur(S).number, 'its deal runs past this season');
  assert(!S.league.contests.some(c => c.marketId === 'memphis'));
  assert.deepEqual(S.world.markets.filter(m => !m.home).slice(0, old.world.markets.length), old.world.markets);
  assert.deepEqual(sitesAsBefore(S).slice(0, old.world.sites.length), sitesAsBefore(old));
  assert.deepEqual(S.world.markets.filter(m => !m.home).slice(old.world.markets.length).map(m => m.id), ['memphis', 'chicago', 'san-francisco', ...V57_MARKETS]);
  assert(offers(S).slice(old.world.sites.length).every(x => x.status === 'open' && x.expiresWeek > api.cur(S).tick));
  assert(!S.league.markets.chicago && !S.league.markets['san-francisco'], 'home markets carry no broadcast rights');
  const strip = x => { const y = pre71(x); for (const k of ['schemaVersion', 'migrations', 'league', 'world']) delete y[k]; delete y.finance.patch; return unrecord(y); };
  assert.deepEqual(strip(S), strip(old), 'only the league and world records change, and what v44 to v51 add');
  api.playWeek(S);
});

test('two-club markets: New York, Los Angeles, Mexico City, Chicago, San Francisco and Toronto hold two clubs, everywhere else one', () => {
  const { api, S } = owned(901);
  assert.deepEqual([...api.TWO_CLUB_MARKETS].sort(), ['chicago', 'los-angeles', 'mexico-city', 'new-york', 'san-francisco', 'toronto']);
  assert.equal(api.clubCap('cincinnati'), 1);
  for (const id of ['new-york', 'los-angeles']) { assert.equal(api.marketRoom(S, id), 0, id + ' is full'); assert(!offers(S).some(x => x.marketId === id), id + ' takes no offers'); }
  for (const id of ['chicago', 'san-francisco']) { assert.equal(api.marketRoom(S, id), 1); assert.equal(offers(S).filter(x => x.marketId === id && x.status === 'open').length, 2, id + ' takes offers for a second club'); }
  // A club leaving New York opens it to a second club again.
  const ny = api.clubsIn('new-york')[1];
  S.relocations.push({ season: 1, club: ny.id, from: { market: ny.market, marketId: ny.marketId }, to: { market: 'San Antonio', marketId: 'san-antonio' }, destination: { id: 'san-antonio', name: 'San Antonio' } });
  api.applyIdentity(S);
  api.openSecondSlots(S, api.cur(S).tick);
  assert.equal(offers(S).filter(x => x.marketId === 'new-york' && x.status === 'open').length, 2);
  assert.equal(S.world.markets.filter(m => m.id === 'new-york').length, 1);
});

test('two-club markets: a second club moves into Chicago against the incumbent, plays in its stadium meanwhile, and Chicago is full', () => {
  const { api, S } = ready();
  const bears = api.clubsIn('chicago')[0], site = siteIn(S, 'chicago');
  const them = ready(bears.id);
  assert.equal(them.api.relocationTerms(them.S, siteIn(them.S, 'chicago').id), 'unavailable', 'a club cannot move into its own market');
  for (const o of Object.values(S.league.owners)) { o.tradition = -.5; o.sponsorAffinity = .3; }
  assert.equal(api.fileRelocation(S, site.id), 'ok');
  const others = api.clubs.filter(t => t.id !== bears.id && t.id !== 'club-06');
  const near = others.reduce((a, t) => Math.min(a, api.relocationLean(S, t.id)), 9);
  assert(api.relocationLean(S, bears.id) < near, 'the club already there resists hardest');
  assert(runVote(api, S).passed);
  const B = api.buildOf(S);
  assert.equal(B.temp.stadium, venue(S, bears.id).stadium, 'the newcomer borrows the incumbent\u2019s stadium');
  assert(offers(S).filter(x => x.marketId === 'chicago').every(x => x.status === 'taken'), 'Chicago is spoken for');
  assert.equal(api.marketRoom(S, 'chicago'), 0);
  finishBuild(api, S);
  assert.deepEqual(api.clubsIn('chicago').map(t => t.id).sort(), [bears.id, 'club-06'].sort());
  assert.equal(api.clubs.find(t => t.id === 'club-06').market, 'Chicago');
  assert.deepEqual(api.validateSave(S), []);
  assert(!api.aiMoveCandidates(S).some(c => c.site.marketId === 'chicago'));
  api.playWeek(S);
});

test('open markets: twenty-six broadcast markets, some unclaimed, the bigger ones open to relocation', () => {
  const { api, S } = owned(901);
  assert.equal(api.OPEN_MARKETS.length, 26);
  assert.equal(S.world.markets.length, api.RELOCATION_MARKETS.length + 2, 'and Chicago and San Francisco, for a second club');
  assert.equal(offers(S).length, 2 * (api.RELOCATION_MARKETS.length + 2));
  const unclaimed = Object.entries(S.league.markets).filter(([, M]) => M.holder === null).map(([id]) => id).sort();
  assert.deepEqual(unclaimed, ['anchorage', 'austin', 'calgary', 'edmonton', 'guadalajara', 'halifax', 'honolulu', 'monterrey', 'ottawa', 'vancouver']);
  for (const id of unclaimed) assert.equal(Object.keys(S.league.markets[id].fans).length, 2, id + ': the two nearest clubs have a following');
  assert.deepEqual(S.world.markets.find(m => m.id === 'monterrey').officials.map(o => o.title), ['Mayor', 'Governor']);
  assert.deepEqual(S.world.markets.find(m => m.id === 'mexico-city').officials.map(o => o.title), ['Head of Government', 'Tourism Secretary']);
  const before = { ...S.league.markets.austin.fans };
  for (let i = 0; i < 4; i++) api.playWeek(S);
  assert(Object.keys(before).some(id => S.league.markets.austin.fans[id] > before[id]), 'fans grow in an unclaimed market');
  assert.match(api.leagueView(), /Unclaimed/);
});

test('map labels do not overlap', () => {
  const { api } = load();
  const boxes = api.mapLabels(api.mapPoints(api.save), s => s.length * 6.5).map(l => l.box);
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const [a, b] = [boxes[i], boxes[j]];
    assert(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y, 'labels ' + i + ' and ' + j + ' overlap');
  }
});

test('the college wire runs all fall: varied items, prospect histories, moving stock', () => {
  const { api, S } = owned(801);
  for (let i = 0; i < 8; i++) api.advance(S);
  assert.equal(S.draft.wire.length, 8);
  for (const w of S.draft.wire) { const ids = w.items.filter(x => x.pid).map(x => x.pid); assert.equal(new Set(ids).size, ids.length, 'one item per prospect per week'); }
  const featured = S.draft.prospects.filter(p => p.notes.length);
  assert(featured.length >= 15);
  assert(featured.some(p => p.grade !== p.startGrade));
});

test('scouting: points each week, three visits per prospect, and the truth replaces the hype', () => {
  const { api, S } = owned(803);
  api.setScoutAssign(S, 'owner');
  const p = S.draft.prospects[30];
  p.grade = Math.round(api.trueGrade(p)) + 12; // the wire has hyped him
  const before = Math.abs(api.perceivedGrade(S, 'club-06', p) - api.trueGrade(p));
  S.scouting.points = 5;
  for (let i = 0; i < 3; i++) assert.equal(api.scoutProspect(S, p.id), 'ok');
  assert.equal(api.scoutProspect(S, p.id), 'maxed');
  const after = Math.abs(api.perceivedGrade(S, 'club-06', p) - api.trueGrade(p));
  assert(after < before, `error ${before.toFixed(1)} -> ${after.toFixed(1)}`);
  assert(api.clubs.filter(t => t.id !== 'club-06' && api.perceivedGrade(S, t.id, p) > api.trueGrade(p) + 3).length > 20, 'unscouted rivals still believe the hype');
  assert(api.scoutingReport(S, p).some(t => /overrated/.test(t)));
  S.scouting.points = 0;
  assert.equal(api.scoutProspect(S, S.draft.prospects[31].id), 'noPoints');
  api.advance(S);
  assert.equal(S.scouting.points, api.pointsPerWeek(S), 'points refresh weekly');
});

test('the GM spends leftover scouting points unless the owner keeps them', () => {
  const gm = owned(803); gm.api.advance(gm.S); gm.api.advance(gm.S);
  assert(Object.keys(gm.S.scouting.levels).length > 0);
  const me = owned(803); me.api.setScoutAssign(me.S, 'owner'); me.api.advance(me.S); me.api.advance(me.S);
  assert.equal(Object.keys(me.S.scouting.levels).length, 0);
});

test('January declarations send juniors back to school; they return as seniors next year', () => {
  const { api, S } = owned(804);
  api.jumpTo(S, 23);
  const back = S.draft.nextClass;
  assert(back.length > 0 && back.every(p => p.year === 'JR' && p.notes.some(n => /Returned/.test(n.text))));
  assert(!S.draft.prospects.some(p => back.some(b => b.id === p.id)));
  api.jumpTo(S, 28);
  assert(S.draft.combineDone);
  assert(S.draft.wire.some(w => w.week === 26));
  api.jumpTo(S, 53);
  const returned = S.draft.prospects.filter(p => back.some(b => b.id === p.id));
  assert.equal(returned.length, back.length);
  assert(returned.every(p => p.year === 'SR'));
});

test('drafted players keep their college story, and work ethic shapes their ceiling', () => {
  const { api, S } = owned(805);
  const lazy = { rating: 60, potential: 85, workEthic: 30, durability: 50, notes: [] }, driven = { ...lazy, workEthic: 95 };
  assert(api.rookieFrom(driven).potential > api.rookieFrom(lazy).potential);
  api.jumpTo(S, 35);
  for (const p of S.draft.prospects.slice(0, 40)) api.toggleWatch(S, p.id);
  api.jumpTo(S, 37);
  const rookies = S.rosters['club-06'].filter(p => p.drafted?.season === 1);
  assert(rookies.length && rookies.every(p => Array.isArray(p.collegeNotes) && p.durability));
  const e = S.events.find(x => x.type === 'draftDone');
  if (e.picks.some(x => x.seen)) assert.match(api.describeEvent(e, S), /You followed him/);
});

test('draft page shows the wire, the board and a prospect profile', () => {
  const { api } = load();
  // Seeded: an unseeded save sometimes drew a note with an escaped character or a prospect with nothing left to scout.
  const seeded = api.newSave(1); for (const k of Object.keys(api.save)) delete api.save[k]; Object.assign(api.save, seeded);
  const S = api.save; S.club = 'club-06';
  for (let i = 0; i < 3; i++) api.advance(S);
  const p = S.draft.prospects.find(x => x.notes.length);
  api.draftUi.profile = p.id;
  const html = api.draftView();
  assert(html.includes('College wire') && html.includes('Big board') && html.includes('data-scoutp') && html.includes(p.notes[0].text.slice(0, 20)));
  assert(!/<script|onerror/i.test(html));
});

const FICTIONAL = /Allegheny State|Bayou Tech|Cascade|Central Prairie|Delta A&M|Eastern Ridge|Great Lakes Tech|Gulf State|High Plains|Iron Range|Keystone Valley|Lakeshore|Magnolia|North Woods|Ozark State|Palmetto(?! Bowl)|Piedmont|Red River(?! Rivalry)|Sierra Tech|Tidewater|Twin Rivers|Western Plateau/;
test('v14 save upgrades: the class in progress moves to real schools by talent, and its stories follow', () => {
  const { api } = load();
  const old = JSON.parse(v14Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert.deepEqual(S.draft.prospects.map(p => p.id).sort(), old.draft.prospects.map(p => p.id).sort(), 'same prospects');
  const real = new Set(api.COLLEGE_TIERS.flat());
  assert(S.draft.prospects.every(p => real.has(p.college)), 'every prospect at a real school');
  assert(!FICTIONAL.test(JSON.stringify(S.draft)), 'no fictional school left in the class, its wire or its notes');
  const was = new Map(old.draft.prospects.map(p => [p.id, p]));
  const featured = S.draft.wire.flatMap(w => w.items).filter(it => it.pid && /\(/.test(it.text));
  assert(featured.length > 5 && featured.every(it => it.text.includes('(' + S.draft.prospects.find(p => p.id === it.pid).college + ')')), 'wire items name his new school');
  const elite = [...S.draft.prospects].sort((a, b) => (.55 * b.potential + .45 * b.rating) - (.55 * a.potential + .45 * a.rating)).slice(0, 48);
  assert(elite.filter(p => api.collegeTier(p.college) === 0).length > elite.filter(p => api.collegeTier(p.college) === 3).length * 3, 'schools follow talent');
  const p = S.draft.prospects.find(x => api.collegeTier(x.college) === 3);
  assert.equal(p.grade - was.get(p.id).grade, -4, 'a small-school kid picks up the sleeper discount');
  assert(S.draft.slate.length >= 14 && S.draft.slate.every(g => !g.winner));
  for (let i = 0; i < 7; i++) api.playWeek(S);
  assert(S.draft.slate.filter(g => g.week <= 7).every(g => !g.winner), 'games already past are skipped');
  assert(S.draft.slate.some(g => g.week > 7 && g.week <= api.now(S) && g.winner), 'later big games are played');
});

test('v15 save upgrades to v16: real schools stay put, fictional ones in history get real names', () => {
  const { api } = load();
  const old = JSON.parse(v15Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert.deepEqual(S.draft.prospects, [...old.draft.prospects].sort((a, b) => b.grade - a.grade), 'a real-school class is untouched');
  const T = JSON.parse(v15Save);
  T.draftHistory = [{ season: 0, picks: [{ overall: 1, round: 1, club: 'club-01', name: 'Ty Old', pos: 'QB', college: 'Bayou Tech' }] }];
  const vet = Object.values(T.rosters)[0][0];
  vet.drafted = { season: 0, round: 1, overall: 1, college: 'Palmetto' };
  vet.collegeNotes = [{ season: 0, week: 13, text: 'Had 3 sacks against Red River.' }];
  T.draft.wire[0].items.push({ kind: 'score', text: 'Elsewhere: Iron Range 24, Twin Rivers 10.' }, { kind: 'game', text: 'The Palmetto Bowl: South Carolina 20, Clemson 17.' });
  const U = api.upgrade(T).save;
  assert.equal(U.draftHistory[0].picks[0].college, 'LSU');
  const v = Object.values(U.rosters).flat().find(p => p.id === vet.id);
  assert.equal(v.drafted.college, 'South Carolina');
  assert.equal(v.collegeNotes[0].text, 'Had 3 sacks against Oklahoma.');
  const items = U.draft.wire[0].items.map(x => x.text);
  assert(items.includes('Elsewhere: Minnesota 24, Iowa 10.'));
  assert(items.includes('The Palmetto Bowl: South Carolina 20, Clemson 17.'), 'the real Palmetto Bowl is left alone');
  assert.equal(new Set(Object.values(api.LEGACY_COLLEGES)).size, 22);
});

test('schools follow the talent: blue bloods get the elite and the hype, small schools hide sleepers', () => {
  const { api } = load();
  const elite = [0, 0, 0, 0], hype = [[], [], [], []], volume = [0, 0, 0, 0];
  for (const seed of [901, 902, 903, 904, 905, 906, 907, 908]) {
    const S = api.newSave(seed), all = [...S.draft.prospects];
    assert.equal(new Set(all.map(p => p.college)).size > 50, true, 'most programs show up in a class');
    assert(all.every(p => api.COLLEGE_TIERS.flat().includes(p.college)));
    all.sort((a, b) => (.55 * b.potential + .45 * b.rating) - (.55 * a.potential + .45 * a.rating)).slice(0, 48).forEach(p => elite[api.collegeTier(p.college)]++);
    for (const p of all) { hype[api.collegeTier(p.college)].push(p.grade - api.trueGrade(p)); volume[api.collegeTier(p.college)]++; }
  }
  const per = volume.map((n, t) => n / 8 / api.COLLEGE_TIERS[t].length);
  assert(per[0] > 9 && per[3] < 2.5 && per[0] > per[1] && per[1] > per[2] && per[2] > per[3], 'prospects per school by tier: ' + per.map(x => x.toFixed(1)));
  assert(elite[0] > elite[1] && elite[1] > elite[2] && elite[2] > elite[3], 'elite talent by tier: ' + elite);
  assert(elite[3] > 0, 'a few elite prospects come from small schools');
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  assert(mean(hype[0]) > mean(hype[3]) + 4, 'blue bloods are overrated next to small schools');
});

test('big games: rivalry week floods the wire with duels and big swings, then the playoff plays out', () => {
  const { api, S } = owned(906);
  api.jumpTo(S, 13);
  const week = S.draft.wire.find(w => w.week === 13);
  const ids = week.items.flatMap(x => [x.pid, x.pid2]).filter(Boolean);
  assert.equal(new Set(ids).size, ids.length, 'one item per prospect per week');
  assert(week.items.some(x => x.kind === 'game' && /^The Iron Bowl: /.test(x.text)));
  assert(week.items.filter(x => x.kind === 'game').length === 8, 'eight rivalry games');
  assert(week.items.some(x => x.kind === 'game' && /^The Bayou Classic: /.test(x.text)));
  assert(S.draft.wire.find(w => w.week === 2).items.some(x => x.kind === 'game' && /^The Border War: Kansas \d+, Missouri \d+\.$/.test(x.text)), 'the Border War opens the fall');
  assert(week.items.length > 10, 'rivalry week is the busiest week of the wire');
  const games = S.draft.slate.filter(g => g.week === 13);
  assert(games.every(g => g.winner && g.score[0] !== g.score[1] && [g.home, g.away].includes(g.winner)));
  const featured = S.draft.prospects.filter(p => p.notes.some(n => n.week === 13 && /Iron Bowl|The Game|Palmetto|Sunshine|Egg Bowl|Governor|Bayou|Notre Dame|USC/.test(n.text)));
  assert(featured.length >= 4);
  api.jumpTo(S, 21);
  const k = kind => S.draft.slate.filter(g => g.kind === kind && g.winner);
  assert.equal(k('title').length, 2);
  assert.equal(k('quarterfinal').length, 4);
  assert.equal(k('semifinal').length, 2);
  assert.equal(k('final').length, 1);
  assert(k('semifinal').every(g => k('quarterfinal').some(q => q.winner === g.home)), 'the bracket advances winners');
  assert(S.draft.wire.some(w => w.items.some(x => /^The national championship: /.test(x.text))));
});

test('draft page lists the big games ahead and a prospect’s program', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  api.advance(S);
  let html = api.draftView();
  assert.match(html, /Big games ahead/);
  assert.match(html, /Red River Rivalry/);
  api.draftUi.profile = S.draft.prospects[0].id;
  html = api.draftView();
  assert.match(html, /blue blood|power program|FBS program|small school/);
});

test('college wire: a card for the latest week, rising and slipping, names open profiles; the clipboard shows 40 at a time', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  for (let i = 0; i < 3; i++) api.advance(S);
  api.draftUi.view = 'wire';
  let html = api.draftView();
  assert(html.includes('class="fcard wcard"') && /class="wlink[^"]*" data-profile="/.test(html));
  assert(/Rising|Slipping/.test(html));
  api.draftUi.view = 'list';
  html = api.draftView();
  assert.equal([...html.matchAll(/class="plink" data-profile=/g)].length, 40);
  assert(html.includes('data-dmore'));
  api.draftUi.view = 'board';
});

// ---- Play-by-play engine --------------------------------------------------
const engineGames = (api, n, opts = {}) => {
  const S = api.newSave(31), units = api.clubs.map(t => api.clubUnits(S, t.id)), r = api.rngFor({ seed: 5, state: 5 });
  return Array.from({ length: n }, (_, i) => api.playGame(units[i % 32], units[(i * 7 + 3) % 32 === i % 32 ? (i + 1) % 32 : (i * 7 + 3) % 32], r, opts));
};
test('play engine: the same seed plays the same game, with or without the play log', () => {
  const { api } = load();
  const S = api.newSave(8), h = api.clubUnits(S, 'club-06'), a = api.clubUnits(S, 'club-07');
  const one = api.playGame(h, a, api.rngFor({ seed: 3, state: 3 }));
  const two = api.playGame(h, a, api.rngFor({ seed: 3, state: 3 }), { log: true });
  assert.deepEqual(one.score, two.score);
  assert.deepEqual(one.box, two.box);
  assert(two.plays.length > 120 && !one.plays);
  assert.deepEqual(two.plays.at(-1).score, two.score);
});
test('play engine: games finish, the clock only runs down, and the log adds up', () => {
  const { api } = load();
  for (const g of engineGames(api, 300, { log: true })) {
    let q = 1, clock = 900;
    for (const p of g.plays) {
      assert(p.clock >= 0);
      if (p.kind === 'play') assert(p.down >= 1 && p.down <= 4 && p.yl >= 0 && p.yl <= 100);
      if (p.q === q) assert(p.clock <= clock, 'clock went up in quarter ' + q);
      q = p.q; clock = p.clock;
    }
    assert(['Final.', 'Final in overtime.'].includes(g.plays.at(-1).text));
    if (!g.ot) assert.notEqual(g.score[0], g.score[1]);
    const t = g.box.teams;
    for (const x of t) assert.equal(x.yards, x.passYards + x.rushYards);
    if (!g.ot) assert.equal(t[0].top + t[1].top, 3600);
  }
});
test('play engine: playoff games never end tied; regular-season ties are rare', () => {
  const { api } = load();
  assert(engineGames(api, 400, { playoff: true }).every(g => g.score[0] !== g.score[1]));
  const ties = engineGames(api, 2000).filter(g => g.score[0] === g.score[1]).length;
  assert(ties < 40, ties + ' ties');
});
test('play engine: league-wide numbers look like pro football', () => {
  const { api } = load();
  const games = engineGames(api, 1500), teams = games.flatMap(g => g.box.teams);
  const avg = k => teams.reduce((a, x) => a + x[k], 0) / teams.length;
  const points = games.reduce((a, g) => a + g.score[0] + g.score[1], 0) / teams.length;
  assert(points > 18 && points < 26, 'points ' + points);
  assert(avg('yards') > 290 && avg('yards') < 380, 'yards ' + avg('yards'));
  assert(avg('plays') > 56 && avg('plays') < 72, 'plays ' + avg('plays'));
  const comp = teams.reduce((a, x) => a + x.comp, 0) / teams.reduce((a, x) => a + x.passAtt, 0);
  assert(comp > .58 && comp < .7, 'completion ' + comp);
  const home = games.filter(g => g.score[0] > g.score[1]).length / games.filter(g => g.score[0] !== g.score[1]).length;
  assert(home > .5 && home < .62, 'home ' + home);
});

test('player ratings: a star receiver draws more targets and does more with them', () => {
  const { api } = load();
  const S = api.newSave(44), id = 'club-06';
  const wr2 = api.clubUnits(S, id).chart.WR[1];
  const run = () => {
    const h = api.clubUnits(S, id), r = api.rngFor({ seed: 9, state: 9 }), tally = { targets: 0, recYards: 0, games: 0 };
    for (let i = 0; i < 400; i++) {
      const opp = api.clubUnits(S, api.clubs[(i % 31) + (i % 31 >= 5 ? 1 : 0)].id);
      const p = api.playGame(h, opp, r).box.players[wr2.id];
      tally.targets += p?.targets ?? 0; tally.recYards += p?.recYards ?? 0; tally.games++;
    }
    return tally;
  };
  const before = run();
  const old = wr2.rating;
  wr2.rating = Math.min(99, old + 20);
  const after = run();
  wr2.rating = old;
  assert(after.targets > before.targets * 1.3, before.targets + ' -> ' + after.targets + ' targets');
  assert(after.recYards / after.targets > before.recYards / before.targets, 'more yards per target');
});
test('player ratings: interceptions go to the man in coverage, sacks to the pass rush', () => {
  const { api } = load();
  for (const g of engineGames(api, 200)) for (const p of Object.values(g.box.players)) {
    if (p.defInts) assert(['CB', 'S', 'LB'].includes(p.pos), p.pos + ' intercepted');
    if (p.sacks) assert(['DE', 'DT', 'LB'].includes(p.pos), p.pos + ' sacked');
    if (p.targeted) assert(['CB', 'S', 'LB'].includes(p.pos));
  }
});
test('broadcast: the owner’s game keeps its plays, and the view presents it live', () => {
  const { api } = load();
  const S = api.newSave(12); S.club = 'club-06';
  while (!api.cur(S).weeks[api.cur(S).completed].some(g => g.home === S.club || g.away === S.club)) api.playWeek(S);
  assert(api.canWatch(S));
  api.playWeek(S);
  const B = api.broadcast(), g = api.cur(S).weeks[api.cur(S).completed - 1].find(x => x.home === S.club || x.away === S.club);
  assert(B && B.home === g.home && B.away === g.away);
  assert.deepEqual(B.score, g.score);
  assert.deepEqual(B.plays.at(-1).score, g.score);
  api.bc.i = 0;
  let html = api.broadcastView();
  assert(html.includes('LIVE') && html.includes('<svg') && !html.includes('Box score'));
  api.bc.i = 40; while (!api.bcDrive(B.plays, api.bc.i).length) api.bc.i++; // mid-drive, not just after a kick
  html = api.broadcastView();
  assert(html.includes('<rect') && html.includes('class="bar"'));
  api.bc.i = B.plays.length;
  html = api.broadcastView();
  assert(!html.includes('LIVE') && html.includes('Final') && html.includes('Box score'));
  assert(!/<script|onerror/i.test(html));
});
test('broadcast: the drive chart clears when the ball changes hands', () => {
  const { api } = load();
  const [g] = engineGames(api, 1, { log: true });
  for (let i = 1; i <= g.plays.length; i++) {
    const d = api.bcDrive(g.plays, i);
    assert(d.every(p => p.kind === 'play' && p.off === d[0].off));
    if (g.plays[i - 1].kind === 'kick') assert.equal(d.length, 0);
  }
});
test('broadcast: no watch button on a bye', () => {
  const { api } = load();
  const S = api.newSave(12); S.club = 'club-06';
  while (api.cur(S).weeks[api.cur(S).completed].some(g => g.home === S.club || g.away === S.club)) api.playWeek(S);
  assert(!api.canWatch(S));
});

// ---- Player season stats -----------------------------------------------------
const everyone = S => [...Object.values(S.rosters).flat(), ...Object.values(S.practice ?? {}).flat(), ...(S.fa?.pool ?? [])];
test('season stats: box scores add up, starters start, playoffs are not counted', () => {
  const { api, S } = owned(61);
  for (let i = 0; i < 6; i++) api.playWeek(S);
  const season = api.cur(S).number, lines = everyone(S).map(p => [p, api.statLine(p, season)]).filter(([, L]) => L);
  const total = k => lines.reduce((a, [, L]) => a + (L[k] ?? 0), 0);
  assert.equal(total('comp'), total('rec'), 'every completion is a catch');
  assert(total('passYards') > 0 && total('sacks') > 0 && total('fgm') > 0);
  const played = id => api.cur(S).weeks.slice(0, 6).filter(w => w.some(g => g.home === id || g.away === id)).length;
  for (const t of api.clubs) {
    const qb = S.rosters[t.id].filter(p => p.pos === 'QB' && api.statLine(p, season)).sort((a, b) => (api.statLine(b, season).gs ?? 0) - (api.statLine(a, season).gs ?? 0))[0];
    assert(api.statLine(qb, season).gs >= 1 && api.statLine(qb, season).gp <= played(t.id));
  }
  for (const [p, L] of lines) {
    assert(L.gp >= (L.gs ?? 0) && L.gp <= 6, p.id);
    assert(Object.entries(L).every(([k, v]) => k === 'club' ? v === p.stats.at(-1).club : Number.isInteger(v) && (v !== 0 || k === 'gp')), p.id + ' keeps only counts');
  }
  assert.deepEqual(api.validateSave(S), []);
  while (api.cur(S).completed < api.cur(S).weeks.length) api.playWeek(S);
  const lines_ = () => Object.fromEntries(everyone(S).map(p => [p.id, JSON.stringify(p.stats ?? null)]));
  const before = lines_();
  api.advance(S); api.advance(S);
  assert(api.cur(S).postseason?.rounds.length >= 1);
  const after = lines_(); // players can leave the pool in the playoffs; compare the ones still here
  assert.deepEqual(after, Object.fromEntries(Object.keys(after).map(id => [id, before[id] ?? 'null'])), 'playoff games leave season lines alone');
});

test('season stats move trade prices: a big year costs more, a bad one less', () => {
  const { api, S } = owned(62);
  for (let i = 0; i < 12; i++) api.playWeek(S);
  const season = api.cur(S).number;
  const wr = Object.entries(S.rosters).filter(([id]) => id !== S.club).flatMap(([, r]) => r)
    .filter(p => p.pos === 'WR' && (api.statLine(p, season)?.targets ?? 0) > 40 && !p.out).sort((a, b) => a.rating - b.rating)[3];
  const L = api.statLine(wr, season), keep = { ...L };
  const price = () => api.termsNeeded(wr, null, S);
  Object.assign(L, { rec: Math.round(L.targets * .8), recYards: L.targets * 15, recTd: Math.round(L.targets / 6), fumblesLost: 0 });
  const hot = [price(), api.statEdge(S, wr), api.tradeValue(S, wr)];
  assert.match(api.statNote(S, wr), /pricing him like a \d+, not the \d+ he is/);
  Object.assign(L, { rec: Math.round(L.targets * .3), recYards: L.targets * 3, recTd: 0, fumblesLost: 3 });
  const cold = [price(), api.statEdge(S, wr), api.tradeValue(S, wr)];
  assert.match(api.statNote(S, wr), /below the \d+ he is/);
  Object.assign(L, keep);
  assert(hot[1] > 2 && cold[1] < -2, hot[1] + ' / ' + cold[1]);
  assert(hot[0] > price() && price() > cold[0], hot[0] + ' > ' + price() + ' > ' + cold[0]);
  assert(hot[2] > cold[2]);
  assert(api.perceivedRating(S, wr) >= 40 && api.perceivedRating(S, wr) <= 99);
  // Linemen have no numbers to go on.
  const ot = S.rosters['club-10'].find(p => p.pos === 'OT');
  assert.equal(api.statEdge(S, ot), 0);
  // A season-one player with no games has no edge either way.
  assert.equal(api.statEdge(S, { ...wr, stats: [] }), 0);
});

test('season stats move contract asks: a big year asks more, a bad one less, the true market value holds', () => {
  const { api, S } = ownedLive(11); // the page renders the live save; a fixed league, so a starter's season is there to read
  for (let i = 0; i < 12; i++) api.playWeek(S);
  const season = api.cur(S).number;
  const qb = S.rosters[S.club].filter(p => p.pos === 'QB' && (api.statLine(p, season)?.att ?? 0) > 150)[0];
  qb.contract.yearsLeft = 1; // on the expiring list
  const L = api.statLine(qb, season), keep = { ...L }, market = api.marketValue(S, qb);
  const ask = () => api.termsHit(api.extensionTerms(S, qb));
  const base = ask();
  Object.assign(L, { passYards: L.att * 10, passTd: Math.round(L.att / 12), ints: 0 });
  const hot = ask();
  assert.match(api.contractsView(), /big season, asking more/);
  Object.assign(L, { passYards: L.att * 4, passTd: 0, ints: Math.round(L.att / 15) });
  const cold = ask();
  assert.match(api.contractsView(), /down season, asking less/);
  assert.equal(api.marketValue(S, qb), market, 'market value is still talent alone');
  Object.assign(L, keep);
  assert(hot > base && base > cold, hot + ' > ' + base + ' > ' + cold);
});

test('season stats: last season still counts in the offseason, and the views show them', () => {
  const { api, S } = owned(63);
  api.jumpTo(S, 53);
  const n = api.cur(S).number, prev = n - 1;
  const qb = Object.values(S.rosters).flat().filter(p => p.pos === 'QB' && api.statLine(p, prev)?.att > 300).sort((a, b) => Math.abs(api.statEdge(S, b)) - Math.abs(api.statEdge(S, a)))[0];
  assert(qb && !api.statLine(qb, n) && api.statEdge(S, qb) !== 0, 'last season’s numbers carry into the offseason');
  assert.match(api.statText(qb, api.statLine(qb, prev)), /yds · \d+ TD · \d+ INT$/);
  const leaders = api.statLeaders(S, prev, 'passYards');
  assert.equal(leaders.length, 5);
  assert(leaders.every((x, i) => !i || leaders[i - 1].v >= x.v));
  leaders[0].p.name = '<b>Bold</b> & Co';
  const html = api.leadersView(S);
  assert(html.includes('League leaders · Season ' + prev) && html.includes('&lt;b&gt;Bold&lt;/b&gt; &amp; Co') && !html.includes('<b>Bold'));
});

test('v12 save upgrades to v13: no stats yet, and they start with the next game', () => {
  const { api } = load();
  const S = api.upgrade(JSON.parse(v12Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 12 && m.to === 13));
  assert(Object.values(S.rosters).flat().every(p => p.stats === undefined));
  api.playWeek(S);
  const season = api.cur(S).number;
  assert(Object.values(S.rosters).flat().some(p => api.statLine(p, season)?.gp === 1));
  assert.deepEqual(api.validateSave(S), []);
  S.rosters['club-01'][0].stats = [{ season: 1, gp: -1, club: 'club-01' }];
  assert(api.validateSave(S).some(e => /invalid season stats/.test(e)));
});

// ---- Save files ------------------------------------------------------------
test('season files load as JSON, and old cgl-week HTML copies still load', () => {
  const { api } = load();
  const S = api.newSave(5);
  assert.equal(api.readSaveFile(JSON.stringify(S)).saveId, S.saveId);
  assert.equal(api.readSaveFile(v1Copy).schemaVersion, api.SCHEMA_VERSION);
});

test('the page never relies on confirm() or a page-started download', () => {
  const html = fs.readFileSync(GAME, 'utf8');
  assert(!/\bconfirm\(/.test(html));
  const downloads = html.match(/\.download\s*=/g) ?? [];
  assert(downloads.length <= 1 && /if\(!d&&standalone\)\{downloadDirect/.test(html), 'only a standalone page downloads files itself');
});

// ---- Relocation --------------------------------------------------------------
// A save in the offseason of season 3, after the new league year: the first moment a move can be filed.
const readyCache = {};
const ready = (club = 'club-06') => {
  const { api } = load();
  if (!readyCache[club]) {
    const S = api.newSave(5); S.club = club;
    while (api.cur(S).number < 3 || api.cur(S).tick < 30) api.advance(S);
    readyCache[club] = JSON.stringify(S);
  }
  const S = JSON.parse(readyCache[club]); api.applyIdentity(S);
  return { api, S };
};
const readyLive = (club = 'club-06') => {
  const { api, S } = ready(club);
  for (const k of Object.keys(api.save)) delete api.save[k];
  Object.assign(api.save, S);
  return { api, S: api.save };
};
const offers = S => venueApi.offersOf(S);
// A club's building rebuilt to a capacity and design (v58: capacity is the seats its parts hold).
const rebuild = (api, S, clubId, capacity, design) => { const st = api.homeOf(S, clubId); if (design) st.design = design; st.components = api.buildingParts({ capacity, design: design ?? st.design }); return st; };
const siteIn = (S, marketId, kind = 'downtown') => offers(S).find(x => x.marketId === marketId && x.kind === kind);
const runVote = (api, S) => { while (S.league.meeting.status === 'scheduled') api.advance(S); return S.league.meeting; };
const openSeason = (api, S) => { api.jumpTo(S, api.SEASON_TICKS + 1); };
// Move into the borrowed stadium as the next season opens, or play on until the new stadium opens.
const moveNow = (api, S) => { assert.equal(api.setBridge(S, 'temp'), 'ok'); openSeason(api, S); };
const finishBuild = (api, S) => { for (let i = 0; i < 5 && api.buildOf(S); i++) openSeason(api, S); assert(!api.buildOf(S)); };

test('v16 save upgrades to v17: no moves yet, no application, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v16Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert.deepEqual(S.relocations, []);
  assert.equal(S.stadium.application, null);
  assert.equal(S.stadium.coolingUntil, 0);
  assert.deepEqual(pre71(S).rosters, old.rosters);
  assert.deepEqual(pre71(S).seasons, old.seasons);
  assert.deepEqual(unrecord(unmarket({ world: pre71(S).world })).world, unrecord(JSON.parse(JSON.stringify({ world: old.world }))).world);
  assert.deepEqual(api.validateSave(S), []);
});

test('relocation is rare: the 2026 lockout, a pending application, a denial and a late calendar each block it', () => {
  const { api } = load();
  const young = api.newSave(7); young.club = 'club-06';
  assert.equal(api.relocationBlock(young), 'lockout');
  api.cur(young).tick = api.MILESTONES.leagueYear;
  assert.notEqual(api.relocationBlock(young), 'lockout', 'filing opens with the 2027 league year');
  const { api: a, S } = ready();
  assert.equal(a.relocationBlock(S), null);
  assert.equal(a.fileRelocation(S, siteIn(S, 'toronto').id), 'ok');
  assert.equal(a.relocationBlock(S), 'pending');
  assert.equal(a.fileRelocation(S, siteIn(S, 'toronto', 'edge').id), 'pending');
  assert.equal(a.withdrawRelocation(S), 'ok');
  assert.equal(a.relocationBlock(S), null);
  S.stadium.coolingUntil = a.cur(S).number + 1;
  assert.equal(a.relocationBlock(S), 'cooling');
  S.stadium.coolingUntil = 0;
  a.cur(S).tick = 51;
  assert.equal(a.relocationBlock(S), 'late');
});

// Ways out (William, Dec 13): 75% of the lease run, or a stadium outside the league's top quarter; else a buyout.
test('a club is free to leave once 75% of its lease has run or its stadium is in the bottom quarter; otherwise it buys out the lease', () => {
  const { api, S } = ready();
  const ranking = api.qualityRanking(S);
  assert.equal(ranking.length, 32);
  assert(ranking.every((x, i) => i === 0 || ranking[i - 1].score >= x.score), 'best first');
  // Every lease records its term; a new league's leases run 30 years.
  for (const L of Object.values(S.world.leases)) if (!L.org && !L.temporary) assert(L.term >= L.yearsLeft && L.term >= 1, L.id);
  const L = api.homeLease(S, S.club), st = api.homeOf(S, S.club);
  // Make our stadium the best in the league, with a fresh lease.
  for (const k of api.WEAR_PARTS) st.wear.parts[k] = 100;
  st.opened = 2025 + api.cur(S).number; for (const k of Object.keys(api.installedOf(st))) api.installedOf(st)[k] = st.opened;
  L.term = 30; L.yearsLeft = 20;
  let O = api.relocationOut(S);
  assert.equal(O.rank, 1);
  assert(!O.free && O.buyout && !O.quality && !O.lease);
  assert.equal(O.freeIn, 20 - 7.5 > 0 ? Math.ceil(20 - 7.5) : 0);
  const exit = api.exitCost(S, S.club);
  assert.equal(exit, Math.round(api.leaseRent(api.venueOf(S, S.club)) * 20 * .75 / 5) * 5);
  assert(exit > 0 && api.relocationCosts(S, siteIn(S, 'toronto')).exit === exit);
  assert.equal(api.relocationBlock(S), null, 'a club held to its lease can still go by buying it out');
  // 75% of the term run: free, and leaving costs nothing.
  L.yearsLeft = 7;
  O = api.relocationOut(S);
  assert(O.free && O.lease && O.used >= .75);
  assert.equal(api.exitCost(S, S.club), 0);
  // A stadium in the bottom quarter frees the club whatever the lease says.
  L.yearsLeft = 25;
  for (const k of api.WEAR_PARTS) st.wear.parts[k] = 5;
  st.opened = 1950; for (const k of Object.keys(api.installedOf(st))) api.installedOf(st)[k] = 1950;
  O = api.relocationOut(S);
  assert(O.rank > O.of - O.bottom && O.quality && O.free);
  assert.equal(O.bottom, 8);
  assert.equal(api.exitCost(S, S.club), 0);
});

test('a club that owns its stadium answers to nobody: free to leave at any time, with nothing to buy out', () => {
  const { api, S } = ready();
  const L = api.homeLease(S, S.club), st = api.homeOf(S, S.club);
  for (const k of api.WEAR_PARTS) st.wear.parts[k] = 100;
  st.opened = 2025 + api.cur(S).number; for (const k of Object.keys(api.installedOf(st))) api.installedOf(st)[k] = st.opened;
  st.owners = api.soleOwner(api.ensureEntity(S.world, api.clubOwner(S.club), 'club'));
  L.yearsLeft = L.term = 99;
  assert(api.venueOf(S, S.club).owned);
  const O = api.relocationOut(S);
  assert(O.owned && O.free && !O.quality && !O.lease);
  assert.equal(api.relocationBlock(S), null);
  assert.equal(api.exitCost(S, S.club), 0);
  assert.match(api.outsHtml(S), /club owns its stadium/);
});

test('a renovation the city pays into adds years to the lease term as well as the years left', () => {
  const { api, S } = ready();
  const L = api.homeLease(S, S.club);
  L.term = 30; L.yearsLeft = 5;
  assert(api.relocationOut(S).lease || api.relocationOut(S).quality);
  api.projectDef('renovation').opens(S, api.venueOf(S, S.club));
  assert.equal(L.yearsLeft, 5 + api.RENOVATION_LEASE_YEARS);
  assert.equal(L.term, 30 + api.RENOVATION_LEASE_YEARS);
  assert(api.leaseUsed(L) < .75, 'taking the city’s money ties the club down again');
});

test('AI clubs move only with the same ways out as the owner', () => {
  const { api, S } = ready();
  for (const c of api.aiMoveCandidates(S)) assert(api.relocationOut(S, c.club).free, c.club);
});

test('the Relocation page says whether the club is free to leave, and why', () => {
  const { api, S } = ready();
  const html = api.outsHtml(S);
  assert(/Lease \d+% run/.test(html) && /Stadium \d+ of 32/.test(html));
  assert(/Free to leave|Held to the lease/.test(html));
});

test('filing sets money aside, shows the city’s estimate but charges the true figure, and refuses what you cannot cover', () => {
  const { api, S } = ready();
  const site = siteIn(S, 'toronto');
  assert(!site.infraKnown);
  assert.equal(api.relocationCosts(S, site, true).infra, site.infraEstimate);
  assert.equal(api.relocationCosts(S, site).infra, site.infraTrue);
  const F = S.finance, cash = F.ownerCash, debt = F.debt;
  assert.equal(api.fileRelocation(S, site.id, { funding: 'mix' }), 'ok');
  const A = S.stadium.application, total = api.relocationCosts(S, site).total;
  assert.equal(A.costs.total, total);
  assert.equal(A.paid.owner + A.paid.debt, total);
  assert(A.paid.debt > 0 && F.debt <= 450, 'borrows what the league allows first');
  assert.equal(F.ownerCash, +(cash - A.paid.owner - api.RELOCATION_FILING).toFixed(2));
  assert.equal(F.debt, debt, 'the borrowing is approved, not drawn, until the owners vote');
  assert.equal(api.undrawnDebt(S), A.paid.debt, 'but it counts against the limit');
  assert.equal(api.withdrawRelocation(S), 'ok');
  assert.equal(F.ownerCash, +(cash - api.RELOCATION_FILING).toFixed(2), 'the filing cost is not refunded');
  assert.equal(F.debt, debt);
  F.ownerCash = 5;
  assert.equal(api.fileRelocation(S, site.id), 'short');
  assert.equal(S.stadium.application.status, 'withdrawn');
  F.ownerCash = 5000;
  assert.equal(api.fileRelocation(S, site.id, { funding: 'owner' }), 'ok');
  assert.equal(S.stadium.application.paid.debt, 0);
  assert.equal(api.fileRelocation(S, 'nowhere'), 'pending');
});

test('filing is public: the press and home city know, and the fans turn on you', () => {
  const { api, S } = ready();
  const mood = S.stadium.homeMood;
  api.fileRelocation(S, siteIn(S, 'toronto').id);
  const f = S.stadium.knowledge.at(-1);
  assert.equal(f.kind, 'relocation');
  assert(['press', 'home', 'league'].every(w => f.knownBy.includes(w)));
  assert(S.stadium.homeAware);
  assert.equal(S.stadium.homeMood, Math.max(0, mood - 25));
  assert.equal(S.league.meeting.kind, 'relocation');
  assert(S.events.some(e => e.type === 'relocationFiled') && S.league.news.at(-1).text.includes('Toronto'));
  assert.equal(api.fileRelocation(S, siteIn(S, 'toronto').id), 'pending');
});

test('the vote: a big new market passes, a weak move fails, the deposit comes back, and the owners will not hear it again soon', () => {
  const good = ready();
  good.api.fileRelocation(good.S, siteIn(good.S, 'mexico-city').id);
  const V = runVote(good.api, good.S);
  assert(V.passed && V.yes >= 24);
  assert.equal(good.S.stadium.application.status, 'approved');
  const B = good.api.buildOf(good.S);
  assert.equal(B.opens, good.api.cur(good.S).number + 1 + good.api.BUILD_SEASONS, 'the stadium takes seasons to build');
  assert.equal(good.api.offerById(good.S, B.siteId).status, 'taken', 'the offer is spoken for from the vote');
  assert.equal(good.api.siteById(good.S, good.api.offerById(good.S, B.siteId).siteId).state, 'reserved', 'and the land is reserved for the build');
  assert(offers(good.S).some(x => x.marketId === 'mexico-city' && x.id !== B.siteId && x.status !== 'taken'), 'Mexico City has room for a second club');
  assert(good.S.stadium.homeMood <= 20, 'the home fans know the club is going');
  assert(good.S.events.some(e => e.type === 'relocationVote'));

  const { api, S } = ready();
  S.finance.distributionAnnual = 0; // no monthly payout lands in the weeks before the vote
  const cash = S.finance.ownerCash, debt = S.finance.debt;
  api.fileRelocation(S, siteIn(S, 'oklahoma-city').id);
  const W = runVote(api, S);
  assert(!W.passed && W.yes < 24);
  assert.equal(S.stadium.application.status, 'denied');
  assert.equal(S.finance.ownerCash, +(cash - api.RELOCATION_FILING).toFixed(2));
  assert.equal(S.finance.debt, debt);
  assert.equal(S.stadium.coolingUntil, api.cur(S).number + 2);
  assert.equal(api.relocationBlock(S), 'cooling');
  assert(S.stadium.homeMood >= 50, 'the home city is relieved');
  assert.equal(S.relocations.length, 0);
});

test('calls move owners toward a move, and a bigger market raises their lean', () => {
  const { api, S } = ready();
  api.fileRelocation(S, siteIn(S, 'san-antonio').id);
  const t = api.clubs.find(c => c.id !== S.club && api.relocationLean(S, c.id) < 0);
  const before = api.relocationLean(S, t.id);
  assert.equal(api.callOwner(S, t.id, false), 'ok');
  assert(api.relocationLean(S, t.id) > before);
  assert.equal(S.league.meeting.revealed[t.id], api.relocationLean(S, t.id));
  const big = ready(); big.api.fileRelocation(big.S, siteIn(big.S, 'mexico-city').id);
  const mean = (a, S) => a.clubs.filter(c => c.id !== S.club).reduce((x, c) => x + a.relocationLean(S, c.id), 0) / 31;
  assert(mean(big.api, big.S) > mean(api, S) + .2);
});

test('a lame duck plays out its lease, then the move happens as the new stadium opens: market, nickname, stadium, markets, books and schedule all follow', () => {
  const { api, S } = ready();
  S.finance.projects.find(p => p.id === 'upgrade').status = 'active';
  S.finance.naming = { status: 'signed', deal: { annual: 9, years: 5, newName: 'X Field', company: 'X', week: 3 } };
  const site = siteIn(S, 'toronto');
  assert.equal(api.fileRelocation(S, site.id, { nickname: 'Navigators' }), 'ok');
  assert(runVote(api, S).passed);
  assert(api.pendingItems(S).some(x => x.id === 'bridge'), 'where to play meanwhile is a decision');
  openSeason(api, S); // nobody chose: the club stays
  assert.equal(api.clubs.find(c => c.id === 'club-06').market, 'Cincinnati', 'still in Cincinnati while the stadium is built');
  assert.equal(api.buildOf(S).bridge, 'stay');
  assert(!api.pendingItems(S).some(x => x.id === 'bridge'));
  assert(S.stadium.homeMood <= 20 && api.gate(S, 'club-06').attendance < 0.75 * venue(S, 'club-06').capacity, 'a lame duck draws thin crowds');
  assert.equal(S.finance.projects.find(p => p.id === 'upgrade').status, 'active', 'the old building is still ours meanwhile');
  const opens = api.buildOf(S).opens;
  finishBuild(api, S);
  assert(api.cur(S).number === opens || api.cur(S).number === opens + 1, 'opens on time, or a season late');
  const me = api.clubs.find(c => c.id === 'club-06');
  assert.deepEqual([me.market, me.marketId, me.nickname, me.abbr], ['Toronto', 'toronto', 'Navigators', 'TOR']);
  assert(!api.clubs.some(c => c.market === 'Cincinnati'));
  assert.equal(new Set(api.clubs.map(c => c.abbr)).size, 32);
  assert.deepEqual(api.validateSave(S), []);
  assert(!api.OPEN_MARKETS.some(m => m.id === 'toronto') && api.OPEN_MARKETS.some(m => m.id === 'cincinnati' && m.relocation));
  assert.deepEqual(Object.keys(S.league.markets).sort(), api.OPEN_MARKETS.map(m => m.id).sort());
  assert(S.league.markets.cincinnati.fans['club-06'] > 0 && S.league.markets.cincinnati.holder === null);
  assert(offers(S).some(x => x.marketId === 'toronto' && x.status !== 'taken'), 'Toronto has room for a second club');
  assert.equal(api.marketRoom(S, 'toronto'), 1);
  assert.equal(offers(S).filter(x => x.marketId === 'cincinnati' && x.status === 'open').length, 2);
  assert.equal(S.world.markets.find(m => m.id === 'cincinnati').officials.filter(o => !o.jurisdiction).length, 2, 'a city official and a regional one, plus local ones for land across a state line');
  const L = venue(S, 'club-06');
  assert.deepEqual([L.stadium.startsWith('Toronto '), L.capacity, L.yearsLeft, L.condition, L.parking], [true, site.maxSeats, 30, 'Modern', site.parking]);
  assert.equal(S.finance.naming.status, 'none');
  assert.equal(S.finance.projects.find(p => p.id === 'upgrade').status, 'proposed', 'video boards stay behind');
  assert.equal(S.stadium.homeMood, 75 + 8);
  assert(!S.stadium.homeAware);
  assert.equal(S.stadium.application.status, 'done');
  assert(S.events.some(e => e.type === 'relocated'));
  // The new season is drawn with the club's new identity, and the books use the new city.
  const counts = {};
  for (const week of api.cur(S).weeks) for (const g of week) for (const id of [g.home, g.away]) counts[id] = (counts[id] || 0) + 1;
  assert(Object.values(counts).every(n => n === 18));
  assert(api.groups.every(g => g.length === 4));
  for (let i = 0; i < 4; i++) api.advance(S);
  assert.deepEqual(api.validateSave(S), []);
  const home = S.finance.ledger.filter(x => x.season === api.cur(S).number && x.lines.tickets > 0);
  assert(home.length && home.every(x => x.lines.concessions > 0) && S.finance.ledger.at(-1).lines.stadiumRent < 0);
  // A move can be undone by a later move: the old city is still a market, and the club can go back.
  // A brand-new building ranks among the league's best, and its lease has barely begun: no free way out.
  const O = api.relocationOut(S);
  assert(O.rank <= O.of - O.bottom && O.free === O.owned, JSON.stringify(O));
  assert.equal(api.relocationBlock(S), null);
});

test('moving now: the club takes its new name at once and plays in a borrowed stadium until the new one opens', () => {
  const { api, S } = ready();
  const site = siteIn(S, 'toronto');
  assert.equal(api.fileRelocation(S, site.id, { nickname: 'Navigators' }), 'ok');
  assert(runVote(api, S).passed);
  const B = api.buildOf(S), temp = { ...B.temp };
  moveNow(api, S);
  const me = () => api.clubs.find(c => c.id === 'club-06');
  assert.deepEqual([me().market, me().nickname], ['Toronto', 'Navigators']);
  let L = venue(S, 'club-06');
  assert.deepEqual([L.stadium, L.capacity, L.condition, L.temporary], [temp.stadium, temp.capacity, 'Temporary', true]);
  assert.equal(S.stadium.homeMood, 55 + 8);
  assert(api.justDecided(S).some(e => e.type === 'relocated' && e.temp));
  assert.equal(api.setBridge(S, 'stay'), 'unavailable', 'no going back once moved');
  assert.deepEqual(api.validateSave(S), []);
  for (let i = 0; i < 3; i++) api.advance(S);
  assert.deepEqual(api.validateSave(S), []);
  finishBuild(api, S);
  L = venue(S, 'club-06');
  assert.deepEqual([L.stadium, L.capacity, L.condition, L.yearsLeft], [B.stadium, site.maxSeats, 'Modern', 30]);
  assert(api.justDecided(S).some(e => e.type === 'stadiumOpened'));
  assert(S.stadium.homeMood >= 75 + 8);
  assert.equal(S.stadium.application.status, 'done');
  assert.equal(S.relocations.length, 1, 'one move, made the day the club left');
});

test('a borrowed home is what the city really has: every relocation city has one, a city a club left offers its old stadium', () => {
  const { api, S } = ready();
  for (const m of api.RELOCATION_MARKETS) assert(api.TEMP_HOMES[m.id], m.id + ' has a stand-in stadium');
  const r = api.rngFor(S.rng);
  assert.deepEqual(api.tempHome(S, r, { id: 'st-louis', name: 'St. Louis' }), { stadium: 'St. Louis dome', capacity: 66000 });
  assert.deepEqual(api.tempHome(S, r, { id: 'portland', name: 'Portland' }), { stadium: 'Portland soccer stadium', capacity: 25000 });
  const college = api.tempHome(S, r, { id: 'nowhere', name: 'Nowhere' });
  assert(college.stadium === 'Nowhere college stadium' && college.capacity >= 28000 && college.capacity <= 42000);
  // Cincinnati moves to Toronto; Cincinnati is left open, and its old stadium is still there for the next club.
  const old = { ...venue(S, 'club-06') };
  api.fileRelocation(S, siteIn(S, 'toronto').id);
  assert(runVote(api, S).passed);
  assert.deepEqual(api.buildOf(S).temp, { stadium: 'Toronto dome', capacity: 50000 });
  moveNow(api, S);
  const cincy = S.world.markets.find(m => m.id === 'cincinnati');
  // The building is the same stadium as before: kept, dormant and available, with nobody playing in it.
  const st = S.world.stadiums[cincy.leftBehind.stadiumId];
  assert.deepEqual([st.name, api.capacityOf(st), st.tier, st.status], [old.stadium, old.capacity, 'dormant', 'available']);
  assert.deepEqual(api.tempHome(S, r, { ...cincy }), { stadium: old.stadium, capacity: old.capacity, stadiumId: st.id });
});

test('big borrowed stadiums do not sell out: a market wants so many seats, and fewer between the vote and the new stadium', () => {
  const { api, S } = ready();
  api.fileRelocation(S, siteIn(S, 'austin').id);
  for (const t of api.clubs) S.league.meeting.lobby[t.id] = 3;
  assert(runVote(api, S).passed);
  moveNow(api, S);
  const L = venue(S, 'club-06');
  assert.deepEqual([L.stadium, L.capacity], ['Austin university stadium', 100000]);
  const limbo = api.gate(S, 'club-06');
  assert(limbo.attendance < 0.55 * L.capacity, 'a club in limbo in a 100,000-seat bowl draws ' + Math.round(limbo.attendance));
  const B = S.builds.splice(0, 1)[0];
  const settled = api.gate(S, 'club-06');
  S.builds.push(B);
  assert(settled.attendance > limbo.attendance && settled.attendance < 0.8 * L.capacity, 'even settled, the bowl never fills: ' + Math.round(settled.attendance));
});

// ---- Land --------------------------------------------------------------------
const purchaseSite = S => offers(S).find(x => x.status === 'open' && x.landTerms === 'purchase');

test('land: bought a quarter at a time, one closing a week, cheap while quiet, and it comes off the bill', () => {
  const { api, S } = ready();
  const site = purchaseSite(S), cash = S.finance.ownerCash;
  const full = api.relocationCosts(S, site).land;
  const price = api.landPrice(S, site);
  assert.equal(price, Math.round(site.acres * 0.8 * 0.25 * 0.75 * 10) / 10, 'a quiet buyer pays under the city’s price');
  assert.equal(api.buyLand(S, site.id), 'ok');
  assert.equal(S.finance.ownerCash, +(cash - price).toFixed(2));
  assert.equal(api.buyLand(S, site.id), 'busy', 'one closing a week');
  assert(api.waitingItems(S).some(x => x.id === 'land'));
  assert(!api.pendingItems(S).some(x => x.route === 'stadium'), 'a closing is not a decision');
  api.cancelLand(S);
  assert.equal(S.finance.ownerCash, cash, 'cancelled before it closes, the money comes back');
  for (let q = 0; q < 4; q++) { assert.equal(api.buyLand(S, site.id), 'ok'); api.advance(S); }
  const held = S.stadium.land.find(h => h.siteId === site.id);
  assert.equal(held.share, 1);
  assert.equal(api.buyLand(S, site.id), 'done');
  assert.equal(api.relocationCosts(S, site).land, 0, 'land you hold comes off the bill');
  assert(full > 0);
  assert(S.events.filter(e => e.type === 'landBought').length === 4);
  assert(S.stadium.knowledge.some(f => f.kind === 'land' && f.siteId === site.id));
  // A site you hold land at does not lapse, and no AI club can go there.
  site.expiresWeek = api.now(S);
  api.advance(S);
  assert.equal(site.status, 'open');
  assert(!api.aiMoveCandidates(S).some(c => c.site.id === site.id));
  assert.deepEqual(api.validateSave(S), []);
});

test('land: a leak costs at home, raises the rest, and trims the city’s offer; the odds climb the more you hold', () => {
  const { api, S } = ready();
  const site = purchaseSite(S);
  const quiet = api.landPrice(S, site), first = api.landLeakChance(S, site);
  const offer = site.publicOffer, mood = S.stadium.homeMood;
  let leaked = false;
  for (let i = 0; i < 300 && !leaked; i++) {
    const T = JSON.parse(JSON.stringify(S)); api.applyIdentity(T);
    T.rng.state = i * 7919 + 3;
    api.buyLand(T, site.id); api.advance(T);
    if (T.stadium.land[0].leaked) {
      leaked = true;
      const s2 = offers(T).find(x => x.id === site.id);
      assert(T.stadium.homeAware && T.stadium.homeMood < mood);
      assert(s2.publicOffer < offer, 'the city knows it has us');
      assert(api.landPrice(T, s2) > quiet, 'sellers ask more');
      assert(api.justDecided(T).some(e => e.type === 'landBought' && e.leaked));
      assert(T.league.news.some(n => /holding company/.test(n.text)));
    }
  }
  assert(leaked, 'a closing can leak');
  api.buyLand(S, site.id); api.advance(S);
  if (!S.stadium.land[0].leaked) assert(api.landLeakChance(S, site) > first, 'more parcels, more people who might talk');
});

test('land: public sites are leased, not sold; holdouts cost more to buy out and the problem goes; sold back at a loss; bought out if another club takes the city', () => {
  const { api, S } = ready();
  const pub = offers(S).find(x => x.status === 'open' && x.landTerms !== 'purchase');
  if (pub) assert.equal(api.buyLand(S, pub.id), 'public');
  const site = purchaseSite(S);
  Object.assign(api.siteById(S, site.siteId), { issue: { text: 'two landowners have not agreed to sell', cost: 55 }, infraTrue: 200 }); site.issueKnown = true;
  for (let q = 0; q < 3; q++) { api.buyLand(S, site.id); api.advance(S); }
  const leaked = S.stadium.land[0].leaked;
  const last = api.landPrice(S, site);
  assert.equal(last, Math.round((site.acres * 0.8 * 0.25 * (leaked ? 1.25 : 0.75) + 30) * 10) / 10, 'the holdouts want a premium');
  api.buyLand(S, site.id); api.advance(S);
  assert.equal(site.issue, null);
  assert.equal(site.infraTrue, 145);
  const paid = S.stadium.land[0].paid, cash = S.finance.ownerCash;
  assert.equal(api.sellLand(S, site.id), 'ok');
  assert.equal(S.finance.ownerCash, +(cash + paid * 0.85).toFixed(2));
  // Another club's move into the city buys out what we hold there.
  const other = offers(S).find(x => x.status === 'open' && x.landTerms === 'purchase' && x.marketId !== site.marketId && api.clubCap(x.marketId) === 1);
  api.buyLand(S, other.id); api.advance(S);
  const twin = offers(S).find(x => x.marketId === other.marketId && x.id !== other.id);
  const before = S.finance.ownerCash;
  twin.status = 'open';
  const A = { siteId: twin.id, siteName: twin.name, destination: { ...S.world.markets.find(m => m.id === other.marketId) }, from: { market: 'X', nickname: 'Y' }, costs: {} };
  api.startBuild(S, api.rngFor(S.rng), A, { club: 'club-02', ai: true, bridge: 'stay' });
  assert.equal(S.stadium.land.length, 0);
  assert(S.finance.ownerCash > before);
  assert(S.events.some(e => e.type === 'landSold' && e.forced));
});

test('land: filing on a site you hold puts the land into the stadium; you cannot buy more while moving', () => {
  const { api, S } = ready();
  const site = offers(S).find(x => x.status === 'open' && x.landTerms === 'purchase' && ['toronto', 'mexico-city', 'san-diego', 'montreal'].includes(x.marketId)) ?? purchaseSite(S);
  for (let q = 0; q < 2; q++) { api.buyLand(S, site.id); api.advance(S); }
  const full = Math.round(site.acres * 0.8 / 5) * 5;
  assert.equal(api.relocationCosts(S, site).land, Math.round(site.acres * 0.8 * 0.5 / 5) * 5);
  assert(full > 0);
  assert.equal(api.fileRelocation(S, site.id), 'ok');
  assert.equal(api.sellLand(S, site.id), 'unavailable', 'it is part of the application');
  assert.equal(api.buyLand(S, purchaseSite(S)?.id ?? site.id) === 'ok', false);
  for (const t of api.clubs) S.league.meeting.lobby[t.id] = 3;
  assert(runVote(api, S).passed);
  assert(!S.stadium.land.some(h => h.siteId === site.id), 'the land went into the stadium');
  assert.deepEqual(api.validateSave(S), []);
});

test('v23 save upgrades to v24: nobody holds land yet, and a move in progress carries on', () => {
  const { api } = load();
  const old = JSON.parse(v23Save);
  const S = api.upgrade(old).save;
  api.applyIdentity(S);
  assert.deepEqual([S.stadium.land, S.stadium.landBuy], [[], null]);
  const strip = x => { const y = nga(pre71(x)); for (const k of ['land', 'landBuy', 'talks', 'stayUntil']) delete y.stadium[k]; for (const b of y.builds) delete b.design; if (y.stadium.application) delete y.stadium.application.design; unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; for (const c of y.league?.contests ?? []) delete c.locked; for (const C of Object.values(y.staff?.clubs ?? {})) for (const q of [C.hc, C.gm]) if (q) delete q.settled; if (y.staff) delete y.staff.passed; untier(y); return unrecord(y); };
  assert.equal(S.relocations[0].to.nickname, 'Centurions', 'a club moving under its old default name moves under the new one');
  const want = JSON.parse(v23Save); want.relocations[0].to.nickname = 'Centurions';
  assert.deepEqual(strip(S), strip(want));
  assert.deepEqual(offers(S).filter(x => x.marketId === 'toronto' && x.status === 'open').map(x => x.id), ['toronto-downtown-2', 'toronto-edge-2'], 'v45: Toronto, with one club, takes offers for a second');
  assert.deepEqual(api.validateSave(S), []);
  assert(api.buildOf(S).moved);
  api.playWeek(S);
});

// ---- Talks with a city (term sheets) -----------------------------------------
const answered = (api, S, id) => { for (let i = 0; i < 4 && api.dealOf(S, id)?.status === 'waiting'; i++) api.advance(S); return api.dealOf(S, id); };
// A counter asking a share over the money on the table, in dollars.
const over = (api, S, id, f) => Math.round(api.dealOf(S, id).sheet.amount * (1 + f) / 5) * 5;
const counter = (o = {}) => ({ ask: 0, leaseYears: 30, ownership: 'city', fund: 0, local: false, share: 0, approach: 'partner', inPerson: false, ...o });

test('talks: the city opens with a sheet, answers a counter a week later on the desk, and a signed sheet holds the site and carries into the build', () => {
  const { api, S } = ready();
  const site = siteIn(S, 'toronto');
  const base = site.publicOffer;
  assert.equal(api.openTalks(S, site.id), 'ok');
  assert.equal(api.openTalks(S, site.id), 'busy');
  assert.deepEqual(api.dealOf(S, site.id).sheet, { amount: base, leaseYears: 30, ownership: 'city', fund: 0, local: false, share: 0 });
  assert.equal(api.counterDeal(S, site.id, counter({ ask: over(api, S, site.id, .2), leaseYears: 40, fund: 20, local: true, inPerson: true })), 'ok');
  assert(api.waitingItems(S).some(x => x.id === 'deal-' + site.id), 'waiting on the city is in the works');
  assert(!api.pendingItems(S).some(x => x.id === 'deal-' + site.id));
  const D = answered(api, S, site.id);
  assert.equal(D.status, 'open');
  assert(D.sheet.amount > base, 'promises and an ask move the money: ' + D.sheet.amount);
  assert.equal(D.sheet.leaseYears, 40);
  const card = api.pendingItems(S).find(x => x.id === 'deal-' + site.id);
  assert(card && card.deadline === null && card.actions.some(([, a]) => a === 'dealsign'));
  // Nothing on the table runs out while the owner thinks it over.
  for (let i = 0; i < 6; i++) api.advance(S);
  assert.equal(api.dealOf(S, site.id).status, 'open');
  const amount = D.sheet.amount;
  assert.equal(api.signDeal(S, site.id), 'ok');
  assert.equal(site.publicOffer, amount);
  assert.deepEqual(site.terms, { leaseYears: 40, fund: 20, ownership: 'city', local: true, share: 0 });
  assert.equal(api.siteHold(S, site), 'sheet');
  assert.equal(api.relocationCosts(S, site).fund, 20, 'the community fund is on the bill');
  assert(api.justDecided(S).some(e => e.type === 'dealSigned') || S.events.some(e => e.type === 'dealSigned'));
  for (const t of api.clubs) S.league.meeting && (S.league.meeting.lobby[t.id] = 3);
  assert.equal(api.fileRelocation(S, site.id), 'ok');
  for (const t of api.clubs) S.league.meeting.lobby[t.id] = 3;
  assert(runVote(api, S).passed);
  finishBuild(api, S);
  assert.equal(api.dealOf(S, site.id).status, 'used');
  assert.equal(venue(S, 'club-06').yearsLeft, 40);
  assert.deepEqual(api.validateSave(S), []);
});

test('talks: it is about the money: the city meets an ask partway up to what the terms are worth, and taking a term back cuts the offer', () => {
  const { api, S } = ready();
  const site = siteIn(S, 'toronto');
  const base = site.publicOffer;
  api.openTalks(S, site.id);
  const ask = Math.round(base * 1.4 / 5) * 5;
  api.counterDeal(S, site.id, counter({ ask }));
  let D = answered(api, S, site.id);
  const first = D.sheet.amount;
  assert(first > base && first < ask, base + ' -> ' + first + ' of ' + ask);
  assert.match(api.describeEvent(S.events.findLast(e => e.type === 'dealAnswer')), new RegExp('came up to \\$' + first + 'M.*we asked \\$' + ask + 'M'));
  // The same terms again: they are at their number and hold.
  for (let i = 0; i < 3; i++) { api.counterDeal(S, site.id, counter({ ask })); D = answered(api, S, site.id); }
  const held = D.sheet.amount;
  assert(held >= first && held < ask);
  // More terms move the number they will go to.
  api.counterDeal(S, site.id, counter({ ask, leaseYears: 40, fund: 20, local: true }));
  D = answered(api, S, site.id);
  const promised = D.sheet.amount;
  assert(promised > held, held + ' -> ' + promised);
  // Taking the promises back takes back what they bought.
  api.counterDeal(S, site.id, counter({ ask, leaseYears: 20 }));
  D = answered(api, S, site.id);
  assert(D.sheet.amount < promised);
  assert(D.last.cut.includes('20-year lease') && D.last.cut.includes('no fund'));
  assert.match(api.describeEvent(S.events.findLast(e => e.type === 'dealAnswer')), /cut to .*20-year lease/);
  // An ask at or under the offer is agreed.
  api.counterDeal(S, site.id, counter({ ask: D.sheet.amount, leaseYears: 20 }));
  D = answered(api, S, site.id);
  assert(D.last.agreed);
  assert.deepEqual(api.validateSave(S), []);
});

test('talks: owning the building is a term the city prices: it pays less, and the club owns what it builds', () => {
  const { api, S } = ready();
  const site = siteIn(S, 'toronto');
  const base = site.publicOffer;
  api.openTalks(S, site.id);
  const ask = Math.round(base * 1.6 / 5) * 5;
  const T = JSON.parse(JSON.stringify(S)); api.applyIdentity(T);
  api.counterDeal(T, site.id, counter({ ask }));
  const city = answered(api, T, site.id).sheet.amount;
  api.counterDeal(S, site.id, counter({ ask, ownership: 'club' }));
  const D = answered(api, S, site.id);
  assert.equal(D.sheet.ownership, 'club');
  assert(D.sheet.amount < city && D.sheet.amount > 0, base + ' -> club ' + D.sheet.amount + ', city ' + city);
  // Having given it to them, keeping it after all is taking a term back.
  api.counterDeal(S, site.id, counter({ ask, ownership: 'city' }));
  answered(api, S, site.id);
  api.counterDeal(S, site.id, counter({ ask, ownership: 'club' }));
  assert(answered(api, S, site.id).last.cut?.includes('club owns it'));
  assert.equal(api.signDeal(S, site.id), 'ok');
  assert.equal(site.terms.ownership, 'club');
  S.finance.ownerCash += 1000;
  for (const t of api.clubs) S.league.meeting && (S.league.meeting.lobby[t.id] = 3);
  assert.equal(api.fileRelocation(S, site.id), 'ok');
  for (const t of api.clubs) S.league.meeting.lobby[t.id] = 3;
  assert(runVote(api, S).passed);
  finishBuild(api, S);
  const st = api.homeOf(S, 'club-06');
  assert.deepEqual(st.owners.map(o => o.entity), ['club:club-06']);
  assert(api.relocationOut(S, 'club-06').free, 'a club that owns its building is free');
});

test('talks: empty rounds wear out patience until the city walks for a season; a bluff costs trust; the owner in the room helps', () => {
  const { api, S } = ready();
  const site = siteIn(S, 'toronto');
  S.stadium.knowledge = [];
  api.openTalks(S, site.id);
  const C = api.cityMood(S, site.marketId);
  const trust = C.trust;
  api.counterDeal(S, site.id, counter({ ask: over(api, S, site.id, .35), approach: 'rival' }));
  assert.equal(api.dealOf(S, site.id).credible, false, 'nothing seen elsewhere: a bluff');
  answered(api, S, site.id);
  assert(C.trust < trust, 'the bluff was called');
  assert(S.events.some(e => e.type === 'dealAnswer' && e.bluff));
  // In person versus not, from the same mood.
  const mood = { ...C };
  api.counterDeal(S, site.id, counter({ ask: api.dealOf(S, site.id).sheet.amount, inPerson: true }));
  answered(api, S, site.id);
  const withOwner = C.patience;
  Object.assign(C, mood);
  api.counterDeal(S, site.id, counter({ ask: api.dealOf(S, site.id).sheet.amount }));
  answered(api, S, site.id);
  assert(withOwner > C.patience, 'an owner in the room keeps them at the table');
  for (let i = 0; i < 12 && api.dealOf(S, site.id).status === 'open'; i++) { api.counterDeal(S, site.id, counter({ ask: over(api, S, site.id, 1) })); answered(api, S, site.id); }
  assert.equal(api.dealOf(S, site.id).status, 'walked');
  assert(S.events.some(e => e.type === 'dealWalked'));
  assert.equal(api.openTalks(S, site.id), 'closedCity');
  const neighbor = offers(S).find(x => x.marketId === 'toronto' && x.id !== site.id && x.status === 'open');
  if (neighbor) assert.equal(api.openTalks(S, neighbor.id), 'closedCity', 'the whole city has left the table');
  openSeason(api, S);
  if (site.status === 'open') assert.equal(api.openTalks(S, site.id), 'ok', 'back at the table next season');
  assert.deepEqual(api.validateSave(S), []);
});

test('talks: a signed sheet runs out after a year; tearing one up costs trust and puts the money back', () => {
  const { api, S } = ready();
  const site = siteIn(S, 'toronto'), other = siteIn(S, 'mexico-city');
  const base = site.publicOffer;
  for (const x of [site, other]) { api.openTalks(S, x.id); api.counterDeal(S, x.id, counter({ ask: over(api, S, x.id, .1), leaseYears: 40, fund: 10 })); answered(api, S, x.id); assert.equal(api.signDeal(S, x.id), 'ok'); }
  const C = api.cityMood(S, site.marketId), trust = C.trust;
  assert.equal(api.walkDeal(S, site.id), 'ok');
  assert(C.trust < trust);
  assert.equal(site.terms, null);
  assert.equal(site.publicOffer, base);
  assert.equal(api.siteHold(S, site), null);
  api.jumpTo(S, api.SEASON_TICKS + 1);
  assert.equal(api.dealOf(S, other.id).status, 'signed', 'held into next season');
  for (let i = 0; i < 40 && api.dealOf(S, other.id).status === 'signed'; i++) api.advance(S);
  assert.equal(api.dealOf(S, other.id).status, 'lapsed');
  assert(S.events.some(e => e.type === 'dealLapsed'));
  assert.deepEqual(api.validateSave(S), []);
});

test('the home city: once it knows and believes you, it may offer to keep the club; taking it withdraws the application and rules out a move', () => {
  const { api, S } = ready();
  const lease = venue(S, 'club-06');
  lease.condition = 'Worn';
  const reno = S.finance.projects.find(p => p.id === 'renovation'); if (reno) reno.status = 'proposed';
  const site = siteIn(S, 'toronto');
  api.commissionStudy(S, site.id);
  api.retentionOffer(S, () => 0);
  assert.equal(S.stadium.city.status, 'none', 'not while the city does not know');
  assert.equal(api.fileRelocation(S, site.id), 'ok');
  assert(S.stadium.homeAware);
  api.retentionOffer(S, () => 0);
  const C = S.stadium.city;
  assert.equal(C.status, 'offer');
  assert(C.offer.retention && C.offer.extraYears === 15 && C.offer.amount > 0);
  const item = api.pendingItems(S).find(x => x.id === 'city');
  assert(item && /to keep the club/.test(item.title) && /withdraws your application/.test(item.detail));
  const cash = S.finance.ownerCash, mood = S.stadium.homeMood;
  assert.equal(api.acceptCity(S), 'ok');
  assert.equal(S.stadium.application.status, 'withdrawn');
  assert.equal(S.league.meeting, null);
  assert(S.finance.ownerCash > cash, 'the set-aside money comes back');
  assert(S.stadium.homeMood > mood);
  assert.equal(api.relocationBlock(S), 'stayed');
  assert.equal(S.stadium.stayUntil, api.cur(S).number + api.STAY_SEASONS);
  assert(api.justDecided(S).some(e => e.type === 'cityStay'));
  assert.deepEqual(api.validateSave(S), []);
});

test('v24 save upgrades to v25: no talks under way and no promise to stay; land carries over', () => {
  const { api } = load();
  const old = JSON.parse(v24Save);
  const S = api.upgrade(old).save;
  assert.deepEqual([S.stadium.deals, S.stadium.cities, S.stadium.stayUntil], [{}, {}, 0]);
  assert.deepEqual(S.stadium.land, old.stadium.land);
  const strip = x => { const y = pre71(x); delete y.stadium.talks; delete y.stadium.deals; delete y.stadium.cities; delete y.stadium.stayUntil; unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; for (const c of y.league?.contests ?? []) delete c.locked; for (const C of Object.values(y.staff?.clubs ?? {})) for (const q of [C.hc, C.gm]) if (q) delete q.settled; if (y.staff) delete y.staff.passed; untier(y); return unrecord(y); };
  assert.deepEqual(strip(S), strip(old));
  assert.deepEqual(api.validateSave(S), []);
  api.playWeek(S);
});

// ---- Stadium designs ----------------------------------------------------------
test('stadium designs: value saves money and seats, standard is the old build, a showpiece costs half again and takes a season longer', () => {
  const { api, S } = ready();
  const site = siteIn(S, 'toronto');
  // Phase E prices the parts: on plain ground in an average market, standard is still within a few percent of the
  // old flat price, and Toronto's market and site class move it from there.
  const old = Math.round((650 + (site.maxSeats - 60000) / 1000 * 12) / 5) * 5, neutral = api.costEstimate('standard', site, null, true);
  assert(Math.abs(neutral.total - old) / old < .05, 'standard is the build every number was set for: ' + neutral.total + ' vs ' + old);
  const E = api.costEstimate('standard', site);
  assert.equal(api.stadiumCost(site, 'standard'), E.total);
  assert(Math.abs(E.total - neutral.total * E.index * E.ground) <= 5, 'the market and the ground scale the whole bill');
  assert(api.stadiumCost(site, 'value') < api.stadiumCost(site, 'standard') && api.stadiumCost(site, 'showpiece') > api.stadiumCost(site, 'standard') * 1.4);
  assert(api.designSeats(site, 'value') < site.maxSeats && api.designSeats(site, 'showpiece') === site.maxSeats);
  S.finance.ownerCash += 300; // Toronto builds dear: a Canadian market on its site class (and two seasons' results vary)
  const terms = api.relocationTerms(S, site.id, { design: 'showpiece' });
  assert.equal(typeof terms, 'object', 'terms: ' + terms);
  assert.equal(terms.design, 'showpiece');
  assert.equal(terms.costs.build, api.stadiumCost(site, 'showpiece'));
  api.stadiumUi().reloc.site = site.id; api.stadiumUi().reloc.design = 'showpiece';
  assert(api.confirmHtml(S, { kind: 'relocate' }).includes('showpiece build'));
  assert.equal(api.fileRelocation(S, site.id, { design: 'showpiece' }), 'ok');
  assert.equal(S.stadium.application.design, 'showpiece');
  for (const t of api.clubs) S.league.meeting.lobby[t.id] = 3;
  assert(runVote(api, S).passed);
  const B = api.buildOf(S);
  assert.equal(B.design, 'showpiece');
  assert.equal(B.opens, api.cur(S).number + 1 + api.BUILD_SEASONS + 1, 'a season longer');
  finishBuild(api, S);
  const L = venue(S, 'club-06');
  assert.equal(L.design, 'showpiece');
  assert(S.stadium.homeMood >= 75 + 10, 'the city cannot wait');
  // The same stadium, standard: the showpiece earns more from suites, concessions and naming.
  const showpiece = api.gate(S, 'club-06'), naming = api.namingValue(S);
  rebuild(api, S, 'club-06', L.capacity, 'standard');
  const plain = api.gate(S, 'club-06');
  assert(showpiece.premium > plain.premium * 1.3 && showpiece.concessions > plain.concessions);
  assert(naming > api.namingValue(S));
  rebuild(api, S, 'club-06', L.capacity, 'value');
  assert(api.gate(S, 'club-06').premium < plain.premium);
  assert.deepEqual(api.validateSave(S), []);
});

test('stadium designs: the extra a showpiece costs pays back over years, not seasons; value gives up about what it saves', () => {
  const { api, S } = ready();
  const site = siteIn(S, 'toronto');
  const lease = Object.assign(venue(S, 'club-06'), { stadium: 'X', condition: 'Modern', yearsLeft: 30, parking: site.parking });
  const season = d => { rebuild(api, S, 'club-06', api.designSeats(site, d), d); const g = api.gate(S, 'club-06'); return 9 * (g.tickets * 0.66 + g.premium + g.concessions) + api.namingValue(S); };
  const extra = api.stadiumCost(site, 'showpiece') - api.stadiumCost(site, 'standard');
  const payback = extra / (season('showpiece') - season('standard'));
  // Since Phase H suites sell only as far as the market wants them (spec 22.6), so a showpiece's extra boxes do not all pay.
  assert(payback > 8 && payback < 32, 'a showpiece pays back in ' + payback.toFixed(1) + ' years');
  const saved = api.stadiumCost(site, 'standard') - api.stadiumCost(site, 'value');
  const lost = season('standard') - season('value');
  assert(lost > 0 && saved / lost > 8 && saved / lost < 30, 'value gives up $' + lost.toFixed(1) + 'M a year for $' + saved + 'M');
});

test('v25 save upgrades to v26: a stadium being built before designs is the standard one', () => {
  const { api } = load();
  const old = JSON.parse(v25Save);
  const S = api.upgrade(old).save;
  api.applyIdentity(S);
  assert.equal(api.buildOf(S).design, 'standard');
  assert.equal(S.stadium.application.design, 'standard');
  assert.equal(api.buildOf(S).seats, old.builds[0].seats);
  const strip = x => { const y = nga(pre71(x)); for (const b of y.builds) delete b.design; delete y.stadium.application.design; unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; for (const c of y.league?.contests ?? []) delete c.locked; for (const C of Object.values(y.staff?.clubs ?? {})) for (const q of [C.hc, C.gm]) if (q) delete q.settled; if (y.staff) delete y.staff.passed; untier(y); return unrecord(y); };
  assert.deepEqual(strip(S), strip(old));
  assert.deepEqual(api.validateSave(S), []);
  finishBuild(api, S);
  assert.equal(venue(S, 'club-06').design, 'standard');
});

test('v26 save upgrades to v27: nothing changes but the version', () => {
  const { api } = load();
  const old = JSON.parse(v26Save);
  const S = api.upgrade(old).save;
  const strip = x => { const y = nga(pre71(x)); unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; for (const c of y.league.contests) delete c.locked; for (const C of Object.values(y.staff?.clubs ?? {})) for (const q of [C.hc, C.gm]) if (q) delete q.settled; if (y.staff) delete y.staff.passed; untier(y); return unrecord(y); };
  assert.deepEqual(strip(S), strip(old));
  assert.deepEqual(api.validateSave(S), []);
  api.playWeek(S);
});

test('v27 save upgrades to v28: open TV offers carry over, none locked in', () => {
  const { api } = load();
  const old = JSON.parse(v27Save);
  const S = api.upgrade(old).save;
  assert(S.league.contests.length && S.league.contests.every(c => c.locked === false));
  const strip = x => { const y = pre71(x); unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; for (const c of y.league.contests) delete c.locked; for (const C of Object.values(y.staff?.clubs ?? {})) for (const q of [C.hc, C.gm]) if (q) delete q.settled; if (y.staff) delete y.staff.passed; untier(y); return unrecord(y); };
  assert.deepEqual(strip(S), strip(old));
  assert.deepEqual(api.validateSave(S), []);
  assert(api.pendingItems(S).some(x => x.id === 'rights-open'));
  api.lockRights(S);
  assert(!api.pendingItems(S).some(x => x.id.startsWith('rights-')));
  api.playWeek(S);
});

test('v28 save upgrades to v29: an interim is still a search on the desk, locked TV offers stay locked', () => {
  const { api } = load();
  const old = JSON.parse(v28Save);
  const S = api.upgrade(old).save;
  assert.equal(S.staff.clubs['club-06'].hc.settled, false);
  const strip = x => { const y = pre71(x); unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; for (const C of Object.values(y.staff?.clubs ?? {})) for (const q of [C.hc, C.gm]) if (q) delete q.settled; if (y.staff) delete y.staff.passed; untier(y); return unrecord(y); };
  assert.deepEqual(strip(S), strip(old));
  assert.deepEqual(api.validateSave(S), []);
  assert(api.pendingItems(S).some(x => x.id === 'job-hc'));
  const open = S.league.contests.filter(c => c.status === 'open');
  assert(open.filter(c => !V41_MARKETS.includes(c.marketId)).every(c => c.locked), 'offers locked in stay locked');
  assert(open.filter(c => V41_MARKETS.includes(c.marketId)).every(c => !c.locked), 'the v41 markets are new on the desk');
  api.playWeek(S);
});

test('v29 save upgrades to v30: nothing passed on yet, the desk carries over', () => {
  const { api } = load();
  const old = JSON.parse(v29Save);
  const S = api.upgrade(old).save;
  assert.deepEqual(S.staff.passed, []);
  const strip = x => { const y = pre71(x); unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; if (y.staff) delete y.staff.passed; untier(y); return unrecord(y); };
  assert.deepEqual(strip(S), strip(old));
  assert.deepEqual(api.validateSave(S), []);
  api.playWeek(S);
});

test('v30 save upgrades to v31: built facilities are tier 1, new facilities are proposals, lunch costs what it costs', () => {
  const { api } = load();
  const old = JSON.parse(v30Save);
  const before = Object.fromEntries(old.finance.projects.map(p => [p.id, p.status]));
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  const P = id => S.finance.projects.find(p => p.id === id);
  for (const [id, status] of Object.entries(before)) assert.equal(P(id).status, status, id + ' keeps its status');
  assert.equal(P('facility').level, 1);
  assert.equal(P('rehab').level, 1);
  assert.equal(P('plane').level, 0, 'still under construction');
  assert.equal(P('devcenter').status, 'declined');
  assert.deepEqual([P('equipment').status, P('family').status], ['proposed', 'proposed']);
  assert.deepEqual(S.finance.cafeteria, { quality: 0, price: 'even' });
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = pre71(x); unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; delete y.finance; delete y.facilities; return unrecord(y); };
  assert.deepEqual(strip(S), strip(old), 'nothing outside the club finances changes');
  P('plane').weeksLeft = 1;
  api.playWeek(S);
  assert.equal(P('plane').level, 1, 'the plane opens as tier 1 of 1');
  assert.deepEqual(api.validateSave(S), []);
});

test('tiered facilities: each tier is built on the last, and the one in service keeps working meanwhile', () => {
  const { api, S } = owned(41);
  S.finance.ownerCash = 2000;
  const P = S.finance.projects.find(p => p.id === 'facility');
  assert.equal(api.projectCost(S, api.projectDef('facility')), 140);
  assert.equal(api.fundProject(S, 'facility', 'owner'), 'ok');
  assert.equal(api.fundProject(S, 'facility', 'owner'), 'unavailable', 'one tier at a time');
  P.weeksLeft = 1;
  api.playWeek(S);
  assert.equal(P.level, 1);
  assert(Math.abs(api.injuryFactor(S) - .8) < 1e-9);
  assert.equal(api.projectCost(S, api.projectDef('facility')), 90, 'tier 2 is next');
  assert.equal(api.fundProject(S, 'facility', 'owner'), 'ok');
  assert.equal(S.finance.capitalLog.at(-1).tier, 2);
  api.playWeek(S);
  assert.equal(P.status, 'building');
  assert(Math.abs(api.injuryFactor(S) - .8) < 1e-9, 'tier 1 still works during the build');
  assert(Math.abs(S.finance.ledger.at(-1).lines.projects + Math.round(3 / 20 * 100) / 100) < 1e-9, 'tier 1 running costs until tier 2 opens');
  P.weeksLeft = 1;
  api.playWeek(S);
  assert.equal(P.level, 2);
  assert(Math.abs(api.injuryFactor(S) - .73) < 1e-9);
  assert(S.events.some(e => e.type === 'projectDone' && e.project === 'facility' && e.tier === 2));
  api.playWeek(S);
  assert(Math.abs(S.finance.ledger.at(-1).lines.projects + Math.round(5 / 20 * 100) / 100) < 1e-9, 'tier 2 runs $5M a season');
  P.level = 3;
  assert.equal(api.canFund(S, 'facility'), false, 'nothing above the top tier');
  assert.equal(api.fundProject(S, 'plane', 'owner'), 'ok');
  assert.equal(api.canFund(S, 'plane'), false, 'the plane has no tiers');
  assert.deepEqual(api.validateSave(S), []);
});

test('training equipment dates: a tier lower after three seasons, two after five, until it is replaced', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06'; // the views render the live save
  S.finance.ownerCash = 500;
  const P = S.finance.projects.find(p => p.id === 'equipment');
  assert.equal(api.fundProject(S, 'equipment', 'owner', 'refresh'), 'unavailable', 'nothing to replace yet');
  api.fundProject(S, 'equipment', 'owner');
  while (P.status === 'building') api.playWeek(S);
  api.fundProject(S, 'equipment', 'owner');
  while (P.status === 'building') api.playWeek(S);
  assert.equal(P.level, 2);
  const season = api.cur(S).number;
  assert.equal(P.installed, season);
  const grow = api.devFactor(S, 'club-06');
  P.installed = season - 3;
  assert.equal(api.tierOf(S, 'equipment'), 1);
  assert(api.devFactor(S, 'club-06') < grow);
  P.installed = season - 5;
  assert.equal(api.tierOf(S, 'equipment'), 0);
  assert(api.facilitiesView().includes('It is dated and works like tier 0 now.'));
  const cost = api.projectCost(S, api.projectDef('equipment'), true);
  assert.equal(cost, Math.round(18 * .6 * 10) / 10, 'replacing costs 60% of the tier');
  assert.equal(api.fundProject(S, 'equipment', 'owner', 'refresh'), 'ok');
  while (P.status === 'building') api.playWeek(S);
  assert.equal(P.level, 2, 'a replacement keeps the tier');
  assert.equal(api.tierOf(S, 'equipment'), 2);
  assert(S.events.some(e => e.type === 'projectDone' && e.refresh));
  assert.deepEqual(api.validateSave(S), []);
});

test('the cafeteria: break even by default, which annoys players a little; better food makes up for charging', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06'; // the views render the live save
  const C = S.finance.cafeteria;
  assert.deepEqual(C, { quality: 0, price: 'even' });
  assert.equal(api.cafeteriaNet(C), 0);
  const p = S.rosters['club-06'][0];
  assert.equal(api.clubAppeal(S, p), -.01, 'a minor penalty');
  api.setCafeteria(S, 2);
  assert.equal(api.clubAppeal(S, p), 0, 'a chef-run kitchen makes up for paying');
  api.setCafeteria(S, undefined, 'gouge');
  assert(api.clubAppeal(S, p) < -.02);
  assert(api.cafeteriaNet(C) > 0, 'overcharging makes the club money');
  api.setCafeteria(S, 3, 'free');
  assert.equal(api.cafeteriaNet(C), -6);
  assert.equal(api.clubAppeal(S, p), .015);
  assert(Math.abs(api.injuryFactor(S) - .96) < 1e-9, 'a nutritionist keeps players healthier');
  api.setCafeteria(S, 9, 'whatever');
  assert.deepEqual(C, { quality: 3, price: 'free' }, 'bad settings are ignored');
  api.playWeek(S);
  assert(Math.abs(S.finance.ledger.at(-1).lines.cafeteria + Math.round(6 / 20 * 100) / 100) < 1e-9);
  const html = api.financesView();
  assert(html.includes('Player cafeteria') && html.includes('id="cafPrice"'));
  assert(api.facilitiesView().includes('Club appeal'));
});

test('club appeal: the family center pulls family men, and the club’s own players ask less to stay', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06'; // the views render the live save
  const roster = S.rosters['club-06'];
  const fam = roster.filter(p => api.hasFamily(p)).sort((a, b) => b.rating - a.rating)[0], single = roster.find(p => !api.hasFamily(p) && p.age >= 27);
  assert(fam && single);
  assert(roster.filter(p => p.age < 27).every(p => !api.hasFamily(p)), 'young players do not have families yet');
  api.setCafeteria(S, 0, 'free');
  const ask = api.extensionTerms(S, fam), capped = (api.clubAppeal(S, fam) - api.leagueAppeal(S, true)) * .3 >= .03;
  const S2 = S.finance.projects.find(p => p.id === 'family');
  S2.status = 'active'; S2.level = 3;
  assert.equal(api.clubAppeal(S, fam), .07);
  assert.equal(api.clubAppeal(S, single), .015);
  if (capped) assert.equal(api.extensionTerms(S, fam).salary, ask.salary, 'already at the 3% cap');
  else assert(api.extensionTerms(S, fam).salary < ask.salary, 'the family man asks less to stay');
  const t = { salary: 5, bonus: 0, years: 3, gYears: 0 }, market = { salary: 5, bonus: 0, years: 3, gYears: 0 };
  const plain = api.utility(S, fam, t, 'club-06', market), asFa = api.utility(S, fam, t, 'club-06', market, true);
  assert(Math.abs(asFa - plain - .07) < 1e-3, 'free agents weigh the appeal on top of the money');
  assert(Math.abs(api.utility(S, fam, t, 'club-01', market, true) - api.utility(S, fam, t, 'club-01', market) - api.clubAppeal(S, fam, 'club-01')) < 1e-3, 'other clubs’ appeal counts too');
  const html = api.facilitiesView();
  assert(html.includes('Family center') && html.includes('Players with young families'));
});

test('v31 save upgrades to v32: the other clubs have facilities, built ones start their wear clock, nothing is named', () => {
  const { api } = load();
  const old = JSON.parse(v31Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  const P = id => S.finance.projects.find(p => p.id === id), was = id => old.finance.projects.find(p => p.id === id);
  const season = api.cur(S).number;
  assert.equal(Object.keys(S.facilities).length, 32);
  assert.equal(P('facility').installed, season, 'a built facility starts its wear clock');
  assert.equal(P('family').installed, season);
  assert.equal(P('equipment').installed, was('equipment').installed, 'equipment keeps its own clock');
  assert.deepEqual(P('analytics'), { id: 'analytics', status: 'proposed', level: 0 });
  assert.deepEqual(S.finance.facilityNaming, { status: 'none' });
  assert.deepEqual(S.finance.cafeteria, old.finance.cafeteria);
  assert.equal(P('facility').status, 'building', 'tier 2 is still going up');
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = pre71(x); unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; delete y.facilities; for (const p of y.finance.projects) delete p.installed; y.finance.projects = y.finance.projects.filter(p => p.id !== 'analytics'); delete y.finance.facilityNaming; return unrecord(y); };
  assert.deepEqual(strip(S), strip(old), 'nothing else changes');
  assert.deepEqual(api.upgrade(JSON.parse(v31Save)).save.facilities, S.facilities, 'the league’s facilities come from the save, the same every time');
  api.playWeek(S);
  assert.deepEqual(api.validateSave(S), []);
});

test('buildings wear: a tier lower after eight seasons, two after twelve, and a renovation makes them new', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  S.finance.ownerCash = 1000;
  const P = S.finance.projects.find(p => p.id === 'rehab'), season = api.cur(S).number;
  Object.assign(P, { status: 'active', level: 2, installed: season });
  assert.equal(api.tierOf(S, 'rehab'), 2);
  assert(!api.facilitiesView().includes('Renovate at tier 2'), 'not offered while it is new');
  P.installed = season - 6;
  assert(api.facilitiesView().includes('Renovate at tier 2'), 'offered as it nears wear');
  P.installed = season - 8;
  assert.equal(api.tierOf(S, 'rehab'), 1);
  assert(api.facilitiesView().includes('It is worn and works like tier 1 now.'));
  P.installed = season - 12;
  assert.equal(api.tierOf(S, 'rehab'), 0);
  assert.equal(api.projectCost(S, api.projectDef('rehab'), true), Math.round(35 * .4 * 10) / 10, 'renovating costs 40% of the tier');
  assert.equal(api.fundProject(S, 'rehab', 'owner', 'refresh'), 'ok');
  assert.equal(P.weeksLeft, 6);
  P.weeksLeft = 1;
  api.playWeek(S);
  assert.equal(P.level, 2);
  assert.equal(api.tierOf(S, 'rehab'), 2);
  assert(S.events.some(e => e.type === 'projectDone' && e.refresh && api.describeEvent(e).includes('renovation')));
  assert.deepEqual(api.validateSave(S), []);
});

test('the analytics department adds scouting points', () => {
  const { api, S } = owned(45);
  const base = api.pointsPerWeek(S);
  const P = S.finance.projects.find(p => p.id === 'analytics');
  Object.assign(P, { status: 'active', level: 2 });
  assert.equal(api.pointsPerWeek(S), base + 2);
  P.level = 3;
  assert.equal(api.pointsPerWeek(S), base + 3);
});

test('the other clubs build every league year and never go backward; the owner’s club is left to the owner', () => {
  const { api, S } = owned(46);
  const start = JSON.parse(JSON.stringify(S.facilities));
  const sum = () => Object.entries(S.facilities).filter(([id]) => id !== 'club-06').reduce((a, [, X]) => a + X.facility + X.rehab + X.devcenter + X.equipment + X.family + X.analytics + X.food, 0);
  const before = sum(), season = api.cur(S).number;
  for (let n = 1; n <= 10; n++) { api.cur(S).number = season + n; api.investFacilities(S); }
  api.cur(S).number = season;
  for (const [id, X] of Object.entries(S.facilities)) for (const k of ['facility', 'rehab', 'devcenter', 'equipment', 'family', 'analytics', 'food']) assert(X[k] >= start[id][k], id + ' ' + k + ' never drops');
  assert.deepEqual(S.facilities['club-06'], start['club-06'], 'the owner’s club is not built for them');
  assert(sum() > before + 40, 'ten years of building adds up');
  assert(api.leagueAppeal(S, true) > api.leagueAppeal(S, false), 'family centers pull family men hardest');
  assert(S.league.news.some(n => /open their/.test(n.text)), 'big openings make the news');
  assert.deepEqual(api.validateSave(S), []);
});

test('buying a club: it comes with the facilities it already had, some seasons old', () => {
  const { api } = load();
  const S = api.newSave(47);
  const X = S.facilities['club-06'];
  assert.equal(api.claimClub(S, 'club-06', { name: 'Pat Morgan', fortune: 'tech' }), 'ok');
  for (const k of ['facility', 'rehab', 'devcenter', 'equipment', 'family', 'analytics']) {
    const p = S.finance.projects.find(x => x.id === k);
    assert.equal(p.level, X[k], k);
    assert.equal(p.status, X[k] ? 'active' : 'proposed', k);
  }
  assert.deepEqual(S.finance.cafeteria, { quality: 0, price: 'even' }, 'the cafeteria starts at break even whatever the last owner did');
  assert.deepEqual(api.validateSave(S), []);
  const A = api.appealStanding(S, true);
  assert(A.rank >= 1 && A.rank <= 32);
});

function financialSetup(){
  const {api:a,clickButton:click,elements}=loadWithArt({exportNames:['app','ui','save','newSave','claimClub','navigate','open:()=>menuOpen=false','financialQuote','pending:()=>pendingMoney','playWeek','ticketState','ticketForecast','previewTickets','financesView','validateSave','weekLines','homeGateNet','gate','homeOf','capRoom','restructureSavings','policyOfClub','officeOptions','officeEstimate','venueOf','financeUi','cur','projectParts','offersOf','startDraft','simToMyPick','fireStaff','staffIn','clubStake','propertyDeals','stadiumUi','focusSite','draftAvailable']});
  const S=a.save;Object.assign(S,a.newSave(11));a.claimClub(S,'club-06',{name:'Test',fortune:'family'});a.open();a.navigate('finances');
  const change=(id,value,dataset={})=>a.app.onchange({target:{id,dataset,value,getAttribute:()=>id}});
  return {S,a,click,change,html:()=>elements.get('#moneyReview').innerHTML};
}
test('financial boundary compares all ticket and parking edits against the weekly ledger',()=>{
  const {S,a,click,change,html}=financialSetup(),G=S.finance.gameDay;
  const before=JSON.stringify(S),v=G.seats.lower-5;
  change('',v,{gd:'seat:lower',fmt:'d'});assert.equal(a.pending(),null);assert.equal(JSON.stringify(S),before);
  const q=a.financialQuote(S,'seatPlan',a.ticketState(S).prices);assert(q.rows.some(r=>r[0].includes('Visitors')));
  click({},'ticketApply');assert.equal(G.seats.lower,v);
  const L=a.weekLines(S,{home:S.club}),total=['tickets','premium','parking','concessions','gameDay','visitorShare'].reduce((n,k)=>n+L[k],0);
  assert.equal(q.rows.at(-1)[2],'$'+Math.round(total*1e6).toLocaleString('en-US'));
  const old=G.parking.general;change('',old+1,{gd:'general:lot',fmt:'d'});click({},'moneyBack');assert.equal(G.parking.general,old);
  const price=G.menu.beer;change('',price+.25,{gd:'menu:beer',fmt:'c'});assert.equal(a.ui.confirm.item,'beer');assert.equal(G.menu.beer,price);click({},'confirmBack');
});
test('financial boundary ticket sliders preview multiple sections without committing or opening a dialog',()=>{
  const {a,S,click,change}=financialSetup(),G=S.finance.gameDay;
  a.financeUi.pane='tickets';
  const before=JSON.stringify(S),old={...G.seats},rev=S.revision??0;
  for(let i=1;i<=8;i++)a.previewTickets({dataset:{gd:'seat:lower'},value:old.lower+i});
  change('',old.upper-3,{gd:'seat:upper',fmt:'d'});
  assert.equal(a.pending(),null);assert.equal(JSON.stringify(S),before);
  const draft=a.ticketState(S).prices,q=a.ticketForecast(S,draft);
  assert.equal(q.count,2);assert.equal(draft.lower,old.lower+8);assert.equal(draft.upper,old.upper-3);
  assert(a.financesView().includes('Forecast breakdown'));assert(q.details.includes('Visitors'));
  click({},'ticketReset');assert.equal(a.ticketState(S),null);assert.equal(JSON.stringify(S),before);
  for(const k of ['lower','upper'])change('',draft[k],{gd:'seat:'+k,fmt:'d'});
  click({},'ticketApply');assert.deepEqual(G.seats,draft);assert.equal(S.revision,rev+1);
  assert.equal(a.ticketState(S),null);assert.deepEqual(a.validateSave(S),[]);
});
test('financial boundary ignores stale drafts and locked ticket edits',()=>{
  const {a,S,click,change}=financialSetup(),v=S.finance.gameDay.seats.lower;
  change('',v+1,{gd:'seat:lower',fmt:'d'});S.revision=(S.revision??0)+1;
  click({},'ticketApply');assert.equal(S.finance.gameDay.seats.lower,v);
  change('',v+3,{gd:'seat:lower',fmt:'d'});a.playWeek(S);
  click({},'ticketApply');assert.equal(S.finance.gameDay.seats.lower,v);assert.equal(a.ticketState(S),null);
});

test('financial boundary lets the owner compare kitchens and choose another option or cancel',()=>{
  const {S,a,click,change,html}=financialSetup(),before=JSON.stringify(S);
  click({cafq:'1'});click({moneychoice:'3'});assert(html().includes('nutritionist'));assert.equal(JSON.stringify(S),before);
  click({},'moneyBack');assert.equal(JSON.stringify(S),before);
  click({cafq:'1'});click({moneychoice:'2'});click({},'moneyApply');assert.equal(S.finance.cafeteria.quality,2);
  change('cafPrice','free');assert.equal(S.finance.cafeteria.price,'even');click({},'moneyApply');assert.equal(S.finance.cafeteria.price,'free');
  assert.deepEqual(a.validateSave(S),[]);
});
test('financial boundary does not spend, roll events or reveal a court outcome while browsing',()=>{
  const {S,a,click,change,html}=financialSetup();
  S.stadium.claims=[{id:'s1',status:'open',name:'Arena',ask:10}];
  const before=JSON.stringify(S);click({claim:'s1:contest'});assert(html().includes('Worst case'));click({},'moneyBack');
  change('venueStrategy','aggressive');assert(html().includes('Projected event net'));click({},'moneyBack');
  change('opsStaffing','premium');click({moneychoice:'economy'});click({},'moneyBack');
  assert.equal(JSON.stringify(S),before);
  click({losspolicy:'owner'});S.revision++;click({},'moneyApply');assert.equal(S.finance.lossPolicy,'borrow');
});
test('financial boundary verifies every management preset, authority and staffing alternative',()=>{
  const {a,S,click,change}=financialSetup();
  for(const [key,id] of Object.entries({policyOperator:'company',policyPreset:'premium',policyMaxYears:'10',opsMaintenance:'reactive',opsStaffing:'premium',venueStrategy:'balanced',cafQuality:'1',lossPolicy:'owner'})){
    change(key,id);assert(a.pending()?.quote.rows.length,key);click({},'moneyBack');
  }
  click({dir:'approvalOver',dirv:'5'});assert(a.pending());click({},'moneyApply');assert.equal(S.staff.directives.approvalOver,5);
  const d=S.staff.directives.tradeAuthority;click({dir:'tradeAuthority',dirv:'none'});click({},'moneyBack');assert.equal(S.staff.directives.tradeAuthority,d);
  change('opsStaffing','standard');click({moneychoice:'premium'});click({},'moneyApply');assert.equal(S.stadium.ops.staffing,'premium');
});
test('financial boundary compares cap changes and retains player terms on cancel',()=>{
  const {S,a,click,html}=financialSetup(),p=S.rosters[S.club].find(p=>a.restructureSavings(S,p));
  const before=JSON.stringify(S);click({restructure:p.id});assert(html().includes('Cap room'));click({},'moneyBack');assert.equal(JSON.stringify(S),before);
  const room=a.capRoom(S,S.club),r=a.restructureSavings(S,p);click({restructure:p.id});click({},'moneyApply');
  assert(Math.abs(a.capRoom(S,S.club)-room-r.savings)<.011);
  const ps=S.practice[S.club][0];if(ps){click({psrelease:ps.id});assert(a.pending());click({},'moneyBack');}
  assert.deepEqual(a.validateSave(S),[]);
});
test('financial boundary hiring preview matches the signed contract',()=>{
  const {S,a,click,html}=financialSetup();a.fireStaff(S,'hc');
  const p=S.staff.market.hc[0];click({hire:'hc:'+p.id});assert(html().includes('Buyout'));assert(a.staffIn(S,'hc').interim);
  click({},'moneyApply');assert.equal(a.staffIn(S,'hc').id,p.id);
});
test('financial boundary draft review gives the slot terms before making a pick',()=>{
  const {S,a,click,html}=financialSetup();a.startDraft(S);a.simToMyPick(S);
  const i=S.draft.pick,p=a.draftAvailable(S.draft)[0];click({draft:p.id});assert(html().includes('Bonuses'));assert.equal(S.draft.pick,i);click({},'moneyBack');assert.equal(S.draft.pick,i);
});
test('financial boundary reviews city approaches and study orders without a premature commitment',()=>{
  const {a,S,click,html}=financialSetup();const site=a.focusSite(S,'away');
  const old=S.stadium.studies.length;click({study:site.id});assert(html().includes('Report in 2 weeks'));assert.equal(S.stadium.studies.length,old);click({},'moneyApply');assert.equal(S.stadium.studies.length,old+1);
  a.stadiumUi.city.approach='threat';click({},'askCity');assert(html().includes('Local sentiment'));click({},'moneyBack');assert.equal(S.stadium.homeMood,60);
});
test('financial boundary shows the correct side of an incoming trade proposal',()=>{
  const {a,S,click}=financialSetup(),seller=S.club,buyer=Object.keys(S.rosters).find(id=>id!==seller),target=S.rosters[seller][0],other=S.rosters[buyer][0];
  S.staff.proposals.push({id:812,kind:'offer',trade:{seller,buyer,targetId:target.id,outId:other.id,picks:[]}});
  const before=JSON.stringify(S);
  click({approve:'812'});const q=a.pending().quote;
  assert.deepEqual(q.rows[0],['Players',target.name,other.name]);click({},'moneyBack');assert.equal(JSON.stringify(S),before);
});
test('financial boundary uses current sponsor instructions and does not secretly sign a contract',()=>{
  const {a,S,click,html}=financialSetup();
  for(const kind of ['Naming','Patch']){
    a.financeUi[kind==='Naming'?'mandate':'patchMandate']={authority:'sign',minAnnual:6,maxYears:5,exclude:['crypto']};
    const before=JSON.stringify(S);click({},'delegate'+kind);assert(html().includes('without further review'));click({},'moneyBack');assert.equal(JSON.stringify(S),before);
  }
});
test('financial boundary checks draft changes against unchanged site and venue accounts',()=>{
  const {a,S,click,html}=financialSetup();a.focusSite(S,'away');
  const before=JSON.stringify(S);click({},'buyLand');assert(html().includes('Owner cash'));click({},'moneyBack');
  const org=Object.keys(S.world.orgs)[0];click({tenantOffer:org});assert(html().includes('Annual rent'));click({},'moneyBack');
  assert.equal(JSON.stringify(S),before);
});
test('financial boundary displays upkeep and financing in the funding window',()=>{
  const {a,S,click}=financialSetup();click({fundopen:'plane'});const view=a.projectParts(S).fundDialog();
  assert(view.includes('After opening'));assert(view.includes('interest if fully borrowed'));assert(!view.includes('NaN'));
});

function decisionSetup(){
  const {api,clickButton}=loadWithArt({exportNames:['ui','start:()=>menuOpen=false','save','newSave','claimClub','confirmHtml','gate','afterHomeGame','validateSave','foodQuote','brandImpact','draw','navigate','focusSite','offersOf','stadiumUi','financeUi','projectPages','openTalks','dealOf','cityMood','facilitiesView','startPatch','processPatch','competingBids','ownerStanding','standingEffects','cityWillingness','ownerView','ownershipDesk','sponsorFactor','ticketForecast','cur','handOver','record']});
  const S=api.save;
  Object.assign(S,api.newSave(11));api.claimClub(S,'club-23',{name:'Test',fortune:'family'});api.start();api.draw();
  return {api,S,click:clickButton,html:()=>api.confirmHtml(S,api.ui.confirm)};
}
test('earned reputation starts neutral in existing saves and pricing previews are read only',()=>{
  const {api:a,S}=decisionSetup(),before=JSON.stringify(S);
  assert.deepEqual(a.ownerStanding(S),{fans:50,city:50,league:50});
  const seats=Object.fromEntries(Object.entries(S.finance.gameDay.seats).map(([k,v])=>[k,Math.round(v*1.5)]));
  const preview=a.ticketForecast(S,seats);
  assert(preview.details.includes('Fan trust 50 → 49'));assert.equal(JSON.stringify(S),before);
  assert(a.ownerView(S).includes('Ownership record'));assert(a.ownershipDesk().includes('Owner reputation'));
  assert.equal(S.owner.standingLog,undefined);
});
test('earned reputation repeated home complaints compound, a cheaper game can repair trust',()=>{
  const {api:a,S}=decisionSetup(),G=S.finance.gameDay,base={...G.seats};
  for(const k in base)G.seats[k]=Math.round(base[k]*1.5);
  const home=()=>a.afterHomeGame(S,a.gate(S,S.club));
  home();home();assert.equal(a.ownerStanding(S).fans,49);
  a.cur(S).tick++;home();a.cur(S).tick++;home();
  assert.equal(a.ownerStanding(S).fans,46);
  for(const k in base)G.seats[k]=Math.round(base[k]*.75);
  a.cur(S).tick++;home();assert.equal(a.ownerStanding(S).fans,47);
});
test('earned reputation sponsor preview equals signing, future bid influence fades',()=>{
  const {api:a,S,click,html}=decisionSetup();
  const o={company:'CoinHarbor Exchange',category:'crypto',annual:22,years:12};
  S.finance.naming={status:'awaiting',offer:o,expiresWeek:5};
  const factor=a.sponsorFactor(S);click({reviewdeal:'naming'});
  assert(html().includes('Fan trust 50 → 40'));assert.equal(a.ownerStanding(S).fans,50);
  click({},'confirmGo');assert.deepEqual(a.ownerStanding(S),{fans:40,city:50,league:46});
  assert(Math.abs(a.sponsorFactor(S)-factor*.98)<.00001);
  const saved=JSON.parse(JSON.stringify(S));assert.deepEqual(a.ownerStanding(saved),a.ownerStanding(S));
  const year=a.cur(S).number;a.cur(S).number=year+2;assert.equal(a.ownerStanding(S).fans,45);
  a.cur(S).number=year+4;assert.equal(a.ownerStanding(S).fans,50);
});
test('earned reputation breaking a signed agreement costs city and league confidence',()=>{
  const {api:a,S,click}=decisionSetup(),site=a.focusSite(S,'away');
  const city=()=>a.cityWillingness(S,'partner',()=>.5);
  const old=city();assert.equal(a.openTalks(S,site.id),'ok');
  click({dealsign:site.id});click({briefdeal:'sign'});
  click({brief:'city',location:site.id});click({briefdeal:'walk'});
  assert.equal(a.ownerStanding(S).city,44);assert(a.standingEffects(S).vote<0);assert(city()<old);
  assert.deepEqual(a.validateSave(S),[]);
});
test('earned reputation belongs to the owner and invalid history is rejected',()=>{
  const {api:a,S}=decisionSetup();a.record(S,'stadiumHonored',{now:'Memorial Stadium'});
  assert.equal(a.ownerStanding(S).fans,53);
  const saved=JSON.parse(JSON.stringify(S));saved.owner.standingLog[0].fans=999;
  assert(a.validateSave(saved).includes('Invalid ownership record.'));
  S.owner.succession={status:'planned',heir:'Robin Morgan'};a.handOver(S);
  assert.equal(S.owner.name,'Robin Morgan');assert.equal(a.ownerStanding(S).fans,50);
});

test('decision review compares suppliers without mutating the menu and remembers the last home game',()=>{
  const {api,S,click,html}=decisionSetup(),G=S.finance.gameDay;
  const before=JSON.stringify([S.finance,S.rng]);
  click({gdsupplier:'local'});click({foodstep:'-1'});
  for(const label of ['Budget','Standard','Local premium','Gross margin','Fan mood','$6.75'])assert(html().includes(label),label);
  click({},'confirmBack');assert.equal(JSON.stringify([S.finance,S.rng]),before);
  click({gdsupplier:'local'});click({},'confirmGo');api.afterHomeGame(S,api.gate(S,S.club));
  assert.equal(G.last.food.supplier,'local');
  const q=api.foodQuote(S,'budget',G.menu,'hotdog');
  assert(q.mood<api.foodQuote(S,'standard',G.menu,'hotdog').mood);
  click({gdsupplier:'budget'});assert(html().includes('Last home game'));click({},'confirmGo');
  assert.equal(G.supplier,'budget');assert.deepEqual(api.validateSave(S),[]);
});
test('decision review shows the combined historic name and sponsor cost before signing',()=>{
  const {api,S,click,html}=decisionSetup(),offer={company:'CoinHarbor Exchange',category:'crypto',annual:22,years:12};
  S.finance.naming={status:'awaiting',offer,expiresWeek:5};
  const before=S.stadium.homeMood;
  click({reviewdeal:'naming'});
  for(const label of ['Fox River Stadium','historic name','controversial sponsor','landmark','$264.0M'])assert(html().includes(label),label);
  click({},'confirmBack');assert.equal(S.stadium.homeMood,before);assert.equal(S.finance.naming.status,'awaiting');
  click({reviewdeal:'naming'});click({},'confirmGo');
  assert.equal(S.stadium.homeMood,before-10);assert.equal(S.finance.naming.deal.moodChange,-10);
});

test('decision review changes only the roof draft until saved',()=>{
  const {api,S,click,html}=decisionSetup();api.navigate('newstadium');
  const site=api.focusSite(S,'home'),before=JSON.stringify([S.finance,S.stadium.designs]);
  click({brief:'roof',location:site.id});assert(html().includes('Retractable roof'));
  click({briefroof:'retractable'});assert.equal(api.stadiumUi.designer.draft.roof,'retractable');
  assert.equal(JSON.stringify([S.finance,S.stadium.designs]),before);
});
test('decision review compares relocation sites without filing or revealing true costs',()=>{
  const {api,S,click,html}=decisionSetup();api.navigate('relocation');
  const first=api.focusSite(S,'away'),other=api.offersOf(S).find(o=>o.status==='open'&&o.id!==first.id);
  const before=JSON.stringify([S.finance,S.stadium.application,S.stadium.homeMood,S.rng]);
  click({brief:'markets',location:first.id});const view=html();assert(view.includes('Nonrefundable filing'));
  if(!first.infraKnown){const land=S.world.sites[first.siteId],old=land.infraTrue;land.infraTrue+=700;assert.equal(html(),view);land.infraTrue=old;}
  click({briefsite:other.id});click({briefpage:'terms'});
  assert.equal(api.stadiumUi.focus,other.id);assert.equal(api.projectPages.away,'terms');
  assert.equal(JSON.stringify([S.finance,S.stadium.application,S.stadium.homeMood,S.rng]),before);
});
test('decision review city sheet signs the offer, honors a walk and sends a separate counter',()=>{
  const {api,S,click,html}=decisionSetup(),site=api.focusSite(S,'away');
  assert.equal(api.openTalks(S,site.id),'ok');const D=api.dealOf(S,site.id);
  click({dealsign:site.id});assert(html().includes('Your draft'));assert.equal(D.status,'open');
  click({briefdeal:'sign'});assert.equal(D.status,'signed');assert.equal(site.publicOffer,D.sheet.amount);
  const C=api.cityMood(S,site.marketId),trust=C.trust;
  click({brief:'city',location:site.id});assert(html().includes('Tear up agreement'));click({briefdeal:'walk'});assert(C.trust<trust);
  const other=api.offersOf(S).find(o=>o.status==='open'&&o.marketId!==site.marketId);
  assert.equal(api.openTalks(S,other.id),'ok');click({brief:'city',location:other.id});click({briefdeal:'counter'});
  assert.equal(api.dealOf(S,other.id).status,'waiting');
});
test('decision review facility comparison opens funding without spending',()=>{
  const {api,S,click,html}=decisionSetup();api.navigate('facilities');
  const before=S.finance.clubCash;click({brief:'capital'});assert(html().includes('Expected benefit'));
  const id=html().match(/data-briefproject="([^"]+)"/)[1];click({briefproject:id});
  assert.equal(api.financeUi.fund.id,id);assert(api.facilitiesView().includes('id="fundPane"'));assert.equal(S.finance.clubCash,before);
});
test('decision review lets the owner choose a different live sponsor',()=>{
  const {api,S,click,html}=decisionSetup();
  assert.equal(api.startPatch(S,{authority:'report',maxYears:8,minAnnual:1,exclude:[]}),'ok');api.processPatch(S);
  const bids=api.competingBids(S,'patch'),other=bids.at(-1);assert(bids.length>1);
  click({reviewdeal:'patch'});assert(html().includes('Failure risk'));click({choosebid:other.company});
  click({},'confirmBack');assert.equal(S.finance.patch.offer.company,bids[0].company);
  click({reviewdeal:'patch'});click({choosebid:other.company});click({},'confirmGo');
  assert.equal(S.finance.patch.deal.company,other.company);assert.equal(S.finance.patch.deal.annual,other.annual);
  assert.deepEqual(api.validateSave(S),[]);
});

test('decision review city renovation can be deferred or accepted',()=>{
  const {S,click,html}=decisionSetup();
  S.stadium.city={...S.stadium.city,status:'offer',offer:{expiresWeek:3,amount:25,extraYears:5,share:.25}};
  click({brief:'renovation'});assert(html().includes('$25.0M'));click({},'confirmBack');
  assert.equal(S.stadium.city.status,'offer');click({brief:'renovation'});click({},'acceptCity');
  assert.equal(S.stadium.city.status,'agreed');
});

test('facility rights use the in-game review on both pages and sign only once', () => {
  for (const viaDesk of [true, false]) {
    const {api, clickButton} = loadWithArt({exportNames:['save','newSave','claimClub','advance','officeEntry','facilitiesView','facilityNamingOffer','ui','confirmHtml','navigate','validateSave','start:()=>menuOpen=false']});
    const S = api.save;
    Object.assign(S, api.newSave(11));
    api.claimClub(S,'club-06',{name:'Test',fortune:'family'});
    api.start();
    for(let i=0;i<3;i++)api.advance(S);
    const entry=api.officeEntry(S,'lead'),offer=api.facilityNamingOffer(S);
    assert.equal(entry.key,'center');
    api.navigate(viaDesk?'desk':'facilities');
    const review=()=>clickButton(viaDesk?{officeaction:'lead:0',case:entry.id}:{fname:'sign'});
    review();
    assert.equal(api.ui.confirm.kind,'facilityName');
    assert(api.confirmHtml(S,api.ui.confirm).includes('Sign agreement'));
    clickButton({},'confirmBack');
    assert.equal(S.finance.facilityNaming.status,'none');
    review();
    clickButton({},'confirmGo');
    clickButton({},'confirmGo');
    assert.equal(S.finance.facilityNaming.deal.newName,offer.newName);
    assert.equal(S.office.lead,null);
    assert.equal(S.office.log.filter(x=>x.title===offer.newName).length,1);
    assert.equal(S.events.filter(x=>x.type==='facilityNamed').length,1);
    api.advance(S);
    assert.equal(S.finance.ledger.at(-1).lines.facilityNaming,Math.round(offer.annual/20*100)/100);
    assert.deepEqual(api.validateSave(S),[]);
  }
});

test('naming the training facility: an offer once it is built, steady through the season, paid weekly', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  assert.equal(api.facilityNamingOffer(S), null, 'nothing to name yet');
  Object.assign(S.finance.projects.find(p => p.id === 'facility'), { status: 'active', level: 2, installed: api.cur(S).number });
  const o = api.facilityNamingOffer(S);
  assert(o && o.annual > 0 && o.years === 8 && o.newName.endsWith('Performance Center'));
  assert.deepEqual(api.facilityNamingOffer(S), o, 'the same offer however often you look');
  assert(api.facilitiesView().includes(api.esc(o.newName)), 'the offer is on the page (escaped: some sponsors have & or an apostrophe)');
  api.declineFacilityNaming(S);
  assert.equal(api.facilityNamingOffer(S), null, 'no second offer this season');
  assert.equal(api.signFacilityNaming(S), 'unavailable');
  S.finance.facilityNaming = { status: 'none' };
  assert.equal(api.signFacilityNaming(S), 'ok');
  assert.equal(S.finance.facilityNaming.deal.company, o.company);
  api.playWeek(S);
  assert(Math.abs(S.finance.ledger.at(-1).lines.facilityNaming - Math.round(o.annual / 20 * 100) / 100) < 1e-9);
  assert(api.facilitiesView().includes('<h3>' + api.esc(o.newName) + '</h3>'));
  assert.deepEqual(api.validateSave(S), []);
});

test('the Stadium page shows one section at a time, and the briefing’s links open the right one', () => {
  const { api } = ownedLive();
  const over = api.stadiumView('overview'), build = api.stadiumView('newstadium'), reno = api.stadiumView('renovate');
  assert(over.includes('data-stview="newstadium"') && over.includes('Briefing') && !over.includes('id="new-stadium"') && !over.includes('Stadium designs'));
  assert(build.includes('id="new-stadium"') && build.includes('Stadium designs') && !build.includes('Briefing'), 'building at home and the designer sit together');
  assert(reno.includes('id="renovate"') && reno.includes('Full renovation') && !reno.includes('Improvements'), 'no duplicate improvement cards');
  assert(api.stadiumView('nonsense').includes('aria-selected="true">Overview'), 'an unknown section falls back to the overview');
});

test('finances: one pane shows at a time; stadium Build opens a choice of who pays on the Stadium page', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  api.financeUi.pane = 'life';
  let html = api.financesView();
  assert(/id="fp-money" role="tabpanel" hidden/.test(html) && /id="fp-life" role="tabpanel">/.test(html), 'only Cafeteria is shown');
  api.financeUi.pane = 'projects';
  assert(/id="fp-money" role="tabpanel">/.test(api.financesView()), 'an old pane falls back to Money');
  html = api.facilitiesView();
  assert(html.includes('data-fundopen="facility"') && !html.includes('data-fundopen="upgrade"'), 'team facilities only');
  html = stadiumAll(api);
  assert(!html.includes('data-fundopen="upgrade"') && html.includes('id="reno-boards"'), 'boards are a part in Renovate, not a card of their own');
  assert(html.includes('data-fundopen="renovation"') && !html.includes('data-fund="renovation:club"'), 'the full renovation carries one Build button');
  assert(!html.includes('id="fundPane"'));
  S.finance.clubCash = 10;
  api.financeUi.fund = { id: 'renovation', mode: '' };
  html = stadiumAll(api);
  assert(html.includes('id="fundPane"') && html.includes('Who pays?'));
  assert(/data-fund="renovation:club" disabled/.test(html), 'the club cannot pay for it from $10M');
  assert(/data-fund="renovation:owner">/.test(html) && html.includes('data-decline="renovation"'));
  api.financeUi.fund = null; api.financeUi.pane = 'money';
});

test('a GM trade you pass on stays off the desk for the rest of the window', () => {
  const { api, S } = owned(31);
  let T = null;
  for (let i = 0; i < 8 && !T; i++) { api.advance(S); T = api.gmTradeIdea(S); }
  assert(T, 'the GM found a trade');
  const P = { id: S.staff.nextProposalId };
  S.staff.proposals.push({ id: S.staff.nextProposalId++, kind: 'trade', trade: T, playerId: T.targetId, week: api.now(S) });
  api.declineProposal(S, P.id);
  const again = api.gmTradeIdea(S);
  assert(!again || again.targetId !== T.targetId, 'he does not pitch the same player again');
  for (let i = 0; i < 4 && api.now(S) < 10; i++) {
    api.advance(S);
    assert(!S.staff.proposals.some(x => x.trade?.targetId === T.targetId), 'not back the next week');
  }
});

test('a GM trade left to expire also counts as a pass', () => {
  const { api, S } = owned(31);
  let T = null;
  for (let i = 0; i < 8 && !T; i++) { api.advance(S); T = api.gmTradeIdea(S); }
  S.staff.proposals.push({ id: S.staff.nextProposalId++, kind: 'trade', trade: T, playerId: T.targetId, pos: 'X', name: 'Y', week: api.now(S) });
  api.advance(S); api.advance(S);
  assert(!S.staff.proposals.some(x => x.trade?.targetId === T.targetId));
  const again = api.gmTradeIdea(S);
  assert(!again || again.targetId !== T.targetId);
});

test('staying with an interim takes the open job off the desk until you hire', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  assert.equal(api.fireStaff(S, 'hc'), 'ok');
  const job = api.pendingItems(S).find(x => x.id === 'job-hc');
  assert.deepEqual(job.actions[1], ['Stay with the interim', 'settle', 'hc']);
  api.settleInterim(S, 'hc');
  assert(!api.pendingItems(S).some(x => x.id === 'job-hc'));
  const w = api.waitingItems(S).find(x => x.id === 'job-hc');
  assert(w && w.when === 'Until you hire' && w.title.startsWith('Interim head coach'));
  assert(api.staffView().includes('data-unsettle="hc"'));
  api.advance(S);
  assert(!api.pendingItems(S).some(x => x.id === 'job-hc'), 'stays off the desk week to week');
  api.settleInterim(S, 'hc', false);
  assert(api.pendingItems(S).some(x => x.id === 'job-hc'));
  api.settleInterim(S, 'hc');
  assert.equal(api.hire(S, 'hc', S.staff.market.hc[0].id), 'ok');
  assert(!api.waitingItems(S).some(x => x.id === 'job-hc') && !api.pendingItems(S).some(x => x.id === 'job-hc'));
});

test('construction can slip a season, once, and a borrowed lease runs longer with it', () => {
  const { api, S } = ready();
  api.fileRelocation(S, siteIn(S, 'toronto').id);
  assert(runVote(api, S).passed);
  moveNow(api, S);
  const B = api.buildOf(S), opens = B.opens;
  for (let i = 0; i < 200 && !B.delayed; i++) { S.rng.state = i * 7919 + 1; api.delayBuilds(S, api.rngFor(S.rng)); }
  assert(B.delayed && B.opens === opens + 1);
  assert.equal(venue(S, 'club-06').yearsLeft, B.opens - api.cur(S).number);
  assert(S.events.some(e => e.type === 'buildDelayed'));
  for (let i = 0; i < 50; i++) api.delayBuilds(S, api.rngFor(S.rng));
  assert.equal(B.opens, opens + 1, 'only once');
  assert(api.waitingItems(S).find(x => x.id === 'build').detail.includes('a season late'));
});

test('realignment: a club that moves next to a new division swaps places with one of its clubs, and the schedule still works', () => {
  const { api, S } = ready('club-01'); // Buffalo
  const site = siteIn(S, 'columbus');
  const dest = S.world.markets.find(m => m.id === 'columbus');
  const plan = api.realignmentPlan(S, dest);
  assert(plan && plan.newMean < plan.ownMean * .85);
  api.fileRelocation(S, site.id);
  for (const t of api.clubs) S.league.meeting.lobby[t.id] = 3;
  assert(runVote(api, S).passed);
  assert.equal(api.relocationLean(S, plan.swap) > 0, true);
  const old = api.clubs.find(c => c.id === 'club-01'), from = { conference: old.conference, division: old.division };
  moveNow(api, S);
  const me = api.clubs.find(c => c.id === 'club-01'), other = api.clubs.find(c => c.id === plan.swap);
  assert.deepEqual([me.conference, me.division], [plan.to.conference, plan.to.division]);
  assert.deepEqual([other.conference, other.division], [from.conference, from.division]);
  assert(api.groups.length === 8 && api.groups.every(g => g.length === 4));
  const division = {};
  for (const week of api.cur(S).weeks) for (const g of week) {
    const [h, a] = [g.home, g.away].map(id => api.clubs.find(t => t.id === id));
    if (h.conference === a.conference && h.division === a.division) division[g.home + '>' + g.away] = true;
  }
  assert.equal(Object.keys(division).length, 8 * 12);
  assert(S.league.owners[plan.swap].memory.some(m => /out of their division/.test(m.text)));
  assert.deepEqual(api.validateSave(S), []);
});

test('a moved club is replayed from the save: reload, JSON round trip, and a new league starts from the original map', () => {
  const { api, S } = ready();
  api.fileRelocation(S, siteIn(S, 'toronto').id, { nickname: 'Navigators' });
  runVote(api, S); moveNow(api, S);
  const again = load().api, T = again.upgrade(JSON.parse(JSON.stringify(S))).save;
  again.applyIdentity(T);
  assert.deepEqual(again.clubs, api.clubs);
  assert.deepEqual(again.OPEN_MARKETS, api.OPEN_MARKETS);
  assert.deepEqual(again.groups.map(g => g.map(t => t.id)), api.groups.map(g => g.map(t => t.id)));
  const fresh = again.newSave(3);
  assert.deepEqual(fresh.relocations, []);
  assert(again.clubs.some(c => c.market === 'Cincinnati' && c.nickname === 'Centurions'));
  assert(again.OPEN_MARKETS.some(m => m.id === 'toronto') && !again.OPEN_MARKETS.some(m => m.id === 'cincinnati'));
  assert.deepEqual(again.validateSave(fresh), []);
});

test('relocation pages render in every state, and names are escaped', () => {
  const { api, S } = readyLive();
  api.siteById(S, offers(S).find(x => x.marketId === 'toronto').siteId).name = '<img src=x onerror=1>';
  let html = api.relocationView();
  assert(html.includes('Relocation') && html.includes('File the application') && html.includes('Public money'));
  assert(!html.includes('<img src=x'));
  api.fileRelocation(S, siteIn(S, 'toronto').id);
  html = api.relocationView();
  assert(html.includes('Withdraw the application') && html.includes('set aside'));
  assert(!html.includes('Compare sites') && !html.includes('Authorize visit') && !html.includes('Open talks'), 'no scouting once the club is going');
  assert(stadiumAll(api).includes('We have applied to move'));
  assert(!html.includes('<img src=x'));
  const league = api.leagueView();
  assert(league.includes('You have asked the owners') && league.includes('Promise support') && !league.includes('Your vote'));
  runVote(api, S);
  assert(api.relocationView().includes('approved the move') && api.relocationView().includes('data-bridge="temp"'));
  assert(!api.relocationView().includes('Compare sites'));
  const home = stadiumAll(api);
  assert(home.includes('We are leaving') && !home.includes('Compare sites') && !home.includes('Improvements') && !home.includes('of your search'));
  assert.equal(api.authorizeVisit(S, offers(S).find(x => x.status === 'open').id, plan()), 'moving');
  assert(api.waitingItems(S).find(x => x.id === 'build').route === 'relocation');
  assert(api.leagueView().includes('Result'));
  finishBuild(api, S);
  html = api.relocationView();
  assert(html.includes('Moves so far') && html.includes('Toronto'));
  assert(api.leagueView().includes('Cincinnati') && api.ownershipDesk().length > 0);
  assert(api.mapPoints(S).some(p => p.id === 'toronto' && !p.open) && api.mapPoints(S).some(p => p.id === 'cincinnati' && p.open));
});

test('relocation never lights up the desk: the work shows under In progress, and each outcome lands as a result', () => {
  const { api, S } = readyLive();
  const stadiumItems = () => api.pendingItems(S).filter(x => x.route === 'stadium' || x.id === 'vote');
  const site = siteIn(S, 'toronto');
  assert.equal(api.commissionStudy(S, site.id), 'ok');
  assert.deepEqual(stadiumItems(), [], 'a study is not a decision');
  assert(api.waitingItems(S).some(x => x.id === 'study-' + site.id && /^Report/.test(x.when)));
  api.advance(S); api.advance(S); api.advance(S);
  assert(S.stadium.knowledge.some(f => f.siteId === site.id));
  assert.deepEqual(stadiumItems(), [], 'a site you looked into does not sit in the inbox until it expires');
  // Filing goes through a confirmation that spells out what is final.
  api.stadiumUi().reloc.site = site.id;
  const terms = api.relocationTerms(S, site.id, api.stadiumUi().reloc);
  assert.equal(typeof terms, 'object');
  const dialog = api.confirmHtml(S, { kind: 'relocate' });
  assert(dialog.includes('Toronto') && dialog.includes('It is final') && dialog.includes('File the application'));
  assert.equal(S.stadium.application, null, 'the confirmation changes nothing');
  assert.equal(api.fileRelocation(S, site.id), 'ok');
  assert.deepEqual(stadiumItems(), [], 'your own application is not waiting on you');
  assert(!api.dueBy(S, api.now(S) + 10).some(x => x.route === 'owners'), 'Advance does not warn about your own vote');
  const filed = api.waitingItems(S).find(x => x.id === 'relocation');
  assert(filed && filed.title.includes('Toronto') && filed.detail.includes('the vote happens either way'));
  assert(api.ownershipDesk().includes('In progress'));
  assert(!api.ownershipDesk().includes('offer expires after'), 'no site deadline once the move is filed');
  const V = runVote(api, S);
  assert(V.passed);
  const vote = api.justDecided(S).find(e => e.type === 'relocationVote');
  assert(vote, 'the vote lands as a result');
  assert(api.ownershipDesk().includes('Approved') && api.ownershipDesk().includes('the move is final'));
  const moving = api.waitingItems(S).find(x => x.id === 'build');
  assert(moving.title.endsWith('under construction') && moving.detail.includes('Approved and final'));
  assert(api.pendingItems(S).some(x => x.id === 'bridge'), 'where to play meanwhile is the one decision left');
  api.advance(S);
  assert(!api.justDecided(S).some(e => e.type === 'relocationVote'), 'the result leaves the desk after the next advance');
  finishBuild(api, S);
  const moved = api.justDecided(S).find(e => e.type === 'relocated');
  assert(moved, 'the move itself lands on the first desk of the new season');
  assert(api.ownershipDesk().includes('You are the Toronto'));
  assert(!api.waitingItems(S).some(x => x.id === 'relocation' || x.id === 'build'));
});

test('a relocation that cannot be filed says why instead of asking to confirm', () => {
  const { api, S } = readyLive();
  S.finance.ownerCash = 0; S.finance.debt = 10000;
  api.stadiumUi().reloc.site = siteIn(S, 'toronto').id;
  assert.equal(api.relocationTerms(S, siteIn(S, 'toronto').id), 'short');
  assert(api.confirmHtml(S, { kind: 'relocate' }).includes('Cannot file'));
});

// ---- AI relocation -----------------------------------------------------------
const aiYear = (api, seed, season = 10) => { const S = api.newSave(seed); S.club = 'club-06'; api.cur(S).number = season; return S; };
// An AI club asks to move: the league calls a meeting. Returns the meeting, or nothing.
const propose = (api, S, tries = 80) => {
  for (let i = 0; i < tries && S.league.meeting?.kind !== 'move'; i++) { S.rng.state = (i * 7919 + 13) >>> 0; api.aiRelocations(S, api.rngFor(S.rng)); }
  return S.league.meeting?.kind === 'move' ? S.league.meeting : null;
};
const tryMove = (api, S, vote = 'yes') => {
  const V = propose(api, S);
  if (!V) return null;
  if (vote) api.setPlayerVote(S, vote);
  api.resolveVote(S);
  return S.builds[0];
};

test('AI clubs relocate rarely, and only for a market twice the size with the lease nearly up, or nearly free public money', () => {
  const { api } = load();
  let moves = 0, years = 0;
  for (let seed = 1; seed <= 150; seed++) {
    const S = aiYear(api, seed); years++;
    const cands = api.aiMoveCandidates(S);
    api.aiRelocations(S, api.rngFor(S.rng));
    const V = S.league.meeting;
    if (V?.kind !== 'move') continue;
    moves++;
    const m = { ...V.proposal, club: V.sponsor }, site = offers(S).find(x => x.id === m.siteId), c = cands.find(x => x.club === m.club && x.site.id === m.siteId);
    assert(c, 'the move was one of the qualifying cases');
    assert(m.club !== 'club-06');
    assert.equal(S.builds.length, 0, 'nothing is decided until the owners meet');
    assert(m.reason === 'free' ? site.publicOffer - site.infraTrue >= 0.85 * (650 + (site.maxSeats - 60000) / 1000 * 12) : c.ratio >= 2);
  }
  assert(moves >= 1 && moves <= 25, 'about one eligible year in ten, got ' + moves + ' of ' + years);
});

test('no AI moves early, none within six seasons of another move, and none while the owner has an application in', () => {
  const { api } = load();
  const never = S => { for (let i = 0; i < 60; i++) { S.rng.state = i * 104729; api.aiRelocations(S, api.rngFor(S.rng)); } return S.league.meeting?.kind === 'move' ? 1 : 0; };
  assert.equal(never(aiYear(api, 4, 5)), 0, 'season 5 is too early');
  const gap = aiYear(api, 4, 10);
  gap.relocations.push({ season: 8, club: 'club-02', from: {}, to: { market: 'X', marketId: 'x', nickname: 'Y', abbr: 'XX', conference: 'AGC', division: 'East' }, destination: { id: 'nowhere' } });
  assert.equal(never(gap), 0, 'a move two seasons ago blocks another');
  const building = aiYear(api, 4, 10);
  building.builds.push({ club: 'club-02' });
  assert.equal(never(building), 0, 'a stadium still going up somewhere blocks another');
  const meeting = aiYear(api, 4, 10);
  meeting.league.meeting = { status: 'scheduled' };
  assert.equal(never(meeting), 0, 'one meeting at a time');
  const busy = aiYear(api, 4, 10);
  busy.stadium.application = { status: 'pending' };
  assert.equal(never(busy), 0, 'the owner’s own application comes first');
});

test('an AI club that moves builds first: the new city closes at once, the club moves when it chooses, and the vote shows in the inbox', () => {
  const { api } = load();
  const S = aiYear(api, 21);
  for (const l of venueEntries(S).map(([, L]) => L)) l.yearsLeft = 10; // no upgrade cases, only the free stadium
  const target = offers(S).find(x => x.marketId === 'toronto' && x.kind === 'edge');
  target.publicOffer = 3000; // outrageous free public money
  for (const o of Object.values(S.league.owners)) { o.tradition = -.5; o.sponsorAffinity = .3; }
  const m = tryMove(api, S);
  assert(m, 'the move was approved'); assert.equal(m.reason, 'free');
  assert(m.ai && m.opens === api.cur(S).number + 1 + api.BUILD_SEASONS + api.designOf(m.design).seasons && ['stay', 'temp'].includes(m.bridge)); // a covered roof takes a season more
  const t = () => api.clubs.find(c => c.id === m.club);
  assert.equal(t().market, m.from.market, 'nobody moves on the day of the vote');
  assert.equal(target.status, 'taken');
  assert(offers(S).some(x => x.marketId === 'toronto' && x.id !== target.id && x.status !== 'taken'), 'Toronto has room for a second club');
  assert(!api.aiMoveCandidates(S).some(c => c.club === m.club));
  const e = S.events.find(x => x.type === 'clubRelocated');
  const text = api.describeEvent(e, S);
  assert(/voted \d+–\d+ to let the/.test(text) && /public offer/.test(text) && /opens for season/.test(text) && /You voted yes/.test(text));
  assert(S.league.news.some(n => n.text.includes('will move to Toronto')));
  assert.deepEqual(api.validateSave(S), []);
  m.bridge = 'temp';
  api.processBuilds(S, api.rngFor(S.rng));
  assert.deepEqual([t().market, t().marketId], ['Toronto', 'toronto']);
  assert(venue(S, m.club).temporary);
  assert(!api.OPEN_MARKETS.some(x => x.id === 'toronto'));
  assert.equal(api.OPEN_MARKETS.some(x => x.id === m.from.marketId), m.vacates);
  assert.deepEqual(Object.keys(S.league.markets).sort(), api.OPEN_MARKETS.map(x => x.id).sort());
  assert.equal(api.clubs.find(c => c.id === 'club-06').market, 'Cincinnati', 'the owner’s club stays put');
  assert.equal(new Set(api.clubs.map(c => c.abbr)).size, 32);
  assert(api.groups.every(g => g.length === 4));
  api.cur(S).number = m.opens - 1;
  api.processBuilds(S, api.rngFor(S.rng));
  assert.equal(S.builds.length, 0);
  assert.deepEqual([venue(S, t().id).condition, venue(S, t().id).capacity], ['Modern', api.designSeats(target, m.design)]); // the owner's design, sized to the market
  assert.deepEqual(api.validateSave(S), []);
  // The owner's own tenure is counted from the owner's club, not the league's last move.
  assert.equal(api.relocationBlock(S), null, 'another club’s move does not reset the owner’s tenure');
  const again = load().api, T = again.upgrade(JSON.parse(JSON.stringify(S))).save;
  again.applyIdentity(T);
  assert.deepEqual(again.clubs, api.clubs);
});

test('AI clubs are turned down when the owners do not want it', () => {
  const { api } = load();
  const S = aiYear(api, 21);
  for (const l of venueEntries(S).map(([, L]) => L)) l.yearsLeft = 10;
  offers(S).find(x => x.marketId === 'salt-lake-city' && x.kind === 'edge').publicOffer = 3000;
  for (const o of Object.values(S.league.owners)) { o.tradition = .5; o.sponsorAffinity = -.3; }
  assert(propose(api, S), 'they ask');
  api.resolveVote(S);
  assert.equal(S.builds.length, 0);
  assert(S.league.news.some(n => /turn down/.test(n.text)));
  assert(S.events.some(e => e.type === 'moveRejected'));
});

test('an AI club’s move is the owner’s vote: a decision on the desk with what it means for us, then a meeting the owner can lobby', () => {
  const { api } = load();
  const S = aiYear(api, 21);
  for (const l of venueEntries(S).map(([, L]) => L)) l.yearsLeft = 10;
  offers(S).find(x => x.marketId === 'columbus' && x.kind === 'edge').publicOffer = 3000; // Columbus: next door to Cincinnati
  const V = propose(api, S);
  assert(V && V.proposal.destination.id === 'columbus' && V.playerVote === null);
  const item = api.pendingItems(S).find(x => x.id === 'vote');
  assert(item, 'the vote is a decision on the desk');
  assert(/should the .* move to Columbus/.test(item.title) && /in our backyard/.test(item.detail));
  assert.deepEqual(item.actions.map(a => a[1]), ['movevote', 'movevote']);
  assert(/Your staff votes no/.test(item.fate), 'unanswered, the plain rule votes no to a neighbour');
  assert(api.dueBy(S, V.week).some(x => x.id === 'vote'), 'Advance warns before the staff votes for you');
  const asked = S.events.find(e => e.type === 'moveProposed');
  assert(asked && asked.week === api.cur(S).tick && asked.voteWeek === V.week, 'stamped when it happened');
  // Calls wait for the owner's own vote.
  const other = api.clubs.find(c => c.id !== 'club-06' && c.id !== V.sponsor).id;
  assert.equal(api.callOwner(S, other, false), 'noVote');
  api.setPlayerVote(S, 'no');
  assert(!api.pendingItems(S).some(x => x.id === 'vote'), 'once cast, it is no longer waiting on us');
  const works = api.waitingItems(S).find(x => x.id === 'vote');
  assert(works && /You vote no/.test(works.detail));
  const before = api.ownerLean(S, other);
  assert.equal(api.callOwner(S, other, false), 'ok');
  assert(api.ownerLean(S, other) < before, 'a call pulls them toward our no');
  for (const k of Object.keys(api.save)) delete api.save[k];
  Object.assign(api.save, S); // the page renders the live save
  const page = api.leagueView();
  assert(page.includes('Effect on your club') && page.includes('in our backyard') && page.includes('data-call'));
  assert.deepEqual(api.validateSave(S), []);
  api.resolveVote(S);
  assert.equal(S.league.meeting.votes['club-06'], 'no');
  assert(api.justDecided(S).some(e => e.type === 'moveRejected' || e.type === 'clubRelocated'));
});

test('an unanswered move vote: the staff votes by the plain rule, and says so', () => {
  const { api } = load();
  const S = aiYear(api, 21);
  for (const l of venueEntries(S).map(([, L]) => L)) l.yearsLeft = 10;
  offers(S).find(x => x.marketId === 'toronto' && x.kind === 'edge').publicOffer = 3000;
  for (const o of Object.values(S.league.owners)) { o.tradition = -.5; o.sponsorAffinity = .3; }
  assert(tryMove(api, S, null));
  const e = S.events.find(x => x.type === 'clubRelocated');
  assert(e.auto && e.mine === 'yes');
  assert(/Our staff voted yes for us/.test(api.describeEvent(e, S)));
});

test('team colors: every club gets a shade that carries white text, and no club before one is owned', () => {
  const { api } = load();
  for (const t of api.clubs) {
    const c = api.inkable(t.primary);
    assert.match(c, /^#[0-9a-f]{6}$/);
    assert(api.contrast(c, '#ffffff') >= 4.5, t.id + ' ' + t.primary + ' -> ' + c);
  }
  assert(api.contrast(api.inkable('#ffe2a3'), '#ffffff') >= 4.5, 'a pale color is darkened until it passes');
  assert.equal(api.inkable('#193c56'), '#193c56', 'a dark color is left alone');
  const { S } = owned();
  assert.equal(api.setTeamColors(S)['--team'], api.inkable(api.clubs.find(t => t.id === 'club-06').primary));
  assert.equal(api.setTeamColors({ club: null })['--team'], '#1e5b37');
});

test('the desk wears the owner club colors until it is renamed', () => {
  const { api, S } = owned();
  const me = api.clubs.find(t => t.id === 'club-06');
  const v = api.setTeamColors(S);
  assert.match(v['--club'], /^#[0-9a-f]{6}$/);
  assert(api.contrast(v['--club'], '#ffffff') >= 4.5, 'white text reads on the club turf');
  assert.equal(v['--team2'], me.secondary);
  // Every club in the league gets a turf that carries white text.
  for (const t of api.clubs) {
    const w = api.setTeamColors({ ...S, club: t.id });
    assert(api.contrast(w['--club'], '#ffffff') >= 4.5, t.id + ' ' + w['--club']);
  }
  const nick = me.nickname;
  me.nickname = 'Steamboats';
  try {
    const g = api.setTeamColors(S);
    assert.equal(g['--club'], undefined);
    assert.equal(g['--team'], '#1e5b37');
  } finally { me.nickname = nick; }
  assert.match(api.setTeamColors(S)['--club'], /^#[0-9a-f]{6}$/, 'the official name back, the colors come back');
});

test('owner desk 06 initial review pauses, survives a save and only resolves once', () => {
  const { api } = load(), S = api.save;
  api.claimClub(S, 'club-06', {name:'Test',fortune:'family'});
  api.officeJump(S,-1);
  const x=api.officeEntry(S,'due');
  assert(x && api.pendingItems(S).some(i=>i.id===x.id));
  assert(api.ownershipDesk().includes('Weekly briefing'));
  const reloaded=JSON.parse(JSON.stringify(S));
  assert.equal(api.officeEntry(reloaded,'due').id,x.id);
  assert.equal(api.officeAnswer(S,'due',-1),'ok');
  assert.equal(api.officeAnswer(S,'due',-1),'stale');
  assert.equal(api.officeState(S).log[0].title,x.title);
  assert.deepEqual(api.validateSave(S),[]);
});

test('owner desk 06 sponsor mandates and lapsed reviews respect the owner', () => {
  const {api}=load(), S=api.save;
  api.claimClub(S,'club-06',{name:'Test',fortune:'family'});
  const x=api.officeOptions(S).find(o=>o.key==='patch');
  assert(x);
  api.officeWrite(S).due={key:x.key,title:x.title,pane:x.pane,season:api.cur(S).number,start:0,deadline:2};
  assert.equal(api.officeAnswer(S,'due',0),'ok');
  assert.equal(S.finance.patch.mandate.authority,'report');
  api.advance(S);
  api.advance(S);
  api.advance(S);
  assert(!api.officeEntry(S,'due'));
  assert(api.officeState(S).log.some(x=>x.detail.includes('closed')));
  assert.deepEqual(api.validateSave(S),[]);
});

test('owner desk 06 price previews leave the original ledger, prices and random sequence alone',()=>{
  const {api}=load(),S=api.save;
  api.claimClub(S,'club-06',{name:'Test',fortune:'family'});
  const x=api.officeOptions(S).find(o=>o.key==='menu');
  api.officeWrite(S).due={key:x.key,title:x.title,pane:x.pane,season:api.cur(S).number,start:0,deadline:2};
  const before=JSON.stringify([S.finance,S.rng]);
  assert(api.ownershipDesk().includes('Compare suppliers & prices'));
  assert.equal(JSON.stringify([S.finance,S.rng]),before);
  const old=S.finance.gameDay.menu.water;
  api.officeAnswer(S,'due',0);
  assert.equal(S.finance.gameDay.menu.water,old-1);
});

test('project workspace keeps separate sites for home and relocation estimates', () => {
  const { api } = load(), S = api.save, u = api.stadiumUi();
  assert.equal(api.claimClub(S, 'club-06', {name:'Test Owner',fortune:'tech'}), 'ok');
  u.homeFocus = api.homeOffersOf(S).filter(o=>o.status==='open').at(-1).id;
  u.focus = api.offersOf(S).filter(o=>o.status==='open').at(-1).id;
  for (const route of ['newstadium','relocation','newstadium']) {
    api.navigate(route);
    const home = route==='newstadium', id = home?u.homeFocus:u.focus;
    const html = home?api.stadiumView(route):api.relocationView();
    assert.equal(u.designer.at,'offer:'+id);
    assert.equal(u.talks.site,id);
    assert.equal((home?u.home:u.reloc).site,id);
    assert.equal((html.match(/class="projpage"[^>]* hidden/g)||[]).length,4);
  }
});

test('navigation: every page belongs to one section, routes round-trip through the address bar, old tab names still work', () => {
  const { api } = load();
  const pages = api.SECTIONS.flatMap(x => x.views.map(([id]) => id));
  assert.equal(new Set(pages).size, pages.length, 'no page in two sections');
  for (const id of pages) {
    assert(typeof api.VIEWS[id] === 'function', id + ' has a view');
    assert.equal(api.routeFromHash(api.hashOf(id)), id);
  }
  assert.equal(api.hashOf('desk'), '#desk');
  assert.equal(api.hashOf('depth'), '#football/depth');
  assert.equal(api.routeFromHash('#game'), 'game');
  assert.equal(api.routeFromHash('#business/depth'), null, 'a page under the wrong section is not a route');
  assert.equal(api.routeFromHash('#nowhere'), null);
  assert.equal(api.routeFromHash('#__proto__'), null);
  for (const [old, route] of [['Owner desk', 'desk'], ['League', 'markets'], ['Club directory', 'clubs'], ['Team schedule', 'club'], ['Rosters', 'club'], ['Game', 'game']]) assert.equal(api.routeOf(old), route);
  assert.equal(api.routeOf('constructor'), null);
  const nav = api.navHtml('contracts');
  assert.match(nav.top, /data-section="football" aria-current="page"/);
  assert.match(nav.sub, /data-tab="contracts" aria-current="page"/);
  assert.match(api.navHtml('owner').sub, /data-tab="owner" aria-current="page"/, 'the desk has two pages: the desk and You');
});

test('league office pages split the old League tab without losing anything', () => {
  const { api, S } = owned();
  api.save.club = S.club;
  const whole = api.marketsView() + api.ownersView() + api.newsView();
  assert.match(api.marketsView(), /Broadcast rights/);
  assert.match(api.ownersView(), /Owners and votes/);
  assert.match(api.ownersView(), /What they remember/, 'owners are listed even with no vote scheduled');
  assert.match(api.newsView(), /Headlines/);
  assert(whole.length > 0);
});

test('broadcast rights: a bidding desk with a stepper, and one card per open market', () => {
  const { api } = liveContest();
  const html = api.marketsView();
  assert(html.includes('data-bidstep="1"') && html.includes('data-bidyears="7"') && html.includes('Revise offer'));
  assert(html.includes('Your offer: $12M a year for 7 years'));
  assert.equal((html.match(/<article class="mcard/g) || []).length, api.OPEN_MARKETS.length);
  assert(html.includes('data-bidmarket="columbus"') && html.includes('marketMap'));
});

test('broadcast rights: the open markets list the ones you hold first, then A to Z', () => {
  const { api, S } = liveContest();
  S.league.markets.vancouver.holder = 'club-06'; S.league.markets.austin.holder = 'club-06';
  const names = [...api.marketsView().matchAll(/<article class="mcard[^"]*"><div class="mhead"><b>([^<]+)<\/b>/g)].map(m => m[1]);
  const held = Object.entries(S.league.markets).filter(([, M]) => M.holder === 'club-06').map(([id]) => api.OPEN_MARKETS.find(m => m.id === id).name);
  const byName = (a, b) => a.localeCompare(b);
  assert.equal(names.length, api.OPEN_MARKETS.length);
  assert.deepEqual(names.slice(0, held.length), [...held].sort(byName), 'yours first, A to Z');
  assert.deepEqual(names.slice(held.length), names.slice(held.length).sort(byName), 'then the rest, A to Z');
  assert(names.includes('Austin') && names.indexOf('Vancouver') < held.length);
});

test('news: a top story, signings rolled up by week, filters, and trades as cards', () => {
  const { api, S } = owned();
  api.save.club = S.club;
  const wk = api.now(S);
  S.league.news.push(...Array.from({ length: 5 }, (_, i) => ({ season: api.cur(S).number, week: wk, text: 'QB Test Player' + i + ' signs with Dallas Toros: 1 year, $' + (i + 1) + 'M' })));
  S.league.news.push({ season: api.cur(S).number, week: wk, text: 'Owners approve first-refusal rule 25–7' });
  for (const k of Object.keys(api.save)) delete api.save[k];
  Object.assign(api.save, S);
  let html = api.newsView();
  assert.match(html, /Headlines/);
  assert(html.includes('class="ntop k-league"') && html.includes('Owners approve first-refusal rule'), 'the top story skips routine signings');
  assert(html.includes('5 free agents signed.') && html.includes('Biggest: QB Test Player4'), 'signings roll up, biggest first');
  api.newsUi.filter = 'coach';
  html = api.newsView();
  assert(!html.includes('free agents signed'));
  api.newsUi.filter = 'all';
});

test('owners page shows 31 owner cards and the friends-in-the-room bar', () => {
  const { api, S } = owned();
  api.save.club = S.club;
  const html = api.ownersView();
  assert.equal((html.match(/class="ocard"/g) || []).length, 31);
  assert.match(html, /Friends in the room/);
  assert.match(html, /No vote is scheduled/);
  assert.doesNotMatch(html, /class="opips"/, 'no vote tracker without a vote');
});

test('Advance lists exactly the offers and proposals that lapse when the clock moves', () => {
  const { api, S } = owned(5);
  let checked = 0;
  for (let w = 0; w < 40 && api.cur(S).number === 1; w++) {
    const t = api.now(S), due = api.dueBy(S, t + 1);
    const listed = new Set(due.flatMap(x => x.consult ? [x.title, x.detail.split('. They cannot agree')[0]] : [x.title])); // a dispute names the trade in its detail
    const before = S.staff.proposals.filter(P => ['trade', 'offer', 'fa'].includes(P.kind));
    const quote = !!S.offer;
    if (quote) assert(due.some(x => /price on/.test(x.title)), 'an open quote is listed');
    api.advance(S);
    const after = new Set(S.staff.proposals.map(P => P.id));
    for (const P of before) {
      const title = P.kind === 'fa' ? 'Sign free agent ' + P.pos + ' ' + P.name : api.tradeSummary(S, P);
      assert.equal(!after.has(P.id), listed.has(title), (after.has(P.id) ? 'still open but listed: ' : 'lapsed but not listed: ') + title);
      checked++;
    }
    if (quote) assert.equal(S.offer, null);
  }
  assert(checked > 0, 'the season produced proposals to check');
});

test('Jump ahead offers the nearest milestone first, and the confirm names what comes due on the way', () => {
  const { api, S } = owned();
  const targets = api.jumpTargets(S);
  assert.deepEqual(targets.map(([t]) => t), [...targets.map(([t]) => t)].sort((a, b) => a - b));
  assert.match(targets[0][1], /trade deadline/);
  S.finance.naming = { status: 'awaiting', expiresWeek: 6, offer: { company: 'Ohio Valley Bank' } };
  assert(!api.dueBy(S, api.now(S) + 1).some(x => /Naming/.test(x.title)), 'not due on this advance');
  assert(api.dueBy(S, 10).some(x => /Ohio Valley Bank/.test(x.title)), 'due on the way to week 10');
  const html = api.confirmHtml(S, { kind: 'jump', target: targets[0][0] });
  assert.match(html, /Ohio Valley Bank/);
  assert.match(html, /role="dialog"/);
  const cells = api.scoreboardCells(S);
  assert.deepEqual(cells.map(c => c[0]), ['Record', 'Week', 'Cap room', 'Cash']);
  assert.equal(cells[1][1], 'PRE');
});

test('one list of pending items drives the desk inbox, the nav badges and the Advance count', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  for (let i = 0; i < 6 && !S.staff.proposals.some(P => P.kind === 'trade' || P.kind === 'offer'); i++) api.playWeek(S);
  S.finance.naming = { status: 'awaiting', expiresWeek: api.now(S) + 2, offer: { company: 'Ohio Valley <b>Bank</b>' } };
  const items = api.pendingItems(S);
  assert(items.some(x => x.id === 'naming' && x.route === 'stadium'), 'the naming offer is waiting on the Stadium page');
  for (const x of items) {
    assert(typeof x.title === 'string' && x.title && api.VIEWS[x.route], x.id);
    assert(x.actions.length > 0, x.id + ' can be acted on');
  }
  const desk = api.ownershipDesk();
  assert(desk.includes('Pending decisions · ' + items.length));
  assert(!desk.includes('<b>Bank'), 'item text is escaped');
  const nav = api.navHtml('desk', items);
  assert.match(nav.top, new RegExp('data-section="desk".*?<span class="full">Desk</span><span class="badge"[^>]*>' + items.length + '<'));
  const biz = items.filter(x => ['finances', 'stadium', 'relocation', 'brand'].includes(x.route)).length;
  assert.match(nav.top, new RegExp('<span class="full">Business</span>' + (biz ? '<span class="badge"[^>]*>' + biz + '<' : '</button>')));
  const expiring = items.filter(x => api.urgency(S, x) === 'expire').map(x => x.id).sort();
  assert.deepEqual(api.dueBy(S, api.now(S) + 1).map(x => x.id).sort(), expiring, 'Advance counts exactly the items decided this week');
  const talk = S.staff.proposals.find(P => P.kind === 'trade' || P.kind === 'offer');
  if (talk) assert(api.tradesView().includes('data-approve="' + talk.id + '"'), 'trade talk can be answered on the Trades page');
  assert(api.tradesView().includes('GM’s trade desk'));
  assert(api.depthView().includes('Medical report'));
  S.club = null;
  assert.deepEqual(api.pendingItems(S), []);
});

test('player card: every player has a card on every tab, other clubs get a trade button, and hostile names are escaped', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  for (let i = 0; i < 3; i++) api.playWeek(S);
  const mine = S.rosters['club-06'][0], theirs = S.rosters['club-01'].find(p => !p.out);
  theirs.name = 'Evil <img src=x onerror=alert(1)> Guy';
  assert.equal(api.findPlayer(S, mine.id).club, 'club-06');
  assert.equal(api.findPlayer(S, 'nobody'), null);
  for (const tab of ['overview', 'contract', 'stats', 'history']) {
    api.setCard(mine.id, tab);
    const html = api.playerView();
    assert(html.includes('data-release="' + mine.id + '"'), 'your own player can be released from his card');
    assert(html.includes('aria-selected="true">' + { overview: 'Overview', contract: 'Contract', stats: 'Stats', history: 'History' }[tab]));
    api.setCard(theirs.id, tab);
    const other = api.playerView();
    assert(!other.includes('<img src=x'), 'name escaped on ' + tab);
    assert(!other.includes('data-release'), 'no release button for another club');
  }
  api.setCard(theirs.id, 'overview');
  assert(api.playerView().includes('data-pquote="club-01/' + theirs.id + '"'));
  api.setCard('gone', 'overview');
  assert.match(api.playerView(), /No longer in the league/);
  const hits = api.findPlayers(S, mine.name.split(' ').at(-1));
  assert(hits.length > 0 && hits.length <= 8);
  assert(hits.some(h => h.p.id === mine.id));
  assert.deepEqual(api.findPlayers(S, 'a'), [], 'one letter is not a search');
  assert.equal(api.routeFromHash('#player/' + encodeURIComponent(mine.id)), 'player');
  assert.equal(api.playerFromHash('#player/' + encodeURIComponent(mine.id)), mine.id);
  assert.equal(api.routeFromHash('#player'), null);
  assert(api.depthView().includes('data-player="' + mine.id + '"') || S.rosters['club-06'].some(p => api.depthView().includes('data-player="' + p.id + '"')), 'depth chart names link to cards');
});

test('draft room: cork board tiers, a sortable and filterable clipboard, and taken players marked on draft day', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  for (let i = 0; i < 3; i++) api.advance(S);
  const D = S.draft;
  D.prospects[0].name = 'Bad <img src=x onerror=alert(1)>';
  api.draftUi.view = 'board';
  let html = api.draftView();
  assert(html.includes('class="cork"') && html.includes('1st round') && html.includes('Day 2'));
  assert(!html.includes('<img src=x'), 'prospect names are escaped on the board');
  const B = api.draftBook(S);
  const top = B.ranked.slice(0, 32);
  for (const p of top) assert(html.includes('data-profile="' + p.id + '"'), 'every first-round grade is on the board');
  api.draftUi.view = 'list'; api.draftUi.group = 'qb'; api.draftUi.sort = 'grade'; api.draftUi.dir = -1;
  html = api.draftView();
  const ids = [...html.matchAll(/class="plink" data-profile="([^"]+)"/g)].map(m => m[1]);
  assert(ids.length > 0);
  for (const id of ids) assert.equal(api.draftGroupOf(D.prospects.find(p => p.id === id).pos), 'qb', 'only quarterbacks with the QB chip');
  const grades = ids.map(id => B.grade(D.prospects.find(p => p.id === id)));
  assert.deepEqual(grades, [...grades].sort((a, b) => b - a), 'sorted by your grade, high to low');
  api.draftUi.group = 'All'; api.draftUi.q = D.prospects[5].name;
  assert(api.draftView().includes('data-profile="' + D.prospects[5].id + '"'));
  api.draftUi.q = ''; api.draftUi.watchOnly = true;
  assert.match(api.draftView(), /0 of \d+ prospects|Nobody on the sheet/);
  api.draftUi.watchOnly = false;
  api.jumpTo(S, 36);
  api.simToMyPick(S);
  api.draftUi.view = 'board';
  html = api.draftView();
  assert.match(html, /On the clock/);
  const taken = S.draft.picks[0];
  if (taken) assert(html.includes('#' + taken.overall), 'a taken prospect carries his pick sticker');
  api.draftUi.view = 'list';
  assert(api.draftView().includes('data-draft='), 'your pick can be made from the clipboard');
  Object.assign(api.draftUi, { view: 'board', group: 'All', q: '' });
});

test('club pages: one page per club with schedule and roster, a directory, and club names that link to it', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  for (let i = 0; i < 2; i++) api.playWeek(S);
  const dir = api.clubsView();
  for (const t of api.clubs) assert(dir.includes('data-id="' + t.id + '"'), t.id + ' is in the directory');
  S.league.owners['club-03'].name = 'Rich <script>x</script>';
  api.setClub('club-03', 'schedule');
  let html = api.clubView();
  assert(html.includes('Schedule') && html.includes('Toward you') && !html.includes('<script>x'));
  assert.match(html, /data-id="club-\d\d"/, 'opponents link to their club pages');
  api.setClub('club-03', 'roster');
  html = api.clubView();
  assert(html.includes('data-player="' + S.rosters['club-03'][0].id + '"') || S.rosters['club-03'].some(p => html.includes('data-player="' + p.id + '"')), 'roster names open player cards');
  api.setClub('club-06', 'schedule');
  assert(api.clubView().includes('<dd>You</dd>'), 'your own club shows you as owner');
  assert.equal(api.routeFromHash('#club/club-03'), 'club');
  assert.equal(api.clubFromHash('#club/club-03'), 'club-03');
  assert.equal(api.routeFromHash('#club/club-99'), null);
  assert(api.standingsView().includes('data-id="club-06"'), 'standings link to club pages');
});


test('TV rights on the desk: open markets are one optional item, a bid waits on the station, and the result lands on the desk', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  const C = columbusUp(api, S);
  const open = S.league.contests.filter(c => c.status === 'open');
  let items = api.pendingItems(S);
  const summary = items.find(x => x.id === 'rights-open');
  assert(summary, 'markets taking offers show up even before any bid');
  assert(summary.title.startsWith(open.length + ' market'));
  assert(summary.detail.includes('Columbus') && summary.detail.startsWith('Optional.'));
  assert.equal(summary.deadline, Math.min(...open.map(c => c.deadlineWeek)));
  assert.deepEqual(api.waitingItems(S), []);
  assert.equal(api.submitBid(S, 'columbus', 12, 7, true), 'ok');
  items = api.pendingItems(S);
  assert(!items.some(x => x.id === 'rights-columbus'), 'a market you bid on is no longer a decision');
  assert(!api.dueBy(S, C.deadlineWeek).some(x => x.id === 'rights-columbus'), 'nor does it count toward Advance');
  const waiting = api.waitingItems(S);
  assert.equal(waiting.length, 1);
  assert.match(waiting[0].detail, /Your offer: \$12M a year for 7 years, and you visited the station\. Station range \$[\d.]+–[\d.]+M a year · likely rivals .*CLE/);
  assert.deepEqual(waiting[0].actions, [['Revise offer', 'rights', 'columbus']]);
  let desk = api.ownershipDesk();
  assert(desk.includes('In progress') && desk.includes('data-rights="columbus"'));
  assert(!desk.includes('Recent decisions'));
  while (C.status === 'open') api.advance(S);
  const decided = api.justDecided(S);
  assert.equal(decided.length, 1);
  assert.equal(decided[0].marketName, 'Columbus');
  desk = api.ownershipDesk();
  assert(desk.includes('Recent decisions') && desk.includes('Broadcast rights in Columbus'));
  assert(!desk.includes('In progress'));
  api.advance(S);
  assert.deepEqual(api.justDecided(S), [], 'the result moves off the desk after the next advance');
});

test('locking in TV offers clears them off the desk into In progress until the stations decide', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06';
  const C = columbusUp(api, S);
  const open = S.league.contests.filter(c => c.status === 'open');
  assert.deepEqual(api.pendingItems(S).find(x => x.id === 'rights-open').actions[1], ['Lock in my offers', 'lockrights', 'all']);
  assert(api.marketsView().includes('Lock in my offers'));
  assert.equal(api.submitBid(S, 'columbus', 12, 5, false), 'ok');
  api.lockRights(S);
  assert(!api.pendingItems(S).some(x => x.id.startsWith('rights-')), 'nothing about TV rights left to decide');
  assert(!api.dueBy(S, C.deadlineWeek).some(x => x.id.startsWith('rights-')));
  const waiting = api.waitingItems(S);
  assert(waiting.some(x => x.id === 'rights-columbus'), 'the offer still waits on the station');
  const passed = waiting.find(x => x.id === 'rights-passed');
  assert(passed && passed.title === 'Passing on ' + (open.length - 1) + ' TV markets' && !passed.detail.includes('Columbus'));
  assert(api.marketsView().includes('Offers locked in') && api.marketsView().includes('data-lockrights="open"'));
  assert(api.ownershipDesk().includes('Passing on'));
  // Revising an offer keeps it locked; reopening puts the optional markets back on the desk.
  assert.equal(api.submitBid(S, 'columbus', 11, 5, false), 'ok');
  assert(!api.pendingItems(S).some(x => x.id === 'rights-open'));
  api.unlockRights(S);
  assert(api.pendingItems(S).some(x => x.id === 'rights-open'));
  assert(!api.waitingItems(S).some(x => x.id === 'rights-passed'));
  api.lockRights(S);
  while (C.status === 'open') api.advance(S);
  assert(!api.waitingItems(S).some(x => x.id.startsWith('rights-')), 'off In progress once the deals are signed');
  assert.equal(api.justDecided(S)[0].marketName, 'Columbus');
});

test('locking everything leaves a market you hold with no offer on the desk; letting it go is its own button', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-07';
  columbusUp(api, S);
  api.lockRights(S);
  const x = api.pendingItems(S).find(i => i.id === 'rights-columbus');
  assert(x, 'still a decision');
  assert.deepEqual(x.actions[1], ['Let them go', 'lockrights', 'columbus']);
  assert(api.marketsView().includes('which you hold'));
  api.lockRights(S, 'columbus');
  assert(!api.pendingItems(S).some(i => i.id === 'rights-columbus'));
  assert.match(api.waitingItems(S).find(i => i.id === 'rights-passed').detail, /You let Columbus go/);
});

test('a market you hold without an offer is a decision with the station range, and its button opens that market', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-07';
  columbusUp(api, S);
  const x = api.pendingItems(S).find(i => i.id === 'rights-columbus');
  assert(x && x.detail.startsWith('You hold these rights'));
  assert.match(x.detail, /Station range/);
  assert.deepEqual(x.actions, [['Make an offer', 'rights', 'columbus'], ['Let them go', 'lockrights', 'columbus']]);
  assert(!api.pendingItems(S).find(i => i.id === 'rights-open')?.detail.includes('Columbus'), 'not double-listed as optional');
});
let failed = 0;
// ---- Club brand ---------------------------------------------------------------
const look = (api, S, o = {}) => ({ ...api.brandOf(S.club), ...o });

test('v18 save upgrades to v19: no club has a new look yet, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v18Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert.deepEqual(S.brands, []);
  const strip = x => { const y = pre71(x); delete y.brands; delete y.logos; delete y.owner; delete y.builds; if (y.stadium) { delete y.stadium.land; delete y.stadium.landBuy; delete y.stadium.talks; delete y.stadium.stayUntil; } unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; for (const c of y.league?.contests ?? []) delete c.locked; for (const C of Object.values(y.staff?.clubs ?? {})) for (const q of [C.hc, C.gm]) if (q) delete q.settled; if (y.staff) delete y.staff.passed; untier(y); return unrecord(y); };
  assert.deepEqual(strip(S), strip(JSON.parse(v18Save)));
  assert.deepEqual(api.validateSave(S), []);
  api.playWeek(S);
});

test('rebrand: an offseason job, once a season, and not while a move is before the owners', () => {
  const { api, S } = owned(21);
  assert.equal(api.brandBlock(S), 'setup', 'the first preseason is the free setup, on Customize teams');
  api.advance(S);
  assert.equal(api.brandBlock(S), 'season');
  assert.equal(api.rebrandClub(S, look(api, S, { nickname: 'Steamboats' })), 'season');
  const r = ready();
  assert.equal(r.api.brandBlock(r.S), null);
  assert.equal(r.api.rebrandClub(r.S, look(r.api, r.S, { primary: '#7a1f2b', secondary: '#d9b25f' })), 'ok');
  assert.equal(r.api.brandBlock(r.S), 'once');
  const m = ready();
  assert.equal(m.api.fileRelocation(m.S, siteIn(m.S, 'toronto').id), 'ok');
  assert.equal(m.api.brandBlock(m.S), 'moving');
});

test('city names: every market lists its own name first, then the region around it', () => {
  const { api } = load();
  api.applyIdentity({ relocations: [] });
  for (const t of api.clubs) assert.equal(api.marketNames(t.marketId)[0], t.market, t.id);
  for (const m of api.OPEN_MARKETS) assert.equal(api.marketNames(m.id)[0], m.name, m.id);
  for (const t of api.clubs) assert(api.marketNames(t.marketId).length >= 2, t.marketId + ' has a regional option');
  assert.deepEqual(api.marketNames('new-york'), ['New York', 'New Jersey', 'Brooklyn', 'Queens', 'Manhattan']);
  assert.deepEqual(api.marketNames('kansas-city'), ['Kansas City', 'Missouri', 'Kansas']);
});

test('city names: a rebrand can take a regional name from the list, first come first served', () => {
  const { api, S } = ready();
  assert.equal(api.brandPlan(S, look(api, S, { market: 'Cincinnatus' })).error, 'market', 'only names on the list');
  const p = api.brandPlan(S, look(api, S, { market: 'Ohio', abbr: 'OHI' }));
  assert.equal(p.error, null);
  assert.equal(p.kind, 'nickname', 'a new city name is a new name');
  assert.equal(api.rebrandClub(S, look(api, S, { market: 'Ohio', abbr: 'OHI' })), 'ok');
  assert.equal(api.teamName('club-06'), 'Ohio Centurions');
  assert.equal(api.clubs.find(c => c.id === 'club-06').marketId, 'cincinnati', 'the market itself stays put');
  assert.equal(api.customizeClub(S, 'club-07', { ...api.brandOf('club-07'), market: 'Ohio' }), 'marketTaken', 'Cleveland cannot be Ohio too');
  assert.equal(api.customizeClub(S, 'club-07', { ...api.brandOf('club-07'), market: 'Lake Erie' }), 'ok');
  assert.deepEqual(api.validateSave(S), []);
  api.applyIdentity(JSON.parse(JSON.stringify(S)));
  assert.equal(api.teamName('club-06'), 'Ohio Centurions', 'the name survives a reload');
  assert.equal(api.clubs.find(c => c.id === 'club-07').market, 'Lake Erie');
});

test('city names: clubs sharing a market share its default, and nothing else', () => {
  const { api, S } = ready();
  assert.equal(api.customizeClub(S, 'club-04', { ...api.brandOf('club-04'), market: 'Brooklyn' }), 'ok');
  assert.equal(api.customizeClub(S, 'club-18', { ...api.brandOf('club-18'), market: 'Brooklyn' }), 'marketTaken');
  assert.equal(api.marketNameHolder('Brooklyn', 'new-york', 'club-18').id, 'club-04');
  assert.equal(api.marketNameHolder('New York', 'new-york', 'club-04'), null, 'both may be New York');
  assert.equal(api.customizeClub(S, 'club-18', { ...api.brandOf('club-18'), market: 'Queens' }), 'ok');
  assert.equal(api.undoCustom(S, 'club-04'), 'ok');
  assert.equal(api.clubs.find(c => c.id === 'club-04').market, 'New York');
  if (api.defaultArt('club-04', 'wordmark')) assert.equal(api.defaultArt('club-04', 'wordmark', { ...api.brandOf('club-04'), market: 'New Jersey' }), null, 'the city is drawn into the wordmark, so a new city name retires it');
});

test('city names: a club that moves picks its name in the new city when it files', () => {
  const { api, S } = ready();
  const site = siteIn(S, 'toronto');
  assert.deepEqual(api.freeMarketNames(S, 'toronto'), ['Toronto', 'Ontario', 'Canada']);
  assert.equal(api.fileRelocation(S, site.id, { marketName: 'Texas' }), 'invalidCity');
  assert.equal(api.fileRelocation(S, site.id, { marketName: 'Ontario' }), 'ok');
  assert.equal(S.stadium.application.marketName, 'Ontario');
  assert(runVote(api, S).passed);
  moveNow(api, S);
  const me = api.clubs.find(c => c.id === 'club-06');
  assert.deepEqual([me.market, me.marketId], ['Ontario', 'toronto']);
  assert.equal(new Set(api.clubs.map(c => c.abbr)).size, 32);
  assert.deepEqual(api.validateSave(S), []);
});

test('rebrand: the draft is checked against the league', () => {
  const { api, S } = ready();
  const err = o => api.brandPlan(S, look(api, S, o)).error;
  assert.equal(err({}), 'unchanged');
  assert.equal(err({ nickname: 'Toros' }), 'nicknameTaken');
  assert.equal(err({ nickname: 'toros' }), 'nicknameTaken', 'case does not make a name new');
  assert.equal(err({ nickname: 'X' }), 'nickname');
  assert.equal(err({ nickname: '<b>Hax</b>' }), 'nickname');
  assert.equal(err({ abbr: 'BUF' }), 'abbrTaken');
  assert.equal(err({ abbr: 'C' }), 'abbr');
  assert.equal(err({ primary: '#202020', secondary: '#222222' }), 'clash');
  assert.equal(err({ nickname: '  River   Kings ' }), null, 'spaces are tidied');
  assert.equal(err({ nickname: "O'Malleys" }), null, 'an apostrophe inside is fine');
  assert.equal(api.brandPlan(S, look(api, S, { nickname: 'River Kings' })).to.nickname, 'River Kings');
  assert.equal(api.brandPlan(S, look(api, S, { abbr: 'rk' })).to.abbr, 'RK');
  assert.equal(api.brandPlan(S, look(api, S, { abbr: 'RVK' })).kind, 'look');
  assert.equal(api.brandPlan(S, look(api, S, { nickname: 'Steamboats' })).kind, 'nickname');
  S.finance.ownerCash = 1;
  assert.equal(api.rebrandClub(S, look(api, S, { nickname: 'Steamboats' })), 'short');
  assert.deepEqual(S.brands, []);
});

test('rebrand: a new name costs more, upsets the faithful, shows everywhere and survives a reload', () => {
  const { api, S } = ready();
  const cash = S.finance.ownerCash, mood = S.stadium.homeMood;
  assert.equal(api.rebrandClub(S, look(api, S, { nickname: 'Steamboats', abbr: 'CSB', primary: '#0f5257', secondary: '#f2a541' })), 'ok');
  const me = api.clubs.find(c => c.id === 'club-06');
  assert.deepEqual([me.market, me.nickname, me.abbr, me.primary, me.secondary], ['Cincinnati', 'Steamboats', 'CSB', '#0f5257', '#f2a541']);
  assert.equal(S.finance.ownerCash, Math.round((cash - api.BRAND_NICKNAME_COST) * 100) / 100);
  assert.equal(S.stadium.homeMood, mood - api.BRAND_MOOD_HIT);
  assert.equal(S.finance.capitalLog.at(-1).project, 'rebrand');
  assert(S.events.some(e => e.type === 'rebranded') && S.league.news.at(-1).text.includes('Cincinnati Steamboats'));
  assert(!/Unrecognized/.test(api.describeEvent(S.events.at(-1), S)));
  const renamed = api.setTeamColors(S);
  assert.equal(renamed['--team2'], '#f7d117', 'a renamed club gets the generic gridiron look');
  assert.equal(renamed['--club'], undefined);
  // Another league on screen, then this save again: the replay puts the new look back.
  api.applyIdentity({ relocations: [] });
  assert.equal(api.clubs.find(c => c.id === 'club-06').nickname, 'Centurions');
  const again = api.upgrade(JSON.parse(JSON.stringify(S))).save;
  assert.deepEqual(api.validateSave(again), []);
  api.applyIdentity(again);
  assert.equal(api.clubs.find(c => c.id === 'club-06').nickname, 'Steamboats');
  // A new look under the old name is cheaper and leaves the mood alone.
  const l = ready(), c2 = l.S.finance.ownerCash, m2 = l.S.stadium.homeMood;
  assert.equal(l.api.rebrandClub(l.S, look(l.api, l.S, { primary: '#4b2142', secondary: '#f0c808' })), 'ok');
  assert.equal(l.S.finance.ownerCash, Math.round((c2 - l.api.BRAND_LOOK_COST) * 100) / 100);
  assert.equal(l.S.stadium.homeMood, m2);
});

test('rebrand: sponsorship lifts for the first season played in the new look', () => {
  const { api, S } = ready();
  assert.equal(api.rebrandClub(S, look(api, S, { nickname: 'Steamboats' })), 'ok');
  assert.equal(api.brandLift(S), 0, 'no games left this season');
  openSeason(api, S);
  assert.equal(api.brandLift(S), .12);
  const lifted = api.weekLines(S, null).sponsorship, kept = S.brands;
  S.brands = []; const base = api.weekLines(S, null).sponsorship; S.brands = kept;
  assert(lifted > base * 1.1 && lifted < base * 1.14);
  api.jumpTo(S, api.SEASON_TICKS + 1);
  assert.equal(api.brandLift(S), 0, 'one season only');
});

test('rebrand then move: the club keeps its new name and colors in the new city', () => {
  const { api, S } = ready();
  assert.equal(api.rebrandClub(S, look(api, S, { nickname: 'Steamboats', abbr: 'CSB', primary: '#0f5257', secondary: '#f2a541' })), 'ok');
  assert.equal(api.fileRelocation(S, siteIn(S, 'toronto').id), 'ok');
  const vote = runVote(api, S);
  assert(vote.passed);
  finishBuild(api, S);
  const me = () => api.clubs.find(c => c.id === 'club-06');
  assert.deepEqual([me().market, me().nickname, me().abbr, me().primary], ['Toronto', 'Steamboats', 'TOR', '#0f5257']);
  // The next offseason it can change again, and the replay puts each change in order.
  api.jumpTo(S, 30);
  assert.equal(api.rebrandClub(S, look(api, S, { abbr: 'TSB' })), 'ok');
  api.applyIdentity({ relocations: [] }); api.applyIdentity(S);
  assert.deepEqual([me().market, me().nickname, me().abbr], ['Toronto', 'Steamboats', 'TSB']);
  assert.deepEqual(api.validateSave(S), []);
});

test('the Brand page renders under Business, escapes what the owner typed, and shows the block', () => {
  const { api, S } = readyLive();
  assert(api.SECTIONS.find(x => x.id === 'business').views.some(([id]) => id === 'brand'));
  assert.equal(api.routeFromHash('#business/brand'), 'brand');
  let html = api.brandView();
  assert(html.includes('Unveil the new look') && html.includes('id="brandNickname"'));
  assert.equal(api.rebrandClub(S, look(api, S, { nickname: "O'Malleys" })), 'ok');
  html = api.brandView();
  assert(html.includes('O&#39;Malleys') && !html.includes("O'Malleys"));
  assert(html.includes('Past looks') && !html.includes('Unveil the new look'));
});

// ---- Customize teams --------------------------------------------------------
const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

test('v19 save upgrades to v20: no logos yet, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v19Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert.deepEqual(S.logos, {});
  const strip = x => { const y = pre71(x); delete y.logos; delete y.owner; delete y.builds; if (y.stadium) { delete y.stadium.land; delete y.stadium.landBuy; delete y.stadium.talks; delete y.stadium.stayUntil; } unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; for (const c of y.league?.contests ?? []) delete c.locked; for (const C of Object.values(y.staff?.clubs ?? {})) for (const q of [C.hc, C.gm]) if (q) delete q.settled; if (y.staff) delete y.staff.passed; untier(y); return unrecord(y); };
  assert.deepEqual(strip(S), strip(JSON.parse(v19Save)));
  assert.deepEqual(api.validateSave(S), []);
  api.playWeek(S);
});

test('customize teams: AI clubs change for free, any time, and the owner club is left to the Brand page', () => {
  const { api, S } = owned(31);
  api.advance(S); // mid-season is fine for free edits
  const cash = S.finance.ownerCash, mood = S.stadium.homeMood, news = S.league.news.length;
  const bills = api.clubs.find(c => c.id === 'club-01');
  assert.equal(api.customizeClub(S, 'club-01', { ...api.brandOf('club-01'), nickname: 'Snow Geese', abbr: 'BSG', primary: '#2a2a72', secondary: '#c9c9d1' }), 'ok');
  assert.deepEqual([bills.market, bills.nickname, bills.abbr, bills.primary], ['Buffalo', 'Snow Geese', 'BSG', '#2a2a72']);
  assert.equal(S.finance.ownerCash, cash); assert.equal(S.stadium.homeMood, mood); assert.equal(S.league.news.length, news);
  assert.equal(api.customizeClub(S, 'club-06', { ...api.brandOf('club-06'), nickname: 'Freebies' }), 'owner');
  assert.equal(api.customizeClub(S, 'club-02', { ...api.brandOf('club-02'), nickname: 'Snow Geese' }), 'nicknameTaken');
  assert.equal(api.customizeClub(S, 'club-02', { ...api.brandOf('club-02'), abbr: 'CIN' }), 'abbrTaken');
  // A second edit the same week replaces the first instead of piling up.
  assert.equal(api.customizeClub(S, 'club-01', { ...api.brandOf('club-01'), nickname: 'Lake Effect' }), 'ok');
  assert.equal(S.brands.filter(b => b.club === 'club-01').length, 1);
  assert.equal(S.brands[0].from.nickname, 'Thunder');
  // Free edits never use up the owner's paid rebrand, even on a club claimed later.
  const pre = owned(32); pre.S.club = null;
  assert.equal(pre.api.customizeClub(pre.S, 'club-06', { ...pre.api.brandOf('club-06'), nickname: 'Paddlewheels' }), 'ok');
  pre.S.club = 'club-06';
  assert.equal(pre.api.brandBlock(pre.S), 'setup', 'still gets the free setup');
  assert.equal(pre.api.brandLift(pre.S), 0);
  // Saved, reloaded, replayed.
  const again = api.upgrade(JSON.parse(JSON.stringify(S))).save;
  assert.deepEqual(api.validateSave(again), []);
  api.applyIdentity({ relocations: [] }); assert.equal(bills.nickname, 'Thunder');
  api.applyIdentity(again); assert.equal(bills.nickname, 'Lake Effect');
  api.playWeek(again);
});

test('customize teams: back to the original, unless another club took the old name', () => {
  const { api, S } = owned(33);
  assert.equal(api.undoCustom(S, 'club-01'), 'unchanged');
  api.customizeClub(S, 'club-01', { ...api.brandOf('club-01'), nickname: 'Snow Geese' });
  api.customizeClub(S, 'club-02', { ...api.brandOf('club-02'), nickname: 'Thunder' });
  assert.equal(api.undoCustom(S, 'club-01'), 'clash');
  assert.equal(api.clubs.find(c => c.id === 'club-01').nickname, 'Snow Geese', 'nothing changed');
  assert.equal(api.undoCustom(S, 'club-02'), 'ok');
  assert.equal(api.undoCustom(S, 'club-01'), 'ok');
  assert.deepEqual(['club-01', 'club-02'].map(id => api.clubs.find(c => c.id === id).nickname), ['Thunder', 'Makos']);
  assert.deepEqual(S.brands, []);
});

test('logos: raster data URLs only, shown in chips and badges, kept in the save', () => {
  const { api, S } = readyLive();
  for (const bad of ['javascript:alert(1)', 'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=', 'data:image/png;base64,"><script>', 'data:image/png;base64,' + 'A'.repeat(300000)])
    assert.equal(api.setLogo(S, 'club-01', bad), 'badLogo');
  assert.equal(api.setLogo(S, 'club-99', PNG), 'invalid');
  assert.equal(api.setLogo(S, 'club-01', PNG), 'ok');
  assert.equal(api.setLogo(S, 'club-06', PNG), 'ok', 'the owner may give their own club a logo');
  assert(api.badge('club-01').includes('<img class="badge-logo" src="' + PNG));
  assert(api.chipHtml('club-01', '').includes('chip logo'));
  assert(!api.chipHtml('club-02', '').includes('<img'));
  assert.deepEqual(api.validateSave(S), []);
  S.logos['club-03'] = 'data:text/html;base64,AAAA';
  assert(api.validateSave(S).some(e => e.includes('logos')));
  delete S.logos['club-03'];
  assert.equal(api.clearLogo(S, 'club-01'), 'ok');
  assert(!api.badge('club-01').includes('<img'));
});

test('the Customize teams page opens from Settings and escapes what the player typed', () => {
  const { api, S } = readyLive();
  assert.equal(api.routeFromHash('#teams'), 'teams');
  assert.equal(api.hashOf('teams'), '#teams');
  const html0 = api.teamsView();
  assert(html0.includes('Customize teams') && html0.includes('data-teamedit="club-06"') && html0.includes('id="teamNickname"'));
  assert.equal(api.customizeClub(S, 'club-01', { ...api.brandOf('club-01'), nickname: "O'Bulls" }), 'ok');
  api.teamsUi().club = 'club-01'; api.teamsUi().key = '';
  const html = api.teamsView();
  assert(html.includes('O&#39;Bulls') && !html.includes("O'Bulls"));
  assert(html.includes('Back to the original'));
  api.teamsUi().club = 'club-06'; api.teamsUi().key = '';
  const mine = api.teamsView();
  assert(mine.includes('Open Brand') && !mine.includes('id="teamNickname"') && mine.includes('data-logopick="logo"') && mine.includes('data-logopick="sub2"'));
  const page = fs.readFileSync(GAME, 'utf8');
  assert(/<div id="settingsMenu"[^]*?id="teamsOpen"/.test(page));
});

test('own club: free to set up once, until Week 1 is played, then locked to the Brand page', () => {
  const { api, S } = owned(41);
  for (const k of Object.keys(api.save)) delete api.save[k];
  Object.assign(api.save, S);
  const L = api.save;
  assert(api.ownerSetupOpen(L));
  assert(api.ownershipDesk().includes('id="teamsMine"'));
  api.teamsUi().club = null; api.teamsUi().key = '';
  assert(api.teamsView().includes('id="teamNickname"') && api.teamsView().includes('free setup'), 'opens on your own club, editable');
  const cash = L.finance.ownerCash, mood = L.stadium.homeMood;
  assert.equal(api.customizeClub(L, 'club-06', { ...api.brandOf('club-06'), nickname: 'Paddlewheels', abbr: 'CPW' }), 'ok');
  assert.equal(api.customizeClub(L, 'club-06', { ...api.brandOf('club-06'), primary: '#7a1f2b', secondary: '#d9b25f' }), 'ok');
  assert.equal(L.brands.length, 1, 'all one setup');
  assert.deepEqual([L.finance.ownerCash, L.stadium.homeMood], [cash, mood], 'free, and the fans do not mind');
  assert.equal(api.undoCustom(L, 'club-06'), 'ok');
  assert.equal(api.clubs.find(c => c.id === 'club-06').nickname, 'Centurions');
  assert.equal(api.customizeClub(L, 'club-06', { ...api.brandOf('club-06'), nickname: 'Paddlewheels' }), 'ok');
  api.advance(L);
  assert(!api.ownerSetupOpen(L));
  assert(!api.ownershipDesk().includes('id="teamsMine"'));
  assert.equal(api.customizeClub(L, 'club-06', { ...api.brandOf('club-06'), nickname: 'Showboats' }), 'owner');
  assert.equal(api.undoCustom(L, 'club-06'), 'owner');
  assert.equal(api.clubs.find(c => c.id === 'club-06').nickname, 'Paddlewheels');
  assert(api.teamsView().includes('Open Brand'));
  // The setup does not use up the first paid rebrand, and the logo stays free.
  api.jumpTo(L, 30);
  assert.equal(api.brandBlock(L), null);
  assert.equal(api.brandLift(L), 0);
  assert.equal(api.setLogo(L, 'club-06', PNG), 'ok');
  assert.deepEqual(api.validateSave(L), []);
});

// ---- Owner profile ------------------------------------------------------------
const fresh = (seed = 51) => { const { api } = load(); const S = api.newSave(seed); return { api, S }; };

test('v20 save upgrades to v21: an owner from before profiles has none, and keeps their cash', () => {
  const { api } = load();
  const old = JSON.parse(v20Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert.equal(S.owner, null);
  assert.equal(S.finance.ownerCash, old.finance.ownerCash);
  assert.equal(api.fortuneOf(S), null);
  const strip = x => { const y = pre71(x); delete y.owner; delete y.builds; if (y.stadium) { delete y.stadium.land; delete y.stadium.landBuy; delete y.stadium.talks; delete y.stadium.stayUntil; } unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; for (const c of y.league?.contests ?? []) delete c.locked; for (const C of Object.values(y.staff?.clubs ?? {})) for (const q of [C.hc, C.gm]) if (q) delete q.settled; if (y.staff) delete y.staff.passed; untier(y); return unrecord(y); };
  assert.deepEqual(strip(S), strip(JSON.parse(v20Save)));
  assert.deepEqual(api.validateSave(S), []);
  api.playWeek(S);
});

test('owner profile: a name and a fortune are needed, and the fortune sets the cash', () => {
  const { api, S } = fresh();
  assert.equal(api.claimClub(S, 'club-06', { name: '  ', fortune: 'tech' }), 'name');
  assert.equal(api.claimClub(S, 'club-06', { name: 'Pat Morgan', fortune: 'lottery' }), 'fortune');
  assert.equal(api.claimClub(S, 'club-99', { name: 'Pat Morgan', fortune: 'tech' }), 'invalid');
  assert.equal(S.club, null);
  assert.equal(api.claimClub(S, 'club-06', { name: '  Pat   Morgan ', fortune: 'finance', hometown: 'nowhere' }), 'ok');
  assert.deepEqual([S.owner.name, S.owner.fortune, S.owner.hometown, S.owner.age, S.owner.reputation, S.owner.stance], ['Pat Morgan', 'finance', null, 52, 'clean', 'public']);
  assert.equal(S.finance.ownerCash, api.FORTUNES.finance.cash);
  assert.equal(S.finance.rate, .045);
  assert.equal(S.stadium.homeMood, 55);
  assert(S.league.news.at(-1).text.includes('Pat Morgan buys the Cincinnati Centurions'));
  assert.equal(api.claimClub(S, 'club-01', { name: 'Again', fortune: 'tech' }), 'taken');
  assert.deepEqual(api.validateSave(S), []);
  for (const bad of [{ name: '', fortune: 'tech', hometown: null }, { name: 'X', fortune: 'nope', hometown: null }, 'Pat'])
    assert(api.validateSave({ ...S, owner: bad }).some(e => e.includes('owner')));
});

test('owner profile: each fortune works through the game, and a hometown club starts warmer', () => {
  const claim = (fortune, o = {}) => { const { api, S } = fresh(52); const base = JSON.parse(JSON.stringify(S)); assert.equal(api.claimClub(S, 'club-06', { name: 'Owner', fortune, ...o }), 'ok'); return { api, S, base }; };
  const rel = (S, id) => S.league.owners[id].relation;
  { const { api, S, base } = claim('tech');
    const plain = fresh(52); plain.S.club = 'club-06';
    plain.S.finance.projects = JSON.parse(JSON.stringify(S.finance.projects)); // the same facilities, analytics included
    assert.equal(api.pointsPerWeek(S), plain.api.pointsPerWeek(plain.S) + 1);
    assert.equal(rel(S, 'club-01'), base.league.owners['club-01'].relation - 6); }
  { const { api, S, base } = claim('family');
    assert.equal(rel(S, 'club-01'), base.league.owners['club-01'].relation + 10); }
  { const { api, S } = claim('realestate');
    const plain = fresh(52); plain.S.club = 'club-06';
    plain.S.finance.projects = JSON.parse(JSON.stringify(S.finance.projects)); // the same tiers: a bought club keeps what it had
    for (const d of api.PROJECTS) assert.equal(api.projectCost(S, d), Math.round(plain.api.projectCost(plain.S, d) * .9)); }
  { const { api, S } = claim('media');
    const plain = fresh(52); plain.S.club = 'club-06';
    assert(Math.abs(api.weekLines(S, null).localMedia / plain.api.weekLines(plain.S, null).localMedia - 1.15) < .01); }
  { const { api, S } = claim('local');
    const plain = fresh(52); plain.S.club = 'club-06';
    assert.equal(S.stadium.homeMood, 72);
    assert(Math.abs(api.weekLines(S, null).sponsorship / plain.api.weekLines(plain.S, null).sponsorship - 1.08) < .01); }
  { const { S } = claim('energy', { hometown: 'cincinnati' }); assert.equal(S.stadium.homeMood, 52 + 8, 'hometown club'); }
  { const { S } = claim('energy', { hometown: 'buffalo' }); assert.equal(S.stadium.homeMood, 52); }
  assert(Object.values(fresh().api.FORTUNES).every(f => f.cash >= 300 && f.cash <= 800 && f.edge && f.catch));
});

test('owner profile: the start screen asks who you are, and the desk shows it', () => {
  const { api } = load();
  api.ownerUi().name = '<Pat>';
  const html = api.ownershipDesk();
  assert(html.includes('Create owner') && html.includes('&lt;Pat&gt;') && !html.includes('<Pat>'));
  assert.equal((html.match(/data-fortune=/g) || []).length, Object.keys(api.FORTUNES).length);
  assert(html.includes('id="ownerHometown"') && html.includes('id="claimTeam"'));
  assert.equal(api.claimClub(api.save, 'club-06', { name: 'Pat Morgan', fortune: 'tech' }), 'ok');
  assert(api.ownershipDesk().includes('Pat Morgan · Tech founder'));
});

// ---- Owner: stance, reputation, rival, succession, hometown ------------------------------
const claimed = (o = {}, seed = 61) => { const { api } = load(); const S = api.newSave(seed); assert.equal(api.claimClub(S, 'club-06', { name: 'Pat Morgan', fortune: 'family', ...o }), 'ok'); return { api, S }; };

test('v21 save upgrades to v22: the owner gets an age, a stance and no rival; nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v21Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert.deepEqual([S.owner.name, S.owner.fortune, S.owner.hometown], ['Pat Morgan', 'finance', 'cincinnati']);
  assert.deepEqual([S.owner.age, S.owner.reputation, S.owner.stance, S.owner.rival, S.owner.succession], [52, 'clean', 'public', null, null]);
  const strip = x => { const y = pre71(x); delete y.owner; delete y.builds; if (y.stadium) { delete y.stadium.land; delete y.stadium.landBuy; delete y.stadium.talks; delete y.stadium.stayUntil; } unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; for (const c of y.league?.contests ?? []) delete c.locked; for (const C of Object.values(y.staff?.clubs ?? {})) for (const q of [C.hc, C.gm]) if (q) delete q.settled; if (y.staff) delete y.staff.passed; untier(y); return unrecord(y); };
  assert.deepEqual(strip(S), strip(JSON.parse(v21Save)));
  assert.deepEqual(api.validateSave(S), []);
  api.playWeek(S);
});

test('v22 save upgrades to v23: an approved move keeps its date, staying home until its stadium opens', () => {
  const { api } = load();
  const old = JSON.parse(v22Save);
  assert.equal(old.stadium.application.status, 'approved');
  const S = api.upgrade(old).save;
  api.applyIdentity(S);
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  const B = api.buildOf(S);
  assert.deepEqual([B.opens, B.bridge, B.moved, B.destination.name], [old.stadium.application.moveSeason, 'stay', false, 'Toronto']);
  const strip = x => { const y = nga(pre71(x)); for (const k of ['builds', 'homeBuilds', 'schemaVersion', 'migrations', 'world', 'stadium', 'subLogos']) delete y[k]; for (const c of y.league?.contests ?? []) delete c.locked; for (const C of Object.values(y.staff?.clubs ?? {})) for (const q of [C.hc, C.gm]) if (q) delete q.settled; if (y.staff) delete y.staff.passed; untier(y); unhome(y); return unrecord(y); };
  assert.deepEqual(strip(S), strip(old));
  assert.deepEqual(api.validateSave(S), []);
  openSeason(api, S);
  assert.equal(api.clubs.find(c => c.id === 'club-06').market, 'Toronto', 'it moves when it always would have');
  assert.equal(venue(S, 'club-06').condition, 'Modern');
  assert.deepEqual(api.validateSave(S), []);
});

test('owner: age, reputation and stance are set at the start, and reputations pay off as described', () => {
  const { api } = load();
  const base = api.newSave(62); const before = JSON.parse(JSON.stringify(base));
  assert.equal(api.claimClub(base, 'club-06', { name: 'X', fortune: 'family', age: 12 }), 'age');
  assert.equal(api.claimClub(base, 'club-06', { name: 'X', fortune: 'family', reputation: 'famous' }), 'reputation');
  assert.equal(api.claimClub(base, 'club-06', { name: 'X', fortune: 'family', stance: 'loud' }), 'stance');
  const a = claimed({ reputation: 'scandal', age: 44 }, 62);
  assert.equal(a.S.finance.ownerCash, 500 + 100);
  assert.equal(a.S.stadium.homeMood, before.stadium.homeMood - 8);
  assert.equal(a.api.ownerAge(a.S), 44);
  const notRival = Object.keys(a.S.league.owners).find(id => id !== 'club-06' && id !== a.S.owner.rival);
  assert.equal(a.S.league.owners[notRival].relation, before.league.owners[notRival].relation + 10 - 6);
  const g = claimed({ reputation: 'giver' }, 62);
  assert.deepEqual([g.S.finance.ownerCash, g.S.stadium.homeMood], [460, before.stadium.homeMood + 4]);
  assert.deepEqual(g.api.validateSave(g.S), []);
});

test('owner: a public face wears the results, a silent owner costs the coach more trust when meddling', () => {
  const run = stance => {
    const { api, S } = claimed({ stance }, 63);
    const moods = []; for (let w = 0; w < 6; w++) { api.playWeek(S); moods.push(S.stadium.homeMood); }
    return { api, S, moods };
  };
  const pub = run('public'), sil = run('silent');
  assert(new Set(sil.moods).size === 1, 'results do not move a silent owner’s standing');
  assert(new Set(pub.moods).size > 1, 'they do move a public one');
  const s = pub.api.cur(pub.S), step = w => { const g = s.weeks[w].find(x => x.home === 'club-06' || x.away === 'club-06'); if (!g) return 0; const [x, y] = g.home === 'club-06' ? g.score : [g.score[1], g.score[0]]; return x === y ? 0 : (x > y ? 1 : -1) * (Math.abs(x - y) >= 17 ? 2 : 1); };
  for (let w = 1; w < 6; w++) assert.equal(pub.moods[w] - pub.moods[w - 1], step(w), 'week ' + (w + 1));
  // Meddling: swap the top two at a position where that changes the starter.
  const trustHit = stance => {
    const { api, S } = claimed({ stance }, 64);
    const hc = S.staff.clubs['club-06'].hc, before = hc.trust ?? 70;
    const order = api.coachOrder(S, 'club-06', 'QB');
    assert.equal(api.moveDepth(S, order[1], -1), 'ok');
    return before - hc.trust;
  };
  assert.equal(trustHit('public'), 4);
  assert.equal(trustHit('silent'), 6);
});

test('owner: a division rival votes against you, goes after your markets, and can be won over', () => {
  const { api, S } = claimed({}, 65);
  const rival = S.owner.rival, me = api.clubs.find(c => c.id === 'club-06'), them = api.clubs.find(c => c.id === rival);
  assert(rival && them.division === me.division && them.conference === me.conference);
  assert(S.league.owners[rival].relation <= -30);
  assert(api.ownerView(S).includes('has it in for you'));
  // Votes: on your relocation the rival leans 0.3 further against than the same owner would without the feud.
  const r = ready(); assert.equal(r.api.fileRelocation(r.S, siteIn(r.S, 'toronto').id), 'ok');
  const someone = Object.keys(r.S.league.owners).find(id => id !== 'club-06');
  const calm = r.api.relocationLean(r.S, someone);
  r.S.owner = { name: 'P', fortune: 'family', hometown: null, age: 50, ageSeason: 1, since: 1, reputation: 'clean', stance: 'public', rival: someone, outreach: 0, succession: null, past: [] };
  assert.equal(Math.round((calm - r.api.relocationLean(r.S, someone)) * 100) / 100, .3);
  // Outreach: once a season; success raises relations by 10; the feud ends at even.
  S.league.owners[rival].relation = -5;
  let res = api.reachOutRival(S);
  assert(['ok', 'rebuffed'].includes(res));
  assert.equal(api.reachOutRival(S), res === 'ok' ? 'none' : 'season', 'once a season, and nothing to do once the feud is over');
  if (res === 'ok') { assert.equal(S.owner.rival, null); assert.equal(S.owner.formerRival, rival); assert(S.events.some(e => e.type === 'rivalryEnded')); }
  else assert.equal(S.league.owners[rival].relation, -5);
  assert.deepEqual(api.validateSave(S), []);
});

test('owner: the rival bids on markets you hold, and harder', () => {
  const { api, S } = claimed({}, 68);
  const rival = S.owner.rival, mk = Object.keys(S.league.markets)[0], M = S.league.markets[mk];
  Object.assign(M, { holder: 'club-06' }); M.fans['club-06'] = 40; M.fans[rival] = 0;
  const tally = () => { let n = 0, sum = 0; const st = { state: 99 }, r = api.rngFor(st);
    for (let i = 0; i < 200; i++) { const b = api.aiBids(S, { marketId: mk }, r)[rival]; if (b) { n++; sum += b.annual; } } return { n, avg: sum / Math.max(1, n) }; };
  const feud = tally();
  S.owner.rival = null;
  const calm = tally();
  assert.equal(feud.n, 200, 'the rival goes after every market you hold');
  assert.equal(calm.n, 0, 'with no following there, they would not bother');
  M.fans[rival] = 40; const calmer = tally(); S.owner.rival = rival; const fiercer = tally();
  assert(fiercer.avg > calmer.avg * 1.025, 'and bids harder'); // the feud lifts the spread above the station's floor, not the whole bid
});

test('owner: from 70 a health scare can force a handover; the heir takes over as the next season opens', () => {
  const { api, S } = claimed({ age: 80 }, 67);
  // At 80 the odds are 77% a season; force it so the test does not hang on luck.
  api.healthCheck(S, () => 0);
  assert.equal(S.owner.succession.status, 'due');
  assert(api.pendingItems(S).some(i => i.id === 'succession'));
  assert.equal(api.nameHeir(S, '   '), 'name');
  assert.equal(api.nameHeir(S, 'Pat Morgan'), 'same');
  assert.equal(api.nameHeir(S, 'Casey Morgan'), 'ok');
  assert(!api.pendingItems(S).some(i => i.id === 'succession'));
  const cash = S.finance.ownerCash, rel = Object.fromEntries(Object.entries(S.league.owners).map(([id, o]) => [id, o.relation]));
  api.jumpTo(S, api.SEASON_TICKS + 1);
  const O = S.owner;
  assert.equal(O.name, 'Casey Morgan');
  assert.equal(api.ownerAge(S), 81 - 28);
  assert.equal(O.since, 2);
  assert.deepEqual(O.past, [{ name: 'Pat Morgan', from: 1, to: 1 }]);
  assert(S.events.some(e => e.type === 'succession'));
  assert(S.league.news.some(n => n.text.includes('Pat Morgan hands the Cincinnati Centurions to Casey Morgan')));
  assert.deepEqual(api.validateSave(S), []);
  assert(api.ownerView(S).includes('The family') && api.ownerView(S).includes('Pat Morgan: seasons 1–1'));
});

test('owner: from 60 you can plan the handover yourself, for a smaller estate tax; younger, no', () => {
  const young = claimed({ age: 45 }, 68);
  assert.equal(young.api.nameHeir(young.S, 'Kid Morgan'), 'young');
  const { api, S } = claimed({ age: 62 }, 68);
  assert.equal(api.nameHeir(S, 'Robin Morgan'), 'ok');
  assert.equal(S.owner.succession.status, 'planned');
  assert.equal(api.cancelSuccession(S), 'ok');
  assert.equal(S.owner.succession, null);
  api.nameHeir(S, 'Robin Morgan');
  api.jumpTo(S, api.SEASON_TICKS);
  const cash = S.finance.ownerCash;
  api.advance(S); // the rollover
  assert.equal(S.owner.name, 'Robin Morgan');
  const e = S.events.find(x => x.type === 'succession');
  assert(e.planned && Math.abs(e.tax - Math.round(cash * .1 * 100) / 100) < .01);
});

test('owner: a hometown club starts warmer; moving it away hurts more; an open-market hometown is an option', () => {
  const { api } = load();
  assert(api.claimClub && true);
  // Open markets are hometowns too.
  const u = claimed({ hometown: 'toronto' }, 69);
  assert.equal(u.S.owner.hometown, 'toronto');
  assert(u.api.ownerView(u.S).includes('It has no club'));
  // Filing to leave your hometown costs 10 more mood than filing from elsewhere.
  const leave = h => { const r = ready(); r.S.owner = { name: 'P', fortune: 'family', hometown: h, age: 50, ageSeason: 1, since: 1, reputation: 'clean', stance: 'silent', rival: null, outreach: 0, succession: null, past: [] };
    const m = r.S.stadium.homeMood; assert.equal(r.api.fileRelocation(r.S, siteIn(r.S, 'toronto').id), 'ok'); return { r, drop: m - r.S.stadium.homeMood }; };
  const home = leave('cincinnati'), away = leave('buffalo');
  assert.equal(home.drop - away.drop, 10);
  // Moving to your hometown: the new city starts 8 warmer.
  const back = leave('toronto');
  assert(runVote(back.r.api, back.r.S).passed);
  finishBuild(back.r.api, back.r.S);
  assert.equal(back.r.S.stadium.homeMood, 75 + 8);
});

test('settings: Start new save is offered and asks before replacing an owned season', () => {
  const { api, S } = owned(31);
  const { html } = load();
  assert(html.includes('id="newSave"'));
  const dialog = api.confirmHtml(S, { kind: 'newSave' });
  assert(dialog.includes('Start a new save?') && dialog.includes('confirmGo') && dialog.includes('confirmBack'));
  const fresh = api.newSave(32);
  assert.notEqual(fresh.saveId, S.saveId);
  assert.equal(fresh.club, null);
});

// ---- Gridiron Empire: the NGA, its default clubs, and the main menu --------
const NGA = {
  'AGC East': ['Buffalo Thunder', 'Miami Makos', 'New England Admirals', 'New York Express'],
  'AGC North': ['Baltimore Blueclaws', 'Cincinnati Centurions', 'Cleveland Bulldogs', 'Pittsburgh Riveters'],
  'AGC South': ['Houston Apollos', 'Indianapolis Mustangs', 'Jacksonville Snappers', 'Tennessee Ramblers'],
  'AGC West': ['Denver Bobcats', 'Kansas City Scouts', 'Las Vegas Desperados', 'Los Angeles Aftershocks'],
  'NGC East': ['Dallas Toros', 'New York Sentinels', 'Philadelphia Hornets', 'Washington Bombardiers'],
  'NGC North': ['Chicago Tigers', 'Detroit Voyageurs', 'Green Bay Pikes', 'Minnesota Mammoths'],
  'NGC South': ['Atlanta Phoenix', 'Carolina Copperheads', 'New Orleans Herons', 'Tampa Bay Tridents'],
  'NGC West': ['Arizona Diablos', 'Los Angeles Grizzlies', 'San Francisco Golden Eagles', 'Seattle Sockeye'],
};

test('a new league is the NGA: two conferences, eight divisions, and the official default clubs', () => {
  const { api } = load();
  const S = api.newSave(33);
  api.applyIdentity(S);
  assert.equal(api.league.name, 'National Gridiron Association');
  assert.deepEqual(api.CONFERENCES.map(c => c.id + ' ' + c.name), ['AGC American Gridiron Conference', 'NGC National Gridiron Conference']);
  const got = Object.fromEntries(api.groups.map(g => [api.divisionName(g[0]), g.map(t => api.teamName(t.id)).sort()]));
  assert.deepEqual(got, NGA);
  assert.equal(api.teamName('club-06'), 'Cincinnati Centurions', 'ids stay put: club-06 is still Cincinnati');
  for (const key of ['nickname', 'abbr']) assert.equal(new Set(api.clubs.map(t => t[key])).size, 32, 'every ' + key + ' is unique');
  const ny = api.clubs.filter(t => t.marketId === 'new-york'), la = api.clubs.filter(t => t.marketId === 'los-angeles');
  assert.deepEqual(ny.map(t => [t.conference, t.abbr, t.nickname]), [['AGC', 'NYE', 'Express'], ['NGC', 'NYK', 'Sentinels']]);
  assert.deepEqual(la.map(t => [t.conference, t.abbr, t.nickname]), [['AGC', 'LAA', 'Aftershocks'], ['NGC', 'LAG', 'Grizzlies']]);
  assert.deepEqual(api.validateSave(S), []);
});

test('the league final is the Leagues’ Cup, numbered by season, and collective names read right', () => {
  const { api } = load();
  assert.equal(api.CHAMPIONSHIP, 'Leagues’ Cup');
  assert.equal(api.ROUND_NAMES.at(-1), 'Leagues’ Cup');
  assert.equal(api.weekLabel(24), 'the Leagues’ Cup');
  assert.deepEqual(['Buffalo Thunder', 'New York Express', 'Seattle Sockeye', 'Atlanta Phoenix', 'Dallas Toros', 'San Francisco Golden Eagles'].map(api.possessive),
    ['Buffalo Thunder’s', 'New York Express’s', 'Seattle Sockeye’s', 'Atlanta Phoenix’s', 'Dallas Toros’', 'San Francisco Golden Eagles’']);
  const S = api.newSave(34); S.club = 'club-06';
  while (api.cur(S).tick < 24) api.advance(S);
  const P = api.cur(S).postseason;
  assert.deepEqual(Object.keys(P.seeds), ['AGC', 'NGC']);
  assert.equal(P.rounds[3].name, 'Leagues’ Cup LXI');
  assert.equal(S.cupHosts[1], 'club-25', 'Cup LXI was awarded to Atlanta');
  const stadium = venue(S, 'club-25').stadium;
  assert(S.league.news.some(n => n.text === api.teamName(P.champion) + ' win Leagues’ Cup LXI at ' + stadium + ' in Atlanta, ' + n.text.split(', ').at(-1)), 'the champion is in the news');
  const st = api.playoffStatus(S, P.champion);
  assert.equal(st.finish, 'Won the Leagues’ Cup');
});

test('v32 save upgrades to v33: NGA conferences and final, new default names, and the player’s own names kept', () => {
  const { api } = load();
  const old = JSON.parse(v32Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert.deepEqual(api.validateSave(S), []);
  const P = S.seasons[0].postseason;
  assert.deepEqual(Object.keys(P.seeds), ['AGC', 'NGC']);
  assert.deepEqual(P.seeds.AGC, old.seasons[0].postseason.seeds.Charter, 'the seeds themselves do not change');
  assert.equal(P.rounds[3].name, 'Leagues’ Cup LXI');
  assert.equal(P.champion, old.seasons[0].postseason.champion);
  api.applyIdentity(S);
  assert.equal(api.teamName('club-06'), 'Cincinnati Centurions', 'a club on its default takes the new name');
  assert.equal(api.teamName('club-01'), 'Buffalo Thunder', 'a recolor that carried the old nickname along takes the new one');
  assert.equal(api.byId.get('club-01').primary, '#102a43', 'and keeps its colors');
  assert.equal(api.teamName('club-22'), 'Detroit Tigers', 'a name the player chose stays');
  assert.equal(api.teamName('club-21'), 'Chicago Cyclones', 'Chicago yields Tigers to Detroit and keeps its old name');
  assert.equal(new Set(api.clubs.map(t => t.nickname)).size, 32);
  assert.deepEqual([api.byId.get('club-04').abbr, api.byId.get('club-18').abbr], ['NYE', 'NYK']);
  const strip = x => { const y = pre71(x); unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; delete y.brands; for (const s of y.seasons) if (s.postseason) { delete s.postseason.seeds; delete s.postseason.rounds[3].name; } return unrecord(y); };
  assert.deepEqual(strip(S), strip(old), 'rosters, results, finances and history are untouched');
  api.playWeek(S);
  assert.deepEqual(api.validateSave(S), []);
});

test('v32 upgrade: moves and finishes logged under the old conferences and final read in NGA terms', () => {
  const { api } = load();
  const old = JSON.parse(v32Save);
  old.relocations.push({ season: 2, club: 'club-02', from: { market: 'Miami', marketId: 'miami', nickname: 'Barracuda', abbr: 'MIA', conference: 'Charter', division: 'East' },
    to: { market: 'San Antonio', marketId: 'san-antonio', nickname: 'Barracuda', abbr: 'SA', conference: 'Union', division: 'South' },
    swap: { club: 'club-26', to: { conference: 'Charter', division: 'East' } }, destination: { id: 'san-antonio' } });
  old.history.push({ season: 0, club: 'club-06', record: [15, 2, 0], finish: 'Won the Championship Game', champion: 'club-06' });
  old.events.push({ id: old.nextEventId++, season: 1, week: 24, type: 'relocated', from: 'Miami Barracuda', to: 'San Antonio Barracuda', division: 'Union South' });
  const S = api.upgrade(old).save;
  const mv = S.relocations.at(-1);
  assert.deepEqual([mv.from.conference, mv.to.conference, mv.swap.to.conference], ['AGC', 'NGC', 'AGC']);
  assert.equal(mv.to.nickname, 'Makos', 'a club that moved under its old default name moves under the new one');
  assert.equal(S.history.at(-1).finish, 'Won the Leagues’ Cup');
  assert.equal(S.events.at(-1).division, 'NGC South');
  assert.equal(S.events.at(-1).from, 'Miami Barracuda', 'what was written at the time stays as written');
  api.applyIdentity(S);
  assert.equal(api.teamName('club-02'), 'San Antonio Makos');
  assert.equal(api.divisionName(api.byId.get('club-26')), 'AGC East');
});

test('every older save still upgrades into the NGA', () => {
  const { api } = load();
  for (const raw of [v1Save, v10Save, v20Save, v25Save, v31Save, v32Save, v33Save]) {
    const S = api.upgrade(JSON.parse(raw)).save;
    assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
    assert.deepEqual(api.validateSave(S), []);
    api.applyIdentity(S);
    assert(api.clubs.every(t => ['AGC', 'NGC'].includes(t.conference)));
  }
});

test('main menu: shows at launch, Continue is off with no franchise, New Game goes to club selection', () => {
  const { api, elements } = load();
  assert.equal(api.menu(), true, 'the title screen comes first');
  assert.equal(elements.get('#mainMenu').hidden, false);
  const html = api.menuActionsHtml();
  for (const label of ['Continue', 'New Game', 'Load Game', 'Settings']) assert(html.includes('>' + label + '<'), label);
  assert(/id="menuContinue" disabled/.test(html), 'nothing to continue yet');
  assert(/id="menuNew" class="lead"/.test(html), 'New Game leads when there is nothing to continue');
  const before = api.live().save.saveId;
  api.startNewGame();
  assert.equal(api.menu(), false, 'the desk opens');
  assert.equal(elements.get('#mainMenu').hidden, true);
  assert.notEqual(api.live().save.saveId, before, 'a fresh league');
  assert.equal(api.live().save.club, null, 'with the franchise still to choose');
});

test('main menu: Continue resumes the saved season, and Return to main menu comes back to it', () => {
  const { api: maker } = load();
  const S = maker.newSave(35); S.club = 'club-04';
  for (let i = 0; i < 3; i++) maker.advance(S);
  const { api, elements, storage } = load({ storage: memoryStorage({ 'cgl.save.default': JSON.stringify(S) }) });
  assert.equal(api.menu(), true);
  const html = api.menuActionsHtml();
  assert(/id="menuContinue" class="lead">Continue<small>New York Express, season 1/.test(html), html);
  api.closeMenu();
  assert.equal(api.menu(), false);
  assert.equal(api.live().save.saveId, S.saveId, 'the same season');
  const dialog = api.confirmHtml(api.live().save, { kind: 'menu' });
  assert(dialog.includes('Return to the main menu?') && dialog.includes('is saved in this browser') && dialog.includes('confirmGo'));
  assert(elements.get('#settingsMenu') && api.live().save.club === 'club-04');
  api.openMenu();
  assert.equal(api.menu(), true);
  assert(JSON.parse(storage.data.get('cgl.save.default')).saveId === S.saveId, 'still saved under the same key');
  api.menuUi.panel = 'new';
  const warn = api.menuPanelHtml();
  assert(warn.includes('Start a new game?') && warn.includes('New York Express') && warn.includes('menuNewGo') && warn.includes('menuBack'), 'New Game warns before replacing a franchise');
  api.menuUi.panel = 'settings';
  const set = api.menuPanelHtml();
  assert(set.includes('id="menuTheme"') && set.includes('menuTeams'));
});

test('main menu: Load Game reads a saved copy, asking first when it would replace a franchise', async () => {
  const { api: maker } = load();
  const A = maker.newSave(36); A.club = 'club-18';
  const B = maker.newSave(37); B.club = 'club-30';
  const { api, elements } = load({ storage: memoryStorage({ 'cgl.save.default': JSON.stringify(A) }) });
  const picker = elements.get('#seasonFile');
  picker.files = [{ text: async () => JSON.stringify(B) }];
  await picker.onchange();
  assert.equal(api.menuUi.panel, 'load');
  assert.equal(api.pending().saveId, B.saveId);
  const ask = api.menuPanelHtml();
  assert(ask.includes('New York Sentinels') && ask.includes('Los Angeles Grizzlies') && ask.includes('menuLoadYes'), ask);
  picker.files = [{ text: async () => 'not a save' }];
  await picker.onchange();
  assert.equal(api.menuUi.panel, 'notice');
  assert(api.menuPanelHtml().startsWith('<p>Could not load that file'));
  const { api: empty, elements: els } = load();
  const p2 = els.get('#seasonFile');
  p2.files = [{ text: async () => JSON.stringify(B) }];
  await p2.onchange();
  assert.equal(empty.menu(), false, 'with nothing to lose it opens straight away');
  assert.equal(empty.live().save.saveId, B.saveId);
});

// ---- Club art: default logos and wordmarks ---------------------------------
const ART = { logo: 'assets/clubs/club-01-logo.webp?v=1', wordmark: 'assets/clubs/club-01-wordmark.webp?v=1' };

test('club art shows while the look is the default: a new name retires the wordmark, new colors retire both, the originals bring them back', () => {
  const { api, S } = owned(40);
  api.CLUB_ART['club-01'] = { ...ART };
  api.applyIdentity(S);
  assert.equal(api.defaultArt('club-01', 'logo'), ART.logo);
  assert(api.wordmarkHtml('club-01').includes('alt="Thunder"'));
  assert(api.chipHtml('club-01', '', S).includes(ART.logo), 'the logo is the club’s chip everywhere');
  assert.equal(api.defaultArt('club-02', 'logo'), null, 'a club without files keeps its colors');
  assert.deepEqual(api.artRetired(S, 'club-01', { ...api.brandOf('club-01'), nickname: 'Storm' }), [], 'a new name asks nothing');
  assert.deepEqual(api.artRetired(S, 'club-01', { ...api.brandOf('club-01'), primary: '#226622' }), ['logo', 'wordmark']);
  assert.equal(api.customizeClub(S, 'club-01', { ...api.brandOf('club-01'), nickname: 'Storm' }), 'ok');
  assert.equal(api.defaultArt('club-01', 'logo'), ART.logo, 'the logo stays through a rename');
  assert.equal(api.wordmarkHtml('club-01'), '', 'the wordmark spells the old name, so it goes');
  assert.deepEqual(api.artRetired(S, 'club-01', { ...api.brandOf('club-01'), primary: '#226622' }), ['logo']);
  assert.equal(api.customizeClub(S, 'club-01', { ...api.brandOf('club-01'), primary: '#226622' }), 'ok');
  assert.equal(api.logoSrc('club-01', S), null);
  assert(!api.brandPreviewHtml(S, api.brandOf('club-01'), 'club-01').includes('assets/clubs'));
  assert.equal(api.undoCustom(S, 'club-01'), 'ok');
  assert.equal(api.defaultArt('club-01', 'logo'), ART.logo, 'back to the originals, back come the logo');
  assert(api.wordmarkHtml('club-01').includes(ART.wordmark), 'and the wordmark');
  assert(api.brandPreviewHtml(S, { ...api.brandOf('club-01'), primary: '#226622' }, 'club-01').indexOf('assets/clubs') < 0, 'the preview shows a recolor without the art');
  assert.deepEqual(api.validateSave(S), [], 'nothing about the art is saved');
});

test('club art: an uploaded logo wins, and the recolor prompt and the notes say what goes', () => {
  const { api, S } = owned(41);
  api.CLUB_ART['club-01'] = { ...ART };
  api.applyIdentity(S);
  assert(api.artNoteHtml(S, 'club-01').includes('logo and wordmark'));
  assert.equal(api.artNoteHtml(S, 'club-03'), '');
  const dialog = api.confirmHtml(S, { kind: 'art', club: 'club-01', retired: ['logo', 'wordmark'] });
  assert(dialog.includes('Change the Thunder’s colors?') && dialog.includes('logo and wordmark are drawn') && dialog.includes('Keep current colors') && dialog.includes('confirmGo'));
  api.CLUB_ART['club-04'] = { wordmark: 'assets/clubs/club-04-wordmark.webp?v=1' };
  assert(api.confirmHtml(S, { kind: 'art', club: 'club-04', retired: ['wordmark'] }).includes('Change the Express’s colors?'));
  assert.equal(api.setLogo(S, 'club-01', PNG), 'ok');
  assert.equal(api.logoSrc('club-01', S), PNG, 'the uploaded logo, not the default');
  assert.deepEqual(api.artRetired(S, 'club-01', { ...api.brandOf('club-01'), primary: '#226622' }), ['wordmark'], 'only the wordmark is at stake');
  assert(api.artNoteHtml(S, 'club-01').includes('Thunder wordmark is'));
});

test('club art: all 32 original identities have distinct scenery and rebrands retire it', () => {
  const { api } = loadWithArt();
  const scenes = new Set();
  for (const [id, team] of api.byId) {
    const art = api.franchiseArt(id);
    assert(art.startsWith('<svg') && art.endsWith('</svg>'), id);
    assert(!/NaN|undefined|<script/i.test(art), id);
    scenes.add(art.replaceAll(id, 'club'));
    const nickname = team.nickname;
    team.nickname = 'Custom';
    assert.equal(api.franchiseArt(id), '');
    team.nickname = nickname;
  }
  assert.equal(scenes.size, 32);
});

test('club art: the shipped list points at files beside the page, each path carrying its hash', () => {
  const { api } = loadWithArt();
  const root = path.join(__dirname, '..'), crypto = require('crypto');
  for (const [id, art] of Object.entries(api.CLUB_ART)) {
    assert(api.byId.has(id), id + ' is a club');
    for (const [kind, src] of Object.entries(art)) {
      assert(['logo', 'wordmark'].includes(kind), id + ' ' + kind);
      const [file, v] = src.split('?v=');
      assert.equal(file, 'assets/clubs/' + id + '-' + kind + '.webp');
      const bytes = fs.readFileSync(path.join(root, file));
      assert.equal(crypto.createHash('sha1').update(bytes).digest('hex').slice(0, 8), v, file + ' matches its hash');
    }
  }
  const agc = api.clubs.filter(t => t.conference === 'AGC');
  assert(agc.length === 16 && agc.every(t => api.CLUB_ART[t.id]?.logo && api.CLUB_ART[t.id]?.wordmark), 'every AGC club has a logo and a wordmark');
});

test('club art shows inside the Claude viewer too: the artifact is published with assets/ beside the page', () => {
  const { api } = load({ window: { claude: {} } });
  const S = api.newSave(42); S.club = 'club-06';
  api.CLUB_ART['club-01'] = { ...ART };
  api.applyIdentity(S);
  assert.equal(api.defaultArt('club-01', 'logo'), ART.logo);
  assert(api.wordmarkHtml('club-01').includes(ART.wordmark));
});

test('choose your club: a logo card per club, by division, and picking one fills in the claim', () => {
  const { api, elements } = load();
  api.CLUB_ART['club-06'] = { logo: 'assets/clubs/club-06-logo.webp?v=1', wordmark: 'assets/clubs/club-06-wordmark.webp?v=1' };
  const html = api.ownershipDesk();
  assert.equal((html.match(/data-claimpick=/g) || []).length, 32);
  assert(html.includes('id="claimTeam"') && html.includes('AGC North') && html.includes('NGC West'));
  assert(html.includes('assets/clubs/club-06-logo.webp') && !html.includes('club-06-wordmark'), 'cards carry the logo, not the wordmark');
  api.pickClaim('club-06');
  assert.equal(api.ownerUi().club, 'club-06');
  assert.equal(elements.get('#claimTeam').value, 'club-06');
  assert.equal(elements.get('#claimPicked').textContent, 'Cincinnati Centurions');
  assert(api.claimPickerHtml().includes('data-claimpick="club-06" aria-pressed="true"'));
});

test('football pages: depth chart by pane, trade targets as cards, staff instructions as chips, scores as bugs', () => {
  const { api, S } = ownedLive();
  for (let i = 0; i < 3; i++) api.advance(S);
  let html = api.depthView();
  assert.equal((html.match(/data-dpane=/g) || []).length, api.DEPTH_PANES.length);
  assert(html.includes('class="dpos"') && html.includes('data-dir="rosterMoves"') && html.includes('Medical report'));
  api.depthUi.pane = 'practice';
  html = api.depthView();
  assert(html.includes('data-promote=') && !html.includes('class="dpos"'), 'the practice squad pane shows only the practice squad');
  api.depthUi.pane = 'offense';
  html = api.tradesView();
  if (api.tradeWindow(S)) assert(html.includes('data-quote="') && html.includes('data-scout="QB"'), 'targets ask for a price from their card');
  assert(html.includes('class="pickchip'));
  html = api.staffView();
  for (const key of ['focus', 'approach', 'tradeAuthority', 'approvalOver']) assert(html.includes('data-dir="' + key + '"'), key);
  assert.equal((html.match(/data-dir="tradeAuthority"[^>]*aria-pressed="true"/g) || []).length, 1, 'one trade setting is on');
  html = api.scoreboard();
  assert(html.includes('class="sbug') && html.includes('data-week="1"') && html.includes('class="sbug mine"'));
  assert(!/<script|onerror/i.test(html + api.depthView() + api.staffView()));
});

test('playoff bracket: today’s field in the season, then every round filled in as it is played', () => {
  const { api, S } = owned(77);
  for (let i = 0; i < 6; i++) api.advance(S);
  let B = api.bracketOf(S);
  assert(B.projected && !B.settled && B.played === 0);
  for (const C of B.conferences) {
    assert.equal(C.rounds[0].filter(Boolean).length, 3, 'three Wild Card games are known from today\'s seeds');
    assert.deepEqual(C.rounds.slice(1).map(r => r.filter(Boolean).length), [0, 0]);
  }
  let html = api.bracketView(S);
  assert(html.includes('if the season ended today') && html.includes('First-round bye'));
  assert.equal((html.match(/class="br-game open/g) || []).length, 7, 'divisional, conference and final slots are open');
  api.jumpTo(S, 20);
  B = api.bracketOf(S);
  assert(B.projected && B.settled && api.bracketView(S).includes('The seeds are set.'));
  while (api.now(S) < 22 || !api.cur(S).postseason?.champion) {
    const before = api.cur(S).postseason?.rounds.length ?? 0;
    api.advance(S);
    B = api.bracketOf(S);
    assert(!B.projected && B.played === before + 1);
    html = api.bracketView(S);
    const played = B.conferences.flatMap(C => C.rounds.slice(0, Math.min(B.played, 3)).flat());
    assert(played.every(g => g && g.score), 'played rounds show scores');
    if (B.played < 3) for (const C of B.conferences) assert(C.rounds[B.played].every(g => g && !g.score), 'the next round is drawn');
    if (B.played >= 4) break;
  }
  assert(B.champion && html.includes('champions') && html.includes('The postseason is over.'));
  const fin = B.final;
  assert.equal(B.champion, fin.score[0] > fin.score[1] ? fin.home : fin.away);
  assert(!/<script|onerror/i.test(html));
  api.jumpTo(S, 48);
  api.jumpTo(S, 62); // into the next season
  if (api.cur(S).number > 1) {
    api.bracketUi.season = 1;
    assert(api.bracketView(S).includes('data-bseason="1" aria-pressed="true"'), 'last season\'s bracket stays in reach');
    api.bracketUi.season = null;
  }
});

test('owner desk: team and owner balances are separate, and a tied game counts in the standings', () => {
  const { api, S } = ownedLive();
  S.finance.clubCash = 25;
  S.finance.ownerCash = 700;
  let html = api.ownershipDesk();
  assert(html.includes('<dt>Team cash</dt><dd>$25.0M</dd>'));
  assert(html.includes('<dt>Owner cash</dt><dd>$700.0M</dd>'));
  const s = api.cur(S);
  api.advance(S);
  const game = s.weeks[0].find(g => g.home === S.club || g.away === S.club);
  assert(game && game.score);
  game.score = [17, 17];
  html = api.ownershipDesk();
  const row = html.split('<tr class="me">')[1].split('</tr>')[0];
  assert(row.includes('<td>0</td><td>0</td><td>1</td><td>0</td><td>T1</td>'));
});

test('owner desk: upcoming matchup, division standings and staff reports grouped by week', () => {
  const { api, S } = ownedLive();
  for (let i = 0; i < 4; i++) api.advance(S);
  const html = api.ownershipDesk();
  assert(html.includes('class="dk-hero"') && html.includes('Next opponent') && html.includes('Last game'));
  assert.match(html, /<span class="dk-wl [wlt]">[WLT]<\/span>/);
  const ladder = html.slice(html.indexOf('class="dk-division"'), html.indexOf('</table>'));
  assert.equal((ladder.match(/<th scope="row">/g) || []).length, 4);
  assert.equal((ladder.match(/class="me"/g) || []).length, 1);
  for (const label of ['Division standings','Game day','Head coach','Team cash','Owner cash','Cap space','Fan approval','Offense','Defense']) assert(html.includes(label), label);
  assert(html.includes('data-tab="standings"') && html.includes('data-tab="news"'));
  if (S.events.length) assert(html.includes('class="dk-feed"') && html.includes('<h3>After W'), 'reports grouped under the week');
  assert.deepEqual(api.eventTag({ type: 'injury' }).slice(1), ['Injury', 'inj']);
  assert.equal(api.eventTag({ type: 'faSigned' })[1], 'Contracts');
  assert.equal(api.eventTag({ type: 'somethingNew' })[1], 'Report');
  const disc = api.crestHtml('club-20');
  assert(disc.includes('class="crest') && (disc.includes('<img') || disc.includes('>' + api.clubs.find(t => t.id === 'club-20').abbr + '<')), 'a logo, or a disc with the abbreviation');
  assert(!/<script|onerror/i.test(html));
});

test('choose your club: a scouting card for the pick, and a second step for the owner', () => {
  const { api } = load();
  let html = api.ownershipDesk();
  assert(html.includes('Select franchise') && html.includes('data-claimstep="owner" disabled'), 'step two waits for a pick');
  api.pickClaim('club-06');
  html = api.ownershipDesk();
  assert(html.includes('class="cscout"') && html.includes('Centurions') && html.includes('Offense') && html.includes('Cap room'));
  const rivals = html.slice(html.indexOf('Division rivals'), html.indexOf('</aside>'));
  for (const abbr of ['BAL', 'CLE', 'PIT']) assert(rivals.includes(abbr), 'AGC North rival ' + abbr);
  assert(!rivals.includes('GB') && !rivals.includes('CHI'), 'no NGC North club among the rivals');
  assert.equal((html.match(/data-division="AGC">/g)||[]).length,4);
  assert.equal((html.match(/data-division="NGC" hidden/g)||[]).length,4);
  api.pickClaim('club-22');
  html = api.ownershipDesk();
  assert(html.includes('data-conference="NGC" aria-pressed="true"'));
  assert.equal((html.match(/data-division="NGC">/g)||[]).length,4);
  assert(html.includes('Detroit Voyageurs'));
  api.ownerUi().step = 'owner';
  html = api.ownershipDesk();
  assert(html.includes('id="claim"') && html.includes('data-fortune='));
  api.ownerUi().fortune = 'family';
  api.ownerUi().reputation = 'giver';
  assert(api.ownershipDesk().includes('Starting cash · $460M'));
  api.ownerUi().reputation = 'scandal';
  assert(api.ownershipDesk().includes('Starting cash · $600M'));
  api.ownerUi().step = 'club';
});

test('game day: both clubs either side of the score, live then final, with logo and wordmark where there is art', () => {
  const { api } = load();
  api.CLUB_ART['club-01'] = { ...ART };
  const B = { home: 'club-06', away: 'club-01', neutral: false, ot: true, score: [24, 27], plays: [{ score: [0, 3] }, { score: [24, 27] }] };
  const before = api.matchupHtml(B, 0), live = api.matchupHtml(B, 1), done = api.matchupHtml(B, 2);
  assert(before.includes('Kickoff') && before.includes('<b>0</b><i>–</i><b>0</b>'));
  assert(live.includes('Live') && live.includes('<b>3</b><i>–</i><b>0</b>'), 'away first, as on the scoreboard');
  assert(done.includes('Final · OT') && done.includes('<b>27</b><i>–</i><b>24</b>'));
  assert(done.includes(ART.logo) && done.includes(ART.wordmark), 'Buffalo shows its art');
  assert(done.includes('<strong>Centurions</strong>'), 'Cincinnati, with no files, shows its name');
});

test('the champion: a card on the desk and with the final once the Leagues’ Cup is played', () => {
  const { api } = load();
  const S = api.save; S.club = 'club-06'; S.owner = null;
  assert.equal(api.championCardHtml(S), '');
  while (api.cur(S).tick < 24) api.advance(S);
  const P = api.cur(S).postseason, card = api.championCardHtml(S);
  assert(card.includes('Leagues’ Cup LXI champions') && card.includes('National Gridiron Association') && card.includes(api.byId.get(P.champion).market + ' beat the '));
  assert.equal(card.includes('Your franchise, your trophy.'), P.champion === 'club-06');
  assert(api.ownershipDesk().includes('<section class="champion"'), 'on the desk');
});

// Uniforms
const toOffseason = (api, S) => { api.claimClub(S, S.club ?? 'club-06', { name: 'Kit Owner', fortune: 'family' }); while (api.cur(S).tick < api.MILESTONES.review) api.advance(S); return S; };
const kitDraft = (api, id, f) => { const d = api.brandDraftOf(id); f(d.kits); d.kitsTouched = true; return d; };
// A design from a spot's gallery, by name, as the designer puts it in.
const spotOf = (api, piece, spot, name, base = 'p') => api.UNI.newSpot(piece, spot, api.UNI.findNamed(piece, spot, name), null, base);
// A designer button, as the page would have it.
const ueBtn = (ds, forWhat = 'brand') => ({ dataset: { uefor: forWhat, ...ds } });

test('uniforms: every club has valid default uniforms that differ around the league', () => {
  const { api } = load();
  const seen = new Set();
  for (const t of api.clubs) {
    const k = api.kitsOf(t.id);
    assert(api.kitsOk(k), t.id);
    assert(['alt1', 'alt2', 'alt3'].every(a => k[a] === null), 'no alternates by default');
    assert.equal(k.home.jersey.num, api.kitNumber(t.abbr), 'the number comes from the abbreviation');
    const H = k.home.helmet, J = k.home.jersey, P = k.home.pants;
    seen.add(JSON.stringify([H.crown, H.cage, J.spots.sleeves?.preset ?? (J.spots.shoulders ? 'loops' : null), J.nf, P.base, P.spots.stripe?.preset ?? null]));
  }
  assert(seen.size >= 10, 'the defaults vary: ' + seen.size);
});

test('uniforms: the drawing is one SVG of the four pieces, every design draws, and nothing from a save reaches it unchecked', () => {
  const { api } = load();
  const t = { primary: '#123456', secondary: '#abcdef', abbr: '<b>' };
  const k = api.kitsOf('club-06');
  k.home.helmet.logo.art = 'abbr';
  const svg = api.kitSvg(t, k, 'home', { mirror: true, label: 'A "quoted" label' });
  assert(svg.startsWith('<svg class="kit"') && svg.endsWith('</svg>'));
  assert(!svg.includes('<b>'), 'the abbreviation is cleaned and escaped');
  assert(svg.includes('>B</text>') && svg.includes('&quot;quoted&quot;'));
  for (const piece of ['helmet', 'jersey', 'pants', 'socks']) assert(svg.includes('data-piece="' + piece + '"'), piece);
  // Each drawing has ids of its own.
  const a = api.kitSvg(t, k, 'home'), b = api.kitSvg(t, k, 'home'), id = s => s.match(/id="(k\d+)j-garment"/)[1];
  assert.notEqual(id(a), id(b));
  assert.equal(a.replaceAll(id(a), 'X'), b.replaceAll(id(b), 'X'), 'the same drawing otherwise');
  // Every design in every spot, every crown stripe, decal, facemask, finish and number font draws, and stays valid.
  const U = api.UNI, logos = { logo: PNG, sub1: PNG, sub2: null };
  const draws = (x, what) => { assert(api.kitsOk(x), what); for (const o of [{}, { logos }]) assert(api.kitSvg(t, x, 'home', o).endsWith('</svg>'), what); };
  for (const [piece, defs] of [['jersey', U.JSPOTS], ['pants', U.PSPOTS]]) for (const [spot, def] of Object.entries(defs)) for (const item of def.all) {
    const x = api.cloneKits(k), l = U.newSpot(piece, spot, item, null, x.home[piece].base);
    if (def.max) x.home[piece].spots[spot] = [l]; else x.home[piece].spots[spot] = l;
    draws(x, piece + ' ' + spot + ' ' + item.name);
  }
  for (const [key, list] of [['crown', U.ENUMS.crown], ['decal', U.ENUMS.decal], ['cage', U.ENUMS.cage], ['finish', U.ENUMS.finish]])
    for (const v of list) { const x = api.cloneKits(k); x.home.helmet[key] = v; draws(x, 'helmet ' + key + ' ' + v); }
  for (let f = 0; f < U.FONTS.length; f++) { const x = api.cloneKits(k); x.home.jersey.nf = f; x.home.pants.nf = f; x.home.pants.num = '7'; draws(x, 'font ' + f); }
  for (const v of U.ENUMS.bands) { const x = api.cloneKits(k); x.home.socks.bands = v; draws(x, 'socks ' + v); }
});

test('uniforms: a set is valid only as the designer makes it: known designs, slots or colors, numbers in range', () => {
  const { api } = load();
  const k = api.kitsOf('club-06'), U = api.UNI;
  const bad = [x => { x.home.helmet.decal = 'Skull'; }, x => { x.home.jersey.spots.graphics = [{ cat: 'wings', preset: 99, colors: ['p', 'w'] }]; },
    x => { x.home.jersey.base = 'url(#x)'; }, x => { x.home.jersey.nsize = 40; }, x => { x.home.jersey.num = '123'; }, x => { x.home.jersey.word = '<script>'; },
    x => { x.home.helmet.logo.art = 'data:image/png;base64,AAAA'; }, x => { x.home.pants.logo = 'javascript:alert(1)'; }, x => { x.home.extra = 1; },
    x => { x.home.jersey.spots.sleeves = { ...spotOf(api, 'jersey', 'sleeves', 'Double'), colors: ['w', 'red'] }; }];
  for (const f of bad) { const x = api.cloneKits(k); f(x); assert.equal(api.kitsOk(x), false, String(f)); }
  // Cleaning keeps what is good and puts back the rest: out of range is held to the range, unknown designs go.
  const x = api.cloneKits(k);
  x.home.jersey.nsize = 40; x.home.jersey.word = 'A<b>C'; x.home.jersey.spots.graphics = [{ cat: 'wings', preset: 99 }, spotOf(api, 'jersey', 'graphics', 'Classic fan')];
  const c = api.cleanKits(x, k);
  assert.equal(c.home.jersey.nsize, U.RANGES.jersey.nsize[1]);
  assert.equal(c.home.jersey.word, 'AbC');
  assert.deepEqual(c.home.jersey.spots.graphics.map(l => l.cat + '/' + l.preset), ['wings/3']);
  assert(api.kitsOk(c));
  // A new design keeps the colors of the one it replaces; graphics take three at most.
  const old = { ...spotOf(api, 'jersey', 'sleeves', 'Double'), colors: ['a', 'k'] };
  assert.deepEqual(U.newSpot('jersey', 'sleeves', U.findNamed('jersey', 'sleeves', 'Triple'), old, 'p').colors, ['a', 'k']);
  const y = api.cloneKits(k); y.home.jersey.spots.graphics = Array.from({ length: 4 }, () => spotOf(api, 'jersey', 'graphics', 'Classic fan'));
  assert.equal(api.kitsOk(y), false);
  assert.equal(api.cleanKits(y, k).home.jersey.spots.graphics.length, 3);
});

test('uniforms: new uniforms alone are a cheap rebrand, once a season', () => {
  const { api } = load();
  const S = api.newSave(11); S.club = null;
  toOffseason(api, S);
  const cash = S.finance.ownerCash;
  const d = kitDraft(api, 'club-06', k => { k.home.helmet.decal = 'Bull horn'; k.home.jersey.spots.chest = spotOf(api, 'jersey', 'chest', 'Vertical pinstripes'); });
  const p = api.brandPlan(S, d);
  assert.equal(p.kind, 'uniform'); assert.equal(p.cost, api.BRAND_KIT_COST);
  assert.equal(api.rebrandClub(S, d), 'ok');
  assert.equal(S.finance.ownerCash, Math.round((cash - api.BRAND_KIT_COST) * 100) / 100);
  assert.equal(api.kitsOf('club-06').home.helmet.decal, 'Bull horn');
  assert.equal(S.brands.at(-1).kind, 'uniform');
  assert.equal(api.brandBlock(S), 'once', 'uniforms count as the season’s change');
  assert.deepEqual(api.validateSave(S), []);
});

test('uniforms: a draft that is not touched follows new colors and is not saved', () => {
  const { api } = load();
  const S = api.newSave(11); S.club = null;
  toOffseason(api, S);
  const d = api.syncKits('club-06', Object.assign(api.brandDraftOf('club-06'), { primary: '#0f5257', secondary: '#f2a541' }));
  const p = api.brandPlan(S, d);
  assert.equal(p.kind, 'look'); assert.equal(p.to.kits, undefined);
  assert.equal(api.rebrandClub(S, d), 'ok');
  assert.equal(api.byId.get('club-06').kits, undefined, 'still on default uniforms');
  assert.deepEqual(api.kitsOf('club-06'), api.defaultKits('club-06'));
});

test('uniforms: bad uniforms are refused, and a save carrying them fails validation', () => {
  const { api } = load();
  const S = api.newSave(11); S.club = null;
  toOffseason(api, S);
  const d = kitDraft(api, 'club-06', k => { k.home.helmet.decal = '<script>'; });
  assert.equal(api.brandPlan(S, d).error, 'kits');
  assert.equal(api.rebrandClub(S, d), 'kits');
  assert.equal(api.rebrandClub(S, kitDraft(api, 'club-06', k => { k.away.jersey.base = 'k'; })), 'ok');
  S.brands.at(-1).to.kits.away.jersey.base = 'url(evil)';
  assert(api.validateSave(S).some(e => e.includes('brand record')));
});

test('uniforms: Customize teams dresses an AI club for free, keeps it through a later recolor that week, and undoes it', () => {
  const { api, S } = owned();
  const d = kitDraft(api, 'club-01', k => { k.alt1 = api.altFrom(api.byId.get('club-01'), k); k.alt1.helmet.decal = 'Wing'; });
  assert.equal(api.customizeClub(S, 'club-01', d), 'ok');
  assert.equal(api.kitsOf('club-01').alt1.helmet.decal, 'Wing');
  assert.equal(api.customizeClub(S, 'club-01', { ...api.brandOf('club-01'), primary: '#0b3d91' }), 'ok');
  assert.equal(api.kitsOf('club-01').alt1.helmet.decal, 'Wing', 'the recolor kept the uniforms');
  assert.equal(api.byId.get('club-01').primary, '#0b3d91');
  assert.equal(api.undoCustom(S, 'club-01'), 'ok');
  assert.equal(api.byId.get('club-01').kits, undefined);
  assert.equal(api.customizeClub(S, 'club-06', kitDraft(api, 'club-06', k => { k.home.helmet.decal = 'Zeus bolt'; })), 'ok', 'the owner’s free setup covers uniforms too');
});

test('uniforms: alternates sell, every season the club has them, each a little less than the one before', () => {
  const { api } = load();
  const S = api.newSave(11); S.club = null;
  toOffseason(api, S);
  const before = api.brandLift(S);
  const d = kitDraft(api, 'club-06', k => { const t = api.byId.get('club-06'); for (const a of ['alt1', 'alt2', 'alt3']) k[a] = api.altFrom(t, k, a); });
  assert(api.brandView().length > 0);
  assert.equal(api.rebrandClub(S, d), 'ok');
  api.advance(S);
  while (api.cur(S).tick !== 0) api.advance(S);
  assert.deepEqual(api.ALT_KIT_LIFTS, [api.ALT_KIT_LIFT, .01, .005]);
  assert(Math.abs(api.brandLift(S) - (before + .03 + .035)) < .0051, 'first season: the new look and three alternates');
  const sets = api.kitsOf('club-06');
  assert.equal(new Set(['home', 'away', 'alt1', 'alt2', 'alt3'].map(x => sets[x].jersey.base)).size, 5, 'each new alternate starts in a body color of its own');
});

test('uniforms: simmed games are home against away; a game watched live wears what the owner picks, and the other club answers', () => {
  const { api, S } = owned();
  const home = api.byId.get('club-06');
  const other = api.clubs.find(t => t.conference !== home.conference);
  assert.deepEqual(api.gameKits('club-06', other.id), { home: 'home', away: 'away' });
  assert.equal(api.customizeClub(S, 'club-06', kitDraft(api, 'club-06', k => { k.alt1 = api.altFrom(home, k); })), 'ok');
  assert.deepEqual(api.gameKits('club-06', other.id), { home: 'home', away: 'away' }, 'an alternate is never worn unless picked');
  // Visitors whose away jersey matches the home jersey wear their home set instead.
  assert.equal(api.customizeClub(S, other.id, { ...kitDraft(api, other.id, k => { k.away.jersey.base = 'p'; k.home.jersey.base = 'w'; }), primary: home.primary, secondary: '#ffffff' }), 'ok');
  assert.equal(api.kitsOf('club-06').home.jersey.base, 'p');
  assert.equal(api.gameKits('club-06', other.id).away, 'home');
  // The owner picks: their club wears it, home or away, and the other club answers with what stands out against it.
  const alt = api.kitsOf('club-06').alt1.jersey.base;
  assert.equal(alt, 's');
  assert.deepEqual(api.gameKits('club-06', other.id, { club: 'club-06', set: 'alt1' }), { home: 'alt1', away: 'away' }, 'a primary-colored away stands out against the alternate');
  assert.deepEqual(api.gameKits(other.id, 'club-06', { club: 'club-06', set: 'alt1' }).away, 'alt1');
  assert.deepEqual(api.gameKits('club-06', other.id, { club: 'club-06', set: 'alt3' }), api.gameKits('club-06', other.id), 'a set the club does not have is ignored');
  const B = { home: 'club-06', away: other.id, neutral: false, ot: false, score: [7, 3], plays: [{ score: [7, 3] }], sets: { home: 'alt1', away: 'away' } };
  assert(api.matchupHtml(B, 1).includes('class="mu-kit"') && api.matchupHtml(B, 1).includes('Alternate 1 uniform'));
});

test('uniforms: Watch live asks what to wear, shows the other club answering each choice, and the broadcast wears it', () => {
  const { api, S } = owned();
  const home = api.byId.get('club-06');
  assert.equal(api.customizeClub(S, 'club-06', kitDraft(api, 'club-06', k => { k.alt1 = api.altFrom(home, k); k.alt1.name = 'Black Out'; })), 'ok');
  const g = api.nextOwnerGame(S), opp = g.home === 'club-06' ? g.away : g.home;
  assert(g && (g.home === 'club-06' || g.away === 'club-06'));
  const html = api.confirmHtml(S, { kind: 'wear' });
  assert(html.includes('data-wear="home"') && html.includes('data-wear="away"') && html.includes('data-wear="alt1"') && !html.includes('data-wear="alt2"'));
  assert(html.includes('Black Out') && html.includes(api.teamName(opp)));
  api.setWear('alt1');
  api.playWeek(S);
  assert.equal(api.broadcastGame().sets[g.home === 'club-06' ? 'home' : 'away'], 'alt1', 'the broadcast wears the pick');
  api.playWeek(S);
  const next = api.broadcastGame();
  assert.deepEqual(next.sets, api.gameKits(next.home, next.away), 'the next game, simmed, is back to home and away');
  assert(!Object.values(next.sets).includes('alt1'));
});

test('uniforms: the designer dresses the draft in place: spots from the gallery, colors, alternates, undo', () => {
  const { api } = load();
  const S = api.save; api.claimClub(S, 'club-06', { name: 'Kit Owner', fortune: 'family' });
  while (api.cur(S).tick < api.MILESTONES.review) api.advance(S);
  const html = api.brandView(), U = api.brandUi;
  assert(html.includes('data-ue="gallery"') && html.includes('Add an alternate') && html.includes('data-uefig="brand"'));
  const K = () => U.draft.kits[U.kitSet];
  // A spot: open its gallery, pick a design, recolor it, take it off, undo.
  assert.equal(U.kitSection.jersey, 'spots', 'the jersey opens on its spots');
  assert.equal(api.kitAction(ueBtn({ ue: 'section', key: 'spots' })), true);
  assert.equal(U.kitSection.jersey, null, 'a second tap closes it');
  api.kitAction(ueBtn({ ue: 'section', key: 'spots' }));
  api.kitAction(ueBtn({ ue: 'gallery', id: 'jersey:graphics:0' }));
  assert(api.brandView().includes('data-ue="pick" data-id="jersey:graphics:0"'), 'the gallery is open');
  api.kitAction(ueBtn({ ue: 'pick', id: 'jersey:graphics:0', tab: '0', i: '2' }));
  assert.equal(K().jersey.spots.graphics[0].cat, 'wings');
  assert.equal(U.kitGallery, null, 'picking closes the gallery');
  api.kitAction(ueBtn({ ue: 'val', path: 'jersey.spots.graphics.0.colors.0', v: 'a' }));
  assert.equal(K().jersey.spots.graphics[0].colors[0], 'a');
  api.kitAction(ueBtn({ ue: 'remove', id: 'jersey:graphics:0' }));
  assert.deepEqual(K().jersey.spots.graphics, []);
  api.kitAction(ueBtn({ ue: 'undo' }));
  assert.equal(K().jersey.spots.graphics[0].colors[0], 'a', 'undo puts it back');
  api.kitAction(ueBtn({ ue: 'redo' }));
  assert.deepEqual(K().jersey.spots.graphics, []);
  // Only what the designer offers goes in.
  assert.equal(api.kitAction(ueBtn({ ue: 'val', path: 'helmet.decal', v: 'Flames' })), true);
  assert.equal(K().helmet.decal, 'Flames');
  api.kitAction(ueBtn({ ue: 'val', path: 'helmet.decal', v: 'Skull' }));
  assert.equal(K().helmet.decal, 'Flames', 'only known options');
  api.kitAction(ueBtn({ ue: 'val', path: 'helmet.nothing', v: 'x' }));
  assert(!('nothing' in K().helmet));
  // A slider, the number, a toggle; a run of moves on one slider is one step back.
  assert.equal(api.kitInput('brand', 'jersey.nsize', '0.8', 'num'), true);
  api.kitInput('brand', 'jersey.nsize', '0.7', 'num');
  assert.equal(K().jersey.nsize, .7);
  assert.equal(api.kitInput('brand', 'jersey.nsize', '9', 'num'), false, 'out of range');
  assert.equal(api.kitInput('brand', 'jersey.num', 'a1b2c', 'text'), true);
  assert.equal(K().jersey.num, '12');
  api.kitInput('brand', 'pants.show', false, 'bool');
  assert.equal(K().pants.show, false);
  api.kitAction(ueBtn({ ue: 'undo' })); api.kitAction(ueBtn({ ue: 'undo' })); api.kitAction(ueBtn({ ue: 'undo' }));
  assert.deepEqual([K().pants.show, K().jersey.num, K().jersey.nsize], [true, api.kitNumber(api.byId.get('club-06').abbr), 1]);
  assert.equal(api.brandPlan(S, U.draft).kind, 'uniform', 'a rejected value takes no step back');
  // Alternates: add, take the home helmet, name, at most three, dropping moves the others up.
  assert.equal(api.kitAction(ueBtn({ ue: 'alt', v: 'add' })), true);
  assert.equal(U.kitSet, 'alt1');
  api.kitAction(ueBtn({ ue: 'val', path: 'helmet.decal', v: 'Wing' }));
  api.kitAction(ueBtn({ ue: 'copyhelmet' }));
  assert.equal(K().helmet.decal, 'Flames', 'the alternate took the home helmet');
  assert.equal(api.kitInput('brand', 'name', '  Black   <Out>  ', 'name'), true);
  assert.equal(K().name, 'Black Out');
  assert(api.brandView().includes('data-kind="name"') && api.brandView().includes('Black Out'));
  api.kitAction(ueBtn({ ue: 'alt', v: 'add' }));
  api.kitInput('brand', 'name', 'Throwback', 'name');
  api.kitAction(ueBtn({ ue: 'alt', v: 'add' }));
  assert.equal(U.kitSet, 'alt3');
  assert(!api.brandView().includes('Add an alternate'), 'no fourth');
  api.kitAction(ueBtn({ ue: 'alt', v: 'add' }));
  assert.equal(U.kitSet, 'alt3');
  U.kitSet = 'home';
  assert.equal(api.kitInput('brand', 'name', 'Home Sweet', 'name'), false, 'home and away keep their names');
  U.kitSet = 'alt1';
  api.kitAction(ueBtn({ ue: 'alt', v: 'drop' }));
  const k = U.draft.kits;
  assert.deepEqual([k.alt1.name, k.alt2.name, k.alt3], ['Throwback', '', null]);
  assert(api.kitsOk(k));
  assert(api.clubView().includes('kit-row compact'), 'club pages show the uniforms');
  // Looking around (pieces, sections, sets) changes nothing.
  const before = JSON.stringify(k);
  for (const ds of [{ ue: 'piece', v: 'helmet' }, { ue: 'section', key: 'logo' }, { ue: 'set', v: 'away' }, { ue: 'fine', id: 'helmet:logo' }]) api.kitAction(ueBtn(ds));
  assert.equal(JSON.stringify(U.draft.kits), before);
  assert(api.brandView().includes('Front / back'), 'the logo’s fine-tuning is open');
});

test('uniforms: a closed brand page shows the designer but changes nothing', () => {
  const { api } = load();
  const S = api.save; api.claimClub(S, 'club-06', { name: 'Kit Owner', fortune: 'family' });
  api.advance(S);
  assert(api.brandBlock(S));
  const html = api.brandView();
  assert(html.includes('data-ue="gallery"') && /data-ue="gallery" [^>]*disabled/.test(html));
  const before = JSON.stringify(api.brandUi.draft.kits);
  api.kitAction(ueBtn({ ue: 'val', path: 'helmet.decal', v: 'Flames' }));
  api.kitAction(ueBtn({ ue: 'alt', v: 'add' }));
  assert.equal(api.kitInput('brand', 'jersey.nsize', '0.8', 'num'), false);
  assert.equal(JSON.stringify(api.brandUi.draft.kits), before);
});

test('uniforms: any spot can take a color of its own, which stays put when the club recolors', () => {
  const { api, S } = owned();
  const d = kitDraft(api, 'club-01', k => { k.home.helmet.shell = '#2d6cdf'; k.home.jersey.sleeves = 'k'; k.home.helmet.crown = 'Outlined'; k.home.helmet.crownB = '#ffffff'; });
  assert.equal(api.customizeClub(S, 'club-01', d), 'ok');
  const svg = api.kitSvg(api.byId.get('club-01'), api.kitsOf('club-01'), 'home');
  assert(svg.includes('fill="#2d6cdf"') && svg.includes('fill="#ffffff"'), 'the shell, and the crown stripe’s second color');
  assert.equal(api.customizeClub(S, 'club-01', { ...api.brandOf('club-01'), primary: '#0b3d91' }), 'ok');
  const k = api.kitsOf('club-01');
  assert.equal(k.home.helmet.shell, '#2d6cdf', 'a color of its own does not follow the club');
  assert.equal(k.home.jersey.base, 'p', 'a slot does');
  assert(api.kitSvg(api.byId.get('club-01'), k, 'home').includes('fill="#0b3d91"'));
  assert(api.kitsOk(k));
  for (const bad of ['#12345', 'red', 'url(#x)']) {
    const x = api.cloneKits(k); x.home.helmet.shell = bad;
    assert.equal(api.kitsOk(x), false, bad);
  }
});

test('uniforms: the designer turns a slot into a color of its own, and back', () => {
  const { api } = load();
  const S = api.save; api.claimClub(S, 'club-06', { name: 'Kit Owner', fortune: 'family' });
  while (api.cur(S).tick < api.MILESTONES.review) api.advance(S);
  api.brandUi.kitPiece = 'helmet'; api.brandUi.kitSection = { ...api.brandUi.kitSection, helmet: 'shell' };
  const html = api.brandView();
  assert(html.includes('data-uepath="helmet.shell" data-kind="color"') && html.includes('Custom color'));
  assert.equal(api.kitInput('brand', 'helmet.shell', '#AABBCC', 'color'), true);
  assert.equal(api.brandUi.draft.kits.home.helmet.shell, '#aabbcc');
  assert.equal(api.kitInput('brand', 'helmet.finish', '#aabbcc', 'color'), false, 'only color spots take colors');
  assert.equal(api.kitInput('brand', 'helmet.shell', 'red', 'color'), false);
  api.kitAction(ueBtn({ ue: 'val', path: 'helmet.shell', v: 's' }));
  assert.equal(api.brandUi.draft.kits.home.helmet.shell, 's');
  api.brandUi.kitPiece = 'jersey'; api.brandUi.kitSection = { ...api.brandUi.kitSection, jersey: 'body' };
  assert(api.brandView().includes('Same as body'));
});

test('uniforms: two secondary logos per club, for the helmet, chest and hip, checked like the logo', () => {
  const { api, S } = owned();
  assert.equal(api.setLogo(S, 'club-01', PNG, 'sub1'), 'ok');
  assert.equal(api.setLogo(S, 'club-01', PNG, 'sub3'), 'invalid');
  assert.equal(api.setLogo(S, 'club-01', 'data:text/html;base64,AAAA', 'sub2'), 'badLogo');
  assert.equal(api.subLogoOf('club-01', 'sub1', S), PNG);
  assert.deepEqual(api.kitLogos('club-01', S), { logo: api.logoSrc('club-01', S), sub1: PNG, sub2: null, patch: null });
  assert.deepEqual(api.validateSave(S), []);
  // On the uniform: a spot set to a logo shows it; one set to a logo not uploaded shows nothing (the helmet, letters).
  const d = kitDraft(api, 'club-01', k => { k.home.jersey.logo = 'sub1'; k.home.pants.logo = 'sub2'; k.home.helmet.logo.art = 'sub2'; });
  assert.equal(api.customizeClub(S, 'club-01', d), 'ok');
  const t = api.byId.get('club-01'), svg = api.kitSvg(t, api.kitsOf('club-01'), 'home', { logos: api.kitLogos('club-01', S) });
  assert.equal(svg.split('<image').length - 1, 1, 'the chest logo, nothing at the hip');
  assert(svg.includes('>' + t.abbr + '</text>'), 'the helmet shows the letters');
  api.teamsUi().club = 'club-01'; api.teamsUi().key = '';
  assert(api.teamsView().includes('data-logopick="sub2"'));
  S.subLogos['club-01'].sub2 = 'javascript:alert(1)';
  assert(api.validateSave(S).some(e => e.includes('secondary logos')));
  delete S.subLogos['club-01'].sub2;
  assert.equal(api.clearLogo(S, 'club-01', 'sub1'), 'ok');
  assert.deepEqual(S.subLogos, {}, 'an empty entry goes');
  assert.equal(api.clearLogo(S, 'club-01', 'sub1'), 'unchanged');
});

test('uniforms: numbers are the lab’s digits in the chosen font, with up to two outlines, and names are checked', () => {
  const { api } = load();
  const t = { primary: '#123456', secondary: '#abcdef', abbr: 'CIN' };
  const k = api.kitsOf('club-06');
  assert.match(api.kitNumber('CIN'), /^[1-9]\d$/);
  const uses = s => (s.match(/<use href="#k\d+j-numShape"/g) ?? []).length;
  k.home.jersey.noutline = 'Double'; k.home.jersey.nshadow = 'None';
  const svg = api.kitSvg(t, k, 'home', { number: '27' });
  assert.equal(uses(svg), 3, 'the number and its two outlines');
  k.home.jersey.noutline = 'None';
  assert.equal(uses(api.kitSvg(t, k, 'home', { number: '27' })), 1);
  const fonts = [0, 3, 7].map(f => { const x = api.cloneKits(k); x.home.jersey.nf = f; return api.kitSvg(t, x, 'home').match(/<g id="k\d+j-numShape">([\s\S]*?)<\/g><linear/)[1]; });
  assert.equal(new Set(fonts).size, 3, 'each font draws its own digits');
  k.home.jersey.num = '';
  assert.equal(uses(api.kitSvg(t, k, 'home')), 1, 'no number, nothing drawn but the empty shape');
  for (const bad of ['x'.repeat(21), ' Padded', '<b>']) { const x = api.cloneKits(k); x.alt1 = api.cloneKits(k).home; x.alt1.name = bad; assert.equal(api.kitsOk(x), false, bad); }
  const x = api.cloneKits(k); x.home.name = 'Home'; assert(api.kitsOk(x)); assert.equal(api.cleanKits(x, k).home.name, '', 'home and away carry no name');
});

const v74Save = fs.readFileSync(path.join(FIX, 'v74-save.json'), 'utf8');
test('v74 save upgrades to v75: designed uniforms move to the Uniform Lab’s spots, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v74Save), S = api.upgrade(JSON.parse(v74Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 74 && m.to === 75));
  assert.deepEqual(api.validateSave(S), []);
  const was = old.brands.find(b => b.club === 'club-06').to.kits, now = S.brands.find(b => b.club === 'club-06').to.kits;
  assert(api.kitsOk(now));
  assert.equal(now.accent, was.accent);
  assert.deepEqual([now.alt1.name, now.alt2.name, now.alt3], ['Black Out', 'Throwback', null]);
  for (const set of ['home', 'away', 'alt1', 'alt2']) {
    const o = was[set], n = now[set];
    assert.deepEqual([n.helmet.shell, n.helmet.mask, n.jersey.base, n.jersey.nfill, n.pants.base], [o.helmet.shell, o.helmet.mask, o.jersey.base, o.jersey.num, o.pants.base], set + ' keeps its colors');
    assert.equal(n.jersey.num, api.kitNumber(old.brands.find(b => b.club === 'club-06').to.abbr), set + ' keeps its number');
  }
  const H = now.home;
  assert.deepEqual([H.helmet.finish, H.helmet.cage, H.helmet.crown, H.helmet.crownA, H.helmet.crownB, H.helmet.logo.art, H.helmet.logo.scale], ['Chrome', 'Heavy', 'Segmented', 'w', 'a', 'sub1', 120]);
  assert.deepEqual([H.jersey.collar, H.jersey.nf, H.jersey.noutline, H.jersey.ntrim, H.jersey.nouter, H.jersey.logo], [4, 3, 'Double', 'k', 'w', 'sub1']);
  assert.equal(H.jersey.spots.shoulders.cat, 'shoulder-yokes', 'the yoke takes the shoulders (the chevron has no room)');
  assert.deepEqual([H.jersey.spots.pattern.cat, H.jersey.spots.pattern.opacity, H.jersey.spots.pattern.colors[0]], ['body-textures', 85, 'k']);
  assert.deepEqual([H.pants.spots.graphics[0].cat, H.pants.spots.graphics[0].preset, H.pants.logo], [2, 8, 'logo'], 'the flame leg, the hip logo');
  assert.deepEqual([H.socks.upper, H.socks.lower], [was.home.pants.socks, 'w'], 'stirrups show the second color beneath');
  assert.equal(now.alt1.jersey.spots.sleeves.preset, 2, 'three sleeve stripes');
  assert.equal(now.alt1.jersey.spots.chest.cat, 'torso-striping');
  assert.deepEqual(now.alt1.pants.spots.stripe.colors.slice(0, 2), [was.alt1.pants.legsC, '#2d6cdf']);
  assert.equal(now.alt1.socks.bands, 'Triple');
  assert.equal(now.alt2.helmet.logo.art, 'star');
  const b = S.brands.find(x => x.club === 'club-01').to.kits;
  assert.deepEqual([b.home.helmet.shell, b.home.helmet.logo.art, b.home.helmet.crown], ['#2d6cdf', 'abbr', 'Outlined']);
  assert.deepEqual([b.away.jersey.sleeves, b.away.jersey.spots.pattern.preset, b.away.pants.spots.graphics[0].preset, b.away.socks.bands], ['k', 0, 0, 'Double']);
  const strip = x => { const y = unV75(JSON.parse(JSON.stringify(x))); for (const r of y.brands) if (r.to) delete r.to.kits; delete y.schemaVersion; delete y.migrations; return y; };
  assert.deepEqual(strip(S), strip(old));
  api.applyIdentity(S);
  assert.deepEqual(api.kitsOf('club-06'), now);
  assert(api.kitSvg(api.byId.get('club-06'), api.kitsOf('club-06'), 'home', { logos: api.kitLogos('club-06', S) }).includes('<image'));
  for (let i = 0; i < 3; i++) api.advance(S);
  assert.deepEqual(api.validateSave(S), []);
});

const v75Save = fs.readFileSync(path.join(FIX, 'v75-save.json'), 'utf8');
test('v75 save upgrades to v76: the salary scale is recalibrated to the steep curve, signed contracts keep their terms, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v75Save), S = api.upgrade(JSON.parse(v75Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 75 && m.to === 76));
  assert.deepEqual(api.validateSave(S), []);
  assert.equal(S.cap.scale, api.salaryScale(S.rosters, S.cap.limit));
  assert.notEqual(S.cap.scale, old.cap.scale);
  assert.deepEqual([S.cap.limit, S.cap.minSalary], [old.cap.limit, old.cap.minSalary]);
  for (const id of Object.keys(old.rosters)) for (const p of old.rosters[id]) assert.deepEqual(S.rosters[id].find(x => x.id === p.id).contract, p.contract, p.id + ' keeps his contract');
  const strip = x => { const y = JSON.parse(JSON.stringify(x)); delete y.cap.scale; delete y.cap.agencySince; delete y.schemaVersion; delete y.migrations; return y; };
  assert.deepEqual(strip(S), strip(old));
  // The league's market values still come to about its cap (94% before the minimum salary lifts the depth players).
  const all = Object.values(S.rosters).flat(), share = all.reduce((a, p) => a + api.marketValue(S, p), 0) / (Object.keys(S.rosters).length * S.cap.limit);
  assert(share > .9 && share < 1.02, String(share));
  for (let i = 0; i < 3; i++) api.advance(S);
  assert.deepEqual(api.validateSave(S), []);
});

test('pay climbs steeply with talent: a lineup of 90s costs about twice the cap, a 90 several times an 80, a 99 quarterback under a quarter of it', () => {
  const { api, S } = owned();
  const mv = (pos, rating, age = 26) => api.marketValue(S, { pos, rating, age, id: 'x' });
  let all90 = 0, all80 = 0;
  for (const [pos, count, starters] of api.positions) { all90 += starters * mv(pos, 90) + (count - starters) * S.cap.minSalary; all80 += starters * mv(pos, 80) + (count - starters) * S.cap.minSalary; }
  assert(all90 > 1.7 * S.cap.limit && all90 < 2.4 * S.cap.limit, 'all 90s: ' + all90);
  assert(all80 < S.cap.limit, 'all 80s fit: ' + all80);
  for (const pos of ['QB', 'DE', 'WR', 'LB', 'OG']) {
    assert(mv(pos, 90) > 2.3 * mv(pos, 80), pos + ': 90 against 80');
    assert(mv(pos, 80) > 2.5 * mv(pos, 70), pos + ': 80 against 70');
    assert(mv(pos, 99) < 1.4 * mv(pos, 90), pos + ': it levels off at the top');
  }
  assert(mv('QB', 99) < .25 * S.cap.limit && mv('QB', 99) > .18 * S.cap.limit, 'the best quarterback: ' + mv('QB', 99));
  assert(mv('QB', 90) > 1.5 * mv('DE', 90) && mv('DE', 90) > 1.5 * mv('RB', 90), 'quarterbacks, then pass rushers, then backs');
  assert.equal(mv('K', 70), S.cap.minSalary, 'an ordinary kicker plays for the minimum');
  assert(mv('QB', 90, 33) < .6 * mv('QB', 90), 'age still discounts');
});

test('picks are worth where they land: the order is known from the end of the regular season, guessed before it, and next year is a guess', () => {
  const { api, S } = owned(711);
  const first = id => S.picks.find(k => k.origin === id && k.round === 1);
  assert(api.slotValue(1) > 2.5 * api.slotValue(16) && api.slotValue(32) < .7 * api.slotValue(16), 'the top of the draft is worth far more');
  assert(api.slotValue(33) < api.slotValue(32) && api.slotValue(224) < 5, 'a second follows the last first, a late seventh is almost nothing');
  const early = api.clubs.map(t => api.pickOverall(S, first(t.id)));
  assert(Math.min(...early) > 6 && Math.max(...early) < 27, 'before a game is played every first is a guess near the middle');
  api.jumpTo(S, 21);
  const done = api.clubs.map(t => api.pickOverall(S, first(t.id))).sort((a, b) => a - b);
  assert.deepEqual(done, api.clubs.map((t, i) => i + 1), 'after the regular season the slots are the draft order');
  const worst = api.clubs.find(t => api.pickOverall(S, first(t.id)) === 1).id, best = api.clubs.find(t => api.pickOverall(S, first(t.id)) === 32).id;
  assert(api.pickWorth(S, first(worst)) > 4 * api.pickWorth(S, first(best)), 'the worst club’s first against the best club’s');
  assert(api.pickWorth(S, first(best)) < api.pickWorth(S, S.picks.find(k => k.origin === worst && k.round === 2)) * 1.4, 'a last first is not far above an early second');
});

test('stars cost what they are: a 90 runs about a top-twelve pick, franchise players half again, and a package can be three picks', () => {
  const { api, S } = owned(712);
  const v = (pos, rating) => api.playerValue({ pos, rating, age: 26 }, rating);
  assert(v('WR', 90) > api.slotValue(14) && v('WR', 95) > api.slotValue(6), 'stars against draft slots');
  assert(v('WR', 90) > 2.5 * v('WR', 80) && v('WR', 80) > 1.6 * v('WR', 70), 'the price climbs faster than the rating');
  assert(v('QB', 95) > 3 * api.slotValue(16), 'a great quarterback costs several firsts');
  let checked = 0;
  for (const t of api.clubs.filter(t => t.id !== 'club-06')) {
    const F = api.franchiseIds(S, t.id);
    for (const id of F) {
      const p = S.rosters[t.id].find(x => x.id === id);
      assert(!['K', 'P', 'LS'].includes(p.pos), 'no specialist is a franchise player');
      assert(p.pos === 'QB' ? p.rating >= 80 && p.age <= 32 : p.rating >= 88 && p.age <= 30, t.id + ' ' + p.pos);
      assert(api.sellerPremium(S, t.id, p) >= 1.15);
      checked++;
    }
    assert(S.rosters[t.id].filter(p => F.has(p.id) && p.pos !== 'QB').length <= 2);
  }
  assert(checked > 10, checked + ' franchise players');
  assert.equal(api.sellerPremium(S, 'club-06', S.rosters['club-06'][0]), 1, 'the owner prices his own players');
  // The owner's desk: a franchise star costs more than our first, and says so; a counter can name two or three picks.
  S.cap.carry['club-06'] = 100; // room for any contract, so the price is the question
  const depthOk = (id, p) => S.rosters[id].filter(x => x.pos === p.pos).length > api.positions.find(x => x[0] === p.pos)[2];
  const ours = api.ownedPicks(S), firstPick = api.pickWorth(S, ours.find(k => k.round === 1)), most = ours.map(k => api.pickWorth(S, k)).sort((a, b) => b - a).slice(0, 3).reduce((a, b) => a + b, 0);
  const others = api.clubs.filter(t => t.id !== 'club-06').flatMap(t => S.rosters[t.id].filter(p => !p.out && depthOk(t.id, p)).map(p => ({ p, seller: t.id, need: api.termsNeeded(p, null, S, t.id) })));
  const fr = others.find(x => api.franchiseIds(S, x.seller).has(x.p.id) && x.p.pos !== 'QB');
  assert(fr.need > firstPick, 'one first does not buy a franchise star: ' + fr.need + ' against ' + firstPick);
  api.tradeQuote(S, fr.seller, fr.p.id);
  assert.match(api.negotiationView(S), /builds around/);
  api.resolveOffer(S, false);
  const mid = others.filter(x => x.need > firstPick * 1.05 && x.need < most * .95).sort((a, b) => a.need - b.need)[0];
  api.tradeQuote(S, mid.seller, mid.p.id);
  api.counterTrade(S, 'none', [api.pickKey(ours.find(k => k.round === 7))]);
  assert.equal(S.offer.status, 'countered');
  assert(S.offer.firm && S.offer.picks.length >= 2, 'the counter is a package');
  assert(S.offer.picks.reduce((a, k) => a + api.pickWorth(S, k), 0) >= mid.need);
  const before = api.ownedPicks(S).length, sent = S.offer.picks.length;
  api.resolveOffer(S, true);
  assert(S.rosters['club-06'].some(p => p.id === mid.p.id));
  assert.equal(api.ownedPicks(S).length, before - sent, 'every pick in the package changes hands');
  assert.equal(S.events.at(-1).picks.length, sent);
  assert.deepEqual(api.validateSave(S), []);
});

test('a club in the race keeps its starters until the deadline, and sells them again in the spring', () => {
  const { api, S } = owned(713);
  api.jumpTo(S, 5);
  const t = api.standings(S).flat().filter(r => r.id !== 'club-06').sort((a, b) => b.w - a.w)[0];
  const starters = api.starterIds(S, t.id), starter = S.rosters[t.id].find(p => starters.has(p.id) && !p.out && p.pos === 'WR');
  const backup = S.rosters[t.id].filter(p => p.pos === 'WR' && !starters.has(p.id) && !p.out).sort((a, b) => a.rating - b.rating)[0];
  assert(api.heldStarter(S, t.id, starter), t.id + ' is ' + t.w + '-' + t.l);
  api.tradeQuote(S, t.id, starter.id);
  assert.equal(S.offer.status, 'holding');
  assert.equal(S.offer.firm, false);
  assert.match(api.negotiationView(S), /in the race/);
  api.resolveOffer(S, false);
  assert(!api.heldStarter(S, t.id, backup), 'backups are for sale');
  api.jumpTo(S, 30);
  assert(api.tradeWindow(S));
  assert(!api.heldStarter(S, t.id, starter), 'after the season the club listens');
});

test('v75 trade talks upgrade: an open offer’s pick becomes a list', () => {
  const { api } = load();
  const old = JSON.parse(v75Save), seller = 'club-17', target = old.rosters[seller][0];
  old.offer = { seller, targetId: target.id, outId: null, origin: 'club-06', round: 2, week: old.seasons[old.seasonIndex].tick, firm: true, status: 'opening', draftPick: 'club-06/3' };
  const S = api.upgrade(old).save;
  assert.deepEqual(S.offer.picks, [{ origin: 'club-06', round: 2 }]);
  assert.deepEqual(S.offer.draftPicks, ['club-06/3', 'none', 'none']);
  assert(!('origin' in S.offer) && !('round' in S.offer) && !('draftPick' in S.offer));
  assert.deepEqual(api.validateSave(S), []);
});

test('players know the market: a good club gets at most 3% off to stay, a club behind the league pays the gap', () => {
  const { api, S } = owned(721);
  const p = S.rosters['club-06'].filter(x => x.rating >= 75).sort((a, b) => b.rating - a.rating)[0];
  const ask = api.askFor(S, p).salary, k = api.extensionTerms(S, p).salary / ask, gm = api.extensionTerms(S, p, 'club-07').salary / ask;
  const diff = api.clubAppeal(S, p) - api.leagueAppeal(S, api.hasFamily(p));
  if (diff > 0) assert(k >= gm * .97 - .01, 'at most 3% off: ' + k + ' against ' + gm);
  else assert(k >= gm - .01, 'a club behind pays at least the ask');
  assert(k < gm * 1.07 + .01);
});

test('a star in his last year may want the market, or a winner: he will not extend, the GM does not re-sign him, the tag still works', () => {
  const { api, S } = owned(722);
  const roster = S.rosters['club-06'];
  let testing = null;
  for (let i = 0; i < 40 && !testing; i++) {
    const p = { ...roster[0], id: 'club-06-agency-' + i, pos: 'WR', rating: 90, age: 26, contract: { ...roster[0].contract, yearsLeft: 1, kind: 'veteran' } };
    if (api.priorityFor(p) === 'money' && api.stayVerdict(S, p, 'club-06') === 'testing') testing = p;
  }
  assert(testing, 'some money-first stars want the market');
  roster.push(testing);
  assert.equal(api.extendPlayer(S, testing.id, 'club'), 'testing');
  assert.equal(api.stayVerdict(S, testing, 'club-06'), 'testing', 'decided once a season');
  // A player who wants a winner will not stay on with a loser.
  const w = { ...testing, id: 'club-06-agency-win' };
  let winner = null;
  for (let i = 0; i < 40 && !winner; i++) { const q = { ...w, id: 'club-06-w' + i }; if (api.priorityFor(q) === 'winning') winner = q; }
  for (const g of api.cur(S).weeks.slice(0, 6).flat()) g.score = g.home === 'club-06' ? [0, 30] : g.away === 'club-06' ? [30, 0] : [10, 7];
  api.cur(S).completed = 6;
  assert.equal(api.stayVerdict(S, winner, 'club-06'), 'leaving');
  assert.equal(api.stayVerdict(S, { ...winner, contract: { ...winner.contract, yearsLeft: 2 } }, 'club-06'), null, 'only in his last year');
});

test('an underpaid star wants a new deal; unpaid at camp he holds out and does not play; after Week 8 he asks for a trade and sells for less', () => {
  const { api, S } = ownedLive(723);
  api.setGmHandles(S, false);
  const p = S.rosters['club-06'].filter(x => !['K', 'P', 'LS'].includes(x.pos)).sort((a, b) => b.rating - a.rating)[0];
  Object.assign(p, { rating: 92, age: 26 });
  p.contract = { salary: 2, prorated: 0, yearsLeft: 3, length: 4, gYears: 0, kind: 'veteran', signedSeason: api.cur(S).number };
  assert(api.underpaid(S, p));
  assert(!api.underpaid(S, { ...p, contract: { ...p.contract, kind: 'rookie' } }), 'a rookie deal waits for its third season');
  assert(!api.underpaid(S, { ...p, rating: 80 }), 'only stars');
  api.contractDemands(S);
  assert(p.demand && !p.holdout);
  assert(S.events.some(e => e.type === 'contractDemand' && e.player.id === p.id));
  const html = api.contractsView();
  assert.match(html, /Contract demands/);
  assert(html.indexOf('Contract demands') < html.indexOf('Expiring contracts'));
  assert(html.includes('Current cap hit') && html.includes('Requested cap hit'));
  assert(!html.includes('the most underpaid holds out'));
  assert.match(api.describeEvent(S.events.find(e => e.type === 'contractDemand' && e.player.id === p.id), S), /A holdout is possible/);
  api.jumpTo(S, api.MILESTONES.camp - 1);
  api.advance(S);
  assert(p.holdout, 'holding out of camp');
  assert(S.events.some(e => e.type === 'holdout'));
  assert(!api.activesFor(S, 'club-06').some(x => x.id === p.id), 'a holdout does not dress');
  assert(!Object.values(api.clubUnits(S, 'club-06').chart).flat().some(x => x.id === p.id));
  // He reports after Week 8 and asks out; other clubs pay a fifth less for him than they would.
  const full = api.sellerPremium(S, 'club-06', { ...p, demand: null });
  while (api.cur(S).tick !== api.HOLDOUT_WEEKS) api.advance(S);
  assert(!p.holdout && p.demand.trade, 'reported, wants a trade');
  assert(S.events.some(e => e.type === 'tradeRequest'));
  assert.equal(api.sellerPremium(S, 'club-06', p), .8);
  assert(api.sellerPremium(S, 'club-06', p) < full + 1e-9);
  // Paying him ends it: a new deal from now, his old bonus spread over it.
  S.cap.carry['club-06'] = 100;
  assert.equal(api.extendPlayer(S, p.id, 'club'), 'ok');
  assert(!p.demand && !p.holdout);
  assert(p.contract.salary > 2 && p.contract.signedSeason === api.cur(S).number);
  assert(S.events.some(e => e.type === 'contractReworked'));
  assert.deepEqual(api.validateSave(S), []);
});

test('ownership experience: contract demands appear on the Desk and open their negotiations directly', () => {
  const g=load(),api=g.api,S=api.save; S.club='club-06';
  const p=S.rosters[S.club][0];
  Object.assign(p,{rating:92,age:26,demand:{season:api.cur(S).number}});
  p.contract={salary:2,prorated:3,yearsLeft:3,length:4,gYears:0,kind:'veteran',signedSeason:1};
  api.setGmHandles(S,false);
  api.cur(S).tick=api.MILESTONES.camp-1;
  const item=api.pendingItems(S).find(x=>x.id==='demand-'+p.id);
  assert(item);assert.equal(item.deadline,api.MILESTONES.camp);
  assert.match(item.detail,/annual cap hit/);
  assert.deepEqual(item.actions,[['Review contract','contractreview',p.id]]);
  assert.match(api.ownershipDesk(),/GM report/);
  g.clickButton({contractreview:p.id});
  assert.equal(api.contractsUi.neg.playerId,p.id);
  assert.match(api.contractsView(),/New deal:/);
  assert.equal(api.contractsUi.pane,'expiring');
  p.holdout=true; api.cur(S).tick=1;
  assert.equal(api.pendingItems(S).find(x=>x.id==='demand-'+p.id).deadline,api.HOLDOUT_WEEKS);
  delete p.demand;delete p.holdout;
  assert(!api.pendingItems(S).some(x=>x.id==='demand-'+p.id));
});

test('ownership experience: Staff page centralizes delegation and trade authority respects first-round picks received', () => {
  const {api,S}=ownedLive(723);
  const html=api.staffView();
  assert.match(html,/Front office mandate/);assert.match(html,/data-gmhandles="gm"/);assert.match(html,/data-dir="rosterMoves"/);
  api.setDirective(S,'tradeAuthority','big');
  const backup=S.rosters[S.club].find(p=>!api.starterIds(S,S.club).has(p.id));
  const trade={buyer:'club-07',seller:S.club,targetId:backup.id,outId:null,picks:[{origin:'club-07',round:1}]};
  assert.equal(api.needsCall(S,trade),true);
  trade.picks[0].round=5;assert.equal(api.needsCall(S,trade),false);
});

test('ownership experience: a cap-short approval stays pending until the owner makes room', () => {
  const {api,S}=ownedLive(723),id=S.club;
  const p={id:'approval-test',name:'Approval Test',pos:'QB',rating:86,age:25,ask:{salary:12,years:3,bonus:6,gYears:1}};
  S.fa.pool.push(p);
  api.propose(S,'fa',p,p.ask);const P=S.staff.proposals.at(-1);
  S.cap.limit=api.committed(S,id);S.cap.carry[id]=0;
  const item=api.pendingItems(S).find(x=>x.id==='p'+P.id);
  assert.match(item.detail,/over cap/);assert.match(api.contractsView(),/GM approvals/);
  assert.equal(api.approveProposal(S,P.id),'capShort');assert(S.staff.proposals.includes(P));
  S.cap.carry[id]=100;
  assert.equal(api.approveProposal(S,P.id),'ok');assert(!S.staff.proposals.includes(P));assert(S.fa.offers[p.id]);
});

test('ownership experience: one-week proposals from the prior season cannot linger after rollover', () => {
  const {api,S}=owned(723);
  const p={id:'expiry-test',name:'Expiry Test',pos:'WR',rating:80,age:25,ask:{salary:6,years:3,bonus:3,gYears:0}};
  S.fa.pool.push(p);api.cur(S).tick=52;api.propose(S,'fa',p,p.ask);
  api.cur(S).tick=0;api.expireProposals(S);
  assert(!S.staff.proposals.some(P=>P.playerId===p.id));
});

test('ownership experience: renewal deadlines and expensive options respect the owner mandate', () => {
  const {api,S}=ownedLive(724),id=S.club,p=S.rosters[id][0];
  Object.assign(p,{rating:92,age:25});
  p.contract={salary:3,prorated:1,yearsLeft:1,length:4,gYears:0,kind:'rookie',option:true,signedSeason:1};
  S.cap.limit=1000;
  api.setGmHandles(S,true);api.setDirective(S,'approvalOver',1);
  api.cur(S).tick=api.MILESTONES.leagueYear-1;
  api.resignExpiring(S,()=>.01);
  assert.equal(p.contract.option,true,'GM did not exercise an expensive option without consent');
  assert(!S.cap.tags[id],'GM did not apply an expensive tag without consent');
  api.setGmHandles(S,false);
  const item=api.pendingItems(S).find(x=>x.id==='renewals-due');
  assert(item);assert.equal(item.deadline,api.MILESTONES.leagueYear);
  assert.deepEqual(item.actions,[['Review renewals','renewals','1']]);
});

test('team-management mechanics: delegated GM uses the complete cap hit and settles eligible holdouts', () => {
  const { api, S } = owned(723);
  const id = S.club, p = S.rosters[id][0];
  Object.assign(p, { rating: 92, age: 26, demand: { season: api.cur(S).number }, holdout: true });
  p.contract = { salary: 2, prorated: 6, yearsLeft: 3, length: 4, gYears: 0, kind: 'veteran', signedSeason: api.cur(S).number };
  api.setGmHandles(S, true);
  S.cap.carry[id] = 200;
  const t = api.extensionTerms(S,p,id), hit = api.reworkHit(p,t);
  assert(hit > api.termsHit(t));
  S.staff.directives.approvalOver = (hit + api.termsHit(t))/2;
  api.processAgency(S);
  assert(p.holdout && p.demand, 'remaining bonus requires owner approval');
  S.staff.directives.approvalOver = null;
  api.processAgency(S);
  assert(!p.holdout && !p.demand, 'GM retries when authorized');
  assert.equal(api.capHit(p), hit);
});

test('team-management mechanics: injury wear reflects elapsed time and released players leave old disputes behind', () => {
  const { api, S } = owned(731);
  const p = S.rosters[S.club][0];
  Object.assign(p, { rating: 85, out: 5, injury: { name: 'Test injury', tier: 'serious' }, missed: 9,
    demand: { season: api.cur(S).number, trade: true }, holdout: true });
  assert.equal(api.careerWeeksMissed(p), 4);
  api.healWeek(S,S.club);
  assert.equal(api.careerWeeksMissed(p), 5);
  api.releasePlayer(S,S.club,p.id);
  assert.equal(p.missed, 5);
  assert(!p.out && !p.injury && !p.demand && !p.holdout);
  assert(S.fa.pool.includes(p));
});

test('team-management mechanics: trade requests discount but do not erase a franchise premium', () => {
  const { api, S } = owned(723);
  const id = 'club-07', p = S.rosters[id].filter(p=>p.pos==='QB').sort((a,b)=>b.rating-a.rating)[0];
  Object.assign(p, { rating: 99, age: 26 });
  const premium = api.sellerPremium(S,id,p);
  assert(premium > 1);
  p.demand = { season: api.cur(S).number, trade: true };
  assert(Math.abs(api.sellerPremium(S,id,p)-premium*.8)<1e-9);
});

test('AI cap planning: next year includes rookie options, prepaid salary and the franchise tag', () => {
  const { api, S } = owned(724);
  const id=S.club, [p,q]=S.rosters[id];
  p.contract={salary:3,prorated:1,yearsLeft:2,length:4,gYears:1,kind:'rookie',signedSeason:1};
  q.contract={salary:9,prorated:1,yearsLeft:2,length:4,gYears:1,kind:'veteran',signedSeason:1};
  const before=api.nextYearCommitted(S,id);
  p.contract.nextSalary=30;
  q.contract.futureSalary=5;
  S.cap.tags[id]={playerId:S.rosters[id][2].id,amount:15};
  assert(Math.abs(api.nextYearCommitted(S,id)-before-38)<.01);
});

test('AI cap planning: injury replacements and practice squads do not spend nonexistent room', () => {
  const { api, S } = owned(724);
  const id=S.club;
  const p=S.rosters[id][0]; p.out=12;
  S.cap.limit=api.committed(S,id);
  S.cap.carry[id]=0;
  const before=api.practiceOf(S,id).length;
  api.manageRoster(S,api.rngFor(S.rng));
  assert(!p.ir, 'staff do not open a roster slot they cannot afford to refill');
  assert.equal(api.practiceOf(S,id).length,before);
  assert(api.capRoom(S,id)>=-.01);
});

test('injury exposure: specialists have less collision risk, age and durability still matter', () => {
  const { api, S } = owned(724);
  const p={id:'test-risk',pos:'WR',age:25,durability:70};
  const base=api.injuryRisk(S,'club-07',p);
  for(const pos of ['K','P','LS'])assert(api.injuryRisk(S,'club-07',{...p,pos})<base);
  assert(api.injuryRisk(S,'club-07',{...p,age:34})>base);
});

test('AI cap planning: a league with no selected club can advance through a full league year', () => {
  const {api}=load(); const S=api.newSave(724);
  api.jumpTo(S,53);
  assert.equal(api.cur(S).number,2);
  assert.deepEqual(api.validateSave(S),[]);
  for(const c of api.clubs)assert(api.capRoom(S,c.id)>=-.01,c.id);
});

test('staff-run clubs pay their underpaid stars when they have the room; the league sees holdouts but not many', () => {
  const { api, S } = owned(724);
  let demands = 0, holdouts = 0, requests = 0;
  const seen = new Set();
  for (let i = 0; i < 52 * 3; i++) {
    api.advance(S);
    for (const p of Object.values(S.rosters).flat()) {
      if (p.demand && !seen.has('d' + p.id + p.demand.season)) { seen.add('d' + p.id + p.demand.season); demands++; }
      if (p.holdout && !seen.has('h' + p.id)) { seen.add('h' + p.id); holdouts++; }
      if (p.demand?.trade && !seen.has('t' + p.id)) { seen.add('t' + p.id); requests++; }
    }
  }
  assert(demands >= 3, demands + ' demands in three seasons');
  assert(holdouts < demands, holdouts + ' holdouts');
  assert(requests <= holdouts);
  api.jumpTo(S, 53); // the opener, when every club must be under the cap
  for (const t of api.clubs) assert(api.capRoom(S, t.id) >= -0.01, t.id);
  assert.deepEqual(api.validateSave(S), []);
});

test('v75 contracts were signed on the flat scale: nobody demands a new deal over them after the upgrade', () => {
  const { api } = load();
  const S = api.upgrade(JSON.parse(v75Save)).save;
  assert.equal(S.cap.agencySince, api.cur(S).number);
  const stars = Object.values(S.rosters).flat().filter(p => p.rating >= 85 && p.contract.kind !== 'rookie' && p.contract.yearsLeft >= 2);
  assert(stars.length > 0);
  assert(stars.every(p => !api.underpaid(S, p)));
});

test('injuries come in kinds: most are a week or two, some are long, a few end the season and take something with them', () => {
  const { api, S } = owned(731);
  assert(Math.abs(api.INJURIES.reduce((a, x) => a + x.share, 0) - 1) < 1e-9);
  const tiers = {}, r = api.rngFor({ state: 731 });
  api.jumpTo(S, 6);
  for (let i = 0; i < 2000; i++) {
    const p = { id: 'x' + i, pos: 'WR', rating: 85, potential: 88, age: 31 };
    const I = api.injure(S, 'club-07', p, r);
    tiers[I.tier] = (tiers[I.tier] ?? 0) + 1;
    if (I.tier === 'season') { assert.equal(p.out, api.seasonLeft(S)); assert(p.rating < 85 && p.rating >= 81, 'a 31-year-old loses 1 to 4'); assert.equal(I.loss, 85 - p.rating); }
    else if (I.tier === 'minor') assert(p.out >= 1 && p.out <= 2);
    else if (I.tier === 'serious') assert(p.out >= 6 && p.out <= 12);
    assert(api.INJURIES.find(x => x.tier === I.tier).names.includes(I.name));
  }
  assert(tiers.minor > tiers.moderate && tiers.moderate > tiers.serious && tiers.serious > tiers.season && tiers.season > 100, JSON.stringify(tiers));
  const young = { id: 'y', pos: 'WR', rating: 85, age: 23 };
  for (let i = 0; i < 200; i++) { api.injure(S, 'club-07', young, r); assert.equal(young.rating, 85, 'a young player comes back whole'); }
  assert.equal(api.seasonLeft(S), 20 - api.cur(S).completed + 4, 'the rest of the regular season and the playoffs');
});

test('nobody is exempt: a club with one healthy quarterback can lose him, and the owner hears who has what', () => {
  const { api, S } = owned(732);
  S.rosters['club-06'] = S.rosters['club-06'].filter(p => p.pos !== 'QB' || p === S.rosters['club-06'].find(x => x.pos === 'QB'));
  const qb = S.rosters['club-06'].find(p => p.pos === 'QB');
  const units = Object.fromEntries(api.clubs.map(t => [t.id, api.clubUnits(S, t.id)]));
  const games = [{ home: 'club-06', away: 'club-07' }];
  api.finishMedicalWeek(S, units, () => 0, games); // every roll comes up hurt
  assert(qb.out > 0 && qb.injury, 'the only quarterback is hurt');
  const e = S.events.find(x => x.type === 'injury' && x.player.id === qb.id);
  assert(e && e.name === qb.injury.name);
  assert.match(api.describeEvent(e, S), new RegExp(qb.injury.name.replace(/[()]/g, '.')));
  assert.match(api.describeEvent(e, S), /No available replacement at QB/);
  // Healing clears the injury.
  qb.out = 1; units['club-06'] = api.clubUnits(S, 'club-06');
  api.finishMedicalWeek(S, units, () => .99, games);
  assert(!qb.out && !qb.injury);
});

test('medical report prioritizes serious injuries and never names an unavailable replacement', () => {
  const { api, S } = ownedLive(735);
  const roster=S.rosters[S.club],qbs=roster.filter(p=>p.pos==='QB').sort((a,b)=>b.rating-a.rating);
  const qb=qbs[0];qb.out=12;qb.injury={name:'torn ACL',tier:'season'};
  for(const p of qbs.slice(1))p.holdout=true;
  const backup=roster.filter(p=>p.pos==='CB').sort((a,b)=>a.rating-b.rating)[0];
  backup.out=1;backup.injury={name:'bruised ribs',tier:'minor'};
  api.reportInjury(S,S.club,qb,true);
  const event=S.events.find(e=>e.type==='injury'&&e.player.id===qb.id);
  assert.equal(event.backup,null);
  const html=api.medicalHtml(S);
  assert(html.indexOf('torn ACL')<html.indexOf('bruised ribs'));
  assert.match(html,/starting spot unfilled/);
  assert.match(html,/data-scout="QB"/);
  assert(!html.includes('data-scout="CB"'));
  assert.match(html,/Out for season/);
});

test('training camp hurts people too, and over a season a club loses about two players for the year', () => {
  const { api, S } = owned(733);
  let camp = 0, ending = 0, long = 0;
  const seen = new Set();
  for (let i = 0; i < 52 * 2; i++) {
    const before = new Map(Object.values(S.rosters).flat().map(p => [p.id, p.out ?? 0]));
    api.advance(S);
    for (const p of Object.values(S.rosters).flat()) {
      if (!p.out || !(p.out > (before.get(p.id) ?? 99)) || seen.has(p.id + ':' + p.out)) continue;
      seen.add(p.id + ':' + p.out);
      if (api.now(S) > 24) camp++;
      if (p.injury?.tier === 'season') ending++;
      if (p.out >= 6) long++;
    }
  }
  assert(camp >= 20, camp + ' camp injuries across the league');
  assert(ending / 64 > 1 && ending / 64 < 4, (ending / 64) + ' season-ending injuries a club a season');
  assert(long / 64 > 3, (long / 64) + ' long injuries a club a season');
  api.jumpTo(S, 53);
  for (const t of api.clubs) assert(api.rosterCount(S, t.id) >= 53, t.id);
  assert.deepEqual(api.validateSave(S), []);
});

test('every draft class carries future stars, so the league does not run out of great players', () => {
  const { api } = owned(741);
  for (let season = 2027; season < 2037; season++) {
    const D = api.makeDraft(api.rngFor({ state: season * 7 }), season), pot = D.prospects.map(p => p.potential);
    const stars = pot.filter(x => x >= 90).length, good = pot.filter(x => x >= 85).length, fine = pot.filter(x => x >= 80).length;
    assert(stars >= 6 && stars <= 20, season + ': ' + stars + ' star ceilings');
    assert(good >= 25 && good <= 55, season + ': ' + good + ' Pro Bowl ceilings');
    assert(fine >= 55 && fine <= 110, season + ': ' + fine + ' starter ceilings');
    for (const p of D.prospects) assert(p.rating >= 42 && p.rating < p.potential && p.potential <= 99, JSON.stringify(p));
  }
});

test('bodies wear: injury risk creeps up after 26 and climbs sharply from 30; every player has a durability', () => {
  const { api, S } = owned(751);
  assert.equal(api.injuryAgeRisk(24), 1); assert.equal(api.injuryAgeRisk(26), 1);
  assert(api.injuryAgeRisk(27) > 1 && api.injuryAgeRisk(29) < 1.2);
  assert(api.injuryAgeRisk(30) - api.injuryAgeRisk(29) > api.injuryAgeRisk(29) - api.injuryAgeRisk(28), 'the step at 30 is bigger');
  assert(api.injuryAgeRisk(33) > 1.8 && api.injuryAgeRisk(36) > 3);
  const vet = S.rosters['club-07'].find(p => p.durability === undefined);
  const d = api.durabilityOf(vet);
  assert(d >= 35 && d < 100 && d === api.durabilityOf({ ...vet }), 'a fixed durability from the id');
  const young = { ...vet, age: 25 }, old = { ...vet, age: 34 };
  assert(api.injuryRisk(S, 'club-07', old) > 2 * api.injuryRisk(S, 'club-07', young));
  // Weeks out add up over a career.
  const p = { id: 'z', pos: 'LB', rating: 70, age: 27 }, r = api.rngFor({ state: 5 });
  api.jumpTo(S, 4);
  api.injure(S, 'club-07', p, r); const first = p.out;
  p.out = 0; api.injure(S, 'club-07', p, r);
  assert.equal(p.missed, first + p.out);
});

test('retirement: talent keeps a quarterback going, health adds years, backs leave first, fringe veterans walk', () => {
  const { api } = owned(752);
  const P = (pos, age, rating, durability = 60, missed = 3 * (age - 22)) => ({ id: pos + age + rating, pos, age, rating, durability, missed });
  assert.equal(api.retireChance(P('LB', 29, 80)), 0, 'nobody good retires before 30');
  assert(api.retireChance(P('QB', 39, 95, 85, 30)) < .35, 'a healthy great quarterback can play at 40');
  assert(api.retireChance(P('QB', 39, 95, 85, 30)) < api.retireChance(P('QB', 39, 80, 85, 30)), 'talent helps a quarterback');
  assert(api.retireChance(P('QB', 39, 95, 50, 120)) > api.retireChance(P('QB', 39, 95, 85, 30)), 'a battered body does not');
  assert(api.retireChance(P('WR', 35, 95)) - api.retireChance(P('WR', 35, 85)) > -.2, 'talent barely helps anyone else');
  assert(api.retireChance(P('RB', 33, 88)) > api.retireChance(P('WR', 33, 88)), 'backs go first');
  assert(api.retireChance(P('K', 38, 80)) < api.retireChance(P('LB', 38, 80)), 'kickers last');
  assert(api.retireChance(P('LB', 31, 55)) > .2, 'a fringe veteran walks');
  assert(api.retireChance(P('LB', 32, 78), true) - api.retireChance(P('LB', 32, 78)) > .19, 'nobody signed him');
  assert(api.retireChance(P('LB', 41, 80)) === 1);
  // From 33, a healthy 95 quarterback usually plays into his late 30s and often to 40; a 90 running back is gone by 36.
  const r = api.rngFor({ state: 9 }), career = base => { const p = { id: 'c', potential: base.rating, age: 33, ...base }; while (!api.ageOneYear(p, r, 1)) p.missed += 2; return p.age - 1; };
  const qb = Array.from({ length: 400 }, () => career({ pos: 'QB', rating: 95, durability: 85, missed: 15 }));
  const rb = Array.from({ length: 400 }, () => career({ pos: 'RB', rating: 90, durability: 60, missed: 30 }));
  assert(qb.filter(a => a >= 40).length > 150, 'the great quarterback reaches 40 ' + qb.filter(a => a >= 40).length + '/400');
  assert(rb.every(a => a <= 38) && rb.filter(a => a <= 35).length > 300);
});

test('practice squad players age, decline and retire like everyone else', () => {
  const { api, S } = owned(753);
  const ps = S.practice['club-06'], src = S.rosters['club-06'].slice(-2);
  ps.push({ ...src[0], id: 'ps-old', age: 44 }, { ...src[1], id: 'ps-vet', age: 33, rating: 75, potential: 75 });
  const gone = 'ps-old', aging = ps.find(p => p.id === 'ps-vet');
  api.developPlayers(S, api.rngFor({ state: 3 }));
  assert(!S.practice['club-06'].some(p => p.id === gone), 'the 45-year-old retired');
  assert(aging.age === 34 && (aging.rating < 75 || !S.practice['club-06'].includes(aging)), 'a 34-year-old declines');
});

test('around the league: a major player hurt, a blockbuster, a surprise refusal all land on the desk', () => {
  const { api, S } = ownedLive(761);
  api.jumpTo(S, 4);
  S.league.news = [];
  assert.deepEqual(api.aroundLeague(S), [], 'quiet to start');
  assert(api.aroundLeagueHtml(S).includes('No major news'));
  // A star at another club goes down for a month or more.
  const star = S.rosters['club-07'].find(p => api.majorPlayer(p)), r = () => 0.99; // the last tier: out for the season
  api.injure(S, 'club-07', star, r);
  let list = api.aroundLeague(S);
  assert.equal(list[0].major.kind, 'injury');
  assert.equal(list[0].major.pid, star.id);
  assert(api.aroundLeagueHtml(S).includes(star.name) && api.aroundLeagueHtml(S).includes('Injury'));
  // A minor knock to a backup is not news.
  const scrub = S.rosters['club-07'].find(p => p.rating < 70);
  api.injure(S, 'club-07', scrub, () => 0);
  assert.equal(api.aroundLeague(S).length, 1);
  // A blockbuster: a star changes clubs.
  const seller = 'club-09', buyer = 'club-10', target = S.rosters[seller].filter(p => api.majorPlayer(p) && !p.out).sort((a, b) => b.rating - a.rating)[0];
  S.cap.carry[buyer] = 200;
  const firsts = S.picks.filter(p => p.owner === buyer && p.round === 1).map(p => ({ origin: p.origin, round: 1 }));
  assert.equal(api.executeTrade(S, { buyer, seller, targetId: target.id, picks: firsts }), 'ok');
  list = api.aroundLeague(S);
  assert.equal(list[0].major.kind, 'trade');
  assert.match(list[0].text, /^Blockbuster: /);
  assert(api.aroundLeagueHtml(S).includes('Blockbuster'));
  assert(api.aroundLeagueHtml(S).includes('class="al-crest club"'), 'headline uses the team identity');
  assert(api.aroundLeagueHtml(S).includes('data-id="'+buyer+'"'));
  assert(!api.aroundLeagueHtml(S).includes('Blockbuster: '), 'category appears once');
  // Old news drops off the desk after four weeks.
  const ticked = S.league.news.length;
  api.jumpTo(S, 9);
  assert(!api.aroundLeague(S).some(n => S.league.news.indexOf(n) < ticked), 'week 4 news is gone by week 9');
});

test('re-signing day: a star who will not stay is a surprise headline, or a line in the owner’s own report', () => {
  const { api, S } = owned(762);
  let found = false;
  for (let tries = 0; tries < 6 && !found; tries++) {
    for (const t of api.clubs) for (const p of S.rosters[t.id]) if (p.contract.yearsLeft === 1 && p.rating >= 86 && p.age <= 28) { p.priority = 'money'; found = true; }
    if (!found) api.jumpTo(S, api.now(S) + 52);
  }
  api.jumpTo(S, api.RESIGN_TICK - 1); api.advance(S);
  const surprises = S.league.news.filter(n => n.major?.kind === 'surprise');
  const mine = S.events.find(e => e.type === 'resignings');
  assert(surprises.length + (mine?.refused?.length ?? 0) > 0, 'somebody turned his club down');
  for (const n of surprises) assert.match(n.text, /^Surprise in .+ will not re-sign with the /);
  if (mine?.refused?.length) assert.match(api.describeEvent(mine, S), /Turned us down: /);
});

test('AI front offices pay their stars: they cut backups or an aging starter to make room, never their quarterback', () => {
  const { api, S } = owned(763);
  const id = 'club-09', roster = S.rosters[id];
  const star = roster.filter(p => p.pos !== 'QB').sort((a, b) => b.rating - a.rating)[0];
  const qb = api.clubUnits(S, id).chart.QB[0];
  const before = new Set(roster.map(p => p.id));
  assert.equal(api.aiMakeRoom(S, id, 1e6, star), false, 'cannot cover an impossible raise, so cuts nobody');
  assert.equal(S.rosters[id].length, roster.length);
  assert(api.aiMakeRoom(S, id, 3, star));
  assert(S.rosters[id].includes(star) && S.rosters[id].includes(qb), 'the star and the quarterback stay');
  assert(S.rosters[id].some(p => !before.has(p.id)) || S.rosters[id].length < before.size, 'somebody was cut');
  assert.deepEqual(api.validateSave(S), []);
});

test('holdouts: at most one star a club sits out of camp; the rest keep asking and report', () => {
  const { api, S } = owned(764);
  let holdouts = 0;
  for (let y = 0; y < 3; y++) {
    api.jumpTo(S, api.MILESTONES.camp + 1);
    for (const t of api.clubs) {
      const out = S.rosters[t.id].filter(p => p.holdout);
      assert(out.length <= 1, t.id + ' has ' + out.length + ' holdouts');
      holdouts += out.length;
    }
    api.jumpTo(S, api.MILESTONES.cuts + 2);
  }
  assert(holdouts >= 1 && holdouts <= 36, holdouts + ' holdouts in three camps');
});

const DETROIT_RENAME = { 'club-22': ['Wolves', 'Voyageurs'] };

test('v41 save upgrades to v42: Detroit becomes the Voyageurs, and a recolor that kept the Wolves follows', () => {
  const { api } = load();
  const old = JSON.parse(v41Save);
  const S = api.upgrade(JSON.parse(v41Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 41 && m.to === 42));
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; delete y.brands; delete y.finance.patch; if (y.league) { delete y.league.patches; delete y.league.naming; } return unmarket(unrecord(y)); };
  assert.deepEqual(strip(S), strip(old), 'only brand records change');
  const det = S.brands.find(b => b.club === 'club-22');
  assert.deepEqual([det.from.nickname, det.to.nickname], ['Voyageurs', 'Voyageurs'], 'a recolor still changes only the colors');
  api.applyIdentity(S);
  assert.equal(api.teamName('club-22'), 'Detroit Voyageurs');
  assert.deepEqual([api.byId.get('club-22').primary, api.byId.get('club-22').secondary], ['#1d3b2a', '#d9c27a'], 'and keeps its colors');
  api.playWeek(S);
  assert.deepEqual(api.validateSave(S), []);
});

test('v41 upgrade: if the player already named another club the Voyageurs, Detroit keeps the Wolves', () => {
  const { api } = load();
  const old = JSON.parse(v41Save);
  old.brands = [{ season: 1, week: 0, club: 'club-21', kind: 'custom', cost: 0,
    from: { market: 'Chicago', nickname: 'Tigers', abbr: 'CHI', primary: '#215467', secondary: '#f58c60' },
    to: { market: 'Chicago', nickname: 'Voyageurs', abbr: 'CHI', primary: '#215467', secondary: '#f58c60' } }];
  const S = api.upgrade(old).save;
  assert.deepEqual(api.validateSave(S), []);
  api.applyIdentity(S);
  assert.equal(api.teamName('club-21'), 'Chicago Voyageurs', 'a name the player chose stays');
  assert.equal(api.teamName('club-22'), 'Detroit Wolves', 'so Detroit keeps its old name');
  const kept = S.brands.find(b => b.club === 'club-22');
  assert.deepEqual([kept.season, kept.week, kept.kind, kept.cost, kept.to.nickname], [1, 0, 'custom', 0, 'Wolves']);
  assert.equal(new Set(api.clubs.map(t => t.nickname.toLowerCase())).size, 32);
});

test('the relocation name pool holds no near twin of a default name', () => {
  const { api } = load();
  api.applyIdentity({ relocations: [] });
  assert(!api.freeNicknames().includes('Voyagers'));
  assert(api.freeNicknames().includes('Navigators'));
});

const NGC_EAST_RENAMES = { 'club-17': ['Bulls', 'Toros'], 'club-18': ['Knights', 'Sentinels'], 'club-19': ['Bucks', 'Hornets'], 'club-20': ['Stars', 'Bombardiers'] };

test('v35 save upgrades to v36: the NGC East clubs take their new names, records that kept an old name follow, chosen names stay', () => {
  const { api } = load();
  const old = JSON.parse(v35Save);
  const S = api.upgrade(JSON.parse(v35Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 35 && m.to === 36));
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = pre71(x); unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; delete y.brands; return unrecord(y); };
  assert.deepEqual(strip(S), strip(old), 'only brand records change');
  api.applyIdentity(S);
  const name = id => api.teamName(id);
  assert.equal(name('club-17'), 'Dallas Toros', 'a recolor that kept the old name takes the new one');
  assert.deepEqual([api.byId.get('club-17').primary, api.byId.get('club-17').secondary], ['#7a1f1f', '#f2e6c9'], 'and keeps its colors');
  const dal = S.brands.find(b => b.club === 'club-17');
  assert.equal(dal.from.nickname, dal.to.nickname, 'a recolor still changes only the colors');
  assert.equal(name('club-18'), 'New York Sentinels');
  assert.equal(name('club-20'), 'Washington Bombardiers');
  assert.equal(name('club-02'), 'Miami Hornets', 'a name the player chose stays');
  assert.equal(name('club-19'), 'Philadelphia Bucks', 'so Philadelphia keeps its old name');
  const kept = S.brands.find(b => b.club === 'club-19');
  assert.deepEqual([kept.season, kept.week, kept.kind, kept.cost, kept.to.nickname], [1, 0, 'custom', 0, 'Bucks']);
  for (const key of ['nickname', 'abbr']) assert.equal(new Set(api.clubs.map(t => t[key].toLowerCase())).size, 32, 'every ' + key + ' is unique');
});

test('names: the NGC East clubs are the Toros, Sentinels, Hornets and Bombardiers, and nothing else changed from v35', () => {
  const { api } = load();
  const seedOf = file => JSON.parse(fs.readFileSync(file, 'utf8').match(/<script id="seed" type="application\/json">([\s\S]*?)<\/script>/)[1]).teams;
  const before = new Map(seedOf(path.join(FIX, 'v35-season-desk.html')).map(t => [t.id, t]));
  api.applyIdentity({ relocations: [] });
  for (const t of api.clubs) {
    const was = before.get(t.id), renamed = NGC_EAST_RENAMES[t.id] ?? DETROIT_RENAME[t.id];
    const plain = x => ({ ...x, nickname: null, kits: null, ...(x.conference === 'NGC' ? { primary: null, secondary: null, accent: null } : {}) }); // v43 recolors the NGC
    assert.deepEqual(plain(t), plain(was), t.id);
    assert.equal(t.nickname, renamed ? renamed[1] : was.nickname, t.id);
    if (renamed) assert.equal(was.nickname, renamed[0]);
  }
});

test('v34 save upgrades to v35: records that kept an AGC club\u2019s old default colors take the new palette, chosen colors stay', () => {
  const { api } = load();
  const old = JSON.parse(v34Save);
  const S = api.upgrade(JSON.parse(v34Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 34 && m.to === 35));
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = pre71(x); unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; delete y.brands; return unrecord(y); };
  assert.deepEqual(strip(S), strip(old), 'only brand records change');
  assert.equal(S.brands.length, old.brands.length);
  api.applyIdentity(S);
  const buf = api.byId.get('club-01'), mia = api.byId.get('club-02'), cin = api.byId.get('club-06');
  assert.equal(buf.nickname, 'Bison');
  assert.deepEqual([buf.primary, buf.secondary], ['#1e7bff', '#5f6b78'], 'a rename that kept the old colors wears the new ones');
  assert.deepEqual([mia.primary, mia.secondary], ['#0b3d91', '#ff6f61'], 'colors the player chose stay');
  assert.equal(cin.nickname, 'Legion');
  assert.deepEqual([cin.primary, cin.secondary], ['#a6192e', '#d4af37'], 'the owner\u2019s rename too');
  const rename = S.brands.find(b => b.club === 'club-06');
  assert.equal(rename.from.primary, rename.to.primary, 'a rename still changes only the name');
});

test('palettes: the AGC clubs wear their new colors, and every banner reads', () => {
  const { api } = load();
  const seedOf = file => JSON.parse(fs.readFileSync(file, 'utf8').match(/<script id="seed" type="application\/json">([\s\S]*?)<\/script>/)[1]).teams;
  const before = new Map(seedOf(path.join(FIX, 'v34-season-desk.html')).map(t => [t.id, t]));
  const want = { 'club-01': '#1E7BFF', 'club-02': '#00D9D0', 'club-09': '#F9B233', 'club-15': '#171717', 'club-16': '#F5D000' };
  for (const t of api.clubs) {
    const was = before.get(t.id);
    for (const k of ['market', 'nickname', 'abbr', 'conference', 'division', 'marketId']) if (k !== 'nickname' || !(NGC_EAST_RENAMES[t.id] || DETROIT_RENAME[t.id])) assert.equal(t[k], was[k], t.id + ' ' + k);
    if (t.conference === 'AGC') assert.notEqual(t.primary, was.primary, t.id + ' has its new primary');
    if (want[t.id]) assert.equal(t.primary, want[t.id]);
    const k = api.teamInk(t.primary);
    assert(api.contrast(k.bg, k.fg) >= 4.5, t.id + ' banner text reads');
  }
  for (const id of ['club-02', 'club-04', 'club-09', 'club-16']) {
    const t = api.byId.get(id), k = api.teamInk(t.primary);
    assert.equal(k.bg, t.primary.toLowerCase(), id + ' keeps its bright color, not darkened');
    assert.equal(k.fg, '#171717');
  }
  assert.equal(api.defaultKits('club-01').accent, '#d4a017', 'Buffalo\u2019s gold is its uniform accent');
  assert.equal(api.defaultKits('club-01').home.helmet.crownB, 'a');
  assert.equal(api.defaultKits('club-01', { ...api.byId.get('club-01'), primary: '#226622' }).home.helmet.crownB === 'a', false, 'recolored, the palette accent goes');
  assert.equal(api.defaultKits('club-20').home.helmet.crownB === 'a', false, 'Washington’s third color is white: no accent');
  const bug = api.matchupHtml({ home: 'club-16', away: 'club-01', neutral: false, ot: false, score: [7, 3], plays: [{ score: [7, 3] }] }, 1);
  assert(bug.includes('--c1:#f5d000;--c1-fg:#171717'), 'LA\u2019s banner on Hazard Yellow with dark text');
});

// The NGC palettes (v43): [primary, secondary, accent]. The accent is the first palette color beyond white and black;
// clubs whose only other color is white (or none) carry none.
const NGC_PALETTES = {
  'club-17': ['#041C54', '#84040C', '#FCF4DC'], 'club-18': ['#54647C', '#440C5C', '#C4041C'], 'club-19': ['#044484', '#FCBC04', '#FCECDC'], 'club-20': ['#041C34', '#DC041C', undefined],
  'club-21': ['#FFFFFF', '#2C2454', '#B4B4BC'], 'club-22': ['#041C0C', '#1C747C', '#D4DCE4'], 'club-23': ['#044424', '#043CDC', undefined], 'club-24': ['#6C0C1C', '#84D4FC', '#941C34'],
  'club-25': ['#CC0C14', '#FC7C04', '#340424'], 'club-26': ['#042C2C', '#D46C2C', undefined], 'club-27': ['#FFFFFF', '#340434', '#FCB404'], 'club-28': ['#00ADAB', '#00594C', undefined],
  'club-29': ['#C81048', '#C0C0C0', '#04ACBC'], 'club-30': ['#340C3C', '#F4641C', '#FCC43C'], 'club-31': ['#FCAC14', '#000000', '#FCECCC'], 'club-32': ['#DC1C24', '#1C543C', '#FCECDC'],
};

test('palettes: the NGC clubs wear their new colors, the AGC clubs and everything else are as they were in v42', () => {
  const { api } = load();
  const seedOf = file => JSON.parse(fs.readFileSync(file, 'utf8').match(/<script id="seed" type="application\/json">([\s\S]*?)<\/script>/)[1]).teams;
  const before = new Map(seedOf(path.join(FIX, 'v42-season-desk.html')).map(t => [t.id, t]));
  api.applyIdentity({ relocations: [] });
  assert.equal(Object.keys(NGC_PALETTES).length, 16);
  for (const t of api.clubs) {
    const was = before.get(t.id), want = NGC_PALETTES[t.id];
    assert.equal(!!want, t.conference === 'NGC', t.id);
    const { kits, ...now } = t;
    if (!want) { assert.deepEqual(now, was, t.id + ' (AGC) unchanged'); continue; }
    assert.deepEqual({ ...now, primary: 0, secondary: 0, accent: 0 }, { ...was, primary: 0, secondary: 0, accent: 0 }, t.id + ' only its colors change');
    assert.deepEqual([t.primary, t.secondary, t.accent], want, t.id);
    const k = api.teamInk(t.primary);
    assert(api.contrast(k.bg, k.fg) >= 4.5, t.id + ' banner text reads');
    assert.equal(k.bg, t.primary.toLowerCase(), t.id + ' banner wears the official primary, not a darkened one');
  }
  assert.notEqual(api.byId.get('club-30').primary, api.byId.get('club-16').primary, 'the two Los Angeles clubs keep their own colors');
  assert.equal(api.byId.get('club-16').primary, '#F5D000');
  // White and gold primaries keep their palettes: dark text on them, and the desk's turf (white text) is the secondary.
  for (const id of ['club-21', 'club-27', 'club-31']) {
    const t = api.byId.get(id), k = api.teamInk(t.primary);
    assert.deepEqual([k.bg, k.fg, k.light], [t.primary.toLowerCase(), '#171717', true], id);
  }
  const turf = id => api.setTeamColors({ club: id });
  assert.equal(turf('club-21')['--club'], '#2c2454', 'Chicago’s desk turf is its indigo');
  assert.equal(turf('club-27')['--club'], '#340434', 'New Orleans’ its purple');
  assert.equal(turf('club-31')['--club'], '#000000', 'San Francisco’s its black');
  assert.equal(turf('club-28')['--club'], '#00594c', 'Tampa Bay’s its deep sea green');
  // Uniforms: the palette accent, never a gold for Tampa Bay, and a white club's two sets differ.
  assert.equal(api.defaultKits('club-24').accent, '#941c34');
  const tb = api.defaultKits('club-28');
  assert.equal(tb.home.helmet.crownB === 'a', false, 'Tampa Bay carries two colors only');
  for (const id of ['club-21', 'club-27']) {
    const k = api.defaultKits(id);
    assert.equal(k.home.jersey.base, 's', id + ' wears its secondary at home');
    assert.equal(k.away.jersey.base, 'w');
  }
  assert.equal(api.defaultKits('club-16').home.jersey.base, 'p', 'LA’s yellow is no white: the Aftershocks keep their home set');
  const sets = api.gameKits('club-21', 'club-27');
  assert.notEqual(api.kitHex(api.byId.get('club-21'), api.kitsOf('club-21'), api.kitsOf('club-21')[sets.home].jersey.base),
    api.kitHex(api.byId.get('club-27'), api.kitsOf('club-27'), api.kitsOf('club-27')[sets.away].jersey.base), 'Chicago and New Orleans never both wear white');
  const mu = api.matchupHtml({ home: 'club-21', away: 'club-31', neutral: false, ot: false, score: [7, 3], plays: [{ score: [7, 3] }] }, 1);
  assert(mu.includes('--c1:#ffffff;--c1-fg:#171717;--c2:#2C2454'), 'Chicago’s banner on white with dark text and its indigo trim');
  assert(mu.includes('--c1:#fcac14;--c1-fg:#171717;--c2:#000000'), 'San Francisco’s on gold, black trim');
});

test('v42 save upgrades to v43: records that kept an NGC club’s old default colors take the new palette, chosen colors stay', () => {
  const { api } = load();
  const old = JSON.parse(v42Save);
  const S = api.upgrade(JSON.parse(v42Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 42 && m.to === 43));
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; delete y.brands; delete y.finance.patch; if (y.league) { delete y.league.patches; delete y.league.naming; } return unmarket(unrecord(y)); };
  assert.deepEqual(strip(S), strip(old), 'only brand records change');
  assert.equal(S.brands.length, old.brands.length);
  api.applyIdentity(S);
  const chi = api.byId.get('club-21'), gb = api.byId.get('club-23');
  assert.equal(chi.nickname, 'Cougars');
  assert.deepEqual([chi.primary, chi.secondary], ['#ffffff', '#2c2454'], 'a rename that kept the old colors wears the new ones');
  const rename = S.brands.find(b => b.club === 'club-21');
  assert.deepEqual([rename.from.primary, rename.from.secondary], [rename.to.primary, rename.to.secondary], 'a rename still changes only the name');
  assert.deepEqual([gb.primary, gb.secondary], ['#0b3d91', '#ff6f61'], 'colors the player chose stay');
  assert.deepEqual([S.brands.find(b => b.club === 'club-23').from.primary], ['#044424'], 'and what Green Bay wore before is its new default');
  api.playWeek(S);
  assert.deepEqual(api.validateSave(S), []);
});

// Everyone in the league, wherever he is: rostered, on a practice squad, or a free agent.
const everyPlayer = (api, S) => [...api.clubs.flatMap(t => [...S.rosters[t.id], ...(S.practice?.[t.id] ?? [])]), ...S.fa.pool];
const oldestAge = (api, S) => Math.max(...everyPlayer(api, S).map(p => p.age));

test('free agents age like everyone else: thirty hands-off seasons, every save loads and nobody plays past 42', () => {
  const { api, S } = owned(11);
  for (let n = 1; n <= 30; n++) {
    for (let guard = 0; guard < 80 && api.cur(S).number === n; guard++) api.advance(S);
    assert.equal(api.cur(S).number, n + 1, 'season ' + n + ' finishes');
    assert(oldestAge(api, S) <= 42, 'season ' + n + ': the oldest player is ' + oldestAge(api, S));
    const { save } = api.upgrade(JSON.parse(JSON.stringify(S)));
    assert.equal(save.schemaVersion, api.SCHEMA_VERSION);
  }
});

test('an unsigned veteran declines and retires at the league year, as he would on a roster', () => {
  const { api, S } = owned(11);
  while (api.cur(S).tick < api.MILESTONES.leagueYear - 1) api.advance(S);
  const pool = S.fa.pool, vet = { ...pool[0], id: 'fa-vet', pos: 'S', age: 35, rating: 85 }, mid = { ...pool[0], id: 'fa-mid', pos: 'S', age: 31, rating: 85 };
  pool.push(vet, mid);
  api.advance(S);
  assert(!S.fa.pool.some(p => p.id === 'fa-vet') && !api.clubs.some(t => S.rosters[t.id].some(p => p.id === 'fa-vet')), 'a 36-year-old retires');
  const m = [...S.fa.pool, ...api.clubs.flatMap(t => S.rosters[t.id])].find(p => p.id === 'fa-mid');
  assert(m && m.age === 32 && m.rating < 85, 'a 32-year-old free agent declines');
});

test('v53 save upgrades to v54: players who should have retired go at the next league year, and the save plays on', () => {
  const { api } = load();
  const old = JSON.parse(v53Save);
  assert(api.clubs.some(t => old.rosters[t.id].some(p => p.age > 40)), 'the fixture carries players past 40');
  const broken = JSON.parse(v53Save), ancient = broken.rosters['club-01'][0];
  ancient.age = 61; broken.fa.pool.push({ ...broken.fa.pool[0], id: 'fa-ancient', age: 58 });
  assert(api.validateSave(broken).some(e => /invalid player record/.test(e)), 'past 60, the save does not load as it is');
  const S = api.upgrade(broken).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 53 && m.to === 54));
  assert.deepEqual(api.validateSave(S), []);
  assert.equal(S.rosters['club-01'].find(p => p.id === ancient.id).age, 60, 'held at the limit until he retires');
  assert(!S.fa.pool.some(p => p.id === 'fa-ancient'), 'a free agent past retirement age leaves the pool');
  const plain = api.upgrade(JSON.parse(v53Save)).save;
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; return rebaseCap(unproperty(unsite(y))); }; // and v56's stadiums, v57's sites // v55 rebases cap money
  assert.deepEqual(strip(plain), strip(old), 'a save with no player past the limits is otherwise as it was');
  const n = api.cur(S).number;
  while (api.cur(S).number === n) api.advance(S);
  assert(oldestAge(api, S) <= 42, 'after the league year the oldest player is ' + oldestAge(api, S)); // a great quarterback can play past 40, nobody past 42
  assert(!S.rosters['club-01'].some(p => p.id === ancient.id), 'the 61-year-old retired');
  assert.deepEqual(api.validateSave(S), []);
});

test('v51 save upgrades to v53: Edmonton, Ottawa and Memphis join, Chicago and San Francisco take offers for a second club, nothing else moves', () => {
  const { api } = load();
  const old = JSON.parse(v51Save);
  const S = api.upgrade(JSON.parse(v51Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 51 && m.to === 52) && S.migrations.some(m => m.from === 52 && m.to === 53));
  assert.deepEqual(api.validateSave(S), []);
  assert.deepEqual(Object.keys(S.league.markets).sort(), [...Object.keys(old.league.markets), 'edmonton', 'ottawa', 'memphis'].sort());
  for (const [id, M] of Object.entries(old.league.markets)) assert.deepEqual(S.league.markets[id], M, id + ' is as it was');
  assert.equal(S.league.markets.memphis.holder, 'club-12');
  assert.deepEqual(S.world.markets.filter(m => !m.home).slice(0, old.world.markets.length), old.world.markets);
  assert.deepEqual(sitesAsBefore(S).slice(0, old.world.sites.length), sitesAsBefore(old));
  assert.deepEqual(S.world.markets.filter(m => !m.home).slice(old.world.markets.length).map(m => m.id), ['edmonton', 'ottawa', 'memphis', 'chicago', 'san-francisco', ...V57_MARKETS]);
  const strip = x => { const y = pre71(x); for (const k of ['schemaVersion', 'migrations', 'league', 'world']) delete y[k]; return unparts(y); };
  assert.deepEqual(strip(S), strip(old), 'only the league and world records change');
  assert.deepEqual(S.league.naming, old.league.naming);
  api.playWeek(S);
});

test('v50 save upgrades to v51: the final played as the NGA Championship becomes Leagues’ Cup LXI, everywhere it was written', () => {
  const { api } = load();
  const old = JSON.parse(v50Save);
  assert.equal(old.seasons[0].postseason.rounds[3].name, 'NGA Championship');
  const S = api.upgrade(JSON.parse(v50Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 50 && m.to === 51));
  assert.deepEqual(api.validateSave(S), []);
  assert.equal(S.seasons[0].postseason.rounds[3].name, 'Leagues’ Cup LXI');
  assert(!JSON.stringify(S).includes('NGA Championship'), 'no word of the old name is left');
  assert(S.league.news.some(n => /win the Leagues’ Cup, /.test(n.text)), 'the news of the time reads in the new name');
  assert(/the Leagues’ Cup$/.test(S.history[0].finish) || S.history[0].finish === 'Missed the playoffs' || /Lost in/.test(S.history[0].finish));
  assert.deepEqual(S.cupHosts, {});
  const strip = x => JSON.parse(JSON.stringify(pre71(x)).replace(/NGA Championship|Leagues’ Cup LXI|Leagues’ Cup/g, 'FINAL'));
  const a = unmarket(unproperty(strip(S))), b = unmarket(strip(old)); // and v52's and v53's markets, and v54's stadiums
  for (const y of [a, b]) { delete y.schemaVersion; delete y.migrations; delete y.cupHosts; }
  assert.deepEqual(a, b, 'nothing else changes');
});

test('v49 save upgrades to v50: past reviews stay as they were, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v49Save);
  const S = api.upgrade(JSON.parse(v49Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 49 && m.to === 50));
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; return unrecord(y); };
  assert.deepEqual(strip(S), strip(old));
});

test('v48 save upgrades to v49: no sponsor has gone under, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v48Save);
  const S = api.upgrade(JSON.parse(v48Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 48 && m.to === 49));
  assert.deepEqual(S.league.collapsed, {});
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; delete y.league.collapsed; return unrecord(y); };
  assert.deepEqual(strip(S), strip(old));
  api.playWeek(S);
  assert.deepEqual(api.validateSave(S), []);
});

test('v47 save upgrades to v48: the owner has not named the stadium for anyone, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v47Save);
  const S = api.upgrade(JSON.parse(v47Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 47 && m.to === 48));
  assert.equal(S.stadium.honoredSeason, 0);
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; delete y.stadium.honoredSeason; delete y.league.collapsed; return unrecord(y); };
  assert.deepEqual(strip(S), strip(old));
  api.playWeek(S);
  assert.deepEqual(api.validateSave(S), []);
});

test('v46 save upgrades to v47: the record’s names come in, sponsors already on a building stay, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v46Save);
  const S = api.upgrade(JSON.parse(v46Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 46 && m.to === 47));
  assert.deepEqual(api.validateSave(S), []);
  const H = api.REAL_HOMES;
  // The owner's own sponsor stays on the building, which is now Ohio Valley Stadium underneath.
  assert.equal(venue(S, 'club-06').stadium, old.world.leases['club-06'].stadium);
  assert.equal(S.finance.naming.deal.originalName, 'Ohio Valley Stadium');
  assert.equal(venue(S, 'club-06').opened, 2000);
  for (const [id, d] of Object.entries(old.league.naming)) {
    assert.equal(S.league.naming[id].company, d.company, 'a rival’s sponsor stays');
    assert.equal(S.league.naming[id].originalName, H[id][0]);
    assert.equal(venue(S, id).stadium, d.newName);
  }
  const companies = Object.values(S.league.naming).map(d => d.company);
  assert.equal(new Set(companies).size, companies.length, 'one stadium per sponsor');
  assert(!companies.includes(S.finance.naming.deal.company));
  for (const [id, L] of venueEntries(S)) {
    if (id === 'club-06' || old.league.naming[id]) continue;
    const d = S.league.naming[id];
    assert.equal(L.stadium, d ? d.newName : H[id][0], id);
    if (d) assert.equal(d.company, H[id][4][0], 'the record’s deal where its company is free');
  }
  assert.equal(venue(S, 'club-04').capacity, 55000);
  const strip = x => unrecord(Object.assign(pre71(x), { schemaVersion: 0, migrations: 0 }));
  assert.deepEqual(strip(S), strip(old), 'nothing else changes');
  api.playWeek(S);
  assert.deepEqual(api.validateSave(S), []);
});

test('v45 save upgrades to v46: no other stadium carries a sponsor’s name yet, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v45Save);
  const S = api.upgrade(JSON.parse(v45Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 45 && m.to === 46));
  assert.deepEqual(api.validateSave(S), []);
  assert(Object.values(S.league.naming).every(d => d.signedYear), 'no rival sold its name before v46; v47 brings the record’s deals');
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; delete y.league.naming; return unrecord(y); };
  assert.deepEqual(strip(S), strip(old), 'only the league’s naming deals are new');
  api.playWeek(S);
  assert.deepEqual(api.validateSave(S), []);
});

test('v44 save upgrades to v45: no other club has a patch yet, the owner’s stands, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v44Save);
  const S = api.upgrade(JSON.parse(v44Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 44 && m.to === 45));
  assert.deepEqual(api.validateSave(S), []);
  assert.deepEqual(S.league.patches, {});
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; delete y.league.patches; delete y.league.naming; return unrecord(y); };
  assert.deepEqual(strip(S), strip(old), 'only the league’s patches are new');
  assert.deepEqual(S.finance.patch, old.finance.patch);
  api.playWeek(S);
  assert.deepEqual(api.validateSave(S), []);
});

test('v43 save upgrades to v44: no club has a jersey patch yet, the old naming deal stands, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v43Save);
  const S = api.upgrade(JSON.parse(v43Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 43 && m.to === 44));
  assert.deepEqual(api.validateSave(S), []);
  assert.deepEqual(S.finance.patch, { status: 'none' });
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; delete y.finance.patch; delete y.league.patches; delete y.league.naming; return unrecord(y); };
  assert.deepEqual(strip(S), strip(old), 'only the patch is new');
  assert.equal(S.finance.naming.deal.company, 'First Meridian Bank');
  api.playWeek(S);
  assert.deepEqual(api.validateSave(S), []);
});

test('v33 save upgrades to v34: every club on its default uniforms, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v33Save);
  const S = api.upgrade(old).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 33 && m.to === 34));
  assert.deepEqual(api.validateSave(S), []);
  // v35 moves records that kept an AGC club's old default colors onto its new palette (here, what Buffalo wore before).
  const strip = x => { const y = pre71(x); unhome(y); delete y.schemaVersion; delete y.subLogos; delete y.migrations; for (const b of y.brands) delete b.from; return unrecord(y); };
  assert.deepEqual(strip(S), strip(old));
  api.applyIdentity(S);
  assert.equal(api.byId.get('club-01').nickname, 'Bison');
  assert.equal(api.byId.get('club-06').primary, '#7a1f2b');
  for (const t of api.clubs) assert.deepEqual(api.kitsOf(t.id), api.defaultKits(t.id));
});

test('v54 save upgrades to v55: cap money is rebased to today\'s dollars, nothing else moves, and the cap then holds', () => {
  const { api } = load();
  const old = JSON.parse(v54Save);
  assert(old.cap.limit > 255, 'the fixture is from a season the cap had grown');
  const f = 255 / old.cap.limit;
  const S = api.upgrade(JSON.parse(v54Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 54 && m.to === 55));
  assert.deepEqual([S.cap.limit, S.cap.minSalary], [255, .9]);
  const r2 = x => Math.round(x * 100) / 100;
  const was = new Map([...Object.values(old.rosters), ...Object.values(old.practice ?? {})].flat().map(p => [p.id, p.contract]));
  for (const p of [...Object.values(S.rosters), ...Object.values(S.practice ?? {})].flat()) {
    const c = was.get(p.id);
    assert.deepEqual([p.contract.salary, p.contract.prorated, p.contract.yearsLeft], [r2(c.salary * f), r2(c.prorated * f), c.yearsLeft], p.id);
  }
  for (const id of Object.keys(old.cap.dead)) assert.equal(S.cap.dead[id], r2(old.cap.dead[id] * f));
  assert(S.fa.pool.every(p => p.ask.salary >= S.cap.minSalary));
  // Payroll against the cap is where it was: the same share of a smaller cap.
  const used = (X, id) => api.committed(X, id) / X.cap.limit;
  for (const t of api.clubs) assert(Math.abs(used(S, t.id) - used(old, t.id)) < .01, t.id);
  // Only cap money changed: the old copy, rebased by hand, is the upgraded save.
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; return rebaseCap(unproperty(unsite(y))); }; // and v56's stadiums, v57's sites
  assert.deepEqual(strip(S), strip(old));
  assert.deepEqual(api.validateSave(S), []);
  const limit = S.cap.limit;
  for (let guard = 0; guard < 80 && api.cur(S).number === 3; guard++) api.advance(S);
  assert.equal(api.cur(S).number, 4);
  assert.equal(S.cap.limit, limit, 'the next cap year keeps the cap');
});


// ---- Stadium property (v56) ----

test('stadium property: a new league has a stadium per club, each club on one lease, its city the owner', () => {
  const { api, S } = owned(11);
  const W = S.world, ids = api.clubs.map(t => api.homeOf(S, t.id).id);
  assert.deepEqual(ids, api.clubs.map((t, i) => 'stadium-' + (i + 1)), 'ids in club order, from the start');
  assert.equal(Object.keys(W.stadiums).length, 32);
  assert.equal(Object.keys(W.leases).length, 32);
  for (const t of api.clubs) {
    const st = api.homeOf(S, t.id), L = api.homeLease(S, t.id);
    assert.deepEqual([L.tenant, L.stadiumId, st.tier, st.status, st.siteId], [t.id, st.id, 'active', 'operational', api.recordSiteOf(t.id)]); // v57: on its roster site
    const own = api.STARTING_STADIUMS[t.id][6];
    assert.deepEqual(st.owners, [{ entity: own ? 'club:' + t.id : 'city:' + t.marketId, share: 1, control: true, distributions: true }]);
    assert.equal(W.entities[st.owners[0].entity].kind, own ? 'club' : 'public');
    assert.equal(venue(S, t.id).owned, own ? true : undefined, 'the clubs that own their buildings, as their real counterparts do');
  }
  assert.deepEqual(api.propertyProblems(S), []);
  // The view a club's home reads through: writes land on the building or on the lease.
  const v = venue(S, 'club-06'), st = api.homeOf(S, 'club-06');
  v.yearsLeft = 7; v.stadium = 'Test Field';
  assert.deepEqual([api.capacityOf(st), api.homeLease(S, 'club-06').yearsLeft, st.name], [v.capacity, 7, 'Test Field']);
  assert.throws(() => { v.capacity += 1000; }, /cannot set/, 'capacity is the seats the building has');
  assert(!('yearsLeft' in st) && !('capacity' in api.homeLease(S, 'club-06')));
  assert.throws(() => { v.owned = true; }, /cannot set/);
});

test('stadium property: a club that moves leaves its building standing, dormant and untouched, and the borrowed one goes quiet too', () => {
  const { api, S } = ready();
  const old = api.homeOf(S, 'club-06');
  api.fileRelocation(S, siteIn(S, 'toronto').id);
  assert(runVote(api, S).passed);
  moveNow(api, S);
  const dome = api.homeOf(S, 'club-06'), L = api.homeLease(S, 'club-06');
  assert.equal(dome.name, 'Toronto dome');
  assert(L.temporary && dome.tier === 'active' && S.world.entities[dome.owners[0].entity].kind === 'organization', 'a borrowed home an organization owns');
  assert.equal(venue(S, 'club-06').condition, 'Temporary');
  assert.deepEqual([old.tier, old.status], ['dormant', 'available']);
  assert.equal(S.world.markets.find(m => m.id === 'cincinnati').leftBehind.stadiumId, old.id);
  assert.deepEqual(old.history.slice(-1), [{ season: old.lastActive, kind: 'out', club: 'club-06' }]);
  const frozen = JSON.stringify(old);
  finishBuild(api, S);
  const home = api.homeOf(S, 'club-06');
  assert(home.id !== dome.id && home.id !== old.id && home.marketId === 'toronto' && home.tier === 'active');
  assert.equal(home.history[0].kind, 'opened');
  assert.deepEqual([dome.tier, dome.status], ['dormant', 'available']);
  openSeason(api, S);
  // Only its scheduled disposition event (Phase K) touches it: no weekly work, one recorded decision.
  const was = JSON.parse(frozen), after = S.world.stadiums[old.id], added = after.history.slice(was.history.length);
  assert(added.length <= 2 && added.every(h => ['disposition', 'demolished', 'ownership', 'in'].includes(h.kind)), 'nothing recurring touches a dormant stadium');
  if (!added.length) assert.equal(JSON.stringify(after), frozen);
  assert.equal(Object.values(S.world.leases).filter(l => !l.org).length, 32, 'ended leases leave the store (outside tenants sign their own)');
  assert.deepEqual(api.propertyProblems(S), []);
  assert.deepEqual(api.validateSave(S), []);
});

test('stadium property: a club that borrows a two-club rival’s stadium shares the one building on its own lease', () => {
  const { api, S } = ready();
  const bears = api.clubsIn('chicago')[0];
  for (const o of Object.values(S.league.owners)) { o.tradition = -.5; o.sponsorAffinity = .3; }
  assert.equal(api.fileRelocation(S, siteIn(S, 'chicago').id), 'ok');
  assert(runVote(api, S).passed);
  const host = api.homeOf(S, bears.id);
  moveNow(api, S);
  assert.equal(api.homeOf(S, 'club-06').id, host.id, 'one stadium, not a copy');
  assert.notEqual(api.homeLease(S, 'club-06').id, api.homeLease(S, bears.id).id);
  assert.deepEqual([venue(S, 'club-06').condition, venue(S, bears.id).condition === 'Temporary'], ['Temporary', false]);
  assert.equal(Object.values(S.world.leases).filter(l => l.stadiumId === host.id).length, 2);
  assert.deepEqual(api.propertyProblems(S), []);
  finishBuild(api, S);
  // Our lease ends; the incumbent plays on there unless it has since opened a new building of its own at home.
  const stays = api.homeOf(S, bears.id).id === host.id;
  assert.equal(Object.values(S.world.leases).filter(l => l.stadiumId === host.id).length, stays ? 1 : 0);
  if (stays) assert.equal(host.tier, 'active', 'the incumbent still plays there');
});

test('stadium property: a club building at home leaves its old building dormant, and a private build is the club’s own', () => {
  const { api, S } = owned(11);
  const old = api.homeOf(S, 'club-06'), season = api.cur(S).number;
  api.settleHome(S, 'club-06', { build: { name: 'New Field', opened: 2025 + season, capacity: 70000, design: 'standard', condition: 'Modern', parking: 10 }, owned: true,
    terms: { yearsLeft: 99 } }, 'cincinnati', season);
  const st = api.homeOf(S, 'club-06');
  assert.deepEqual(st.owners, [{ entity: 'club:club-06', share: 1, control: true, distributions: true }]);
  assert.equal(venue(S, 'club-06').owned, true);
  assert.equal(api.leaseRent(venue(S, 'club-06')), api.ownedUpkeep(venue(S, 'club-06')), 'owning it means upkeep, not rent');
  assert.deepEqual([old.tier, old.status], ['dormant', 'available']);
  assert.deepEqual(api.propertyProblems(S), []);
});

// New offers now draw from the save's own site stream rather than the league's, so the two builds part ways at the
// first new offer (here, at the turn of the season). Up to then, a carried-over save plays the same.
test('sites: a save carried over from the build before plays the rest of its season the same, to the cent', () => {
  const { api } = loadV70();
  const before = loadGame(path.join(FIX, 'v56-season-desk.html'), { exportNames: ['advance', 'cur', 'upgrade'] }).api;
  const play = (a, S) => { const n = a.cur(S).number; for (let g = 0; g < 200 && a.cur(S).number === n; g++) a.advance(S); return S; };
  const A = play(before, before.upgrade(JSON.parse(v56Save)).save), B = play(api, api.upgrade(JSON.parse(v56Save)).save);
  assert.deepEqual(B.finance, A.finance);
  assert.deepEqual(B.seasons.at(-2), A.seasons.at(-2), 'the season played out the same');
});

test('sites: a new league has the roster’s land in every market, offers on free land, and ratings that hold for the save', () => {
  const { api } = load();
  const S = api.newSave(4242), W = S.world;
  assert.deepEqual(api.validateSave(S), []);
  const ids = [...api.OPEN_MARKETS.map(m => m.id), ...api.clubs.map(t => t.marketId)];
  for (const id of ids) assert(Object.values(W.sites).some(x => x.marketId === id), id + ' has land on the roster');
  assert.equal(Object.keys(W.sites).length, 206);
  assert(Object.values(W.sites).every(x => /^[a-z-]+\/[a-z0-9-]+$/.test(x.id)));
  // Every club's home stands on its roster site; the rest of the land is free, and offers are only on free land.
  for (const t of api.clubs) assert.equal(W.sites[api.homeOf(S, t.id).siteId]?.state, 'occupied', t.id + ' plays on its site');
  assert.equal(api.homeOf(S, 'club-18').siteId, 'new-york/east-rutherford-new-jersey-meadowlands');
  const homes = new Set(api.clubs.map(t => api.homeOf(S, t.id).siteId));
  assert.equal(homes.size, 32);
  assert(Object.values(W.sites).every(x => x.state === (homes.has(x.id) ? 'occupied' : 'available')), 'nothing else is built on or promised yet');
  assert(W.offers.every(o => W.sites[o.siteId].state === 'available'));
  for (const id of ['hampton-roads', 'milwaukee', 'raleigh']) {
    assert(api.RELOCATION_MARKETS.some(m => m.id === id), id + ' takes a club');
    assert.equal(offers(S).filter(o => o.marketId === id && o.status === 'open').length, 2, id + ' has two offers');
    assert(api.TEMP_HOMES[id], id + ' has a borrowed home for a club that moves before it builds');
  }
  const memphis = Object.values(W.sites).filter(x => x.marketId === 'memphis').map(x => x.name);
  assert.deepEqual(memphis, ['Midtown — Liberty Park', 'Downtown — Pinch District', 'North Memphis — Firestone District', 'Southaven, Mississippi — I-55 Corridor']);
  // An offer reads its land's facts; the land is the same draw every time for this save, and a different one for another.
  const o = offers(S)[0], land = W.sites[o.siteId];
  assert.deepEqual([o.name, o.acres, o.maxSeats, o.infraTrue, o.municipality], [land.name, land.acres, land.maxSeats, land.infraTrue, land.municipality]);
  assert.throws(() => { o.acres = 1; }, /cannot set acres/);
  assert.deepEqual(api.siteRatings(S, land), api.siteRatings(S, land));
  assert.deepEqual(api.newSave(4242).world.sites, W.sites, 'the same seed, the same land');
  assert.equal(W.sites['memphis/southaven-mississippi-i-55-corridor'].region, 'Mississippi');
  // Land across a state line has its own officials: the town's mayor and that state's governor.
  const across = offers(S).find(o => o.region !== api.marketById(S, o.marketId).region);
  if (across) {
    const m = api.marketById(S, across.marketId);
    assert(m.officials.some(x => x.jurisdiction === across.municipality + ', ' + across.region), 'a local official for ' + across.name);
    assert(m.officials.some(x => x.id === across.sponsor), 'the offer has a sponsor');
  }
});

test('sites: a build reserves its land, and the stadium that opens on it occupies it', () => {
  const { api, S } = owned(6);
  const site = offers(S).find(x => x.status === 'open' && api.clubCap(x.marketId) === 1);
  const b = api.startBuild(S, api.rngFor({ state: 9 }), { siteId: site.id, siteName: site.name, destination: api.marketById(S, site.marketId), from: { market: 'Cincinnati', nickname: 'X', marketId: 'cincinnati', conference: 'AGC', division: 'North' }, design: 'standard', costs: { owner: 0 } }, { club: 'club-09', ai: true });
  assert.equal(S.world.sites[site.siteId].state, 'reserved');
  assert(offers(S).filter(x => x.siteId === site.siteId).every(x => x.status === 'taken'));
  const plan = api.newStadiumPlan(S, b, api.cur(S).number + 4);
  assert.equal(plan.build.siteId, site.siteId);
  api.settleHome(S, 'club-09', plan, site.marketId, api.cur(S).number + 4);
  assert.equal(S.world.sites[site.siteId].state, 'occupied');
  assert.equal(api.homeOf(S, 'club-09').siteId, site.siteId);
});

test('sites: a stadium built at home goes next door on the old site, or onto free land downtown or by the interstate', () => {
  const { api, S } = owned(8);
  const here = api.homeOf(S, 'club-09');
  assert.equal(api.homeBuildSite(S, 'club-09', 'nextdoor'), here.siteId);
  const down = api.homeBuildSite(S, 'club-09', 'downtown'), edge = api.homeBuildSite(S, 'club-09', 'interstate');
  assert.deepEqual([S.world.sites[down].kind, S.world.sites[edge].kind, S.world.sites[down].marketId], ['downtown', 'edge', 'houston']);
  api.settleHome(S, 'club-09', { build: { name: 'New Houston Stadium', opened: 2030, capacity: 70000, condition: 'Modern', siteId: edge }, owned: true, terms: { yearsLeft: 99 } }, 'houston', 5);
  assert.equal(S.world.sites[edge].state, 'occupied');
  assert.equal(api.homeBuildSite(S, 'club-09', 'interstate') === edge, false, 'the land is taken now');
  assert.equal(S.world.stadiums[here.id].siteId, here.siteId, 'the old building still stands on its site');
});

// v58 builds stadiums from parts. Whole-save comparisons read each building back as one capacity number.
const unparts = y => { unproject(y); for (const st of Object.values(y?.world?.stadiums ?? {})) if (st.components) { st.capacity = venueApi.capacityOf(st); delete st.components; } if (y?.stadium) { delete y.stadium.designs; delete y.stadium.nextDesignId; } return y; }; // and v59's saved designs

test('stadium parts: every building is seats in zones and levels, a roof, a field and the rest, and its capacity is their sum', () => {
  const { api } = load();
  const S = api.newSave(58);
  assert.deepEqual(api.validateSave(S), []);
  for (const t of api.clubs) {
    const st = api.homeOf(S, t.id), C = st.components;
    assert.equal(api.capacityOf(st), C.seating.reduce((a, x) => a + x.seats, 0));
    assert.equal(venue(S, t.id).capacity, api.capacityOf(st), t.id + ': the club’s capacity is its building’s seats');
    assert(!('capacity' in st), 'no capacity number of its own');
    assert.deepEqual(api.stadiumChecks(st, S.world.sites[st.siteId].acres).errors, [], t.id + ' stands');
    assert(api.landUseOf(st).total <= S.world.sites[st.siteId].acres, t.id + ' fits its site');
  }
  // The league's real roofs and fields.
  assert.equal(api.homeOf(S, 'club-27').components.roof, 'dome');
  assert.equal(api.homeOf(S, 'club-17').components.roof, 'retractable');
  assert.equal(api.homeOf(S, 'club-23').components.field.surface, 'hybrid');
  assert.match(api.stadiumShape(api.homeOf(S, 'club-27')), /fully enclosed/);
  // Buildings grow as real ones did: two grandstands, a horseshoe, four stands, a bowl, then decks.
  const shape = n => api.stadiumShape({ components: api.buildingParts({ capacity: n }) });
  assert.deepEqual([15000, 25000, 40000, 50000, 72000].map(shape), ['Two grandstands', 'Horseshoe', 'Four separate stands', 'Double-deck bowl', 'Triple-deck bowl']);
  for (const n of [15000, 25000, 40000, 50000, 72000, 88000]) assert.equal(api.capacityOf({ components: api.buildingParts({ capacity: n }) }), n, n + ' seats, every one placed');
  // Decks stack: a bigger stadium takes more land, but far less than in proportion.
  const small = api.footprintAcres(api.buildingParts({ capacity: 40000 })), big = api.footprintAcres(api.buildingParts({ capacity: 80000 }));
  assert(big > small && big < small * 1.6, small + ' and ' + big + ' acres');
});

test('stadium parts: the designs are presets of parts, and money follows the parts', () => {
  const { api } = load();
  const parts = d => api.buildingParts({ capacity: 68000, design: d });
  assert.deepEqual(['value', 'standard', 'showpiece'].map(d => parts(d).hospitality.suites), [85, 100, 135]);
  assert.deepEqual(['value', 'standard', 'showpiece'].map(d => parts(d).roof), ['none', 'none', 'retractable']);
  assert.deepEqual(['value', 'standard', 'showpiece'].map(d => api.componentEffects({ components: parts(d) }).premium), [0.85, 1, 1.35]);
  assert.equal(api.componentEffects({ components: parts('showpiece') }).concessions, 1.1);
  // Cheap construction limits the future: a value build carries one more deck at most.
  const value = { components: parts('value') };
  assert(api.installPart(value, 'deck'));
  assert(!api.installPart(value, 'deck'), 'the light structure cannot carry a second');
  // Blocking errors and warnings (spec 7.1).
  const st = { components: parts('standard') };
  assert.match(api.stadiumChecks(st, 10).errors.join(), /acres/);
  st.components.roof = 'dome';
  assert.match(api.stadiumChecks(st).errors.join(), /nothing to stand on/);
  st.components.rooms.lockers = 1;
  assert.match(api.stadiumChecks(st).errors.join(), /locker rooms/);
  st.components.outside.parking = 0;
  assert.match(api.stadiumChecks(st).warnings.join(), /parking/);
});

test('stadium parts: an improvement becomes part of the building, stays when the club leaves, and is not bought twice', () => {
  const { api, S } = owned(36);
  const st = api.homeOf(S, 'club-06');
  S.finance.ownerCash += 500;
  assert.equal(api.fundProject(S, 'plaza', 'owner'), 'ok');
  for (let i = 0; i < 9; i++) api.advance(S);
  assert(api.hasPart(st, 'plaza') && st.components.outside.plaza === 4, 'the plaza is on the site');
  assert(api.componentEffects(st).fill > 0);
  // The club leaves; the building keeps its plaza and the club's project record starts over.
  api.settleHome(S, 'club-06', { build: { name: 'New Field', opened: 2030, capacity: 70000, design: 'standard', condition: 'Modern', parking: 10 }, owned: true, terms: { yearsLeft: 99 } }, 'cincinnati', api.cur(S).number);
  api.leaveBuilding(S);
  assert(api.hasPart(st, 'plaza'), 'the old building keeps it');
  assert(!api.hasPart(api.homeOf(S, 'club-06'), 'plaza'), 'the new one has none yet');
  assert.equal(api.projectBlock(S, api.projectDef('plaza')), null, 'so the club can build one there');
});

test('v57 save upgrades to v58: each building is made of parts holding the seats it had, and the owner’s improvements are part of its building', () => {
  const { api } = load();
  const old = JSON.parse(v57Save);
  const S = api.upgrade(JSON.parse(v57Save)).save;
  api.applyIdentity(S);
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 57 && m.to === 58));
  assert.deepEqual(api.validateSave(S), []);
  for (const [id, st] of Object.entries(old.world.stadiums)) assert.equal(api.capacityOf(S.world.stadiums[id]), st.capacity, id + ' holds the seats it had');
  const home = api.homeOf(S, 'club-06');
  for (const part of ['boards', 'lounges', 'plaza']) assert(api.hasPart(home, part), 'the owner’s ' + part + ' are part of the building');
  assert.equal(Object.values(S.world.stadiums).find(st => st.siteId === api.recordSiteOf('club-27')).components.roof, 'dome', 'the Superdome is a dome');
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; return unparts(y); };
  assert.deepEqual(strip(S), strip(old), 'nothing else changes');
});

// Since Phase H (v62) game-day money follows the building: the seats, suites, stands and lots it has, and their wear.
// A save carried over from an older build keeps every other line of the owner's books to the cent, and its game-day
// takings stay close to what the old build made.
const GAME_DAY_LINES = ['tickets', 'premium', 'concessions', 'parking', 'gameDay', 'visitorShare'];
const closeBooks = (B, A) => {
  assert.equal(B.finance.ledger.length, A.finance.ledger.length);
  const off = new Set();
  B.finance.ledger.forEach((e, i) => { const a = A.finance.ledger[i]; for (const k of Object.keys({ ...a.lines, ...e.lines })) if (!GAME_DAY_LINES.includes(k) && Math.abs((e.lines[k] ?? 0) - (a.lines[k] ?? 0)) > .001) off.add(k); });
  assert.deepEqual([...off], [], 'lines other than game day moved');
  const sum = (S, k) => S.finance.ledger.reduce((t, e) => t + (e.lines[k] ?? 0), 0);
  for (const k of ['tickets', 'premium', 'concessions']) { const a = sum(A, k), b = sum(B, k); assert(Math.abs(b - a) <= Math.abs(a) * .2 + 1, k + ' ' + a.toFixed(1) + ' -> ' + b.toFixed(1)); }
};

test('stadium parts: a save carried over from the build before plays two seasons, its books the same outside game day', () => {
  const { api } = loadV70();
  const before = loadGame(path.join(FIX, 'v57-season-desk.html'), { exportNames: ['advance', 'cur', 'upgrade', 'applyIdentity'] }).api;
  const play = (a, S) => { a.applyIdentity(S); const n = a.cur(S).number; for (let g = 0; g < 200 && a.cur(S).number < n + 2; g++) a.advance(S); return S; };
  const A = play(before, before.upgrade(JSON.parse(v57Save)).save), B = play(api, api.upgrade(JSON.parse(v57Save)).save);
  closeBooks(B, A);
  assert.deepEqual(api.validateSave(B), []);
});

test('v56 save upgrades to v57: offers keep their ids and terms on permanent land, a build reserves its site, a built stadium occupies one, and three markets open', () => {
  const { api } = load();
  const old = JSON.parse(v56Save);
  const S = api.upgrade(JSON.parse(v56Save)).save;
  api.applyIdentity(S);
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 56 && m.to === 57));
  assert.deepEqual(api.validateSave(S), []);
  for (const x of old.world.sites) {
    const o = api.offerById(S, x.id);
    assert(o, x.id + ' is still an offer');
    for (const k of ['marketId', 'kind', 'sponsor', 'parking', 'landTerms', 'publicOffer', 'infraEstimate', 'infraKnown', 'issueKnown', 'expiresWeek', 'status']) assert.deepEqual(k === 'expiresWeek' && o[k] >= 21 ? o[k] - 2 : o[k], x[k], x.id + ' ' + k); // v71 moved the clock
    if (x.status !== 'taken') for (const k of ['acres', 'maxSeats', 'infraTrue', 'issue']) assert.deepEqual(o[k], x[k], x.id + ' keeps what the land is: ' + k);
  }
  for (const b of old.builds) assert.equal(S.world.sites[api.offerById(S, b.siteId).siteId].state, 'reserved', b.club + '’s land is reserved');
  for (const e of old.relocations.filter(e => !old.builds.some(b => b.siteId === e.siteId))) {
    const siteId = api.offerById(S, e.siteId).siteId;
    assert.equal(S.world.sites[siteId].state, 'occupied');
    assert(Object.values(S.world.stadiums).some(st => st.siteId === siteId && st.marketId === e.destination.id), 'the stadium built there stands on it');
  }
  for (const id of ['hampton-roads', 'milwaukee', 'raleigh']) assert.equal(offers(S).filter(o => o.marketId === id && o.status === 'open').length, 2, id + ' opens to relocation');
  // The buildings the league started with stand on their roster sites, including the one New Orleans' club left.
  for (const t of api.clubs) { const h = api.homeOf(S, t.id); if (!h.history.some(x => x.kind === 'opened') && !api.homeLease(S, t.id).temporary) assert(h.siteId, t.id + '’s home has its site'); }
  assert(Object.values(S.world.stadiums).some(st => st.marketId === 'new-orleans' && st.siteId === 'new-orleans/central-business-district-superdome-grounds' && st.tier === 'dormant'));
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; return unparts(unsite(y)); }; // and v58's parts
  assert.deepEqual(strip(S), strip(old), 'nothing else changes');
  api.playWeek(S);
  assert.deepEqual(api.validateSave(S), []);
});

test('v56 migration: a market with more old offers than roster land puts the oldest taken ones on land already used', () => {
  const { api } = load();
  const old = JSON.parse(v56Save), W = old.world;
  const base = W.sites.find(x => x.marketId === 'toronto' && x.status !== 'taken');
  for (let n = 2; n <= 6; n++) for (const kind of ['downtown', 'edge']) W.sites.push({ ...base, id: 'toronto-' + kind + '-' + n, kind, status: 'taken' });
  const S = api.upgrade(old).save;
  api.applyIdentity(S);
  assert.deepEqual(api.validateSave(S), []);
  assert.equal(offers(S).filter(o => o.marketId === 'toronto').length, W.sites.filter(x => x.marketId === 'toronto').length);
  assert.deepEqual(api.offerById(S, base.id).acres, base.acres, 'the live offer keeps its land');
});

test('v55 save upgrades to v56: each club’s home reads as before, left-behind and borrowed buildings become stadiums, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v55Save);
  const S = api.upgrade(JSON.parse(v55Save)).save;
  api.applyIdentity(S); // a club has moved in this save
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 55 && m.to === 56));
  assert.deepEqual(api.validateSave(S), []);
  for (const t of api.clubs) { const v = JSON.parse(JSON.stringify(venue(S, t.id))); delete v.siteId; assert.deepEqual(v, old.world.leases[t.id], t.id); } // v57 adds the site
  // The building Buffalo's club left is a stadium, standing empty; the borrowed home in Mexico City is an organization's.
  const buffalo = S.world.markets.find(m => m.id === 'buffalo'), left = S.world.stadiums[buffalo.leftBehind.stadiumId];
  assert.deepEqual([left.name, api.capacityOf(left), left.tier, left.owners[0].entity], ['Summit Mutual Stadium', 71000, 'dormant', 'city:buffalo']);
  const borrowed = api.homeOf(S, 'club-01');
  assert(api.homeLease(S, 'club-01').temporary && S.world.entities[borrowed.owners[0].entity].kind === 'organization' && borrowed.marketId === 'mexico-city');
  for (const id of ['club-21', 'club-30']) assert.equal(api.homeOf(S, id).owners[0].entity, 'club:' + id, 'built privately, owned by the club');
  assert.deepEqual(api.propertyProblems(S), []);
  // The same save upgrades to the same ids every time.
  assert.deepEqual(api.upgrade(JSON.parse(v55Save)).save.world.stadiums, S.world.stadiums);
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; return unproperty(unsite(y)); }; // and v57's sites
  assert.deepEqual(strip(S), strip(old));
  const n = api.cur(S).number;
  for (let g = 0; g < 80 && api.cur(S).number === n; g++) api.advance(S);
  assert.deepEqual(api.validateSave(S), []);
  // An older save takes the whole chain and ends in the same shape.
  api.applyIdentity({ relocations: [] });
  assert.deepEqual(api.propertyProblems(api.upgrade(JSON.parse(v3Save)).save), []);
});

// Phase E: the cost engine and the designer.
test('cost engine: every part has a price, a standard 60,000-seat bowl still costs $650M, and the presets keep their order', () => {
  const { api } = load();
  const plain = { maxSeats: 60000 };
  const E = api.costEstimate('standard', plain, null, true);
  assert.equal(E.total, 650, 'calibrated: plain ground, an average market');
  assert.equal(E.seats, 60000);
  assert(E.lines.length >= 9 && E.lines.every(([l, v]) => typeof l === 'string' && v >= 0));
  assert(Math.abs(E.lines.reduce((a, [, v]) => a + v, 0) - E.total) <= 3, 'the lines add up to the bill');
  const [value, standard, showpiece] = ['value', 'standard', 'showpiece'].map(d => api.costEstimate(d, plain, null, true).total);
  assert(value < standard * .8 && showpiece > standard * 1.4 && showpiece < standard * 1.8, value + ' / ' + standard + ' / ' + showpiece);
  // Quality multiplies its own part; a roof and suites cost what they are.
  const spec = o => ({ ...JSON.parse(JSON.stringify(api.PRESET_SPECS.standard)), name: 'x', ...o });
  const cost = o => api.costEstimate(spec(o), plain, null, true).total;
  assert(cost({ quality: { structure: 'standard', seating: 'luxury', hospitality: 'standard', technology: 'standard' } }) > standard);
  assert(cost({ quality: { structure: 'economy', seating: 'standard', hospitality: 'standard', technology: 'standard' } }) < standard);
  assert(cost({ roof: 'retractable' }) - standard > 120, 'a retractable roof is the dearest roof');
  assert(cost({ roof: 'dome' }) < cost({ roof: 'retractable' }));
  assert(cost({ suites: 200 }) > cost({ suites: 100 }));
  assert(cost({ seats: 45000 }) < standard && cost({ seats: 45000 }) > standard * .6, 'a smaller bowl saves on the stands, not on the field and plant');
});

test('cost engine: the local building market and the ground scale the bill, never the land', () => {
  const { api, S } = owned(11);
  assert(api.constructionIndex('mexico-city') < api.constructionIndex('san-antonio'), 'Mexico builds cheaper');
  assert(api.constructionIndex('toronto') > 1, 'Canada a little dearer');
  const base = { maxSeats: 65000, marketId: 'san-antonio' };
  const at = k => api.stadiumCost({ ...base, classification: k });
  assert(at('brownfield') > at('greenfield'), 'cleaning up a brownfield costs more than open ground');
  assert.equal(api.stadiumCost(base), api.costEstimate('standard', base).total);
  // Land and site work are priced with the site and are not scaled.
  const site = siteIn(S, 'toronto'), c = api.relocationCosts(S, site, false, S.club, 'standard');
  assert.equal(c.build, api.stadiumCost(site, 'standard'));
  assert.equal(c.infra, site.infraTrue);
});

test('quality: finishes and the roof set the welcome and the naming value; record domes earn more for their name', () => {
  const { api, S } = owned(11);
  assert.deepEqual(['value', 'standard', 'showpiece'].map(d => api.designOf(d).mood), [-5, 0, 10], 'the presets open as they always have');
  assert.deepEqual(['value', 'standard', 'showpiece'].map(d => api.designOf(d).seasons), [0, 0, 1]);
  const lux = { ...JSON.parse(JSON.stringify(api.PRESET_SPECS.standard)), name: 'Palace', roof: 'dome', quality: { structure: 'standard', seating: 'luxury', hospitality: 'luxury', technology: 'premium' } };
  const d = api.designOf(lux);
  assert.equal(d.label, 'Palace');
  assert(d.mood > 10 && d.naming > 1.3 && d.seasons === 1, JSON.stringify(d));
  assert.match(d.text, /Fixed dome/);
  const parts = api.buildingParts({ capacity: 60000, design: lux });
  assert.deepEqual(parts.quality, { seating: 'luxury', hospitality: 'luxury' });
  assert.equal(parts.technology.boards, 'modern', 'premium technology comes with modern boards');
  // A domed record home's name is worth more than an open-air one's (club-15 plays under a dome, Cincinnati does not).
  assert(api.prestigeOf(api.homeOf(S, 'club-15').components).naming > api.prestigeOf(api.homeOf(S, 'club-06').components).naming);
});

test('saved designs: keep up to eight by name, choose one to build, and a filed plan keeps its copy when the design changes', () => {
  const { api, S } = ready();
  S.finance.ownerCash += 400;
  const spec = { ...JSON.parse(JSON.stringify(api.PRESET_SPECS.standard)), name: 'Riverfront', base: 'standard', seats: 62000, roof: 'canopy', suites: 120 };
  assert.equal(api.saveDesign(S, { ...spec, name: '  ' }), 'invalid', 'a design needs a name');
  assert.equal(api.saveDesign(S, { ...spec, roof: 'castle' }), 'invalid');
  const id = api.saveDesign(S, spec);
  assert.equal(id, 'design-1');
  assert.equal(api.saveDesign(S, { ...spec, name: 'riverfront', suites: 140 }), id, 'the same name updates it');
  assert.equal(S.stadium.designs.length, 1);
  assert.equal(S.stadium.designs[0].suites, 140);
  for (let i = 2; i <= api.MAX_DESIGNS; i++) assert.equal(api.saveDesign(S, { ...spec, name: 'D' + i }), 'design-' + i);
  assert.equal(api.saveDesign(S, { ...spec, name: 'One too many' }), 'full');
  assert.deepEqual(api.validateSave(S), []);
  // Build it: the picker lists it, the terms carry a copy.
  const site = siteIn(S, 'toronto');
  assert(api.designOptions(S, id, k => k).includes('value="design-1"'));
  const T = api.relocationTerms(S, site.id, { design: id });
  assert.equal(typeof T, 'object', String(T));
  assert.equal(T.design.name, 'riverfront');
  assert.equal(T.costs.build, api.stadiumCost(site, T.design));
  assert.equal(api.designSeats(site, T.design), Math.min(62000, site.maxSeats));
  assert.equal(api.relocationTerms(S, site.id, { design: 'design-99' }), 'invalid', 'a design that is not kept');
  assert.equal(api.fileRelocation(S, site.id, { design: id }), 'ok');
  api.saveDesign(S, { ...spec, name: 'riverfront', suites: 60 });
  assert.equal(S.stadium.application.design.suites, 140, 'the filed plan keeps what was filed');
  assert.equal(api.relocationTerms(S, site.id, { design: 'design-99' }), 'pending', 'one application at a time comes first');
  assert.equal(api.deleteDesign(S, 'design-2'), 'ok');
  assert.equal(api.deleteDesign(S, 'design-2'), 'unavailable');
  assert.deepEqual(api.validateSave(S), []);
  const bad = JSON.parse(JSON.stringify(S)); bad.stadium.designs[0].quality.seating = 'gold';
  assert(api.validateSave(bad).length > 0, 'a broken design does not load');
  const back = api.upgrade(JSON.parse(JSON.stringify(S))).save;
  assert.deepEqual(back.stadium.designs, S.stadium.designs, 'designs round-trip through a save');
});

test('a saved design builds at home too, and the building that opens is made of its parts', () => {
  const { api, S } = ownedLive(11);
  S.finance.ownerCash = 3000; S.finance.debt = 0;
  Object.assign(venue(S, 'club-06'), { condition: 'Worn', yearsLeft: 8 });
  const room = api.homeOfferOf(S, homeSiteOf(api, S)).maxSeats, seats = Math.min(64000, Math.floor(room / 1000) * 1000); // what the city's first site holds
  const spec = { ...JSON.parse(JSON.stringify(api.PRESET_SPECS.showpiece)), name: 'Queen City Dome', roof: 'dome', seats, plaza: true };
  const id = api.saveDesign(S, spec);
  const T = api.homeBuildTerms(S, homePlan(api, S, { design: id }));
  assert.equal(typeof T, 'object', String(T));
  assert.equal(T.design.name, 'Queen City Dome');
  assert.equal(T.costs.seats, seats);
  assert.equal(T.costs.build, api.stadiumCost(api.homeOfferOf(S, T.site), T.design), 'priced on the site it goes on');
  assert.equal(api.homeBuildTerms(S, homePlan(api, S, { design: 'design-77' })), 'invalid');
});

test('designer: the Stadium page prices a draft part by part, checks it, keeps it, and escapes its name', () => {
  const { api, S } = ownedLive(11);
  homeSiteOf(api, S);
  let html = stadiumAll(api);
  assert(html.includes('id="stadium-designs"') && html.includes('Where the money goes') && html.includes('No saved designs yet'));
  const u = api.stadiumUi().designer;
  assert.equal(u.draft.base, 'standard');
  assert(api.designerChange('designBase', 'preset:showpiece'));
  assert.equal(u.draft.roof, 'retractable');
  assert(api.designerChange('designRoof', 'dome'));
  assert(api.designerChange('designQ-seating', 'luxury'));
  assert(api.designerChange('designSeatsTarget', '55000'));
  assert.equal(u.draft.seats, 55000);
  assert(!api.designerChange('designName', '<b>Big</b> House'));
  html = stadiumAll(api);
  assert(html.includes('55,000') && html.includes('&lt;b&gt;Big&lt;/b&gt; House') && !html.includes('<b>Big</b>'));
  // A design too big for the site it is priced on cannot be kept.
  assert(api.designerChange('designPlaza', 'yes'));
  assert.equal(api.saveDesign(S, u.draft), 'design-1');
  html = stadiumAll(api);
  assert(html.includes('data-design-edit="design-1"') && html.includes('&lt;b&gt;Big&lt;/b&gt; House'));
  assert(html.match(/id="homeDesign"[^]*?value="design-1"/), 'the home build picker lists it');
});

test('v58 save upgrades to v59: each building takes the finish of the design it was built to, no designs are kept yet, and nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v58Save);
  const S = api.upgrade(JSON.parse(v58Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 58 && m.to === 59));
  assert.deepEqual(api.validateSave(S), []);
  assert.deepEqual(api.propertyProblems(S), []);
  assert.deepEqual([S.stadium.designs, S.stadium.nextDesignId], [[], 1]);
  for (const st of Object.values(S.world.stadiums)) assert.deepEqual(st.components.quality, (({ seating, hospitality }) => ({ seating, hospitality }))(api.PRESET_SPECS[st.design ?? 'standard']?.quality ?? api.PRESET_SPECS.standard.quality), st.id);
  assert(old.homeBuilds.length && S.homeBuilds.every(b => api.designOk(b.design)), 'builds under way keep their preset');
  const strip = x => { const y = unproject(pre71(x)); delete y.schemaVersion; delete y.migrations; for (const st of Object.values(y.world.stadiums)) delete st.components.quality; delete y.stadium.designs; delete y.stadium.nextDesignId; return y; };
  assert.deepEqual(strip(S), strip(old), 'nothing else changes');
});

test('designs carry over: a v58 save plays two seasons with the owner’s books the same outside game day', () => {
  const { api } = loadV70();
  const before = loadGame(path.join(FIX, 'v58-season-desk.html'), { exportNames: ['advance', 'cur', 'upgrade', 'applyIdentity'] }).api;
  const play = (a, S) => { a.applyIdentity(S); const n = a.cur(S).number; for (let g = 0; g < 200 && a.cur(S).number < n + 2; g++) a.advance(S); return S; };
  const A = play(before, before.upgrade(JSON.parse(v58Save)).save), B = play(api, api.upgrade(JSON.parse(v58Save)).save);
  closeBooks(B, A);
});

// Phase F: construction and renovation as development projects.
const homeSt = (api, S) => api.homeOf(S, S.club);
const weeks = (api, S, n) => { for (let i = 0; i < n; i++) api.advance(S); };

test('renovation plans: actions change the building part by part, in order, priced in its market, and the rules of the structure hold', () => {
  const { api, S } = owned(11);
  const st = homeSt(api, S), cap = api.capacityOf(st);
  const plan = a => api.renovationPlan(S, st.id, a);
  assert.match(plan([]).errors.join(), /Choose something/);
  assert.match(plan([{ type: 'roof', to: 'dome' }]).errors.join(), /reinforce it first/);
  const roofed = plan([{ type: 'roof', to: 'retractable' }, { type: 'reinforce' }]);
  assert.deepEqual(roofed.errors, [], 'reinforcing in the same plan carries the roof');
  assert.deepEqual(roofed.lines.map(x => x.type), ['reinforce', 'roof'], 'the structure goes first');
  assert.equal(roofed.building.components.roof, 'retractable');
  assert(roofed.weeks >= 40 && roofed.closes > 0 && roofed.during === cap - roofed.closes);
  assert.equal(roofed.total, Math.round(roofed.lines.reduce((a, x) => a + x.cost, 0) / 5) * 5);
  const deck = plan([{ type: 'deck' }]);
  assert.equal(deck.after, cap + 6000);
  assert.equal(plan([{ type: 'deck' }, { type: 'removeDeck' }]).errors.length > 0, true);
  assert.match(plan([{ type: 'boards' }, { type: 'boards' }]).errors.join(), /once/);
  assert.match(plan([{ type: 'seating', to: 'standard' }]).errors.join(), /already have that finish/);
  assert.match(plan([{ type: 'warp drive' }]).errors.join(), /not something/);
  // The local building market scales the price.
  const lux = plan([{ type: 'seating', to: 'luxury' }]), eco = plan([{ type: 'seating', to: 'economy' }]);
  assert(lux.total > eco.total * 2);
  assert.equal(lux.index, api.constructionIndex(st.marketId));
  // Two decks need more structure than the building has.
  st.components.structure.maxSeats = cap + 1000;
  assert.match(plan([{ type: 'deck' }]).errors.join(), /cannot carry another deck/);
  assert.deepEqual(plan([{ type: 'reinforce' }, { type: 'deck' }]).errors, [], 'reinforced, it can');
});

test('a renovation runs as a project: money set aside, seats closed, paid as it goes, it can slip, and it changes only what it touches', () => {
  const { api, S } = owned(11);
  const F = S.finance, st = homeSt(api, S), cap = api.capacityOf(st), opened = st.opened;
  F.clubCash = 400; F.ownerCash = 2000;
  const actions = [{ type: 'seating', to: 'premium' }, { type: 'suites', to: 120 }, { type: 'surface', to: 'hybrid' }];
  const T = api.renovationTerms(S, actions, 'club');
  assert(!T.error, T.error);
  assert.equal(api.startRenovation(S, actions, 'club', 'Seat and suite refit'), 'ok');
  assert.equal(F.clubCash, Math.round((400 - T.cost) * 100) / 100, 'the money is set aside at once');
  const P = api.liveProjects(S)[0];
  assert.deepEqual([P.kind, P.stage, P.spent, P.budget], ['renovation', 'construction', 0, T.cost]);
  assert.equal(api.operatingCapacity(S, S.club), cap - P.closures);
  assert(P.closures > 0);
  assert.equal(api.renovationBlock(S), 'A renovation is already under way. One at a time.');
  assert.match(api.renovationTerms(S, [{ type: 'boards' }], 'club').error, /already under way/);
  // Spending follows the schedule, once.
  weeks(api, S, 3);
  assert.equal(P.schedule.done, 3);
  assert(Math.abs(P.spent - Math.round(P.budget * 3 / P.schedule.weeks * 100) / 100) < .02);
  const total = P.schedule.weeks;
  weeks(api, S, 60);
  assert.equal(P.stage, 'complete');
  assert.equal(P.spent, P.budget);
  assert(P.schedule.weeks === total || P.schedule.delays === 1, 'a slip, if any, is one and adds weeks');
  // Replaced parts carry the install year; kept parts and the building's age do not change.
  const year = 2025 + api.cur(S).number, I = st.components.installed;
  assert.equal(st.components.quality.seating, 'premium');
  assert.equal(st.components.hospitality.suites, 120);
  assert.equal(st.components.field.surface, 'hybrid');
  assert.deepEqual([I.seating, I.hospitality, I.field].every(y => y >= year - 1), true);
  assert.equal(I.roof, opened, 'the roof was kept');
  assert.deepEqual([st.opened, api.capacityOf(st)], [opened, cap], 'a renovation does not make the building new');
  // Replaced parts are in new condition and the kept ones wore on (Phase H); the building's condition follows its parts.
  const Wp = st.wear.parts;
  assert(Wp.seating > 95 && Wp.hospitality > 95 && Wp.field > 95 && Wp.roof < 95 && Wp.structure < 95, JSON.stringify(Wp));
  assert.equal(st.condition, api.conditionWord(api.conditionOf(st)));
  assert.equal(api.operatingCapacity(S, S.club), cap, 'the seats reopen');
  assert(S.events.some(e => e.type === 'renovationDone'));
  assert(st.history.some(h => h.kind === 'renovated' && h.project === P.id));
  assert.deepEqual(api.validateSave(S), []);
});

test('renovation slips are settled from the project’s own stream: the same save slips the same way, and the league’s luck is untouched', () => {
  const run = () => { const { api, S } = owned(12); S.finance.clubCash = 500; api.startRenovation(S, [{ type: 'roof', to: 'canopy' }, { type: 'reinforce' }], 'club'); return { P: api.liveProjects(S)[0], rng: S.rng.state }; };
  const a = run(), b = run();
  assert.deepEqual(a.P.delay, b.P.delay);
  assert.equal(a.rng, b.rng);
  const { api, S } = owned(12);
  assert.equal(S.rng.state, a.rng, 'starting a renovation draws nothing from the league’s generator');
  // Across many projects about a third slip.
  let slipped = 0;
  for (let i = 0; i < 60; i++) { S.world.nextProjectId = 100 + i; if (api.liveProjects(S).length) for (const P of api.liveProjects(S)) P.stage = 'cancelled'; S.finance.clubCash = 500; api.startRenovation(S, [{ type: 'boards' }], 'club'); if (S.world.projects['project-' + (100 + i)].delay) slipped++; }
  assert(slipped > 8 && slipped < 32, String(slipped));
});

test('borrowing for a renovation is drawn as the work goes, counts against the limit when approved, and stops if the work is called off', () => {
  const { api, S } = owned(11);
  const F = S.finance, debt = F.debt;
  const T = api.renovationTerms(S, [{ type: 'deck' }], 'debt');
  assert.equal(api.startRenovation(S, [{ type: 'deck' }], 'debt'), 'ok');
  assert.equal(F.debt, debt, 'nothing is borrowed on the day');
  assert.equal(api.undrawnDebt(S), T.cost);
  assert.equal(api.debtRoom(S), Math.round((450 - debt - T.cost) * 100) / 100);
  const P = api.liveProjects(S)[0];
  api.processDevelopment(S); api.processDevelopment(S);
  const drawn = Math.round((F.debt - debt) * 100) / 100;
  assert(Math.abs(drawn - P.spent) < .02 && drawn > 0, 'borrowed what was spent');
  api.cancelRenovations(S, P.stadiumId);
  assert.equal(P.stage, 'cancelled');
  assert.equal(api.undrawnDebt(S), 0, 'what was not drawn is never borrowed');
  assert.equal(api.capacityOf(homeSt(api, S)), api.capacityOf(api.homeOf(api.newSave(11), 'club-06')), 'nothing was added');
});

test('the stadium improvements are renovation packages: a project on the building, its part installed once, its seats closed meanwhile', () => {
  const { api, S } = ownedLive(11);
  const F = S.finance, st = homeSt(api, S), cap = api.capacityOf(st);
  F.ownerCash = 2000;
  assert.equal(api.fundProject(S, 'seats', 'owner'), 'ok');
  const p = F.projects.find(x => x.id === 'seats'), P = api.projectById(S, p.projectId);
  assert.deepEqual([p.status, P.package, P.closures, P.schedule.weeks], ['building', 'seats', 3000, 22]);
  assert.equal(api.operatingCapacity(S, S.club), cap - 3000);
  const g = api.gate(S, S.club);
  assert(g.detail.seats.reduce((a, x) => a + x.seats, 0) <= cap - 3000 + 5, 'tickets are sold only for the seats open');
  assert(stadiumAll(api).includes('3,000 seats closed'));
  weeks(api, S, 40);
  assert.equal(p.status, 'active');
  assert.equal(api.capacityOf(st), cap + 6000, 'the deck is built once');
  assert(S.events.some(e => e.type === 'projectDone' && e.project === 'seats'));
  assert.deepEqual(api.validateSave(S), []);
});

test('new stadiums are projects: a ballot is the approval stage, the money is spent over the build, a slip moves the forecast, and the opening completes it', () => {
  const { api, S } = ownedLive(11);
  S.finance.ownerCash = 2000; S.finance.debt = 0;
  Object.assign(venue(S, 'club-06'), { condition: 'Worn', yearsLeft: 8 });
  assert.equal(api.announceHomeBuild(S, homePlan(api, S, { ballot: true, campaign: 'modest' })), 'ok');
  const H = S.stadium.homeBuild, P = api.projectById(S, H.projectId);
  assert.deepEqual([P.kind, P.stage, P.spent], ['new', 'approval', 0]);
  assert(P.funding.public > 0);
  assert.equal(api.withdrawHomeBuild(S), 'ok');
  assert.equal(P.stage, 'cancelled');
  assert.equal(api.announceHomeBuild(S, homePlan(api, S)), 'ok');
  const H2 = S.stadium.homeBuild, Q = api.projectById(S, H2.projectId);
  assert.deepEqual([Q.stage, Q.schedule.opens], ['construction', H2.opens]);
  H2.opens++; api.syncNewProjects(S);
  assert.deepEqual([Q.schedule.opens, Q.schedule.delays], [H2.opens, 1], 'a slip moves the forecast');
  H2.opens = api.cur(S).number + 1;
  api.openHomeStadium(S);
  assert.deepEqual([Q.stage, Q.spent, Q.stadiumId], ['complete', Q.budget, homeSt(api, S).id]);
  assert.deepEqual(api.validateSave(S), []);
});

test('every club’s new stadium under way has a project, and the pages show the owner’s projects and the renovation planner', () => {
  const { api, S } = ownedLive(11);
  for (const [id, L] of venueEntries(S)) Object.assign(L, id === 'club-01' ? { condition: 'Worn', yearsLeft: 2, opened: 1968 } : { condition: 'Modern', yearsLeft: 20, opened: 2015 });
  let B = null;
  for (let n = api.AI_HOME_FROM; n < 30 && !B; n++) { api.cur(S).number = n; api.aiHomeBuilds(S); B = api.aiHomeBuildOf(S, 'club-01'); }
  assert(B && api.projectById(S, B.projectId)?.sponsor === 'club-01');
  assert.deepEqual(api.propertyProblems(S), []);
  // The Stadium page: the planner shows now and after, the seats open meanwhile, and starts the work.
  api.stadiumUi().reno.actions = { seating: 'enhanced', lounge: true };
  S.finance.clubCash = 500;
  let html = stadiumAll(api);
  assert(html.includes('id="renovate"') && html.includes('Seats open meanwhile') && html.includes('Now') && html.includes('After'));
  assert.equal(api.startRenovation(S, [{ type: 'seating', to: 'enhanced' }, { type: 'lounge' }], 'club', '<i>Refit</i>'), 'ok');
  html = stadiumAll(api);
  assert(html.includes('id="stadium-projects"') && html.includes('&lt;i&gt;Refit&lt;/i&gt;') && !html.includes('<i>Refit</i>'));
  assert(html.includes('A renovation is already under way'));
});

test('v59 save upgrades to v60: work under way becomes projects, paid as it was, and the improvements finish as they would have', () => {
  const { api } = load();
  const old = JSON.parse(v59Save);
  const S = api.upgrade(JSON.parse(v59Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 59 && m.to === 60));
  assert.deepEqual(api.validateSave(S), []);
  assert.deepEqual(api.propertyProblems(S), []);
  for (const p of old.finance.projects.filter(x => x.status === 'building')) {
    const q = S.finance.projects.find(x => x.id === p.id), P = S.world.projects[q.projectId];
    assert.deepEqual([P.kind, P.package, P.legacy, P.closures, P.delay, P.spent === P.budget], ['renovation', p.id, true, 0, null, true], p.id);
    assert.equal(P.schedule.weeks - P.schedule.done, p.weeksLeft, p.id + ' keeps its weeks');
  }
  for (const B of old.homeBuilds.filter(x => x.status !== 'failed')) assert(S.world.projects[S.homeBuilds.find(x => x.club === B.club).projectId], B.club);
  for (const st of Object.values(S.world.stadiums)) assert.deepEqual(Object.values(st.components.installed), Array(8).fill(st.opened ?? null));
  const strip = x => unproject(pre71(x));
  const a = strip(S), b = strip(old); delete a.schemaVersion; delete b.schemaVersion; delete a.migrations; delete b.migrations;
  assert.deepEqual(a, b, 'nothing else changes');
});

test('projects carry over: a v59 save with improvements under way plays two seasons with the owner’s books the same outside game day', () => {
  const { api } = loadV70();
  const before = loadGame(path.join(FIX, 'v59-season-desk.html'), { exportNames: ['advance', 'cur', 'upgrade', 'applyIdentity'] }).api;
  const play = (a, S) => { a.applyIdentity(S); const n = a.cur(S).number; for (let g = 0; g < 200 && a.cur(S).number < n + 2; g++) a.advance(S); return S; };
  const A = play(before, before.upgrade(JSON.parse(v59Save)).save), B = play(api, api.upgrade(JSON.parse(v59Save)).save);
  closeBooks(B, A);
  const f = x => { const y = JSON.parse(JSON.stringify(x.finance)); for (const p of y.projects) { delete p.projectId; delete p.weeksLeft; } return y.projects; };
  assert.deepEqual(f(B), f(A));
  assert(Object.values(B.world.projects).filter(P => P.package).every(P => P.stage === 'complete'));
});

// Phase G: property finances and ownership.
test('valuation: a building is worth what it would cost again, less age and wear, blended with its rent, plus land; never what it cost', () => {
  const { api, S } = owned(11);
  const st = api.homeOf(S, 'club-06'), v = api.propertyValue(S, st);
  assert(v > 50 && v < 1000, String(v));
  const opened = st.opened;
  st.opened = 2025; const fresh = api.propertyValue(S, st);
  st.opened = 1960; const old = api.propertyValue(S, st);
  st.opened = opened;
  assert(fresh > v && old < fresh, 'older is worth less (heritage adds only a little)');
  st.condition = 'Worn'; const worn = api.propertyValue(S, st);
  st.condition = 'Modern'; const modern = api.propertyValue(S, st);
  assert(worn < modern);
  assert(modern - worn < 240, 'a renovation that costs $240M adds less than that, because the building keeps its age');
  const pos = api.propertyPosition(S, st);
  assert.deepEqual([pos.share, pos.debt, pos.equity], [0, 0, 0], 'the city owns it; the club has no equity');
});

test('property deals: buy the home from the city, one deal a season, and selling straight back loses money', () => {
  const { api, S } = owned(11);
  const F = S.finance, st = api.homeOf(S, 'club-06');
  F.clubCash = 2000;
  const rentBefore = api.rentFor(S, 'club-06'), buy = api.propertyDeals(S).find(d => d.kind === 'buy');
  assert.equal(buy.price, Math.round(api.propertyValue(S, st) * 1.1 / 5) * 5);
  assert.equal(api.propertyDeal(S, 'sell'), 'unavailable', 'a tenant cannot sell a building it does not own');
  assert.equal(api.propertyDeal(S, 'buy', 'club'), 'ok');
  assert.equal(F.clubCash, Math.round((2000 - buy.price) * 100) / 100);
  assert.equal(api.clubStake(S, st), 1);
  assert(venue(S, 'club-06').owned);
  assert(api.rentFor(S, 'club-06') < rentBefore, 'upkeep instead of rent');
  assert.equal(api.propertyDeals(S).find(d => d.kind === 'sell').why, 'One property deal a season. Next season.');
  assert.equal(api.propertyDeal(S, 'sell'), 'blocked');
  api.cur(S).number++;
  const sell = api.propertyDeals(S).find(d => d.kind === 'sell');
  assert(sell.price < buy.price, 'the round trip costs money');
  assert.equal(api.propertyDeal(S, 'sell'), 'ok');
  assert.equal(api.clubStake(S, st), 0);
  assert.equal(venue(S, 'club-06').yearsLeft, 30, 'a long lease to play on');
  assert(S.events.some(e => e.type === 'propertyDeal' && e.deal === 'sell'));
  assert.deepEqual(api.validateSave(S), []);
});

test('an investor’s stake: the building charges a fair rent, passes its surplus on by share, and the club’s share comes back as property income', () => {
  const { api, S } = owned(11);
  const F = S.finance, st = api.homeOf(S, 'club-06');
  F.clubCash = 2000;
  api.propertyDeal(S, 'buy', 'club');
  const upkeepRent = api.rentFor(S, 'club-06');
  assert.equal(api.propertyWeek(S, upkeepRent / 20), 0, 'owned outright, the rent covers the upkeep and nothing is passed on');
  api.cur(S).number++;
  const stake = api.propertyDeals(S).find(d => d.kind === 'stake' && d.share === .25);
  assert.equal(api.propertyDeal(S, 'stake'), 'ok');
  assert.deepEqual(st.owners.map(o => [o.share, o.control]), [[.75, true], [.25, false]]);
  const rent = api.rentFor(S, 'club-06');
  assert(rent > upkeepRent, 'a fair rent now');
  const mine = api.propertyWeek(S, rent / 20), B = st.books.seasons[api.cur(S).number];
  const surplus = rent / 20 - B.upkeep;
  assert(Math.abs(mine - surplus * .75) < .02 && mine > 0);
  assert(Math.abs(B.distributions['investor:' + st.id] - surplus * .25) < .02);
  assert.deepEqual(api.validateSave(S), []);
  api.cur(S).number++;
  const back = api.propertyDeals(S).find(d => d.kind === 'buyback');
  assert(back.price > stake.price, 'buying back costs more than the stake fetched');
  assert.equal(api.propertyDeal(S, 'buyback', 'club'), 'ok');
  assert.equal(api.clubStake(S, st), 1);
  api.cur(S).number++;
  assert.equal(api.propertyDeal(S, 'stake', 'club', .49), 'ok', 'the larger stake sells what it says');
  assert.deepEqual(st.owners.map(o => o.share), [.51, .49]);
  // A game week books it: rent out of the club, property income back.
  const { api: a2, S: S2 } = ownedLive(11);
  S2.finance.clubCash = 2000; a2.propertyDeal(S2, 'buy', 'club'); a2.cur(S2).number++; a2.propertyDeal(S2, 'stake');
  for (let i = 0; i < 25 && !S2.finance.ledger.length; i++) a2.advance(S2);
  for (let i = 0; i < 3; i++) a2.advance(S2);
  assert(S2.finance.ledger.some(e => e.lines.propertyIncome > 0), 'property income on the club’s books');
});

test('a stadium loan: secured on a building the club builds itself, drawn as it goes up, interest added while it is built, then repaid through the rent', () => {
  const { api, S } = ownedLive(11);
  const F = S.finance;
  F.ownerCash = 3000; F.debt = 0;
  Object.assign(venue(S, 'club-06'), { condition: 'Worn', yearsLeft: 8 });
  const T = api.homeBuildTerms(S, homePlan(api, S, { funding: 'loan' }));
  assert.equal(typeof T, 'object', String(T));
  assert.equal(T.paid.loan, Math.round((T.costs.build + T.costs.land + T.costs.infra) * api.PROPERTY_LTV * 100) / 100);
  assert.equal(api.homeBuildTerms(S, homePlan(api, S, { funding: 'loan', ballot: true, campaign: 'modest' })).paid.loan, undefined, 'no stadium loan on a building the city will own');
  assert.equal(api.announceHomeBuild(S, homePlan(api, S, { funding: 'loan' })), 'ok');
  const H = S.stadium.homeBuild, P = api.projectById(S, H.projectId), L = S.world.loans[P.loanId];
  assert.deepEqual([L.status, L.drawn, L.approved], ['construction', 0, T.paid.loan]);
  api.cur(S).number++; api.syncNewProjects(S);
  assert(L.drawn > 0 && L.drawn < L.approved, 'drawn as the work goes');
  const drawn = L.balance;
  api.accrueConstructionLoans(S);
  assert(L.balance > drawn, 'interest is added while it is built');
  H.opens = api.cur(S).number + 1;
  api.openHomeStadium(S);
  const st = api.homeOf(S, 'club-06');
  assert.deepEqual([L.status, L.stadiumId, L.drawn], ['repaying', st.id, L.approved]);
  assert(L.payment > 0);
  assert(Math.abs(api.rentFor(S, 'club-06') - (2 + (api.capacityOf(st) - 61000) / 1000 * .1 + L.payment)) < .2, 'the club pays the loan through its rent');
  const before = L.balance, mine = api.propertyWeek(S, api.rentFor(S, 'club-06') / 20);
  assert(L.balance < before, 'principal comes down');
  assert(Math.abs(mine) < .02, 'nothing left over to pass on');
  assert(api.propertyPanel(S).includes('construction loan'));
  assert.deepEqual(api.validateSave(S), []);
});

test('new stadiums are paid for as they are built: a relocation borrows the fee now and the stadium as it goes up; a denied one never borrowed', () => {
  const { api, S } = ready();
  const site = siteIn(S, 'toronto'), F = S.finance, debt = F.debt;
  assert.equal(api.fileRelocation(S, site.id, { funding: 'mix' }), 'ok');
  const A = S.stadium.application;
  assert.equal(F.debt, debt);
  for (const t of api.clubs) S.league.meeting.lobby[t.id] = 3;
  assert(runVote(api, S).passed);
  const b = api.buildOf(S), P = api.projectById(S, b.projectId);
  const now = F.debt - debt;
  assert(now > 0 && now < A.paid.debt, 'the fee and the rest now, not the stadium');
  assert(Math.abs(now + (P.funding.debt ?? 0) - A.paid.debt) < .02, 'the stadium’s share is drawn as it is built');
  assert.deepEqual(api.validateSave(S), []);
});

test('v60 save upgrades to v61: a plan that borrowed up front is marked so its refund pays the debt back; no loans or books on a leased building', () => {
  const { api } = load();
  const old = JSON.parse(v60Save);
  const S = api.upgrade(JSON.parse(v60Save)).save;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 60 && m.to === 61));
  assert.deepEqual(api.validateSave(S), []);
  assert.deepEqual([S.world.loans, S.world.nextLoanId, S.stadium.propertySeason, S.stadium.homeBuild.paid.upfront], [{}, 1, 0, true]);
  assert(!api.homeOf(S, 'club-06').books, 'the city’s building keeps no books of ours');
  const strip = x => { const y = unproject(pre71(x)); delete y.schemaVersion; delete y.migrations; return y; };
  assert.deepEqual(strip(S), strip(old), 'nothing else changes');
  const debt = S.finance.debt;
  api.applyIdentity(S);
  assert.equal(api.withdrawHomeBuild(S), 'ok');
  assert.equal(S.finance.debt, Math.round(Math.max(0, debt - old.stadium.homeBuild.paid.debt) * 100) / 100, 'the borrowing taken up front is paid back');
});

test('property carries over: a v60 save with a ballot pending plays two seasons with the owner’s books the same outside game day', () => {
  const { api } = loadV70();
  const before = loadGame(path.join(FIX, 'v60-season-desk.html'), { exportNames: ['advance', 'cur', 'upgrade', 'applyIdentity'] }).api;
  const play = (a, S) => { a.applyIdentity(S); const n = a.cur(S).number; for (let g = 0; g < 200 && a.cur(S).number < n + 2; g++) a.advance(S); return S; };
  const A = play(before, before.upgrade(JSON.parse(v60Save)).save), B = play(api, api.upgrade(JSON.parse(v60Save)).save);
  closeBooks(B, A);
  const f = x => { const y = JSON.parse(JSON.stringify(x.finance)); for (const p of y.projects) { delete p.projectId; delete p.weeksLeft; } return y.projects; };
  assert.deepEqual(f(B), f(A));
});

// Phase H: game day and upkeep.
test('wear: parts age with use, condition and modernity are different things, and repairing is not replacing', () => {
  const { api, S } = owned(11);
  const st = api.homeOf(S, 'club-06'), n = api.cur(S).number, year = 2025 + n;
  assert.equal(st.condition, api.conditionWord(api.conditionOf(st)), 'the condition word follows the parts');
  const before = { ...st.wear.parts }, mod = api.modernityOf(st, year);
  api.ageStadium(S, st, n + 1);
  assert(api.WEAR_PARTS.filter(k => k !== 'roof').every(k => st.wear.parts[k] < before[k] || st.wear.parts[k] === 70), 'every part wore (or the policy repaired it)');
  assert.equal(st.wear.asOf, n + 1);
  // A repair restores condition and leaves the parts as old as they were.
  api.repairAll(st);
  assert(api.conditionOf(st) >= 90 && st.condition === 'Modern');
  assert.equal(api.modernityOf(st, year), mod, 'repairs do not make anything newer');
  // Replacing a part makes it new in both senses.
  api.applyAction(st, { type: 'boards' }, year);
  assert.equal(st.wear.parts.technology, 100);
  assert(api.modernityOf(st, year) > mod);
  // Use: a building two clubs share wears faster than one with a single tenant.
  const a = api.newWear('Serviceable', n);
  const shared = Object.values(S.world.stadiums).find(x => Object.values(S.world.leases).filter(l => l.stadiumId === x.id).length > 1);
  if (shared) { shared.wear = JSON.parse(JSON.stringify(a)); st.wear = JSON.parse(JSON.stringify(a)); shared.maintenance = st.maintenance = 'reactive'; api.ageStadium(S, shared, n + 1); api.ageStadium(S, st, n + 1); assert(shared.wear.parts.seating < st.wear.parts.seating, 'shared wears faster'); }
  assert.deepEqual(api.validateSave(S), []);
});

test('maintenance policy: only the building’s controlling owner sets it, it sets the upkeep bill, and it sets how fast the building wears', () => {
  const { api, S } = owned(11);
  const st = api.homeOf(S, 'club-06'), n = api.cur(S).number;
  assert.equal(api.setMaintenance(S, 'proactive'), 'notOwner', 'the city maintains its own building');
  S.finance.clubCash = 2000; api.propertyDeal(S, 'buy', 'club');
  const run = policy => { const x = JSON.parse(JSON.stringify(st)); x.maintenance = policy; x.wear = api.newWear('Modern', n); const cash = S.finance.clubCash; api.ageStadium(S, x, n + 1); const after = api.conditionOf(x); S.finance.clubCash = cash; return after; };
  const proactive = run('proactive'), balanced = run('balanced'), reactive = run('reactive');
  assert(proactive > balanced && balanced > reactive, [proactive, balanced, reactive].join(' > '));
  const upkeep = {};
  for (const p of ['reactive', 'balanced', 'proactive']) { assert.equal(api.setMaintenance(S, p), 'ok'); upkeep[p] = api.buildingUpkeep(st); }
  assert(upkeep.reactive < upkeep.balanced && upkeep.balanced < upkeep.proactive);
  assert.equal(api.rentFor(S, 'club-06'), Math.round((upkeep.proactive + 0) * 100) / 100, 'the club pays its own building’s upkeep');
  assert.equal(api.setMaintenance(S, 'lavish'), 'invalid');
  assert.deepEqual(api.validateSave(S), []);
});

test('deferred maintenance: a worn-out part fails, the owner pays an emergency repair, and unsafe seats close until then', () => {
  const { api, S } = owned(11);
  const st = api.homeOf(S, 'club-06'), n = api.cur(S).number, cap = api.capacityOf(st);
  S.finance.clubCash = 2000; api.propertyDeal(S, 'buy', 'club'); api.setMaintenance(S, 'reactive');
  for (const k of api.WEAR_PARTS) st.wear.parts[k] = 5;
  const cash = S.finance.clubCash;
  let s = n;
  while (!st.wear.failures.length && s < n + 10) api.ageStadium(S, st, ++s);
  assert(st.wear.failures.length > 0, 'something fails');
  assert(S.finance.clubCash < cash, 'the owner’s club pays for it');
  assert(S.finance.capitalLog.some(c => c.project === 'stadiumRepair'));
  assert(S.events.some(e => e.type === 'stadiumFailure'));
  // Seats left in a dangerous state are shut.
  st.wear.parts.seating = 2; st.wear.failures = []; api.ageStadium(S, st, s + 1);
  if (st.wear.parts.seating < 20) { assert(st.wear.closed > 0); assert.equal(api.operatingCapacity(S, 'club-06'), cap - st.wear.closed); }
  api.repairAll(st);
  assert.equal(api.operatingCapacity(S, 'club-06'), cap, 'repaired, the seats reopen');
  assert(api.stadiumAdvice(S).every(a => typeof a.text === 'string'));
});

test('dormant buildings: no wear while nobody uses them at the rollover, and the empty years land once when one is used again', () => {
  const { api, S } = owned(11);
  const st = Object.values(S.world.stadiums).find(x => x.tier === 'active' && x.id !== api.homeOf(S, 'club-06').id);
  st.tier = 'dormant';
  const parts = { ...st.wear.parts }, n = api.cur(S).number;
  api.cur(S).number = n + 3; api.ageStadiums(S);
  assert.deepEqual(st.wear.parts, parts, 'skipped at the rollover');
  assert.equal(api.catchUpWear(S, st, n + 3), 3);
  const once = { ...st.wear.parts };
  assert(once.seating < parts.seating);
  assert.equal(api.catchUpWear(S, st, n + 3), 0, 'and only once');
  assert.deepEqual(st.wear.parts, once);
  api.cur(S).number = n;
});

test('game day follows the building: tickets from the seats that stand, suites as far as the market wants them, stands that can only serve so many, and parking that was built', () => {
  const { api, S } = owned(11);
  const st = api.homeOf(S, 'club-06'), cap = api.capacityOf(st), club = api.clubSeatsOf(st);
  const inv = api.ticketInventory(st, cap);
  assert.equal(Object.values(inv).reduce((a, b) => a + b, 0), cap - club, 'club seats are sold with hospitality, not as tickets');
  const lower = st.components.seating.filter(x => x.level === 'lower' && (x.zone === 'n' || x.zone === 's')).reduce((a, x) => a + x.seats, 0);
  assert.equal(inv.lower, lower);
  // Overbuilt suites sit empty.
  const p100 = api.premiumSales(S, 'club-06', st);
  st.components.hospitality.suites = 400;
  const p400 = api.premiumSales(S, 'club-06', st);
  assert(p400.suites < 400 && p400.suites >= p100.suites, 'the market does not take 400 suites');
  assert(p400.revenue < p100.revenue * 4);
  st.components.hospitality.suites = 100;
  // Concession lines: with too few staff and a sell-out, sales are lost.
  api.setStaffing(S, 'economy');
  const D = api.gameDaySales(S, 2, 1.4, cap);
  assert(D.lost > 0 && D.serveCap > 0, 'lines turn fans away');
  api.setStaffing(S, 'premium');
  const P = api.gameDaySales(S, 2, 1.4, cap);
  assert(P.lost < D.lost);
  // Parking: the spaces built and agreed, fewer cars where transit is good.
  assert.equal(D.parking.spaces, api.parkingSpacesOf(st));
  assert(api.transitShare(S, st) >= 0 && api.transitShare(S, st) <= .4);
  // What opening the building costs follows the crowd and the staffing.
  assert(api.eventCost(S, st, 60000) > api.eventCost(S, st, 30000));
  api.setStaffing(S, 'economy'); const cheap = api.eventCost(S, st, 60000);
  api.setStaffing(S, 'premium'); assert(api.eventCost(S, st, 60000) > cheap);
  assert.equal(api.setStaffing(S, 'robots'), 'invalid');
});

test('the owner is told: a ten-year forecast, what a renovation should return, and the president’s notes on the Stadium page', () => {
  const { api, S } = owned(11);
  const st = api.homeOf(S, 'club-06');
  for (const k of api.WEAR_PARTS) st.wear.parts[k] = 50;
  const F = api.capitalForecast(S, st);
  assert(F.length > 0 && F.every(x => x.year > 2025 + api.cur(S).number && Number.isFinite(x.cost)));
  assert(F.some(x => x.kind === 'repair' || x.kind === 'failure'));
  const plan = api.renovationPlan(S, st.id, [{ type: 'suites', to: 130 }, { type: 'boards' }]);
  const R = api.renovationReturns(S, plan, plan.total);
  assert(R.cases.pessimistic < R.cases.expected && R.cases.expected < R.cases.optimistic, 'a range, not a promise');
  assert(R.payback === null || R.payback > 0);
  st.wear.parts.seating = 25;
  assert(api.stadiumAdvice(S).some(a => /Seats/.test(a.text)));
  const html = api.operationsPanel(S);
  assert(html.includes('id="operations"') && html.includes('Ten-year forecast') && html.includes('opsStaffing') && html.includes('From the team president'));
});

test('v61 save upgrades to v62: buildings get their wear from their condition, the parking they always had, and default policies; nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v61Save);
  const S = api.upgrade(JSON.parse(v61Save)).save;
  api.applyIdentity(S);
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 61 && m.to === 62));
  assert.deepEqual(api.validateSave(S), []);
  for (const st of Object.values(S.world.stadiums)) {
    const was = old.world.stadiums[st.id];
    assert.equal(st.condition, was.condition, st.name + ' keeps its condition word');
    assert.equal(api.parkingSpacesOf(st) >= Math.round(api.capacityOf(st) * .3 / 100) * 100, true, st.name + ' keeps its parking');
    assert(['balanced', 'reactive'].includes(st.maintenance));
  }
  assert.deepEqual(S.stadium.ops, { staffing: 'standard' });
  const strip = x => { const y = unproject(pre71(x)); delete y.schemaVersion; delete y.migrations; return y; };
  assert.deepEqual(strip(S), strip(old));
});

test('upkeep carries over: a v61 save with the building owned plays two seasons, its books the same outside game day and the building’s upkeep', () => {
  const { api } = loadV70();
  const before = loadGame(path.join(FIX, 'v61-season-desk.html'), { exportNames: ['advance', 'cur', 'upgrade', 'applyIdentity'] }).api;
  const play = (a, S) => { a.applyIdentity(S); const n = a.cur(S).number; for (let g = 0; g < 200 && a.cur(S).number < n + 2; g++) a.advance(S); return S; };
  const A = play(before, before.upgrade(JSON.parse(v61Save)).save), B = play(api, api.upgrade(JSON.parse(v61Save)).save);
  closeBooks(B, A);
  assert(Object.values(B.world.stadiums).every(st => st.tier !== 'active' || st.wear.asOf === api.cur(B).number), 'every active building aged at each rollover');
  assert.deepEqual(api.validateSave(B), []);
});

// Phase I: tenants and multipurpose venues.
const tenantReady = (seed = 11) => {
  const { api, S } = owned(seed);
  S.finance.clubCash = 3000;
  assert.equal(api.propertyDeal(S, 'buy', 'club'), 'ok');
  const st = api.homeOf(S, 'club-06');
  return { api, S, st, local: () => Object.values(S.world.orgs).filter(o => o.marketId === st.marketId) };
};

test('outside organizations are light profiles: the same in every load of a save, no rosters or results, college names from the draft', () => {
  const { api, S } = owned(11);
  const O = Object.values(S.world.orgs);
  assert(O.length > 40);
  assert.deepEqual(api.makeOrgs(S.saveId), S.world.orgs, 'drawn from the save, not the game’s stream');
  for (const o of O) {
    assert.deepEqual(Object.keys(o).sort(), ['demand', 'games', 'id', 'leaseId', 'level', 'marketId', 'name', 'ownUntil', 'prestige', 'sport', 'status', 'strength', 'venue'].sort());
    assert(o.sport in api.ORG_SPORTS && o.venue === 'own' && o.leaseId === null);
  }
  assert(O.filter(o => o.sport === 'college').every(o => api.COLLEGES.includes(o.name)), 'one college database');
  assert(!O.some(o => /^[a-z]/.test(o.name)), 'every name reads as a name');
  assert.deepEqual(api.validateSave(S), []);
});

test('recruiting: only the building’s owner signs tenants, a field and rooms must suit them, a settled club stays put, one offer a season', () => {
  const { api, S } = owned(11);
  const st = api.homeOf(S, 'club-06'), soccer = Object.values(S.world.orgs).find(o => o.marketId === st.marketId && o.sport === 'soccer');
  assert.equal(api.offerLease(S, soccer.id).result, 'blocked', 'a tenant of the city cannot sign tenants');
  S.finance.clubCash = 3000; api.propertyDeal(S, 'buy', 'club');
  assert.match(api.tenantBlock(S, st, soccer), /wider field/);
  api.applyAction(st, { type: 'widen' }, 2026);
  assert(api.fieldWide(st));
  assert.match(api.tenantBlock(S, st, soccer), /locker room/, 'sharing with an NGA club, they need their own room');
  // Building for a tenant is a bet: the second locker room opens the door, nothing more.
  api.applyAction(st, { type: 'lockers' }, 2026);
  assert.equal(api.tenantBlock(S, st, soccer), null);
  soccer.status = 'settled'; soccer.ownUntil = api.cur(S).number + 6;
  const no = api.offerLease(S, soccer.id, 'flat');
  assert.equal(no.result, 'declined');
  assert.equal(api.offerLease(S, soccer.id).result, 'blocked', 'they have answered this season');
  api.cur(S).number++;
  soccer.status = 'seeking';
  assert.equal(api.offerLease(S, soccer.id, 'partnership').result, 'signed');
  const L = S.world.leases[soccer.leaseId];
  assert.deepEqual([L.stadiumId, L.tenant, L.org, soccer.venue], [st.id, soccer.id, true, st.id]);
  assert(L.yearsLeft >= api.ORG_SPORTS.soccer.years[0] && L.yearsLeft <= api.ORG_SPORTS.soccer.years[1]);
  assert(S.events.some(e => e.type === 'tenantSigned'));
  assert(api.tenantsPanel(S).includes(soccer.name));
  assert.deepEqual(api.validateSave(S), []);
});

test('several tenants in one building, the NGA club first: the calendar fills, events use the seats they need, and tenants wear the field', () => {
  const { api, S, st, local } = tenantReady();
  api.applyAction(st, { type: 'widen' }, 2026); api.applyAction(st, { type: 'lockers' }, 2026); api.applyAction(st, { type: 'lockers' }, 2026);
  const [a, b] = local();
  for (const o of [a, b]) { o.status = 'seeking'; const T = api.leaseTerms(o, 'standard'); api.signTenant(S, st, o, T); }
  assert.equal(api.orgLeasesAt(S.world, st.id).length, 2);
  assert.equal(api.clubLeasesAt(S.world, st.id).length, 1, 'the NGA club keeps its own lease');
  assert.equal(api.busyDays(S, st), 10 + a.games + b.games);
  // A crowd of 20,000 does not open the upper deck.
  assert.equal(api.eventConfig(st, 20000).kind, 'lower');
  assert.equal(api.eventConfig(st, api.capacityOf(st)).kind, 'full');
  // The calendar has room for so many games.
  const big = { ...a, id: 'org-x', sport: 'rugby', demand: 5000, games: api.CALENDAR_DAYS, status: 'seeking', leaseId: null };
  assert.match(api.tenantBlock(S, st, big), /calendar/);
  // Wear follows the games played.
  assert(api.tenantUse(S, st) > 1);
  assert.deepEqual(api.validateSave(S), []);
});

test('tenant money: rent and the building’s cut of their games reach its books, less the cost of putting the games on, and come back as property income', () => {
  const { api, S, st, local } = tenantReady();
  const o = local().find(x => x.sport === 'college');
  o.status = 'seeking';
  const flat = api.tenancyTake(S, st, o, api.leaseTerms(o, 'flat')), part = api.tenancyTake(S, st, o, api.leaseTerms(o, 'partnership'));
  assert(flat.income > 0 && part.income > 0 && flat.income !== part.income, 'the presets split the money differently');
  assert.equal(api.tenantWeek(S, st), 0);
  api.signTenant(S, st, o, api.leaseTerms(o, 'standard'));
  const week = api.tenantWeek(S, st), take = api.tenancyTake(S, st, o, S.world.leases[o.leaseId].terms);
  assert(Math.abs(week - take.net / 20) < .01);
  const before = api.propertyWeek(S, api.rentFor(S, 'club-06') / 20);
  assert(Math.abs(before - week) < .02, 'owned outright, the tenant’s money is all ours');
  assert(st.books.seasons[api.cur(S).number].tenants > 0);
  const mix = api.revenueMix(S, st);
  assert.equal(mix.length, 2);
  assert(Math.abs(mix.reduce((x, r) => x + r.share, 0) - 1) < .02);
});

test('leases end as the contract says: notice the season before, renewal or departure, folding, and an early release paid for; the building stays', () => {
  const { api, S, st, local } = tenantReady();
  const o = local().find(x => x.sport === 'college');
  o.status = 'seeking';
  api.signTenant(S, st, o, api.leaseTerms(o, 'standard'));
  const L = S.world.leases[o.leaseId];
  L.yearsLeft = 1; api.orgsYear(S);
  assert(S.events.some(e => e.type === 'tenantExpiring'), 'a notice the season before');
  L.yearsLeft = 0; api.orgsYear(S);
  assert(S.events.some(e => e.type === 'tenantRenewed' || e.type === 'tenantLeft'));
  assert(o.leaseId === null || S.world.leases[o.leaseId].yearsLeft > 0);
  // A club that goes broke takes its rent with it.
  if (!o.leaseId) api.signTenant(S, st, o, api.leaseTerms(o, 'standard'));
  o.strength = 0;
  for (let k = 0; k < 20 && o.status !== 'closed'; k++) { api.cur(S).number++; o.strength = 0; api.orgsYear(S); }
  assert.equal(o.status, 'closed');
  assert(S.events.some(e => e.type === 'tenantFolded'));
  assert.equal(o.leaseId, null);
  // The owner can end one early, at half the rent still owed.
  const p = local().find(x => x.status !== 'closed' && x.id !== o.id && !api.ORG_SPORTS[x.sport].wide) ?? local().find(x => x.status !== 'closed' && x.id !== o.id);
  p.status = 'seeking'; const T = api.leaseTerms(p, 'flat'); api.signTenant(S, st, p, T);
  const cash = S.finance.clubCash, owed = Math.round(T.rent * T.years * .5 * 100) / 100;
  assert.equal(api.terminateLease(S, p.leaseId), 'ok');
  assert(Math.abs(cash - owed - S.finance.clubCash) < .01);
  assert.equal(st.tier, 'active');
  assert(S.world.stadiums[st.id], 'departing tenants never remove the building');
  assert(st.history.filter(h => h.org).length >= 4);
  assert.deepEqual(api.validateSave(S), []);
});

test('a club borrowing the owner’s building pays it rent while it is there, and leaves cleanly', () => {
  const { api, S, st } = tenantReady();
  const guest = api.clubs.find(t => t.id !== 'club-06').id, back = S.world.leases[S.world.homes[guest]].stadiumId;
  api.moveIn(S, guest, st.id, { yearsLeft: 2, temporary: true });
  assert.equal(api.clubLeasesAt(S.world, st.id).length, 2);
  assert(api.tenantWeek(S, st) > 0, 'its rent reaches the building');
  api.moveIn(S, guest, back, { yearsLeft: 10 });
  assert.equal(api.clubLeasesAt(S.world, st.id).length, 1, 'gone home, it pays us nothing more');
  assert.equal(api.tenantWeek(S, st), 0);
  assert.deepEqual(api.validateSave(S), []);
});

test('v62 save upgrades to v63: the market’s organizations appear in their own grounds, no tenants yet, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v62Save);
  const S = api.upgrade(JSON.parse(v62Save)).save;
  api.applyIdentity(S);
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 62 && m.to === 63));
  assert.deepEqual(api.validateSave(S), []);
  assert(Object.values(S.world.orgs).every(o => o.venue === 'own'));
  assert(!Object.values(S.world.leases).some(l => l.org));
  const strip = x => { const y = unproject(pre71(x)); delete y.schemaVersion; delete y.migrations; return y; };
  assert.deepEqual(strip(S), strip(old));
});

// Since Phase M rivals renovate and their crowds move, so the owner's share of away gates (visitorShare) can differ
// from an older build; carry-over tests compare every other line to the cent.
const awayless = L => L.map(e => { const x = JSON.parse(JSON.stringify(e)); delete x.lines.visitorShare; delete x.result; return x; });
test('tenancy carries over: a v62 save plays two seasons with the owner’s books the same to the cent outside away gates', () => {
  const { api } = loadV70();
  const before = loadGame(path.join(FIX, 'v62-season-desk.html'), { exportNames: ['advance', 'cur', 'upgrade', 'applyIdentity'] }).api;
  const play = (a, S) => { a.applyIdentity(S); const n = a.cur(S).number; for (let g = 0; g < 200 && a.cur(S).number < n + 2; g++) a.advance(S); return S; };
  const A = play(before, before.upgrade(JSON.parse(v62Save)).save), B = play(api, api.upgrade(JSON.parse(v62Save)).save);
  assert.deepEqual(awayless(B.finance.ledger), awayless(A.finance.ledger));
  assert.deepEqual(api.validateSave(B), []);
});

// Phase J: events and commercial development.
const ownerReady = (seed = 11) => {
  const { api, S } = owned(seed);
  S.finance.clubCash = 3000;
  assert.equal(api.propertyDeal(S, 'buy', 'club'), 'ok');
  return { api, S, st: api.homeOf(S, 'club-06') };
};

test('events: football first books nothing; the owner’s strategy books a season from the building’s own stream, and only the owner sets it', () => {
  const { api, S } = owned(11);
  const leased = api.homeOf(S, 'club-06');
  assert.equal(api.setVenueStrategy(S, 'balanced'), 'notOwner', 'a leased building is the city’s to book');
  assert.equal(api.strategyOf(leased), 'footballFirst');
  const { S: T, st, api: a } = ownerReady(11);
  assert.deepEqual(a.eventsSummary(T, st).rows, []);
  assert.equal(a.setVenueStrategy(T, 'nonsense'), 'invalid');
  assert.equal(a.setVenueStrategy(T, 'balanced'), 'booked', 'before the first game it books this season');
  const rows = JSON.parse(JSON.stringify(st.events.rows));
  assert(rows.length >= 3 && rows.every(x => x.count > 0 && x.attendance <= a.capacityOf(st)));
  a.bookEvents(T, st);
  assert.deepEqual(st.events.rows, rows, 'the same building, season and strategy always book the same dates');
  const sum = k => st.events.rows.reduce((t, x) => t + x[k], 0);
  const concert = st.events.rows.find(x => x.type === 'concert');
  if (concert) assert(concert.net < concert.count * concert.attendance * a.ROUTINE_EVENTS.concert.price / 1e6 * .3, 'a promoter’s ticket money is not the building’s profit');
  const balanced = sum('count');
  a.setVenueStrategy(T, 'aggressive');
  assert(sum('count') > balanced, 'an aggressive strategy books more');
  a.setVenueStrategy(T, 'conservative');
  assert(sum('count') < balanced);
  a.cur(T).completed = 3;
  assert.equal(a.setVenueStrategy(T, 'balanced'), 'nextSeason', 'once the season is under way it waits for the next');
  a.cur(T).completed = 0;
  assert.deepEqual(a.validateSave(T), []);
});

test('events share the building: field dates fill the calendar, the grass wears, rival arenas take concerts, and the money comes back as property income', () => {
  const { api, S, st } = ownerReady(11);
  const sports = api.busyDays(S, st), use = api.tenantUse(S, st);
  api.setVenueStrategy(S, 'aggressive');
  const fieldDays = st.events.rows.filter(x => api.ROUTINE_EVENTS[x.type].field >= .6).reduce((t, x) => t + x.count * (api.ROUTINE_EVENTS[x.type].days ?? 1), 0);
  assert.equal(api.busyDays(S, st), sports + fieldDays, 'games on the grass take field dates');
  assert(api.busyDays(S, st) <= api.CALENDAR_DAYS);
  assert(api.tenantUse(S, st) > use, 'events wear the field');
  const concerts = st.events.rows.find(x => x.type === 'concert')?.count ?? 0;
  const saved = S.world.venues; S.world.venues = {};
  api.bookEvents(S, st);
  assert((st.events.rows.find(x => x.type === 'concert')?.count ?? 0) >= concerts, 'without rival arenas, at least as many concerts');
  S.world.venues = saved; api.bookEvents(S, st);
  const rent = api.rentFor(S, 'club-06'), base = (() => { const T = JSON.parse(JSON.stringify(S)); api.homeOf(T, 'club-06').events.strategy = 'footballFirst'; api.bookEvents(T, api.homeOf(T, 'club-06')); return api.propertyWeek(T, rent); })();
  const week = api.propertyWeek(S, rent), ev = api.eventsSummary(S, st).net;
  assert(Math.abs(week - base - ev / api.REGULAR_WEEKS) < .02, 'a week of events passes through the building’s books');
  assert(api.bookOf(st, api.cur(S).number).events > 0);
});

test('major events: announced seasons ahead, eligibility rules a building out, the award goes to a stadium on the event’s own terms and cannot be rerolled', () => {
  const { api, S } = owned(11);
  const n = api.cur(S).number, M = Object.values(S.world.majors);
  assert(M.length > 5 && M.every(e => e.season > n && e.season <= n + api.MAJOR_EVENTS[e.kind].lead));
  assert(!M.some(e => e.kind === 'cup'), 'the Cups already awarded are not bid for again');
  assert(M.filter(e => e.status === 'awarded').every(e => S.world.stadiums[e.host] || S.world.venues[e.host]), 'awards go to stadiums, not clubs');
  const st = api.homeOf(S, 'club-06');
  const ev = M.find(e => e.status === 'open' && e.kind !== 'cup');
  assert.equal(api.majorBidBlock(S, ev), 'Only the building’s owner can bid for outside events.');
  const big = { ...ev, kind: 'cup', season: n + 3 };
  assert.deepEqual(api.majorFailures(S, st, 'cup').includes('Needs 65,000 seats.'), api.capacityOf(st) < 65000);
  const wide = api.majorFailures(S, st, 'soccerFriendly');
  assert.equal(wide.includes('Needs a field wide enough for soccer.'), !api.fieldWide(st));
  const A = JSON.parse(JSON.stringify(S)), B = JSON.parse(JSON.stringify(S));
  const a = api.awardMajor(A, A.world.majors[ev.id]), b = api.awardMajor(B, B.world.majors[ev.id]);
  assert.equal(a.host, b.host, 'the committee’s view is settled once');
  assert(a.field > 1);
  const C = api.majorCandidates(S, big);
  assert(C.every(c => !S.world.stadiums[c.id] || api.majorFailures(S, S.world.stadiums[c.id], 'cup').length === 0));
  assert.deepEqual(api.validateSave(S), []);
});

test('bidding: the owner bids from the building it runs, a guarantee strengthens the bid but costs money, and hosting pays through the building’s books', () => {
  const { api, S, st } = ownerReady(11);
  const ev = Object.values(S.world.majors).find(e => e.status === 'open' && e.kind !== 'cup' && !api.majorFailures(S, st, e.kind).length);
  assert(ev, 'some event fits the building');
  assert.equal(api.bidMajor(S, ev.id, { guarantee: 2, hospitality: true }), 'ok');
  const strong = api.majorCandidates(S, ev).find(c => c.id === st.id).score;
  const plain = api.majorTake(S, st, ev, { guarantee: 0 }), paid = api.majorTake(S, st, ev);
  assert(paid.net < plain.net, 'a guarantee and a hospitality commitment come out of the money');
  api.bidMajor(S, ev.id, { guarantee: 0 });
  assert(api.majorCandidates(S, ev).find(c => c.id === st.id).score < strong, 'and make a stronger case');
  assert.equal(api.withdrawMajorBid(S, ev.id), 'ok');
  assert(!api.majorCandidates(S, ev).some(c => c.id === st.id), 'without a bid the owner’s building is not put forward');
  api.bidMajor(S, ev.id, { guarantee: 2, hospitality: true });
  // Force the win to see the money: hosting week comes round in the event's season.
  Object.assign(ev, { status: 'awarded', host: st.id });
  api.cur(S).number = ev.season; api.cur(S).completed = ev.week;
  const rent = api.rentFor(S, 'club-06'), before = JSON.parse(JSON.stringify(S));
  const withEvent = api.propertyWeek(S, rent);
  const T = before; T.world.majors[ev.id].bid = null;
  const without = api.propertyWeek(T, rent);
  assert.equal(S.world.majors[ev.id].status, 'hosted');
  assert(Math.abs(withEvent - without - api.majorTake(S, st, S.world.majors[ev.id]).net) < .02, 'the night’s money reaches the books once');
  assert(st.history.some(h => h.kind === 'hosted'), 'the building remembers what it hosted');
});

test('the Leagues’ Cup is bid for after the Cups already awarded: the award names a stadium, a shared one hosts once, a club leaving takes nothing with it', () => {
  const { api, S } = owned(11);
  const W = S.world, n = api.cur(S).number;
  api.cur(S).number = 3; api.majorsYear(S);
  const cup = W.majors['major-cup-6'];
  assert(cup && cup.status === 'open' && cup.name === api.finalName(6));
  api.cur(S).number = 4; api.majorsYear(S);
  assert.equal(cup.status, 'awarded');
  const st = W.stadiums[cup.host], A = api.cupAward(S, 6);
  assert.equal(A.stadiumId, st.id);
  assert.deepEqual(api.cupHost(S, 6), A, 'the final follows the award');
  assert.equal(api.clubLeasesAt(W, st.id).find(l => l.tenant === A.club).stadiumId, st.id);
  // The club leaves the building: the rights stay with the stadium, so with nobody there the default picks again.
  for (const l of api.clubLeasesAt(W, st.id)) delete W.leases[l.id];
  assert.equal(api.cupAward(S, 6), null);
  const fallback = api.cupHost(S, 6);
  assert(!fallback || fallback.stadiumId === undefined, 'a replacement host by the old rule');
  api.cur(S).number = n;
});

test('hosting the Cup from a leased home: the club ran the bid, so the money is the club’s, on its own ledger line', () => {
  const { api, S } = owned(11);
  const st = api.homeOf(S, 'club-06');
  const ev = { id: 'major-cup-9', kind: 'cup', season: api.cur(S).number, week: null, name: api.finalName(api.cur(S).number), status: 'awarded', host: st.id, bid: { stadiumId: st.id, guarantee: 1, hospitality: false, season: 1 }, field: 5, result: null };
  S.world.majors[ev.id] = ev;
  const cash = S.finance.clubCash, t = api.majorTake(S, st, ev);
  const lines = api.hostMajor(S, ev);
  assert.deepEqual(lines, { events: t.net });
  assert.equal(ev.status, 'hosted');
  api.oneOffEntry(S, lines, { hosting: true });
  const e = S.finance.ledger.at(-1);
  assert.equal(e.lines.events, t.net);
  assert.equal(S.finance.clubCash, Math.round((cash + t.net) * 100) / 100);
  assert.equal(api.LINE_LABELS.events.length > 0, true);
});

test('commercial reach: a building that hosts nothing else is valued as before; tenants and events add with diminishing returns, capped', () => {
  const { api, S, st } = ownerReady(11);
  assert.equal(api.exposureOf(S, st).factor, 1);
  const base = api.namingValue(S);
  api.setVenueStrategy(S, 'balanced');
  const x1 = api.exposureOf(S, st);
  assert(x1.factor > 1 && x1.factor < 1.18);
  assert(api.namingValue(S) >= base);
  st.events.rows = st.events.rows.map(x => ({ ...x, count: x.count * 40 }));
  const x2 = api.exposureOf(S, st);
  assert(x2.use <= .18 && x2.use > x1.use, 'diminishing returns, never past the cap');
  const { api: a2, S: T } = owned(11);
  assert.equal(a2.namingValue(T), base, 'an ordinary leased building’s naming value is unchanged');
});

test('partner packages: the building’s owner sells them, one try a season, a tenant’s own sponsor lowers the price, and they run out', () => {
  const { api, S } = owned(11);
  assert.equal(api.sellPartner(S, 'presenting'), 'Only the building’s owner sells its partnerships.');
  const { api: a, S: T, st } = ownerReady(11);
  assert.equal(a.partnerBlock(T, 'district'), 'Needs an entertainment district.');
  const value = a.partnerValue(T, st, 'concessions');
  let r = a.sellPartner(T, 'presenting');
  assert(['ok', 'none'].includes(r));
  assert.equal(a.sellPartner(T, 'presenting'), r === 'ok' ? 'That package is sold.' : 'Management has tried the market this season.');
  if (r === 'ok') { const p = st.partners.presenting; assert(p.years >= 3 && p.years <= 5 && p.annual > 0); assert(a.bookOf); }
  const soccer = Object.values(T.world.orgs).find(o => o.sport === 'soccer');
  T.world.leases['lease-x'] = { id: 'lease-x', stadiumId: st.id, tenant: soccer.id, org: true, start: 2026, yearsLeft: 5, terms: { preset: 'standard', rent: 1, shares: { tickets: .1, concessions: .5, parking: 1 }, games: 17, priority: 'secondary' } };
  assert(a.partnerValue(T, st, 'concessions') < value * a.exposureOf(T, st).factor, 'a soccer tenant keeps its own beverage deal');
  delete T.world.leases['lease-x'];
  st.partners = { digital: { company: 'X', category: 'tech', annual: 1.8, years: 1, season: 1 } };
  assert.equal(a.partnersWeek(st), Math.round(1.8 / a.REGULAR_WEEKS * 100) / 100);
  a.businessYear(T);
  assert(!st.partners.digital, 'a deal ends when its years run out');
});

test('developments: the owner builds on spare land, then on parking at a cost; it opens next season and earns on its own ledger line; a district grows from what is built', () => {
  const { api, S } = owned(11);
  assert.equal(api.startDevelopment(S, 'retail', 'lease', 'club'), 'Only the building’s owner can develop its land.');
  const { api: a, S: T, st } = ownerReady(11);
  const site = T.world.sites[st.siteId];
  assert.equal(a.startDevelopment(T, 'castle', 'lease', 'club'), 'Choose what to build.');
  const plan = a.devPlan(T, 'retail', 'lease', 'club');
  assert(plan.cost > 0 && plan.occupancy >= .3 && plan.occupancy <= .97 && plan.net > 0);
  const cash = T.finance.clubCash;
  assert.equal(a.startDevelopment(T, 'retail', 'lease', 'club'), 'ok');
  assert.equal(T.finance.clubCash, Math.round((cash - plan.cost) * 100) / 100);
  const d = Object.values(T.world.developments)[0];
  assert.equal(d.status, 'building');
  assert.equal(a.developmentsWeek(T), 0, 'nothing until it opens');
  a.cur(T).number++; a.businessYear(T);
  assert.equal(d.status, 'open');
  assert(a.developmentsWeek(T) > 0);
  // The land runs out: spare acres first, then parking.
  const parking = st.components.outside.parking, spaces = a.parkingSpacesOf(st);
  site.acres = Math.round((a.landUseOf(st).total + a.devAcres(T, st.id)) * 10) / 10; // nothing spare left
  const p2 = a.devPlan(T, 'dining', 'operate', 'club');
  assert(p2.fromParking === 2 && /parking/.test(p2.warnings[0]));
  assert.equal(a.startDevelopment(T, 'dining', 'operate', 'club'), 'ok');
  assert.equal(st.components.outside.parking, Math.round((parking - 2) * 10) / 10);
  assert(a.parkingSpacesOf(st) < spaces);
  assert.equal(a.startDevelopment(T, 'store', 'lease', 'club'), 'ok');
  assert.equal(a.devPlan(T, 'store', 'lease', 'club').error, 'There is one already.');
  // A garage adds spaces once open.
  site.acres += 10;
  assert.equal(a.startDevelopment(T, 'garage', 'lease', 'club'), 'ok');
  assert.equal(a.startDevelopment(T, 'entertainment', 'lease', 'club'), 'ok');
  const before = a.parkingSpacesOf(st);
  a.cur(T).number++; a.businessYear(T);
  assert.equal(a.parkingSpacesOf(st), before + 2500);
  st.components.outside.plaza = st.components.outside.plaza || 1;
  const D = a.districtOf(T, st);
  assert(D.formed && D.kinds.length >= 3, 'retail, dining and an entertainment venue with a plaza');
  assert.equal(a.partnerBlock(T, 'district'), null);
  assert(a.exposureOf(T, st).district > 0);
  const oper = Object.values(T.world.developments).find(x => x.kind === 'dining');
  assert(a.devYear(T, oper).net !== 0);
  // The franchise's books carry the line only when it carries money.
  assert(a.CONDITIONAL_LINES.includes('developments') && a.RECEIPT_LINES.includes('developments'));
  assert.deepEqual(a.validateSave(T), []);
});

test('competing venues are light records from the save: arenas, convention centers and soccer grounds, the same on every load', () => {
  const { api, S } = owned(11);
  const V = Object.values(S.world.venues);
  assert(V.length > 30);
  assert.deepEqual(api.makeVenues(S.saveId), S.world.venues);
  for (const v of V) assert.deepEqual(Object.keys(v).sort(), ['capacity', 'id', 'kind', 'marketId', 'name', 'quality']);
  assert(V.some(v => v.kind === 'arena') && V.some(v => v.kind === 'convention') && V.some(v => v.kind === 'soccer'));
});

test('v63 save upgrades to v64: venues appear, later events open for bids, the Cups of this season and next keep their old choice, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v63Save);
  const S = api.upgrade(JSON.parse(v63Save)).save;
  api.applyIdentity(S);
  const n = api.cur(S).number;
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 63 && m.to === 64));
  assert.deepEqual(api.validateSave(S), []);
  assert(Object.keys(S.world.venues).length > 30);
  assert(!Object.values(S.world.majors).some(e => e.kind === 'cup' && e.season <= n + 1));
  assert.deepEqual(S.world.developments, {});
  const strip = x => { const y = unproject(pre71(x)); delete y.schemaVersion; delete y.migrations; return y; };
  assert.deepEqual(strip(S), strip(old));
});

test('events carry over: a v63 save plays two seasons with the owner’s books the same to the cent outside away gates', () => {
  const { api } = loadV70();
  const before = loadGame(path.join(FIX, 'v63-season-desk.html'), { exportNames: ['advance', 'cur', 'upgrade', 'applyIdentity'] }).api;
  const play = (a, S) => { a.applyIdentity(S); const n = a.cur(S).number; for (let g = 0; g < 200 && a.cur(S).number < n + 2; g++) a.advance(S); return S; };
  const A = play(before, before.upgrade(JSON.parse(v63Save)).save), B = play(api, api.upgrade(JSON.parse(v63Save)).save);
  assert.deepEqual(awayless(B.finance.ledger), awayless(A.finance.ledger));
  assert(Object.values(B.world.majors).some(e => e.kind === 'cup'), 'the Cup goes to bidding');
  assert.deepEqual(api.validateSave(B), []);
});

// Phase K: lifecycle and history.
const leaveHome = (api, S) => {
  const old = api.homeOf(S, 'club-06'), other = Object.values(S.world.stadiums).find(st => st.id !== old.id && st.tier === 'dormant' && st.status !== 'demolished');
  const to = other ?? api.homeOf(S, 'club-07');
  api.moveIn(S, 'club-06', to.id, { yearsLeft: 10 });
  return { old, to };
};

test('a city decides an empty building’s future once, at a scheduled disposition event the next season, the same way every time', () => {
  const { api, S } = owned(11);
  const { old } = leaveHome(api, S);
  const n = api.cur(S).number;
  assert.equal(old.tier, 'dormant');
  assert.deepEqual(old.disposition, { due: n + 1, reason: 'vacated' });
  api.dispositionsYear(S);
  assert(old.disposition && old.status === 'available', 'nothing happens before it is due');
  api.cur(S).number = n + 1;
  const T = JSON.parse(JSON.stringify(S));
  api.dispositionsYear(S); api.dispositionsYear(T);
  const outcome = old.history.find(h => h.kind === 'disposition' || h.kind === 'demolished');
  assert(outcome, 'a decision is recorded in the building’s history');
  assert.equal(T.world.stadiums[old.id].status, old.status, 'the same building and season decide the same way');
  assert(['available', 'mothballed', 'abandoned', 'repurposed', 'demolished'].includes(old.status));
  assert(old.disposition === null || old.disposition.due > n + 1, 'decided, or reviewed later');
  const again = JSON.stringify(old); api.dispositionsYear(S);
  assert.equal(JSON.stringify(old), again, 'opening it again changes nothing');
  assert.deepEqual(api.validateSave(S), []);
});

test('what the city weighs: a sound building in a market without a club is kept available; a worn one is taken down; a replacement next door means demolition', () => {
  const { api, S } = owned(11);
  const { old } = leaveHome(api, S);
  for (const o of Object.values(S.world.orgs)) if (o.marketId === old.marketId) o.status = 'settled';
  const n = api.cur(S).number;
  api.cur(S).number = n + 1;
  for (const k of api.WEAR_PARTS) old.wear.parts[k] = 15; old.wear.asOf = n + 1; old.opened = 1958;
  const worn = api.keepScore(S, old);
  for (const k of api.WEAR_PARTS) old.wear.parts[k] = 98; old.opened = 2020; api.catchUpWear(S, old, n + 1);
  old.condition = 'Modern';
  assert(api.keepScore(S, old) > worn + .3, 'condition and age count');
  const copy = JSON.parse(JSON.stringify(S)), st2 = copy.world.stadiums[old.id];
  // A newer building on the same site replaces it.
  const twin = { ...JSON.parse(JSON.stringify(old)), id: 'stadium-twin', opened: 2030, tier: 'active', status: 'operational' };
  copy.world.stadiums[twin.id] = twin;
  assert(api.replacedOn(copy, st2));
  assert.equal(api.cityDisposition(copy, st2), 'demolished');
  assert.equal(st2.tier, 'historical');
  assert.equal(copy.world.sites[st2.siteId].state, 'occupied', 'the site stays taken while the new building stands');
});

test('demolition is priced by size, roof and setting; the land goes back on the roster and nothing runs for the building again', () => {
  const { api, S } = owned(11);
  const { old } = leaveHome(api, S);
  const open = api.demolitionCost(S, old);
  old.components.roof = 'dome';
  assert(api.demolitionCost(S, old) > open * 1.5, 'a dome is harder to take down');
  old.components.roof = 'none';
  assert.equal(api.demolishStadium(S, old, 'obsolete'), 'demolished');
  assert.equal(old.tier, 'historical');
  assert.equal(S.world.sites[old.siteId].state, 'available', 'the land can be built on again');
  assert(old.history.some(h => h.kind === 'demolished' && h.cost > 0));
  const wear = JSON.stringify(old.wear);
  api.cur(S).number += 3; api.ageStadiums(S); api.dispositionsYear(S);
  assert.equal(JSON.stringify(old.wear), wear, 'no recurring simulation for a demolished building');
  for (const m of S.world.markets) m.leftBehind = { stadiumId: old.id };
  const temp = api.tempHome(S, api.rngFor({ state: 1 }), { id: old.marketId, name: 'X' });
  assert.notEqual(temp.stadiumId, old.id, 'a club moving in will not be sent to a building that is gone');
  assert.deepEqual(api.validateSave(S), []);
});

test('an outside organization looking for a home can give an empty building a second life, with fewer seats if it needs them', () => {
  const { api, S } = owned(11);
  const { old } = leaveHome(api, S);
  const org = Object.values(S.world.orgs).find(o => o.sport === 'college' || o.sport === 'minor');
  org.marketId = old.marketId; org.status = 'seeking'; org.leaseId = null; org.demand = 9000; org.sport = 'minor';
  const seats = api.capacityOf(old);
  api.cur(S).number++;
  assert.equal(api.repurpose(S, old, org), 'repurposed');
  assert.equal(old.status, 'repurposed');
  assert.equal(old.tier, 'active');
  assert(api.capacityOf(old) <= seats);
  assert.equal(S.world.leases[org.leaseId].stadiumId, old.id);
  api.refreshTier(S, old);
  assert.equal(old.status, 'repurposed', 'it stays repurposed while no NGA club plays there');
});

test('a city taking down a building we just left may ask us to share the bill: we pay, contest, or the president settles', () => {
  const { api, S } = owned(11);
  const { old } = leaveHome(api, S);
  api.cur(S).number++;
  api.demolishStadium(S, old, 'obsolete');
  const c = S.stadium.claims[0];
  assert(c && c.status === 'open' && Math.abs(c.ask - api.demolitionCost(S, old) * api.CLAIM_SHARE) < .11);
  const T = JSON.parse(JSON.stringify(S)), U = JSON.parse(JSON.stringify(S));
  const cash = S.finance.clubCash;
  assert.equal(api.answerClaim(S, c.id, 'pay'), 'ok');
  assert.equal(S.finance.clubCash, Math.round((cash - c.ask) * 100) / 100);
  assert.equal(api.answerClaim(S, c.id, 'pay'), 'invalid', 'once');
  api.answerClaim(T, c.id, 'contest');
  const t = T.stadium.claims[0];
  assert(['won', 'lost'].includes(t.status));
  assert(T.finance.clubCash < cash && T.stadium.homeMood < S.stadium.homeMood + .01);
  api.cur(U).number++; api.dispositionsYear(U);
  assert.equal(U.stadium.claims[0].status, 'paid', 'unanswered, it is paid at the rollover');
});

test('a building we own and left is ours to decide: it keeps costing until sold or gone, mothballing saves upkeep, and it can come down', () => {
  const { api, S } = owned(11);
  S.finance.clubCash = 3000;
  assert.equal(api.propertyDeal(S, 'buy', 'club'), 'ok');
  const { old } = leaveHome(api, S);
  assert.deepEqual(api.formerBuildings(S).map(x => x.id), [old.id]);
  assert.equal(old.tier, 'active', 'our money is in it, so it stays in the simulation');
  assert.equal(old.disposition, null, 'no city decides for us');
  const open = api.otherPropertyWeek(S);
  assert(open < 0, 'an empty building costs money');
  assert.equal(api.formerAction(S, old.id, 'mothball'), 'ok');
  assert(api.otherPropertyWeek(S) > open, 'a mothballed one costs less');
  assert.equal(api.formerAction(S, old.id, 'mothball'), 'It is already mothballed.');
  assert.equal(api.formerAction(S, old.id, 'reopen'), 'ok');
  const T = JSON.parse(JSON.stringify(S));
  const cash = T.finance.clubCash, terms = api.formerTerms(T, T.world.stadiums[old.id]);
  assert.equal(api.formerAction(T, old.id, 'sell'), 'ok');
  assert.equal(T.finance.clubCash, Math.round((cash + terms.sale) * 100) / 100);
  assert.deepEqual(api.formerBuildings(T), []);
  assert.equal(api.formerAction(S, old.id, 'demolish'), 'ok');
  assert.equal(old.tier, 'historical');
  assert.equal(S.stadium.claims.length, 0, 'nobody bills us for our own building');
  assert.equal(api.otherPropertyWeek(S), 0);
  assert(api.LINE_LABELS.otherProperty && api.CONDITIONAL_LINES.includes('otherProperty'));
});

test('an empty building wears as it is kept: mothballed slower, abandoned faster, and the years land once when it is used again', () => {
  const { api, S } = owned(11);
  const { old } = leaveHome(api, S);
  const a = JSON.parse(JSON.stringify(old)), b = JSON.parse(JSON.stringify(old)), c = JSON.parse(JSON.stringify(old));
  a.status = 'mothballed'; b.status = 'abandoned'; c.status = 'available';
  const n = api.cur(S).number + 6;
  for (const x of [a, b, c]) api.catchUpWear(S, x, n);
  const avg = x => api.WEAR_PARTS.reduce((t, k) => t + x.wear.parts[k], 0);
  assert(avg(a) > avg(c) && avg(c) > avg(b));
  assert.equal(api.catchUpWear(S, a, n), 0, 'opening it again does not age it again');
});

test('history: a building keeps its permanent name apart from sponsors’ names, its renames and decisions, and heritage that time alone builds', () => {
  const { api, S } = owned(11);
  const st = api.homeOf(S, 'club-06'), lease = api.venueOf(S, 'club-06'), was = st.name;
  assert.equal(st.permanentName, st.name);
  lease.stadium = 'Acme Field';
  assert.equal(st.name, 'Acme Field');
  assert.equal(st.permanentName, was, 'a sponsor’s name never replaces the permanent one');
  assert.deepEqual(st.history.at(-1), { season: api.cur(S).number, kind: 'renamed', from: was, to: 'Acme Field' });
  const P = api.stadiumProfile(S, st);
  assert.equal(P.permanent, was);
  assert.equal(P.names.length, 1);
  const h = api.heritageOf(S, st);
  st.history.push({ season: 1, kind: 'hosted', event: 'cup' });
  assert(api.heritageOf(S, st) > h, 'a Cup adds to it');
  const fresh = { ...st, opened: 2025 + api.cur(S).number, history: [] };
  assert(api.heritageOf(S, fresh) < 5, 'a new building has none, whatever it cost');
  assert(api.historyPanel(S).includes('Stadium records'));
});

test('the owner’s property career counts what was built, bought, sold and hosted, apart from the money spent and what came back', () => {
  const { api, S } = owned(11);
  assert.deepEqual(S.legacy, api.newLegacy());
  S.finance.clubCash = 3000;
  api.propertyDeal(S, 'buy', 'club');
  api.record(S, 'tenantSigned', { org: 'X', sport: 'soccer', stadium: 'Y', years: 5, rent: 1, preset: 'standard' });
  api.record(S, 'majorHosted', { event: 'Cup', kind: 'cup', stadium: 'Y', net: 5 });
  const G = api.ownerLegacy(S);
  assert.equal(G.acquired, 1); assert.equal(G.tenants, 1); assert.equal(G.majors, 1); assert.equal(G.cups, 1);
  assert(G.invested > 0 && G.equity > 0);
});

const v64Save = fs.readFileSync(path.join(FIX, 'v64-save.json'), 'utf8');
test('v64 save upgrades to v65: buildings keep their permanent names, empty ones get a disposition next season, nothing else changes', () => {
  const { api } = load();
  const old = JSON.parse(v64Save);
  const S = api.upgrade(JSON.parse(v64Save)).save;
  api.applyIdentity(S);
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 64 && m.to === 65));
  assert.deepEqual(api.validateSave(S), []);
  const n = api.cur(S).number;
  assert(Object.values(S.world.stadiums).every(st => typeof st.permanentName === 'string'));
  assert(Object.values(S.world.stadiums).filter(st => st.disposition).every(st => st.tier === 'dormant' && st.disposition.due === n + 1));
  assert.deepEqual(S.legacy, api.newLegacy());
  const strip = x => { const y = unproject(pre71(x)); delete y.schemaVersion; delete y.migrations; return y; };
  assert.deepEqual(strip(S), strip(old));
});

test('lifecycles carry over: a v64 save plays two seasons with the owner’s books the same outside game day', () => {
  const { api } = loadV70();
  const before = loadGame(path.join(FIX, 'v64-season-desk.html'), { exportNames: ['advance', 'cur', 'upgrade', 'applyIdentity'] }).api;
  const play = (a, S) => { a.applyIdentity(S); const n = a.cur(S).number; for (let g = 0; g < 200 && a.cur(S).number < n + 2; g++) a.advance(S); return S; };
  const A = play(before, before.upgrade(JSON.parse(v64Save)).save), B = play(api, api.upgrade(JSON.parse(v64Save)).save);
  closeBooks(B, A);
  assert.deepEqual(api.validateSave(B), []);
});

// Phase L: management experience.
test('policies: a preset sets maintenance, staffing and events at once, a change by hand makes it custom, and only the building’s owner sets them', () => {
  const { api, S } = owned(11);
  assert.deepEqual(S.stadium.policy, api.newPolicy(), 'defaults change nothing');
  assert.equal(api.applyPreset(S, 'balanced'), 'notOwner');
  S.finance.clubCash = 3000; api.propertyDeal(S, 'buy', 'club');
  const st = api.homeOf(S, 'club-06');
  assert.equal(api.applyPreset(S, 'nonsense'), 'invalid');
  assert.equal(api.applyPreset(S, 'multipurpose'), 'ok');
  assert.equal(st.maintenance, 'proactive');
  assert.equal(S.stadium.ops.staffing, 'responsive');
  assert.equal(st.events.strategy, 'aggressive');
  assert(S.stadium.policy.autoTenants && S.stadium.policy.tenants.length === 4);
  assert.equal(api.setPolicy(S, { maxYears: 7 }), 'invalid');
  assert.equal(api.setPolicy(S, { minRent: 2, tenants: ['soccer', 'cricket'] }), 'ok');
  assert.deepEqual(S.stadium.policy.tenants, ['soccer']);
  assert.equal(S.stadium.policy.preset, null, 'a change by hand is a custom policy');
  const T = api.upgrade(JSON.parse(JSON.stringify(S))).save;
  assert.deepEqual(T.stadium.policy, S.stadium.policy, 'policies survive save and load');
});

test('a venue management company costs a fee and runs the building better: less wear, more events, partnerships sold higher', () => {
  const { api, S } = owned(11);
  S.finance.clubCash = 3000; api.propertyDeal(S, 'buy', 'club');
  const st = api.homeOf(S, 'club-06');
  api.setVenueStrategy(S, 'balanced');
  const count = () => st.events.rows.reduce((t, x) => t + x.count, 0);
  const own = { events: count(), partner: api.partnerValue(S, st, 'presenting'), week: api.propertyWeek(JSON.parse(JSON.stringify(S)), api.rentFor(S, 'club-06')) };
  const A = JSON.parse(JSON.stringify(st));
  assert.equal(api.setOperator(S, 'company'), 'ok');
  api.bookEvents(S, st);
  assert(count() >= own.events);
  assert(api.partnerValue(S, st, 'presenting') > own.partner);
  const B = JSON.parse(JSON.stringify(st));
  api.ageStadium(S, A, api.cur(S).number + 1); api.ageStadium(S, B, api.cur(S).number + 1);
  const sum = x => api.WEAR_PARTS.reduce((t, k) => t + x.wear.parts[k], 0);
  assert(sum(B) > sum(A), 'less wear under the company');
  assert(api.bookOf(st, api.cur(S).number).operator === undefined);
  api.propertyWeek(S, api.rentFor(S, 'club-06'));
  assert(api.bookOf(st, api.cur(S).number).operator > 0, 'its fee is the building’s cost');
  assert.equal(api.setOperator(S, 'inHouse'), 'ok');
  assert.equal(st.operator, undefined);
});

test('delegation: management sells partner packages and signs tenants within the mandate; outside it, the owner gets a proposal to sign or refuse', () => {
  const { api, S } = owned(11);
  S.finance.clubCash = 3000; api.propertyDeal(S, 'buy', 'club');
  const st = api.homeOf(S, 'club-06');
  api.applyAction(st, { type: 'widen' }, 2026); api.applyAction(st, { type: 'lockers' }, 2026);
  for (const o of Object.values(S.world.orgs)) if (o.marketId === st.marketId) { o.status = 'seeking'; o.strength = 80; }
  api.setPolicy(S, { autoPartners: true, autoTenants: true, tenants: ['soccer', 'college', 'minor', 'rugby'], minRent: 20, maxYears: 20 });
  api.managementYear(S);
  assert(Object.keys(S.stadium.business.tried).length > 0, 'packages went to market without asking');
  const P = S.stadium.proposals;
  assert.equal(P.length, 1, 'rent below the mandate: a proposal, not a signature');
  assert.equal(api.orgLeasesAt(S.world, st.id).length, 0);
  assert(S.events.some(e => e.type === 'proposalMade'));
  const T = JSON.parse(JSON.stringify(S));
  assert.equal(api.answerProposal(T, P[0].id, false), 'ok');
  assert.equal(T.stadium.proposals.length, 0);
  const r = api.answerProposal(S, P[0].id, true);
  assert(r === 'ok' || typeof r === 'string');
  // Within the mandate management signs on its own.
  const { api: a, S: U } = owned(11);
  U.finance.clubCash = 3000; a.propertyDeal(U, 'buy', 'club');
  const su = a.homeOf(U, 'club-06'); a.applyAction(su, { type: 'widen' }, 2026); a.applyAction(su, { type: 'lockers' }, 2026);
  for (const o of Object.values(U.world.orgs)) if (o.marketId === su.marketId) { o.status = 'seeking'; o.strength = 80; o.ownUntil = 0; }
  a.setPolicy(U, { autoTenants: true, tenants: ['soccer', 'college', 'minor', 'rugby'], minRent: 0, maxYears: 20 });
  a.managementYear(U);
  assert.equal(U.stadium.proposals.length, 0);
  assert(U.events.some(e => e.type === 'tenantSigned' || (e.type === 'tenantOffer')) || Object.values(U.stadium.tenancy.offers).length === 1, 'one offer made by management');
});

test('exceptions: an open issue is reported once, again only if it gets worse, and dropped when it is resolved', () => {
  const { api, S } = owned(11);
  S.finance.clubCash = 3000; api.propertyDeal(S, 'buy', 'club');
  const st = api.homeOf(S, 'club-06');
  for (const k of api.WEAR_PARTS) st.wear.parts[k] = 40;
  api.refreshAlerts(S);
  const first = S.events.filter(e => e.type === 'stadiumAlert').length;
  assert(first > 0);
  api.refreshAlerts(S); api.refreshAlerts(S);
  assert.equal(S.events.filter(e => e.type === 'stadiumAlert').length, first, 'not every week or every look');
  st.wear.parts.seating = 20;
  api.refreshAlerts(S);
  assert(S.events.filter(e => e.type === 'stadiumAlert').length > first, 'a problem that gets worse is reported again');
  api.repairAll(st, 95);
  api.refreshAlerts(S);
  assert(!Object.values(S.stadium.alerts).some(a => /badly worn|could fail/.test(a.text)), 'resolved issues are dropped');
  assert(api.briefingPanel(S).includes('Briefing'));
});

test('the annual property report is filed when the season is reviewed: crowds, money in and out, value, condition and what to do next', () => {
  const { api, S } = owned(11);
  S.finance.clubCash = 3000; api.propertyDeal(S, 'buy', 'club');
  api.setVenueStrategy(S, 'balanced');
  for (let w = 1; w <= 3; w++) { api.cur(S).completed = w; api.propertyWeek(S, api.rentFor(S, 'club-06')); }
  const R = api.propertyReport(S);
  assert(R.crowd > 0 && R.events > 0 && R.revenue.rent > 0 && R.value > 0 && R.stake === 1);
  assert(Array.isArray(R.forecast) && Array.isArray(R.advice));
  for (let k = 0; k < 7; k++) api.propertyReport(S);
  assert.equal(S.stadium.reports.length, api.REPORT_KEEP, 'only the last few are kept');
});

const v65Save = fs.readFileSync(path.join(FIX, 'v65-save.json'), 'utf8');
test('v65 save upgrades to v66: default policies that change nothing, no alerts, proposals or reports yet', () => {
  const { api } = load();
  const old = JSON.parse(v65Save);
  const S = api.upgrade(JSON.parse(v65Save)).save;
  api.applyIdentity(S);
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 65 && m.to === 66));
  assert.deepEqual(api.validateSave(S), []);
  assert.deepEqual(S.stadium.policy, api.newPolicy());
  const strip = x => { const y = unproject(pre71(x)); delete y.schemaVersion; delete y.migrations; return y; };
  assert.deepEqual(strip(S), strip(old));
});

test('management carries over: a v65 save plays two seasons with the owner’s books the same to the cent outside away gates', () => {
  const { api } = loadV70();
  const before = loadGame(path.join(FIX, 'v65-season-desk.html'), { exportNames: ['advance', 'cur', 'upgrade', 'applyIdentity'] }).api;
  const play = (a, S) => { a.applyIdentity(S); const n = a.cur(S).number; for (let g = 0; g < 200 && a.cur(S).number < n + 2; g++) a.advance(S); return S; };
  const A = play(before, before.upgrade(JSON.parse(v65Save)).save), B = play(api, api.upgrade(JSON.parse(v65Save)).save);
  assert.deepEqual(awayless(B.finance.ledger), awayless(A.finance.ledger));
  assert(B.stadium.reports.length >= 1, 'a report each season');
  assert.deepEqual(api.validateSave(B), []);
});

// Phase M: AI ownership and property, moves into standing stadiums, long-term stability.
const playOn = (api, S, seasons) => { for (let i = 0; i < seasons; i++) { const n = api.cur(S).number; for (let g = 0; g < 80 && api.cur(S).number === n; g++) api.advance(S); } };
test('AI owners keep a property account: income in, interest out, debt within the league ceiling, and repairs on a building they own paid from it', () => {
  const { api, S } = owned(11);
  const F = api.aiFundOf(S, 'club-01');
  assert(F.income > 0 && F.cash > 0 && F.debt === 0);
  assert(api.aiLimit(S, 'club-01') <= api.DEBT_LIMIT);
  assert.equal(S.world.aiFunds['club-06'], undefined, 'the owner’s club has no AI account');
  const cash = F.cash;
  api.aiSpend(S, 'club-01', cash + 50);
  assert.equal(F.cash, 0); assert.equal(F.debt, 50); assert.equal(F.spent, Math.round((cash + 50) * 100) / 100);
  api.aiFundsYear(S);
  assert.equal(F.spent, 0);
  assert(F.debt < 50, 'debt is paid down from the year’s income');
  // A building the club owns: its repairs are the club's.
  const st = api.homeOf(S, 'club-01'), W = S.world;
  st.owners = [{ entity: api.ownerFor(W, 'club', st.marketId, 'club-01'), share: 1, control: true }];
  for (const k of api.WEAR_PARTS) st.wear.parts[k] = 30;
  st.maintenance = 'balanced';
  const before = F.spent;
  api.ageStadium(S, st, api.cur(S).number + 1);
  assert(F.spent > before, 'the owner pays for its own repairs');
  assert(api.aiIncome(S, 'club-01') > 0);
  assert.deepEqual(api.validateSave(S), []);
});

test('AI designs (spec 32.3): philosophies priced and checked like the owner’s, sized to the market, within what the owner can pay, and not all alike', () => {
  const { api, S } = owned(11);
  const keys = new Set();
  for (const t of api.clubs.filter(t => t.id !== 'club-06')) {
    const c = api.aiHomeDesign(S, t.id, 'interstate', .5);
    assert(c, t.id + ' finds a design it can pay for with half from the public');
    for (const sh of [0, .25]) { const d = api.aiHomeDesign(S, t.id, 'downtown', sh); if (d) keys.add(d.key); }
    assert(api.specOk(c.spec) && api.designOk(c.spec));
    assert(Object.values(api.AI_PHILOSOPHIES).some(p => p.label === c.spec.name));
    const E = api.costEstimate(c.spec, api.homeSite('interstate'), t.marketId);
    assert.deepEqual(api.stadiumChecks({ components: E.parts }, null).errors, []);
    assert(c.own <= api.aiRoom(S, t.id) + .01, 'within the owner’s means');
    assert(c.seats >= 45000 && c.seats <= 80000);
    keys.add(c.key);
  }
  assert(keys.size >= 3, 'owners differ: ' + [...keys].join(', '));
  // A broke owner finds nothing to build.
  const F = api.aiFundOf(S, 'club-01'); F.cash = 0; F.debt = api.aiLimit(S, 'club-01');
  assert.equal(api.aiHomeDesign(S, 'club-01', 'interstate', .5), null);
});

test('AI builds at home use the owner’s design and money; an owner who cannot pay waits', () => {
  const { api, S } = owned(12345);
  const s = api.cur(S), n0 = s.number;
  const tryYears = () => { for (let n = 2; n < 40 && !S.homeBuilds.length; n++) { s.number = n; api.aiHomeBuilds(S); } s.number = n0; };
  for (const t of api.clubs) if (t.id !== 'club-06') { const F = api.aiFundOf(S, t.id); F.cash = 0; F.debt = 9999; }
  tryYears();
  assert.equal(S.homeBuilds.length, 0, 'nobody builds without money');
  for (const t of api.clubs) if (t.id !== 'club-06') { const F = api.aiFundOf(S, t.id); F.cash = 300; F.debt = 0; }
  tryYears();
  const B = S.homeBuilds[0];
  assert(B, 'a club with money and need builds');
  assert(typeof B.design === 'object' && Object.values(api.AI_PHILOSOPHIES).some(p => p.label === B.design.name));
  const F = api.aiFundOf(S, B.club);
  if (B.status === 'building') assert(F.spent > 0, 'a private build is paid for');
  else assert.equal(F.spent, 0, 'a ballot spends nothing yet');
  assert.deepEqual(api.validateSave(S), []);
});

test('AI capital planning (spec 32.4): worn buildings are renovated a few at a time, the city sharing the cost and the lease running longer; never the owner’s building', () => {
  const { api, S } = owned(11);
  const W = S.world, year = 2025 + api.cur(S).number;
  for (const t of api.clubs) {
    const st = api.homeOf(S, t.id); st.opened = year - 15;
    for (const k of api.WEAR_PARTS) st.wear.parts[k] = 35;
    if (t.id !== 'club-06') { const F = api.aiFundOf(S, t.id); F.cash = 400; }
  }
  const years = Object.fromEntries(api.clubs.map(t => [t.id, api.homeLease(S, t.id).yearsLeft]));
  api.aiCapitalYear(S);
  const started = api.liveProjects(S, P => P.kind === 'renovation');
  assert.equal(started.length, api.AI_RENO_MAX, 'a few at a time across the league');
  for (const P of started) {
    assert(P.sponsor !== 'club-06' && P.stadiumId !== api.homeOf(S, 'club-06').id);
    assert(P.actions.some(a => a.type === 'repair'), 'worn buildings are repaired');
    const own = api.clubStake(S, W.stadiums[P.stadiumId], P.sponsor) > 0;
    assert(P.funding.ai > 0 && (own || Math.abs(P.funding.public - P.budget * api.AI_CITY_SHARE) < .02));
    if (!own) assert.equal(api.homeLease(S, P.sponsor).yearsLeft, years[P.sponsor] + api.RENOVATION_LEASE_YEARS);
    assert(api.aiFundOf(S, P.sponsor).spent > 0);
  }
  assert(S.league.news.some(x => / renovate /.test(x.text)));
  // The work finishes and the building is better for it; the same building waits before its next.
  const P = started[0], st = W.stadiums[P.stadiumId];
  for (let w = 0; w < 80 && P.stage === 'construction'; w++) api.processDevelopment(S);
  assert.equal(P.stage, 'complete');
  assert(api.conditionOf(st) >= 80);
  assert(!api.aiCapitalPlans(S).some(p => p.st.id === st.id), 'it waits a few seasons before more work');
  assert.deepEqual(api.validateSave(S), []);
});

test('AI tenancy (spec 32.7): an organization looking for a home signs at an AI club’s building in its market, never at the owner’s', () => {
  const { api, S } = owned(11);
  const W = S.world, t = api.clubs.find(c => c.id !== 'club-06' && !api.clubs.some(d => d.id !== c.id && d.marketId === c.marketId));
  const st = api.homeOf(S, t.id), org = Object.values(W.orgs).find(o => o.sport === 'minor') ?? Object.values(W.orgs)[0];
  if (org.leaseId) api.endOrgLease(S, org.leaseId, 'test');
  Object.assign(org, { sport: 'minor', marketId: st.marketId, status: 'seeking', leaseId: null, demand: 9000, strength: 90, games: 8 });
  st.components.rooms.lockers = 3; // a locker room of their own
  assert.equal(api.tenantBlock(S, st, org), null);
  api.aiTenantsYear(S, 1);
  assert(org.leaseId && W.leases[org.leaseId].stadiumId === st.id, 'signed at ' + st.name);
  assert(api.aiIncome(S, t.id) > 0);
  // The owner's market: the owner's building is never taken this way.
  const mine = api.homeOf(S, 'club-06'), other = Object.values(W.orgs).find(o => o.id !== org.id);
  if (other.leaseId) api.endOrgLease(S, other.leaseId, 'test');
  Object.assign(other, { sport: 'minor', marketId: mine.marketId, status: 'seeking', leaseId: null, demand: 9000, strength: 90, games: 8 });
  api.aiTenantsYear(S, 1);
  assert(!other.leaseId || W.leases[other.leaseId].stadiumId !== mine.id);
  assert.deepEqual(api.validateSave(S), []);
});

test('a club can move into a stadium standing empty (spec 30.7): it qualifies, the league’s yes reserves the city, and at the rollover the club leases it, with nothing built', () => {
  const { api, S } = owned(11);
  const W = S.world, gb = api.clubs.find(t => t.marketId === 'green-bay');
  const m = W.markets.filter(x => api.marketRoom(S, x.id) >= 1 && x.metro >= 3).sort((a, b) => a.id.localeCompare(b.id))[0];
  const st = api.mintStadium(W, 1, { name: 'Old Test Bowl', marketId: m.id, opened: 2001, capacity: 64000, condition: 'Serviceable', built: true }, api.ownerFor(W, 'public', m.id));
  api.refreshTier(S, st);
  assert.equal(st.tier, 'dormant');
  api.homeLease(S, gb.id).yearsLeft = 2;
  api.aiFundOf(S, gb.id).cash = 400;
  const C = api.existingMoveCandidates(S, gb, api.venueOf(S, gb.id), api.homeMetro(gb.marketId), api.marketCoords(gb.marketId));
  assert(C.some(x => x.stadium.id === st.id && x.reason === 'existing'), 'the empty stadium is a candidate');
  const P = api.existingMoveProposal(S, gb.id, st);
  assert(P.costs.total > 0 && P.costs.build === 0);
  // The league meeting can carry it.
  S.league.meeting = { kind: 'move', season: api.cur(S).number, week: api.cur(S).tick + 3, sponsor: gb.id, marketId: m.id, status: 'scheduled', callsLeft: 3, lobby: {}, revealed: {}, playerVote: null, reversal: false,
    proposal: { ...P, reason: 'existing', ratio: 3, nickname: null, bridge: 'stay' } };
  assert.deepEqual(api.validateSave(S), []);
  S.league.meeting = null;
  const room = api.marketRoom(S, m.id);
  api.scheduleMoveIn(S, gb.id, P);
  assert.equal(api.marketRoom(S, m.id), room - 1, 'the city is spoken for');
  assert(api.aiMoveInOf(S, gb.id) && api.aiFundOf(S, gb.id).spent >= P.costs.total);
  assert.deepEqual(api.validateSave(S), []);
  playOn(api, S, 1);
  assert.equal(api.homeOf(S, gb.id).id, st.id);
  assert.equal(api.byId.get(gb.id).marketId, m.id);
  assert.equal(st.tier, 'active'); assert.equal(st.status, 'operational');
  assert(!api.buildOf(S, gb.id) && !W.moveIns.length);
  assert(S.league.news.some(x => x.text.includes('at Old Test Bowl')));
  assert.deepEqual(api.validateSave(S), []);
});

test('the Stadium page lists rivals’ buildings and what their owners are doing', () => {
  const { api, S } = owned(11);
  api.stadiumUi().rivals.open = true;
  const html = api.rivalBuildingsPanel(S);
  assert(html.includes('Around the league') && html.includes(api.homeOf(S, 'club-01').name) && html.includes('modernity'));
  api.stadiumUi().rivals.open = false;
  assert(!api.rivalBuildingsPanel(S).includes(api.homeOf(S, 'club-01').name));
});

test('AI owners replace their stadiums at 20 to 40 years, around 25 to 35, sooner for big markets and deep pockets (William, Dec 10)', () => {
  const { api, S } = owned(12345);
  const ages = api.clubs.filter(t => t.id !== 'club-06').map(t => ({ t, age: api.aiReplaceAge(S, t.id), metro: api.localMetro(t) }));
  assert(ages.every(x => x.age >= 20 && x.age <= 40));
  const mean = xs => xs.reduce((a, x) => a + x.age, 0) / xs.length, byMetro = [...ages].sort((a, b) => b.metro - a.metro);
  assert(mean(byMetro.slice(0, 8)) < mean(byMetro.slice(-8)), 'big markets replace sooner');
  const F = api.aiFundOf(S, 'club-01');
  F.cash = 0; F.debt = 450; const broke = api.aiReplaceAge(S, 'club-01');
  F.cash = 600; F.debt = 0; const rich = api.aiReplaceAge(S, 'club-01');
  assert(rich < broke, 'a rich owner builds for the appeal sooner');
  // A sound, modern building is replaced once it reaches that age, not because it wore out.
  const st = api.homeOf(S, 'club-01'), year = 2025 + api.cur(S).number;
  st.opened = year - 10; api.homeLease(S, 'club-01').yearsLeft = 20;
  assert.equal(api.aiHomeNeed(S, 'club-01'), 0);
  st.opened = year - (rich - api.AI_HOME_LEAD);
  assert(api.aiHomeNeed(S, 'club-01') > 0);
});

const v66Save = fs.readFileSync(path.join(FIX, 'v66-save.json'), 'utf8');
test('v66 save upgrades to v67: AI owners’ accounts open on first use, no moves pending', () => {
  const { api } = load();
  const old = JSON.parse(v66Save);
  const S = api.upgrade(JSON.parse(v66Save)).save;
  api.applyIdentity(S);
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 66 && m.to === 67));
  assert.deepEqual(S.world.aiFunds, {}); assert.deepEqual(S.world.moveIns, []);
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = unproject(pre71(x)); delete y.schemaVersion; delete y.migrations; return y; };
  assert.deepEqual(strip(S), strip(old));
});

test('AI ownership carries over: a v66 save plays two seasons with the owner’s books the same outside the share of away gates', () => {
  const { api } = loadV70();
  const before = loadGame(path.join(FIX, 'v66-season-desk.html'), { exportNames: ['advance', 'cur', 'upgrade', 'applyIdentity'] }).api;
  const play = (a, S) => { a.applyIdentity(S); const n = a.cur(S).number; for (let g = 0; g < 200 && a.cur(S).number < n + 2; g++) a.advance(S); return S; };
  const A = play(before, before.upgrade(JSON.parse(v66Save)).save), B = play(api, api.upgrade(JSON.parse(v66Save)).save);
  assert.equal(B.finance.ledger.length, A.finance.ledger.length);
  B.finance.ledger.forEach((e, i) => { for (const k of Object.keys({ ...e.lines, ...A.finance.ledger[i].lines })) if (k !== 'visitorShare') assert(Math.abs((e.lines[k] ?? 0) - (A.finance.ledger[i].lines[k] ?? 0)) < .001, k + ' in week ' + i); });
  assert(Object.keys(B.world.aiFunds).length === 31);
  assert.deepEqual(api.validateSave(B), []);
});

test('long-term stability (spec 32.9, 37.15): 25 seasons with no owner input keep AI owners solvent, buildings repaired and replaced at a sane pace, and the league varied', () => {
  const { api, S } = owned(12345);
  playOn(api, S, 25);
  const W = S.world, year = 2025 + api.cur(S).number, homes = api.clubs.map(t => api.homeOf(S, t.id));
  for (const [c, F] of Object.entries(W.aiFunds)) assert(F.debt <= api.DEBT_LIMIT + 1, c + ' debt ' + F.debt);
  const built = homes.filter(st => (st.opened ?? 0) > 2026).length;
  assert(built >= 3 && built <= 28, built + ' new homes in 25 seasons'); // the league starts with many old buildings to replace
  assert(homes.every(st => api.capacityOf(st) <= 90000), 'no runaway capacity');
  assert(Math.min(...homes.map(st => api.conditionOf(st))) >= 30, 'nobody is left to fall apart');
  assert(!Object.values(W.stadiums).some(st => st.tier === 'active' && !api.leasesAt(W, st.id).length), 'no active empty buildings');
  assert(S.league.news.filter(x => / renovate /.test(x.text)).length >= 5, 'AI owners renovate');
  const kinds = new Set(homes.map(st => st.components.roof + '/' + (st.components.quality?.hospitality ?? 'standard')));
  assert(kinds.size >= 4, 'varied buildings: ' + [...kinds].join(' '));
  assert(api.clubs.every(t => api.namingValue(S, t.id) < 40), 'sponsor values stay sane');
  assert.deepEqual(api.validateSave(S), []);
  assert(JSON.stringify(S).length < 6e6, 'the save stays a manageable size');
});


// ---- Building at home on the city's own sites (save v68) ------------------------
test('home stadium work is filed under New stadium, not Relocation (William, Dec 11)', () => {
  const { api } = load();
  const S = api.newSave(11);
  for (const k of Object.keys(api.save)) delete api.save[k];
  Object.assign(api.save, S);
  const G = api.save;
  assert.equal(api.claimClub(G, 'club-29', { name: 'Test Owner', fortune: 'tech' }), 'ok');
  G.finance.ownerCash = 3000; G.finance.debt = 0;
  const site = api.homeOffersOf(G)[0], away = api.offersOf(G).find(o => o.status === 'open');
  assert.deepEqual(api.siteGo(G, site.id), ['newstadium', 'New stadium']);
  assert.deepEqual(api.siteGo(G, away.id), ['relocation', 'Relocation']);
  assert.equal(api.authorizeVisit(G, site.id, { who: 'president', discretion: 'quiet', ask: 'landTerms', signal: 'serious' }), 'ok');
  assert.equal(api.commissionStudy(G, site.id), 'ok');
  assert.equal(api.commissionStudy(G, away.id), 'ok');
  const works = api.waitingItems(G);
  const visit = works.find(x => x.id === 'visit'), study = works.find(x => x.id === 'study-' + site.id), other = works.find(x => x.id === 'study-' + away.id);
  for (const x of [visit, study]) {
    assert.equal(x.route, 'newstadium', x.title);
    assert.deepEqual(x.actions, [['New stadium', 'tab', 'newstadium']]);
  }
  assert.equal(other.route, 'relocation', 'a site in another city stays under Relocation');
  // The link opens the dedicated New stadium page.
  api.stadiumUi().view = 'overview';
  api.navigate('newstadium');
  assert.equal(api.tab(), 'newstadium');
  // Results come back the same way, and the visit report reads as a home site.
  api.playWeek(G);
  const rep = G.events.find(e => e.type === 'visitReport' && e.siteId === site.id);
  assert(rep.home && !/moving|trip to/.test(api.describeEvent(rep)), api.describeEvent(rep));
  assert.deepEqual(api.DECIDED.siteExpired({ home: true, marketName: 'Arizona', siteName: 'X' }).slice(3), ['newstadium', 'New stadium']);
  assert.deepEqual(api.DECIDED.siteExpired({ marketName: 'Austin', siteName: 'X' }).slice(3), ['relocation', 'Relocation']);
  assert.deepEqual(api.validateSave(G), []);
});

test('building at home works like building in a new city: the city’s own sites, scouted the same way, only the public money goes to a ballot (William, Dec 10)', () => {
  const { api } = load();
  const S = api.newSave(11);
  for (const k of Object.keys(api.save)) delete api.save[k];
  Object.assign(api.save, S);
  const G = api.save;
  assert.equal(api.claimClub(G, 'club-29', { name: 'Test Owner', fortune: 'tech' }), 'ok');
  G.finance.ownerCash = 3000; G.finance.debt = 0;
  const home = api.homeOffersOf(G), roster = Object.values(G.world.sites).filter(x => x.marketId === 'arizona');
  assert.deepEqual(home.map(o => o.siteId).sort(), roster.filter(x => x.state === 'available').map(x => x.id).sort(), 'every free site on the city’s list');
  assert(!home.some(o => o.name.startsWith('Glendale')), 'not the one the stadium stands on');
  assert(home.every(o => o.status === 'open' && o.publicOffer > 0 && api.officialById(G, o.sponsor)));
  assert(!api.offersOf(G).some(o => o.home), 'off the relocation lists');
  assert(!api.relocationView().includes(home[0].name));
  assert(api.aiMoveCandidates(G).every(c => !c.site?.home), 'and out of AI moves');
  assert.equal(typeof api.relocationTerms(G, home[0].id), 'string', 'you cannot relocate to your own city');
  assert.deepEqual(api.validateSave(G), []);
  // The same scouting moves.
  const site = home.find(o => o.landTerms === 'purchase') ?? home[0];
  api.stadiumUi().homeFocus = site.id;
  assert.equal(api.authorizeVisit(G, site.id, { who: 'president', discretion: 'quiet', ask: 'landTerms', signal: 'serious' }), 'ok');
  assert.equal(api.commissionStudy(G, site.id), 'ok');
  assert.equal(api.openTalks(G, site.id, { ask: .1, give: 'none', approach: 'partner' }), 'ok');
  const html = api.stadiumView('newstadium');
  assert(html.includes('Scout the site') && html.includes('homeFocusSite') && !html.includes('Next door'));
  assert(html.indexOf('id="stadium-designs"') < html.indexOf('id="home-plan"'), 'the designer comes before the plan');
  // Land bought ahead comes off the bill; the ballot asks for the site's own public money.
  if (site.landTerms === 'purchase') {
    const before = api.homeBuildCosts(G, { site: site.id, design: 'standard', ballot: false }).land;
    G.stadium.land.push({ siteId: site.id, share: .5, paid: 10, leaked: false });
    assert(api.homeBuildCosts(G, { site: site.id, design: 'standard', ballot: false }).land < before);
  }
  const vote = api.homeBuildTerms(G, { site: site.id, design: 'standard', ballot: true, campaign: 'modest', funding: 'mix' });
  assert.equal(vote.costs.publicMoney, Math.min(site.publicOffer, vote.costs.build + vote.costs.land + vote.costs.infra));
  assert.equal(vote.costs.buyout, 0);
  const own = api.homeBuildTerms(G, { site: site.id, design: 'standard', ballot: false, funding: 'mix' });
  assert.equal(own.costs.publicMoney, 0);
  assert.equal(api.homeBuildTerms(G, { site: 'nowhere', design: 'standard', ballot: false }), 'nosite');
  // Built privately: the site is taken, the land goes into it, and the stadium opens on it.
  assert.equal(api.announceHomeBuild(G, { site: site.id, design: 'standard', ballot: false, funding: 'mix' }), 'ok');
  const H = G.stadium.homeBuild;
  assert.equal(H.siteId, site.id);
  assert.equal(api.siteById(G, site.siteId).state, 'reserved');
  assert(!G.stadium.land.some(x => x.siteId === site.id), 'land bought there is now the stadium’s');
  assert(api.stadiumView('newstadium').includes('Under construction'));
  assert.deepEqual(api.validateSave(G), []);
  H.opens = api.cur(G).number + 1;
  api.openHomeStadium(G);
  const st = api.homeOf(G, 'club-29');
  assert.equal(st.name, H.stadium);
  assert.equal(st.siteId, site.siteId);
  assert.equal(api.siteById(G, site.siteId).state, 'occupied');
  assert.deepEqual(api.validateSave(G), []);
});

test('the Stadium header reads condition apart from modernity, and the designer’s Start from keeps its pick', () => {
  const { api } = load();
  const S = api.newSave(11);
  for (const k of Object.keys(api.save)) delete api.save[k];
  Object.assign(api.save, S);
  api.claimClub(api.save, 'club-29', { name: 'Test Owner', fortune: 'tech' });
  const html = api.stadiumView('overview');
  const hero = html.slice(html.indexOf('st-hero'), html.indexOf('</section>'));
  assert(!/>Modern</.test(hero), 'a sound building is in good condition, not “modern”');
  assert(!hero.includes('of your search'), 'nothing about relocation on the Stadium page');
  assert(api.designerChange('designBase', 'preset:value'));
  assert(/<option value="preset:value" selected>/.test(api.designerPanel(api.save)));
});


// ---- Construction on site (Dec 11) -----------------------------------------
// A problem put on a project by hand, as siteWeek would.
const putIssue = (api, S, P, kind) => { const t = api.workWeek(S), I = { id: P.site.next++, kind, at: t, due: t + api.ISSUE_WEEKS, status: 'open' }; P.site.issues.push(I); return I; };
test('construction: a renovation goes through its phases, problems wait for the owner, answers cost money or weeks', () => {
  const { api, S } = owned(11);
  const F = S.finance; F.clubCash = 600; F.ownerCash = 2000;
  assert.equal(api.startRenovation(S, [{ type: 'seating', to: 'premium' }, { type: 'suites', to: 120 }], 'club', 'Seat refit'), 'ok');
  const P = api.liveProjects(S)[0];
  assert.deepEqual([P.site.calm, P.site.payer, P.site.behind, P.site.extra], [false, 'club', 0, 0]);
  assert.equal(api.phasesOf(P)[api.phaseIndex(S, P)].key, 'mobilize');
  // A problem: the expensive answer is paid from the chosen account and keeps the schedule.
  const I = putIssue(api, S, P, 'asbestos');
  assert.equal(api.openSiteIssues(S).length, 1);
  const item = api.pendingItems(S).find(x => x.id === 'site-' + P.id + '-' + I.id);
  assert(item && item.route === 'construction' && item.actions.some(a => a[1] === 'sitechoice'));
  assert.equal(api.setSitePayer(S, P.id, 'owner'), 'ok');
  const cash = F.ownerCash, weeksBefore = P.schedule.weeks, t = api.issueTerms(S, P, I, api.WORK_ISSUES.asbestos.options[1]);
  assert(t.cost > 0 && t.weeks === 0);
  assert.equal(api.answerSiteIssue(S, P.id, I.id, 'crew'), 'ok');
  assert.equal(F.ownerCash, Math.round((cash - t.cost) * 100) / 100);
  assert.equal(P.site.extra, t.cost);
  assert.equal(P.schedule.weeks, weeksBefore);
  assert.equal(api.answerSiteIssue(S, P.id, I.id, 'slow'), 'invalid', 'settled once');
  // Left alone, the staff take the first answer when the deadline passes: no money, weeks lost.
  const J = putIssue(api, S, P, 'weather'), extra = P.site.extra;
  weeks(api, S, api.ISSUE_WEEKS);
  assert.deepEqual([J.status, J.by, J.choice], ['settled', 'staff', 'dry']);
  assert.equal(P.site.extra, extra);
  assert(P.site.behind >= 4 && P.schedule.weeks >= weeksBefore + 4);
  assert(S.events.some(e => e.type === 'siteDecided' && e.by === 'staff'));
  // Overtime buys weeks back.
  const n = api.recoverable(S, P), w = P.schedule.weeks;
  assert(n >= 1);
  assert.equal(api.recoverTime(S, P.id, 2), 'ok');
  assert.equal(P.schedule.weeks, w - 2);
  // Short of money, the costly answer is refused.
  const K = putIssue(api, S, P, 'sub');
  F.ownerCash = 0;
  assert.equal(api.answerSiteIssue(S, P.id, K.id, 'replace'), 'short');
  assert.equal(api.answerSiteIssue(S, P.id, K.id, 'inhouse'), 'ok');
  weeks(api, S, 80);
  assert.equal(P.stage, 'complete');
  assert.deepEqual(api.validateSave(S), []);
});

test('construction: problems come up on their own, from the save’s own stream, and the league plays out the same', () => {
  const run = () => { const { api, S } = owned(21); S.finance.clubCash = 800; api.startRenovation(S, [{ type: 'roof', to: 'canopy' }, { type: 'reinforce' }], 'club'); weeks(api, S, 30); return { api, S }; };
  const A = run(), B = run();
  const P = A.api.liveProjects(A.S).concat(Object.values(A.S.world.projects))[0];
  assert.deepEqual(P.site.issues, Object.values(B.S.world.projects)[0].site.issues);
  assert.equal(A.S.rng.state, B.S.rng.state);
  // Across many starts some projects meet trouble and some do not.
  let met = 0;
  for (const seed of [3, 5, 8, 13, 21, 34]) { const { api, S } = owned(seed); S.finance.clubCash = 800; api.startRenovation(S, [{ type: 'roof', to: 'canopy' }, { type: 'reinforce' }], 'club'); weeks(api, S, 45); if (Object.values(S.world.projects).some(x => x.site.issues.length)) met++; }
  assert(met >= 2 && met <= 6, met + ' of 6 met trouble');
});

test('construction: a new stadium too far behind at the league year opens a season late; cut corners open worn', () => {
  const { api, S } = owned(14);
  S.finance.ownerCash = 5000;
  weeks(api, S, 3);
  assert.equal(api.announceHomeBuild(S, homePlan(api, S, { funding: 'owner' })), 'ok');
  const H = S.stadium.homeBuild, P = api.projectById(S, H.projectId);
  assert.equal(api.phasesOf(P)[api.phaseIndex(S, P)].key, 'site');
  const opens = H.opens, seats = H.seats;
  // Corners cut on the way: fewer seats, a worn structure.
  const I = putIssue(api, S, P, 'interiors');
  assert.equal(api.answerSiteIssue(S, P.id, I.id, 'trim'), 'ok');
  assert.equal(H.seats, seats - 2000);
  const J = putIssue(api, S, P, 'steel');
  assert.equal(api.answerSiteIssue(S, P.id, J.id, 'cheap'), 'ok');
  assert.deepEqual(P.site.opening, { structure: 12 });
  // Run to the league year before the opening, far behind.
  for (let g = 0; g < 400 && !(api.cur(S).number + 1 === H.opens && api.cur(S).tick === api.MILESTONES.leagueYear - 1); g++) api.advance(S);
  P.site.behind = api.BUILD_FLOAT;
  const due = H.opens, p = api.projectProgress(S, P);
  assert(p > .5 && p < 1);
  api.advance(S);
  assert.equal(H.opens, due + 1, 'it slips a season');
  assert(opens <= due);
  assert.equal(P.site.behind, 0);
  assert(S.events.some(e => e.type === 'homeBuildDelayed'));
  // A year later, once the date is fixed, lost weeks are overtime money instead.
  for (let g = 0; g < 400 && !(api.cur(S).number + 1 === H.opens && api.cur(S).tick > api.MILESTONES.leagueYear); g++) api.advance(S);
  assert(api.openingLocked(S, P));
  const K = putIssue(api, S, P, 'inspection'), t = api.issueTerms(S, P, K, api.WORK_ISSUES.inspection.options[0]);
  assert.equal(t.weeks, 0); assert(t.cost > 0);
  for (let g = 0; g < 400 && S.stadium.homeBuild; g++) api.advance(S);
  const st = api.homeOf(S, 'club-06');
  assert.equal(st.name, H.stadium);
  assert.equal(api.capacityOf(st) <= seats - 2000 + 500, true);
  assert(st.wear.parts.structure < st.wear.parts.seating, 'the cheap steel shows');
  assert.deepEqual(api.validateSave(S), []);
});

test('construction: the page shows phases, the money, problems with their answers, overtime and the diary', () => {
  const { api, S } = ownedLive(11);
  S.finance.clubCash = 600;
  assert(api.constructionPanel(S).includes('Nothing is being built'));
  api.startRenovation(S, [{ type: 'seating', to: 'premium' }], 'club', 'Seats <&> more');
  const P = api.liveProjects(S)[0];
  weeks(api, S, 2);
  putIssue(api, S, P, 'strike');
  P.site.behind = 3;
  const html = api.constructionPanel(S);
  assert(html.includes('Seats &lt;&amp;&gt; more'));
  for (const x of ['Crews on site', 'Pending decisions', 'The trades walk off the job', 'Wait it out', 'Settle with the unions', 'Staff pick', 'Buy the weeks back', 'Beyond budget', 'Site diary', 'sitePayer-'])
    assert(html.includes(x), x);
  assert(api.stadiumView('construction').includes('aria-label="1 waiting"'), 'the tab counts what waits');
  assert(api.stadiumView('overview').includes('1 decision on site'));
  assert.deepEqual([api.routeOf('construction'), api.navHtml('stadium', api.pendingItems(S)).sub.includes('badge')], [null, true]);
});

const v67Save = fs.readFileSync(path.join(FIX, 'v67-save.json'), 'utf8');
test('v67 save upgrades to v68: the owner’s city puts its sites on the table; a plan on the old generic spot still opens there', () => {
  const { api } = load();
  const old = JSON.parse(v67Save);
  const S = api.upgrade(JSON.parse(v67Save)).save;
  api.applyIdentity(S);
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 67 && m.to === 68));
  const home = S.world.offers.filter(o => o.home === 'club-06');
  assert(home.length >= 1 && home.every(o => o.marketId === 'cincinnati' && S.world.sites[o.siteId].state === 'available'));
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = unproject(pre71(x)); delete y.schemaVersion; delete y.migrations; return y; };
  assert.deepEqual(strip(S), strip(old));
  assert.equal(S.stadium.homeBuild.location, 'downtown');
  for (let g = 0; g < 400 && S.stadium.homeBuild; g++) api.advance(S);
  assert.equal(api.homeOf(S, 'club-06').name.startsWith('Cincinnati'), true, 'the old plan opened');
  assert.deepEqual(api.validateSave(S), []);
});

test('home sites carry over: a v67 save plays two seasons with the owner’s books the same', () => {
  const { api } = loadV70();
  const before = loadGame(path.join(FIX, 'v67-season-desk.html'), { exportNames: ['advance', 'cur', 'upgrade', 'applyIdentity'] }).api;
  const play = (a, S) => { a.applyIdentity(S); const n = a.cur(S).number; for (let g = 0; g < 200 && a.cur(S).number < n + 2; g++) a.advance(S); return S; };
  const A = play(before, before.upgrade(JSON.parse(v67Save)).save), B = play(api, api.upgrade(JSON.parse(v67Save)).save);
  assert.equal(B.finance.ledger.length, A.finance.ledger.length);
  B.finance.ledger.forEach((e, i) => { for (const k of Object.keys({ ...e.lines, ...A.finance.ledger[i].lines })) assert(Math.abs((e.lines[k] ?? 0) - (A.finance.ledger[i].lines[k] ?? 0)) < .001, k + ' in week ' + i); });
  assert.deepEqual(api.validateSave(B), []);
});


const v68Save = fs.readFileSync(path.join(FIX, 'v68-save.json'), 'utf8');
test('v68 save upgrades to v69: projects under way get calm site files and carry on as planned', () => {
  const { api } = load();
  const old = JSON.parse(v68Save);
  const S = api.upgrade(JSON.parse(v68Save)).save;
  api.applyIdentity(S);
  assert.equal(S.schemaVersion, api.SCHEMA_VERSION);
  assert(S.migrations.some(m => m.from === 68 && m.to === 69));
  const P = api.projectById(S, S.stadium.homeBuild.projectId);
  assert.deepEqual([P.site.calm, P.site.issues, P.site.behind], [true, [], 0]);
  assert.deepEqual(api.validateSave(S), []);
  const strip = x => { const y = pre71(x); delete y.schemaVersion; delete y.migrations; for (const P of Object.values(y.world.projects)) delete P.site; return y; };
  assert.deepEqual(strip(S), strip(old));
  assert(api.constructionPanel(S).includes('Under way before site reports'));
  for (let g = 0; g < 400 && S.stadium.homeBuild; g++) api.advance(S);
  assert.equal(P.site.issues.length, 0, 'no problems on a calm site');
  assert.deepEqual(api.validateSave(S), []);
});

test('site files carry over: a v68 save plays two seasons with the owner’s books the same', () => {
  const { api } = loadV70();
  const before = loadGame(path.join(FIX, 'v68-season-desk.html'), { exportNames: ['advance', 'cur', 'upgrade', 'applyIdentity'] }).api;
  const play = (a, S) => { a.applyIdentity(S); const n = a.cur(S).number; for (let g = 0; g < 200 && a.cur(S).number < n + 2; g++) a.advance(S); return S; };
  const A = play(before, before.upgrade(JSON.parse(v68Save)).save), B = play(api, api.upgrade(JSON.parse(v68Save)).save);
  assert.equal(B.finance.ledger.length, A.finance.ledger.length);
  B.finance.ledger.forEach((e, i) => { for (const k of Object.keys({ ...e.lines, ...A.finance.ledger[i].lines })) assert(Math.abs((e.lines[k] ?? 0) - (A.finance.ledger[i].lines[k] ?? 0)) < .001, k + ' in week ' + i); });
  assert.deepEqual(api.validateSave(B), []);
});

test('sponsor logos: every company gets one, the same each time, apart from its peers, and hand art wins', () => {
  const { api } = loadGame(GAME, { exportNames: ['SPONSOR_POOL', 'SPONSOR_ART', 'sponsorLogo', 'logoDesign', 'LOGO_GLYPHS', 'LOGO_STYLES'] });
  const seen = new Map();
  for (const x of api.SPONSOR_POOL) {
    assert(api.LOGO_STYLES[x.category], 'style for ' + x.category);
    for (const v of ['full', 'mark', 'patch']) {
      const svg = api.sponsorLogo(x.company, v);
      assert(svg.startsWith('<svg') && svg.endsWith('</svg>') && !/NaN|undefined/.test(svg), x.company + ' ' + v);
      assert.equal(api.sponsorLogo(x.company, v), svg);
    }
    const D = api.logoDesign(x.company);
    assert(api.LOGO_GLYPHS[D.sym], x.company + ' symbol ' + D.sym);
    const key = x.category + '|' + D.sym + '|' + D.pal.join() + '|' + D.lay;
    assert(!seen.has(key), x.company + ' looks like ' + seen.get(key));
    seen.set(key, x.company);
  }
  const co = api.SPONSOR_POOL[0].company;
  api.SPONSOR_ART[co] = { mark: '<circle cx="36" cy="36" r="30"/>' };
  assert(api.sponsorLogo(co, 'mark').includes('<circle cx="36" cy="36" r="30"/>'));
  assert(!api.sponsorLogo(co, 'full').includes('r="30"'));
  delete api.SPONSOR_ART[co];
});

(async () => {
const only = process.env.ONLY; // ONLY=relocation npm test runs the tests whose names contain it
for (const [name, fn] of tests) {
  if (only && !name.includes(only)) continue;
  try { await fn(); console.log('  ok   ' + name); }
  catch (e) { failed++; console.log('  FAIL ' + name + '\n       ' + String(e.stack || e).split('\n').slice(0, +process.env.LINES || 3).join('\n       ')); }
}
console.log(failed ? `\n${failed} of ${tests.length} failed` : `\nall ${tests.length} passed`);
process.exit(failed ? 1 : 0);
})();
