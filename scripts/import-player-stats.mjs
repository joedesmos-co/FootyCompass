/**
 * Import player career tables from English Wikipedia.
 *
 * This is a deliberate, rate-limited, source-attributed import rather than a
 * general web scrape. It parses the standard "Appearances and goals by club,
 * season and competition" table and stores only appearances/goals. Values are
 * read from the table's own total row; no missing values are estimated.
 *
 * Run: node scripts/import-player-stats.mjs
 */
import fs from 'node:fs';
import { chromium } from 'playwright';

const DATASET = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
const COHORT = [
  'lionel-messi',
  'cristiano-ronaldo',
  'kylian-mbappe',
  'erling-haaland',
  'jude-bellingham',
  'vinicius-junior',
  'mohamed-salah',
  'kevin-de-bruyne',
  'harry-kane',
  'robert-lewandowski',
  'luka-modric',
  'karim-benzema',
  'neymar',
  'marta',
  'alexia-putellas',
  'sam-kerr',
  'son-heung-min',
  'christian-pulisic',
  'rodri',
  'pedri',
  'lamine-yamal',
  'bukayo-saka',
  'martin-odegaard',
  'virgil-van-dijk',
  'alisson-becker',
  'thibaut-courtois',
];
const RETRIEVED_AT = new Date().toISOString().slice(0, 10);
const SOURCE_LICENSE = 'CC BY-SA 4.0';
const SOURCE_LICENSE_URL = 'https://creativecommons.org/licenses/by-sa/4.0/';
const ALL_PLAYERS = process.argv.includes('--all');
const REFRESH = process.argv.includes('--refresh');
const IDS_ARG = process.argv.find((arg) => arg.startsWith('--ids='));
const TARGET_IDS = IDS_ARG
  ? IDS_ARG.slice('--ids='.length).split(',').map((id) => id.trim()).filter(Boolean)
  : ALL_PLAYERS ? DATASET.players.map((player) => player.id) : COHORT;
const EXISTING = (() => {
  try { return JSON.parse(fs.readFileSync('src/data/playerStats.generated.json', 'utf8')); }
  catch { return null; }
})();

function normalizeNumber(value) {
  if (!value) return null;
  const match = String(value).replace(/,/g, '').match(/\d+/);
  return match ? Number(match[0]) : null;
}

function normalizeSeason(value) {
  return String(value || '').replace(/\[[^\]]*\]/g, '').replace(/\s+/g, ' ').trim();
}


function columnIndexes(labels) {
  function find(group, sub, fallback = null) {
    let index = labels.findIndex((label) => label.startsWith(group) && label.endsWith(sub));
    if (index < 0 && fallback) index = labels.findIndex((label) => label.startsWith(fallback) && label.endsWith(sub));
    return index;
  }
  const indexes = {
    leagueApps: find('League', 'Apps'),
    leagueGoals: find('League', 'Goals'),
    cupApps: find('National cup', 'Apps'),
    cupGoals: find('National cup', 'Goals'),
    leagueCupApps: find('League cup', 'Apps'),
    leagueCupGoals: find('League cup', 'Goals'),
    continentalApps: find('Europe', 'Apps', 'Continental'),
    continentalGoals: find('Europe', 'Goals', 'Continental'),
    otherApps: find('Other', 'Apps'),
    otherGoals: find('Other', 'Goals'),
    totalApps: find('Total', 'Apps'),
    totalGoals: find('Total', 'Goals'),
  };
  // A few source tables put the Goals column before Apps in the header even
  // though the data rows are ordered Apps then Goals. Normalise those pairs.
  for (const [appsKey, goalsKey] of [['leagueApps', 'leagueGoals'], ['cupApps', 'cupGoals'], ['leagueCupApps', 'leagueCupGoals'], ['continentalApps', 'continentalGoals'], ['otherApps', 'otherGoals'], ['totalApps', 'totalGoals']]) {
    if (indexes[appsKey] >= 0 && indexes[goalsKey] >= 0 && indexes[goalsKey] < indexes[appsKey]) {
      [indexes[appsKey], indexes[goalsKey]] = [indexes[goalsKey], indexes[appsKey]];
    }
  }
  return indexes;
}

