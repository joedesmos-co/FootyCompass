import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import { getAge } from '../../lib/football.js';
import {
  dataNotes,
  latestSeason,
  messi,
  messiStats,
  playerCareerPath,
  playerHonours,
  playerSeasonOptions,
} from './cultureData.js';
import Frame from './Frame.jsx';
import styles from './styles.module.css';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'statistics', label: 'Statistics' },
  { id: 'career', label: 'Career' },
  { id: 'honours', label: 'Honours' },
  { id: 'about', label: 'About' },
];

const SCOPES = [
  { id: 'all', label: 'All competitions' },
  { id: 'league', label: 'League' },
  { id: 'cup', label: 'Cup' },
  { id: 'continental', label: 'Continental' },
  { id: 'other', label: 'Other' },
];

function seasonRows(season) {
  return [
    { id: 'league', label: 'League', metrics: season.league, note: season.competition },
    { id: 'cup', label: 'Cup', metrics: season.cup, note: 'Domestic cup' },
    { id: 'continental', label: 'Continental', metrics: season.continental, note: 'Continental club competition' },
    { id: 'other', label: 'Other', metrics: season.other, note: 'Other recorded competitions' },
    { id: 'total', label: 'Total', metrics: season.total, note: 'Source total row' },
  ];
}

function PlayerTabs({ active, onChange }) {
  function onKeyDown(event, index) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length;
    if (event.key === 'ArrowRight') next = (index + 1) % TABS.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = TABS.length - 1;
    onChange(TABS[next].id);
    document.getElementById(`player-tab-${TABS[next].id}`)?.focus();
  }

  return (
    <div className={styles.tabs} role="tablist" aria-label="Player sections">
      {TABS.map((tab, index) => (
        <button
          key={tab.id}
          id={`player-tab-${tab.id}`}
          type="button"
          role="tab"
          className={`${styles.tab} ${active === tab.id ? styles.tabActive : ''}`}
          aria-selected={active === tab.id}
          aria-controls="player-panel"
          tabIndex={active === tab.id ? 0 : -1}
          onClick={() => onChange(tab.id)}
          onKeyDown={(event) => onKeyDown(event, index)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default function CulturePlayer() {
  const [tab, setTab] = useState('overview');
  const [seasonId, setSeasonId] = useState(String(latestSeason.id));
  const [scope, setScope] = useState('all');
  const season = playerSeasonOptions.find((item) => String(item.id) === seasonId) || latestSeason;
  const rows = seasonRows(season);
  const visibleRows = scope === 'all' ? rows : rows.filter((row) => row.id === scope);
  const selectedScope = scope === 'all' ? null : visibleRows[0];
  const summary = selectedScope?.metrics || season.total;

  return (
    <Frame active="player">
      <Seo
        title="Lionel Messi — Football Culture player file"
        description="A programme-inspired player file for Lionel Messi: sourced career totals, season statistics, club path, honours, imagery and clear data coverage notes."
        noindex
      />

      <div className={`${styles.container} ${styles.breadcrumbRow}`}>
        <span><Link to="/design-lab/culture">Front page</Link> / Player file / Lionel Messi</span>
        <span className={styles.fileNumber}>Player file No. 010</span>
      </div>

      <section className={styles.playerHero}>
        <div className={`${styles.container} ${styles.playerHeroGrid}`}>
          <aside className={styles.tradingCard} aria-label="Lionel Messi collectible player card">
            <div className={styles.tcTop}>
              <span>FootyCompass player card</span>
              <span>No. 010</span>
            </div>
            <div className={`${styles.tcPortrait} ${styles.photoFrame} ${styles.halftone}`}>
              <img src="/design-lab/messi-wc2022.jpg" alt="Lionel Messi in Argentina kit" />
              <span className={styles.tcNation}>ARG</span>
            </div>
            <div className={styles.tcName}>
              <span>Lionel</span>
              <strong>Messi</strong>
            </div>
            <div className={styles.tcMeta}>
              <span>Argentina</span>
              <span>Forward</span>
              <span>Inter Miami</span>
            </div>
            <div className={styles.tcStats}>
              <div><strong>{messiStats.totals.career.apps.toLocaleString('en-GB')}</strong><span>apps</span></div>
              <div><strong>{messiStats.totals.career.goals.toLocaleString('en-GB')}</strong><span>goals</span></div>
              <div><strong>10</strong><span>shirt</span></div>
            </div>
            <div className={styles.tcFoot}>
              <span>Career record · 2004–</span>
              <span className={styles.stamp}>Barcelona to Miami</span>
            </div>
          </aside>

          <div className={styles.playerIntro}>
            <div className={styles.playerTopline}>
              <span>Argentina</span>
              <span>Forward</span>
              <span>Last recorded club: Inter Miami</span>
            </div>
            <h1 className={styles.playerName}>
              <em>Lionel</em>
              <span>Messi</span>
            </h1>
            <p className={styles.playerDeck}>
              The record of a forward whose career spans Barcelona, Paris and Miami — with the numbers kept separate from the mythology.
            </p>

            <dl className={styles.playerFacts}>
              <div><dt>Born</dt><dd>24 June 1987 · {getAge(messi) ?? 39}</dd></div>
              <div><dt>Birthplace</dt><dd>Rosario, Argentina</dd></div>
              <div><dt>Height</dt><dd>1.70 m</dd></div>
              <div><dt>Preferred foot</dt><dd>Left</dd></div>
              <div><dt>Shirt number</dt><dd>10</dd></div>
              <div><dt>Nationality</dt><dd>Argentina</dd></div>
            </dl>

            <div className={styles.playerSnapshot}>
              <div><strong>{messiStats.totals.career.apps.toLocaleString('en-GB')}</strong><span>career apps</span></div>
              <div><strong>{messiStats.totals.career.goals.toLocaleString('en-GB')}</strong><span>career goals</span></div>
              <div><strong>{messiStats.totals.international.apps}</strong><span>Argentina caps</span></div>
              <div><strong>8</strong><span>Ballon d’Or</span></div>
            </div>

            <p className={styles.playerSource}>
              Career totals from Wikipedia’s Lionel Messi statistics table, CC BY-SA 4.0, retrieved 30 Nov 2026. Season figures are a design fixture; no ratings or missing numbers are invented. Portrait: Hossein Zohrevand, CC BY 4.0.
            </p>
          </div>
        </div>

        <div className={`${styles.container} ${styles.playerTabsWrap}`}>
          <PlayerTabs active={tab} onChange={setTab} />
        </div>
      </section>

      <section className={styles.playerBody}>
        <div className={styles.container}>
          <div id="player-panel" role="tabpanel" aria-labelledby={`player-tab-${tab}`}>
            {tab === 'overview' ? (
              <div className={styles.playerPanel}>
                <div className={styles.overviewGrid}>
                  <div>
                    <div className={styles.panelHead}>
                      <div><span className={styles.eyebrow}>2026 season</span><h2>The current record</h2></div>
                      <span>Club season · not a live feed</span>
                    </div>
                    <div className={styles.statStrip}>
                      <div><strong>{season.total.apps}</strong><span>appearances</span></div>
                      <div><strong>{season.total.goals}</strong><span>goals</span></div>
                      <div><strong>{season.league.goals}</strong><span>league goals</span></div>
                      <div><strong>{season.continental.goals + season.other.goals}</strong><span>non-league goals</span></div>
                    </div>
                    <div className={styles.compactTableWrap}>
                      <table className={`${styles.dataTable} ${styles.compactTable}`}>
                        <thead><tr><th>Competition</th><th>Apps</th><th>Goals</th></tr></thead>
                        <tbody>
                          {rows.slice(0, 4).map((row) => (
                            <tr key={row.id}><td>{row.label} <small>{row.note}</small></td><td>{row.metrics.apps}</td><td>{row.metrics.goals}</td></tr>
                          ))}
                          <tr className={styles.totalRow}><td>Total</td><td>{season.total.apps}</td><td>{season.total.goals}</td></tr>
                        </tbody>
                      </table>
                    </div>
                    <p className={styles.sourceNote}>Source total row, not a sum of the displayed rows. Season figures from Wikipedia, CC BY-SA 4.0, updated through the match played 27 Nov 2026.</p>

                    <div className={styles.clubTotals}>
                      <div className={styles.panelHead}>
                        <div><span className={styles.eyebrow}>Career by club</span><h3>Where the record was made.</h3></div>
                        <span>First team + development</span>
                      </div>
                      <table className={`${styles.dataTable} ${styles.compactTable}`}>
                        <thead><tr><th>Club</th><th>Apps</th><th>Goals</th></tr></thead>
                        <tbody>
                          {messiStats.clubTotals.map((club) => (
                            <tr key={club.club}><td>{club.club}</td><td>{club.apps}</td><td>{club.goals}</td></tr>
                          ))}
                          <tr className={styles.totalRow}><td>Career total</td><td>{messiStats.totals.career.apps.toLocaleString('en-GB')}</td><td>{messiStats.totals.career.goals.toLocaleString('en-GB')}</td></tr>
                        </tbody>
                      </table>
                      <p className={styles.sourceNote}>The source includes 32 Barcelona B/C appearances and 11 goals in the career total. Development is not hidden in the table.</p>
                    </div>
                  </div>

                  <aside className={styles.playerSide}>
                    <div className={styles.sideCardDark}>
                      <span className={styles.kickerLight}>Career card</span>
                      <div className={styles.sideTotals}>
                        <div><strong>{messiStats.totals.career.apps.toLocaleString('en-GB')}</strong><span>appearances</span></div>
                        <div><strong>{messiStats.totals.career.goals.toLocaleString('en-GB')}</strong><span>goals</span></div>
                        <div><strong>{messiStats.totals.international.apps}</strong><span>caps</span></div>
                        <div><strong>{messiStats.totals.international.goals}</strong><span>international goals</span></div>
                      </div>
                      <p>All competitions · source total. The card is a reading aid, not a rating.</p>
                    </div>

                    <div className={styles.sideCard}>
                      <span className={styles.eyebrow}>Career path</span>
                      <div className={styles.miniCareer}>
                        {playerCareerPath.map((item) => (
                          <div key={`${item.clubName}-${item.range}`}>
                            <span>{item.range}</span>
                            <strong>{item.clubName}</strong>
                            <small>{item.type}</small>
                          </div>
                        ))}
                      </div>
                      <button type="button" className={styles.textLinkButton} onClick={() => setTab('career')}>Open the full career →</button>
                    </div>

                    <div className={styles.sideCard}>
                      <span className={styles.eyebrow}>Data note</span>
                      <p>{dataNotes.fixture}</p>
                      <a className={styles.sourceLink} href={messiStats.source.url} target="_blank" rel="noreferrer">Open the Wikipedia source table ↗</a>
                    </div>
                  </aside>
                </div>
              </div>
            ) : null}

            {tab === 'statistics' ? (
              <div className={styles.playerPanel}>
                <div className={styles.statsHead}>
                  <div><span className={styles.eyebrow}>Statistics</span><h2>Season matrix</h2></div>
                  <p>Choose a season and a competition scope. The source’s total row is kept separate from its components.</p>
                </div>

                <div className={styles.statsControls}>
                  <label>
                    <span>Season</span>
                    <select value={seasonId} onChange={(event) => setSeasonId(event.target.value)} aria-label="Season">
                      {playerSeasonOptions.map((item) => (
                        <option key={item.id} value={item.id}>{item.season} · {item.club}</option>
                      ))}
                    </select>
                  </label>
                  <div className={styles.scopeButtons} role="group" aria-label="Competition scope">
                    {SCOPES.map((item) => (
                      <button key={item.id} type="button" className={`${styles.scopeButton} ${scope === item.id ? styles.scopeActive : ''}`} aria-pressed={scope === item.id} onClick={() => setScope(item.id)}>{item.label}</button>
                    ))}
                  </div>
                </div>

                <div className={styles.statsSummary}>
                  <div><strong>{summary.apps}</strong><span>appearances</span></div>
                  <div><strong>{summary.goals}</strong><span>goals</span></div>
                  <div><strong>{season.club}</strong><span>club</span></div>
                  <div><strong>{season.season}</strong><span>season</span></div>
                </div>

                <div className={styles.statsTableWrap}>
                  <table className={`${styles.dataTable} ${styles.statsTable}`}>
                    <thead><tr><th>Competition</th><th>Scope</th><th>Apps</th><th>Goals</th></tr></thead>
                    <tbody>
                      {visibleRows.map((row) => (
                        <tr key={row.id} className={row.id === 'total' ? styles.totalRow : ''}><td>{row.label}</td><td>{row.note}</td><td>{row.metrics.apps}</td><td>{row.metrics.goals}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className={styles.sourceNote}>The displayed season is {season.season} at {season.club}. Source: Wikipedia, CC BY-SA 4.0, retrieved 30 Nov 2026; club table updated through 27 Nov 2026. The fixture contains appearances and goals only — assists, minutes and advanced metrics are not available and are not inferred.</p>

                <div className={styles.seasonHistory}>
                  <div className={styles.panelHead}>
                    <div><span className={styles.eyebrow}>Recorded seasons</span><h3>Every row we can show.</h3></div>
                    <span>{playerSeasonOptions.length} source rows</span>
                  </div>
                  <div className={styles.tableScroll}>
                    <table className={`${styles.dataTable} ${styles.seasonTable}`}>
                      <thead><tr><th>Season</th><th>Club</th><th>League</th><th>Continental</th><th>Other</th><th>Total</th></tr></thead>
                      <tbody>
                        {playerSeasonOptions.map((item) => (
                          <tr key={item.id}>
                            <td>{item.season}</td>
                            <td>{item.club}</td>
                            <td>{item.league.apps} / {item.league.goals}</td>
                            <td>{item.continental.apps} / {item.continental.goals}</td>
                            <td>{item.other.apps} / {item.other.goals}</td>
                            <td>{item.total.apps} / {item.total.goals}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className={styles.sourceNote}>Apps / goals. Cup rows are omitted from this compact table; select a season above for the full scope breakdown. The fixture is not a complete career season-by-season archive.</p>
                </div>
              </div>
            ) : null}

            {tab === 'career' ? (
              <div className={styles.playerPanel}>
                <div className={styles.statsHead}>
                  <div><span className={styles.eyebrow}>Career</span><h2>The documented path</h2></div>
                  <p>Dated spells from the FootyCompass dataset. An open-ended spell is the last recorded club, not a claim of current registration.</p>
                </div>
                <div className={styles.careerGrid}>
                  <div className={styles.careerTimeline}>
                    {playerCareerPath.map((item, index) => (
                      <div key={`${item.clubName}-${item.range}`} className={styles.careerStop}>
                        <span className={styles.careerIndex}>{String(index + 1).padStart(2, '0')}</span>
                        <div>
                          <span className={styles.careerType}>{item.type}</span>
                          <h3>{item.clubName}</h3>
                          <p>{item.range}</p>
                        </div>
                        <span className={styles.careerDot} aria-hidden="true" />
                      </div>
                    ))}
                  </div>
                  <aside className={styles.playerSide}>
                    <div className={styles.sideCard}>
                      <span className={styles.eyebrow}>Career totals</span>
                      <div className={styles.careerTotals}>
                        <div><strong>{messiStats.totals.career.apps.toLocaleString('en-GB')}</strong><span>appearances</span></div>
                        <div><strong>{messiStats.totals.career.goals.toLocaleString('en-GB')}</strong><span>goals</span></div>
                      </div>
                      <p>{dataNotes.identity}</p>
                      <p className={styles.sourceNote}>Development: Barcelona B/C, 2003–04. Senior path begins at Barcelona in 2004.</p>
                    </div>
                    <div className={styles.sideCardDark}>
                      <span className={styles.kickerLight}>From the record</span>
                      <p className={styles.darkStatement}>“The point of the page is to show exactly what the record includes.”</p>
                      <span className={styles.darkAttribution}>FootyCompass editorial note</span>
                    </div>
                  </aside>
                </div>
              </div>
            ) : null}

            {tab === 'honours' ? (
              <div className={styles.playerPanel}>
                <div className={styles.statsHead}>
                  <div><span className={styles.eyebrow}>Honours</span><h2>The cabinet, by source</h2></div>
                  <p>A sourced summary, not a complete official roll. Counts and years stay together so the record can be checked.</p>
                </div>
                <div className={styles.honoursGrid}>
                  {playerHonours.map((honour, index) => (
                    <div key={honour.label} className={styles.honourRow}>
                      <span className={styles.honourIndex}>{String(index + 1).padStart(2, '0')}</span>
                      <div><strong>{honour.label}</strong><small>{honour.years}</small></div>
                      <span className={styles.honourCount}>{honour.count}×</span>
                    </div>
                  ))}
                </div>
                <p className={styles.sourceNote}>Honours summary from the Wikipedia career table fixture, CC BY-SA 4.0, retrieved 30 Nov 2026. Club and international honours can overlap by season; this is a reading summary, not a deduplicated official count.</p>
              </div>
            ) : null}

            {tab === 'about' ? (
              <div className={styles.playerPanel}>
                <div className={styles.statsHead}>
                  <div><span className={styles.eyebrow}>About</span><h2>The player, in context</h2></div>
                  <p>Original editorial copy. Facts are linked to the dataset and the statistics fixture; subjective claims are kept out.</p>
                </div>
                <div className={styles.aboutGrid}>
                  <div className={styles.aboutCopy}>
                    <p className={styles.dropCap}>Lionel Messi is an Argentine forward whose senior career is recorded at Barcelona, Paris Saint-Germain and Inter Miami, with a long international career for Argentina. He came through the Barcelona system and became the reference point for a possession game that changed how the club, and the wider game, talked about space.</p>
                    <p>The career record is unusually long and unusually public. This page separates the identity record — clubs, dates, nationality, position — from the statistics fixture. The fixture gives appearances and goals only. It does not give assists, minutes or advanced metrics, and this page does not invent them.</p>
                    <p>The profile is part of a football culture archive, not a ratings product. The trading card, programme typography and tactile layout are a way of making a career readable; they are not a claim that the numbers are complete.</p>
                    <p className={styles.sourceNote}>Biographical framing is original FootyCompass copy. It is based on the dataset and the linked Wikipedia source, not on copied article text.</p>
                  </div>
                  <aside className={styles.playerSide}>
                    <div className={styles.sideCard}>
                      <span className={styles.eyebrow}>Fact file</span>
                      <dl className={styles.factList}>
                        <div><dt>Full name</dt><dd>Lionel Andrés Messi Cuccittini</dd></div>
                        <div><dt>Born</dt><dd>24 June 1987, Rosario</dd></div>
                        <div><dt>Nationality</dt><dd>Argentina</dd></div>
                        <div><dt>Position</dt><dd>Forward</dd></div>
                        <div><dt>Preferred foot</dt><dd>Left</dd></div>
                        <div><dt>Height</dt><dd>1.70 m</dd></div>
                        <div><dt>Last recorded club</dt><dd>Inter Miami</dd></div>
                      </dl>
                    </div>
                    <div className={styles.sideCard}>
                      <span className={styles.eyebrow}>Sources & status</span>
                      <div className={styles.sourceList}>
                        <a href={messiStats.source.url} target="_blank" rel="noreferrer">Wikipedia career statistics ↗</a>
                        <a href="https://www.wikidata.org/wiki/Q615" target="_blank" rel="noreferrer">Wikidata identity record ↗</a>
                        <Link to="/sources">FootyCompass data sources →</Link>
                        <Link to="/contact">Corrections →</Link>
                      </div>
                      <p>{dataNotes.imagery}</p>
                    </div>
                  </aside>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </Frame>
  );
}