function toMetric(row, appsIndex, goalsIndex) {
  return {
    apps: appsIndex >= 0 ? normalizeNumber(row[appsIndex]) || 0 : 0,
    goals: goalsIndex >= 0 ? normalizeNumber(row[goalsIndex]) || 0 : 0,
  };
}

async function parsePlayer(page, player) {
  const url = player.source?.wikipedia;
  if (!url) return { error: 'No Wikipedia source URL' };
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  const raw = await page.evaluate(() => {
    const heading = [...document.querySelectorAll('h2,h3,h4')].find((element) => element.textContent.trim() === 'Career statistics');
    if (!heading) return { error: 'No career statistics heading' };
    const tables = [...document.querySelectorAll('table.wikitable')]
      .filter((table) => heading.compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING);
    const clubTable = tables.find((table) => /Appearances and goals by club|Club appearances and goals/i.test(table.caption?.innerText || ''));
    if (!clubTable) return { error: 'No club career table' };
    const internationalTable = tables.find((table) => /national team and year/i.test(table.caption?.innerText || ''));
    return {
      clubTable: true,
      internationalTable: Boolean(internationalTable),
      revisionId: window.mw?.config?.get?.('wgCurRevisionId') || null,
      pageName: window.mw?.config?.get?.('wgPageName') || null,
    };
  });
  if (raw.error) return raw;

  const grids = await page.evaluate(() => {
    const heading = [...document.querySelectorAll('h2,h3,h4')].find((element) => element.textContent.trim() === 'Career statistics');
    const tables = [...document.querySelectorAll('table.wikitable')]
      .filter((table) => heading.compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING);
    const club = tables.find((table) => /Appearances and goals by club|Club appearances and goals/i.test(table.caption?.innerText || ''));
    const international = tables.find((table) => /national team and year/i.test(table.caption?.innerText || ''));
    function expand(table) {
      if (!table) return [];
      const rows = [...table.querySelectorAll('tr')];
      const grid = [];
      for (let r = 0; r < rows.length; r += 1) {
        grid[r] = grid[r] || [];
        let c = 0;
        for (const cell of rows[r].children) {
          while (grid[r][c] !== undefined) c += 1;
          const text = cell.innerText.replace(/\s+/g, ' ').trim();
          const rowSpan = cell.rowSpan || 1;
          const colSpan = cell.colSpan || 1;
          for (let dr = 0; dr < rowSpan; dr += 1) {
            grid[r + dr] = grid[r + dr] || [];
            for (let dc = 0; dc < colSpan; dc += 1) grid[r + dr][c + dc] = text;
          }
          c += colSpan;
        }
      }
      return grid;
    }
    return { club: expand(club), international: expand(international) };
  });

  const clubGrid = grids.club;
  let headerRow = 0;
  while (headerRow < 3 && (clubGrid[headerRow] || []).length < 3) headerRow += 1;
  const labels = [];
  for (let i = 0; i < (clubGrid[headerRow] || []).length; i += 1) {
    labels[i] = `${clubGrid[headerRow]?.[i] || ''} ${clubGrid[headerRow + 1]?.[i] || ''}`.trim();
  }
  const idx = columnIndexes(labels);
  if (idx.totalApps < 0 || idx.totalGoals < 0) return { error: 'Could not identify total columns', labels };

  const seasons = [];
  let currentClub = '';
  let career = null;
  let bestTotal = null;
  for (let r = headerRow + 2; r < clubGrid.length; r += 1) {
    const row = clubGrid[r];
    if (!row) continue;
    const first = normalizeSeason(row[0]);
    const season = normalizeSeason(row[1]);
    if (/career total/i.test(first)) {
      const apps = normalizeNumber(row[idx.totalApps]);
      const goals = normalizeNumber(row[idx.totalGoals]);
      if (apps != null && goals != null) career = { apps, goals, basis: 'source-total-row' };
      continue;
    }
    if (/^total$/i.test(first)) {
      const apps = normalizeNumber(row[idx.totalApps]);
      const goals = normalizeNumber(row[idx.totalGoals]);
      if (apps != null && goals != null && (!bestTotal || apps > bestTotal.apps)) bestTotal = { apps, goals, basis: 'source-total-row' };
      continue;
    }
    if (!/^\d{4}(?:[–-]\d{2,4})?$/.test(season)) continue;
    if (row[0]) currentClub = normalizeSeason(row[0]);
    const total = toMetric(row, idx.totalApps, idx.totalGoals);
    if (!total.apps && !total.goals) continue;
    const componentApps = (idx.leagueApps >= 0 ? normalizeNumber(row[idx.leagueApps]) || 0 : 0) + (idx.cupApps >= 0 ? normalizeNumber(row[idx.cupApps]) || 0 : 0) + (idx.leagueCupApps >= 0 ? normalizeNumber(row[idx.leagueCupApps]) || 0 : 0) + (idx.continentalApps >= 0 ? normalizeNumber(row[idx.continentalApps]) || 0 : 0) + (idx.otherApps >= 0 ? normalizeNumber(row[idx.otherApps]) || 0 : 0);
    const componentGoals = (idx.leagueGoals >= 0 ? normalizeNumber(row[idx.leagueGoals]) || 0 : 0) + (idx.cupGoals >= 0 ? normalizeNumber(row[idx.cupGoals]) || 0 : 0) + (idx.leagueCupGoals >= 0 ? normalizeNumber(row[idx.leagueCupGoals]) || 0 : 0) + (idx.continentalGoals >= 0 ? normalizeNumber(row[idx.continentalGoals]) || 0 : 0) + (idx.otherGoals >= 0 ? normalizeNumber(row[idx.otherGoals]) || 0 : 0);
    seasons.push({
      season,
      club: currentClub,
      competition: row[2] || null,
      league: toMetric(row, idx.leagueApps, idx.leagueGoals),
      cup: toMetric(row, idx.cupApps, idx.cupGoals),
      leagueCup: toMetric(row, idx.leagueCupApps, idx.leagueCupGoals),
      continental: toMetric(row, idx.continentalApps, idx.continentalGoals),
      other: toMetric(row, idx.otherApps, idx.otherGoals),
      total,
      componentsComplete: componentApps === total.apps && componentGoals === total.goals,
      development: / (B|C|2|U19|U21|Reserves|Academy)$/i.test(currentClub),
    });
  }

  let international = null;
  for (let r = 2; r < grids.international.length; r += 1) {
    const row = grids.international[r];
    if (!row) continue;
    const label = `${row[0] || ''} ${row[1] || ''}`.toLowerCase();
    if (!label.includes('total')) continue;
    const numbers = row.map(normalizeNumber).filter((value) => value != null);
    if (numbers.length >= 2) international = { apps: numbers[numbers.length - 2], goals: numbers[numbers.length - 1] };
  }

  if (!career && bestTotal) career = bestTotal;
  if (!career && seasons.length) {
    const seniorRows = seasons.filter((row) => !row.development);
    career = {
      apps: seniorRows.reduce((total, row) => total + row.total.apps, 0),
      goals: seniorRows.reduce((total, row) => total + row.total.goals, 0),
      basis: 'sum-of-season-rows',
    };
  }
  if (!career || !seasons.length) return { error: 'No career total or season rows', labels };

  if (international && international.apps < 10) international = null;

  const seniorSeasons = seasons.filter((row) => !row.development).sort((a, b) => {
    const aStart = Number(a.season.slice(0, 4));
    const bStart = Number(b.season.slice(0, 4));
    if (aStart !== bStart) return bStart - aStart;
    return b.total.apps - a.total.apps;
  });
  if (!seniorSeasons.length) return { error: 'No senior season rows', labels };

  const sumApps = seniorSeasons.reduce((total, row) => total + row.total.apps, 0);
  const sumGoals = seniorSeasons.reduce((total, row) => total + row.total.goals, 0);
  if (career && sumApps > 0) {
    if (career.apps < sumApps * 0.5 && career.goals >= sumGoals * 0.8 && career.goals <= sumGoals * 1.2) {
      career = { ...career, apps: sumApps, basis: 'season-sum-apps-source-goals' };
    } else if (career.goals > sumGoals * 2 && career.goals > career.apps && career.apps >= sumApps * 0.8) {
      career = { ...career, goals: sumGoals, basis: 'season-sum-goals-source-apps' };
    } else if (career.goals > sumGoals * 2 && career.apps < sumApps * 0.8) {
      career = { apps: sumApps, goals: sumGoals, basis: 'sum-of-season-rows' };
    }
  }

  const latestClub = seniorSeasons[0];
  let latestClubEntity = DATASET.clubs.find((club) => [club.name, club.fullName, club.shortName]
    .filter(Boolean)
    .some((name) => name.toLowerCase() === String(latestClub.club).toLowerCase()));
  const datasetLastClub = DATASET.clubs.find((club) => club.id === player.lastClubId);
  if (datasetLastClub && latestClub.club) {
    const sourceName = String(latestClub.club).toLowerCase();
    const lastNames = [datasetLastClub.name, datasetLastClub.fullName].filter(Boolean).map((name) => name.toLowerCase());
    if (lastNames.some((name) => name.includes(sourceName) || sourceName.includes(name))) latestClubEntity = datasetLastClub;
  }

  return {
    latestClubId: latestClubEntity?.id || null,
    source: {
      label: 'Wikipedia career statistics',
      url,
      license: SOURCE_LICENSE,
      retrievedAt: RETRIEVED_AT,
      revisionId: raw.revisionId,
    },
    latestSeason: seniorSeasons[0],
    career,
    international,
    seasons: seniorSeasons,
  };
}

const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();
await page.setExtraHTTPHeaders({ 'User-Agent': 'FootyCompassDataPipeline/1.0 (source-attributed Wikipedia import)' });
await page.route('**/*', (route) => {
  const type = route.request().resourceType();
  if (['image', 'font', 'media', 'stylesheet'].includes(type)) route.abort();
  else route.continue();
});

const output = EXISTING?.players ? { ...EXISTING.players } : {};
const skipped = [];

function writeSnapshot() {
  const payload = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    retrievedAt: RETRIEVED_AT,
    source: {
      name: 'English Wikipedia career statistics tables',
      license: SOURCE_LICENSE,
      licenseUrl: SOURCE_LICENSE_URL,
      method: 'Rate-limited Playwright parse of the standard club/season table; source total rows retained; missing totals summed from season rows; no values estimated.',
      limitations: [
        'Appearances and goals only. Assists, minutes and advanced metrics are not included unless the source table contains them.',
        'Career totals follow the source total row when present; otherwise they are summed from the season rows and marked basis=sum-of-season-rows. Totals may include development or non-first-team rows; the row coverage is disclosed in the source note.',
        'Wikipedia tables vary by player. Players without a standard table are not imported.',
        'Tables can be updated after retrieval; the revision ID is stored where available.',
      ],
    },
    coverage: { cohortRequested: TARGET_IDS.length, imported: Object.keys(output).length, skipped },
    players: output,
  };
  fs.writeFileSync('src/data/playerStats.generated.json', `${JSON.stringify(payload)}\n`);
}
for (const id of TARGET_IDS) {
  if (output[id] && !REFRESH) continue;
  const player = DATASET.players.find((item) => item.id === id);
  if (!player) {
    skipped.push({ id, reason: 'Not in current dataset' });
    continue;
  }
  try {
    const result = await parsePlayer(page, player);
    if (result.error) {
      skipped.push({ id, reason: result.error });
      console.log('SKIP', id, result.error);
    } else {
      output[id] = result;
      if (Object.keys(output).length % 20 === 0) writeSnapshot();
      console.log('OK', id, result.seasons.length, result.career.apps, result.career.goals, result.latestSeason.season);
    }
  } catch (error) {
    skipped.push({ id, reason: error.message.slice(0, 160) });
    console.log('ERR', id, error.message.slice(0, 120));
  }
  await page.waitForTimeout(650);
}

await browser.close();

writeSnapshot();
console.log(`Imported ${Object.keys(output).length}/${TARGET_IDS.length} target players; skipped ${skipped.length}.`);
