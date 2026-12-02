import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import { roleLabel } from '../../lib/football.js';
import { clubFiles, dataNotes, getClubFile } from './cultureData.js';
import Frame from './Frame.jsx';
import styles from './styles.module.css';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'squad', label: 'Squad' },
  { id: 'statistics', label: 'Statistics' },
  { id: 'history', label: 'History' },
  { id: 'honours', label: 'Honours' },
  { id: 'fan-guide', label: 'Fan Guide' },
];

const ROLES = [
  { id: '', label: 'All roles' },
  { id: 'GK', label: 'Goalkeepers' },
  { id: 'DF', label: 'Defenders' },
  { id: 'MF', label: 'Midfielders' },
  { id: 'FW', label: 'Forwards' },
];

const OVERVIEW_HEADING = {
  barcelona: 'A club with a point of view.',
  liverpool: 'The Kop is a method.',
  'boca-juniors': 'Half plus one.',
};

function ClubTabs({ active, onChange }) {
  function onKeyDown(event, index) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length;
    if (event.key === 'ArrowRight') next = (index + 1) % TABS.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = TABS.length - 1;
    onChange(TABS[next].id);
    document.getElementById(`club-tab-${TABS[next].id}`)?.focus();
  }

  return (
    <div className={styles.tabs} role="tablist" aria-label="Club sections">
      {TABS.map((tab, index) => (
        <button
          key={tab.id}
          id={`club-tab-${tab.id}`}
          type="button"
          role="tab"
          className={`${styles.tab} ${active === tab.id ? styles.tabActive : ''}`}
          aria-selected={active === tab.id}
          aria-controls="club-panel"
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

function HonoursTable({ honours }) {
  return (
    <div className={styles.tableScroll}>
      <table className={`${styles.dataTable} ${styles.honoursTable}`}>
        <thead><tr><th>Competition</th><th>Titles</th><th>Most recent recorded</th></tr></thead>
        <tbody>
          {honours.map((honour) => (
            <tr key={honour.competition}>
              <td>{honour.competition}</td>
              <td className={styles.honourTableCount}>{honour.count}</td>
              <td>{honour.latest || 'Season list not recorded'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CultureClub() {
  const [params] = useSearchParams();
  const club = getClubFile(params.get('club'));
  const [tab, setTab] = useState('overview');
  const [squadQuery, setSquadQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  useEffect(() => {
    setTab('overview');
    setSquadQuery('');
    setRoleFilter('');
  }, [club.id]);

  const guideSections = club.guide?.sections || [];
  const overviewSection = guideSections[0] || null;
  const historySections = guideSections.slice(1, 4);
  const fanSections = guideSections.slice(4);
  const leagueHonour = club.honours.find((honour) => honour.type === 'league');
  const continentalHonour = club.honours.find((honour) => honour.type === 'continental');
  const squad = club.squad.filter((player) => {
    if (roleFilter && player.role !== roleFilter) return false;
    if (!squadQuery.trim()) return true;
    const haystack = `${player.name} ${player.nationality} ${player.roleName} ${player.spellLabel}`.toLowerCase();
    return haystack.includes(squadQuery.trim().toLowerCase());
  });

  return (
    <Frame active="club">
      <Seo
        title={`${club.name} — Football Culture club file`}
        description={`A programme-inspired ${club.name} club file with identity, coverage squad, recorded honours, history and the integrated supporter guide.`}
        noindex
      />

      <div className={`${styles.container} ${styles.breadcrumbRow}`}>
        <span><Link to="/design-lab/culture">Front page</Link> / Club file / {club.name}</span>
        <span className={styles.fileNumber}>Club file · {club.code}</span>
      </div>

      <section
        className={`${styles.clubHero} ${({
          barcelona: styles.clubThemeBarcelona,
          liverpool: styles.clubThemeLiverpool,
          'boca-juniors': styles.clubThemeBoca,
        })[club.id] || ''}`}
        style={{ '--club-primary': club.colors.primary, '--club-secondary': club.colors.secondary }}
      >
        <div className={`${styles.container} ${styles.clubHeroGrid}`}>
          <div className={styles.clubIdentity}>
            <div className={styles.clubTopline}>
              <span>Club file</span>
              <span>{club.league || 'League not recorded'}</span>
              <span>{club.country}</span>
            </div>
            <div className={styles.clubCodeRow}>
              <span className={styles.clubCode} style={{ background: club.colors.primary }}>{club.code}</span>
              <span>{club.city}{club.founded ? ` · est. ${club.founded}` : ''}</span>
            </div>
            <h1 className={styles.clubName}>{club.name}</h1>
            <p className={styles.clubDeck}>{club.guide?.dek || 'A sourced club file with identity, coverage and recorded history.'}</p>
            <dl className={styles.clubMeta}>
              <div><dt>Stadium</dt><dd>{club.stadium || 'Not recorded'}</dd></div>
              <div><dt>League</dt><dd>{club.league || 'Not recorded'}</dd></div>
              <div><dt>Players in coverage</dt><dd>{club.squad.length}</dd></div>
              <div><dt>Recorded honours</dt><dd>{club.titleCount}</dd></div>
            </dl>
            <div className={styles.clubSwitcher}>
              <span>Choose a club file</span>
              <div>
                {clubFiles.map((item) => (
                  <Link key={item.id} to={`?club=${item.id}`} className={item.id === club.id ? styles.clubSwitchActive : ''}>
                    <i style={{ background: item.colors.primary }}>{item.code}</i>
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className={`${styles.clubCover} ${({
            barcelona: styles.coverBarcelona,
            liverpool: styles.coverLiverpool,
            'boca-juniors': styles.coverBoca,
          })[club.id] || ''}`}>
            {club.stadiumPhoto ? (
              <>
                <img src={club.stadiumPhoto} alt={`${club.stadium} aerial view`} />
                <div className={styles.coverWash} />
                <div className={styles.coverCode}>{club.code}</div>
                <div className={styles.coverLabel}>
                  <span>Home ground</span>
                  <strong>{club.stadium}</strong>
                  <small>Oh-Barcelona.com · CC BY 2.0</small>
                </div>
              </>
            ) : (
              <div className={styles.coverTypographic}>
                <span>{club.code}</span>
                <strong>{club.name}</strong>
                <small>Original FootyCompass club cover</small>
              </div>
            )}
            <div className={styles.coverRule} />
          </div>
        </div>

        <div className={`${styles.container} ${styles.clubTabsWrap}`}>
          <ClubTabs active={tab} onChange={setTab} />
        </div>
      </section>

      <section className={styles.clubBody}>
        <div className={styles.container}>
          <div id="club-panel" role="tabpanel" aria-labelledby={`club-tab-${tab}`}>
            {tab === 'overview' ? (
              <div className={styles.clubPanel}>
                <div className={styles.clubOverviewGrid}>
                  <div>
                    <div className={styles.panelHead}>
                      <div><span className={styles.eyebrow}>The club file</span><h2>{OVERVIEW_HEADING[club.id] || 'A club with a point of view.'}</h2></div>
                      <span>{club.guide?.readingTime || 7} min read</span>
                    </div>
                    <div className={styles.clubProse}>
                      <p className={styles.dropCap}>{overviewSection?.paragraphs?.[0] || 'This club is recorded in the FootyCompass dataset. A full editorial guide is not yet available.'}</p>
                      <p>{overviewSection?.paragraphs?.[1] || 'The identity, honours and player coverage below are drawn from the sourced dataset.'}</p>
                    </div>
                    <div className={styles.clubNumberStrip}>
                      <div><strong>{leagueHonour?.count ?? '—'}</strong><span>{leagueHonour?.competition || 'League titles'}</span></div>
                      <div><strong>{continentalHonour?.count ?? '—'}</strong><span>{continentalHonour?.competition || 'Continental titles'}</span></div>
                      <div><strong>{club.squad.length}</strong><span>players in coverage</span></div>
                    </div>

                    <div className={styles.clubSquadPreview}>
                      <div className={styles.panelHead}>
                        <div><span className={styles.eyebrow}>Squad preview</span><h3>Recorded players.</h3></div>
                        <span>Coverage snapshot · not a current squad</span>
                      </div>
                      <div className={styles.tableScroll}>
                        <table className={`${styles.dataTable} ${styles.squadTable}`}>
                          <thead><tr><th>Player</th><th>Role</th><th>Recorded spell</th><th>Born</th></tr></thead>
                          <tbody>
                            {club.squadPreview.slice(0, 6).map((player) => (
                              <tr key={player.id}>
                                <td><Link to={player.href} className={styles.tableLink}>{player.name}</Link></td>
                                <td>{player.roleName}</td>
                                <td>{player.spellLabel}</td>
                                <td>{player.birthLabel}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <button type="button" className={styles.textLinkButton} onClick={() => setTab('squad')}>Open the full coverage squad →</button>
                    </div>
                  </div>

                  <aside className={styles.clubSide}>
                    <div className={styles.clubFactCard}>
                      <span className={styles.eyebrow}>Club facts</span>
                      <dl className={styles.factList}>
                        <div><dt>Founded</dt><dd>{club.founded || 'Not recorded'}</dd></div>
                        <div><dt>Stadium</dt><dd>{club.stadium || 'Not recorded'}</dd></div>
                        <div><dt>City</dt><dd>{club.city}</dd></div>
                        <div><dt>Country</dt><dd>{club.country}</dd></div>
                        <div><dt>League</dt><dd>{club.league || 'Not recorded'}</dd></div>
                        <div><dt>Players in coverage</dt><dd>{club.squad.length}</dd></div>
                      </dl>
                    </div>

                    <div className={styles.clubHonourCard} style={{ borderTopColor: club.colors.primary }}>
                      <span className={styles.eyebrow}>Recorded honours</span>
                      {club.honours.slice(0, 3).map((honour) => (
                        <div key={honour.competition} className={styles.clubHonourRow}>
                          <strong>{honour.count}</strong>
                          <span>{honour.competition}<small>{honour.latest || 'Recorded count'}</small></span>
                        </div>
                      ))}
                      <button type="button" className={styles.textLinkButton} onClick={() => setTab('honours')}>Open the honours record →</button>
                    </div>

                    {club.recordPlayer ? (
                      <div className={styles.clubRecordCard}>
                        <span className={styles.kickerLight}>Club record</span>
                        <div className={styles.clubRecordPlayer}>
                          <img src="/design-lab/messi-wc2022.jpg" alt="Lionel Messi" />
                          <div><strong>Lionel Messi</strong><span>Barcelona · 2004–2021</span></div>
                        </div>
                        <div className={styles.clubRecordNumbers}>
                          <div><strong>{club.recordPlayer.apps}</strong><span>appearances</span></div>
                          <div><strong>{club.recordPlayer.goals}</strong><span>goals</span></div>
                        </div>
                        <Link to="/design-lab/culture/player" className={styles.recordLink}>Read the player file →</Link>
                      </div>
                    ) : (
                      <div className={styles.clubFactCard}>
                        <span className={styles.eyebrow}>All-time leaders</span>
                        <p>All-time appearance and scoring leaders are not yet in the sourced dataset for this club. We show the honours and coverage we can verify rather than inventing a table.</p>
                      </div>
                    )}

                    <div className={styles.fanTease}>
                      <span className={styles.eyebrow}>The fan guide</span>
                      <p>{fanSections[0]?.paragraphs?.[0] || 'The supporter guide is part of the club file, not a separate destination.'}</p>
                      <button type="button" className={styles.textLinkButton} onClick={() => setTab('fan-guide')}>Read the matchday guide →</button>
                    </div>
                  </aside>
                </div>
              </div>
            ) : null}

            {tab === 'squad' ? (
              <div className={styles.clubPanel}>
                <div className={styles.statsHead}>
                  <div><span className={styles.eyebrow}>Squad</span><h2>The coverage squad</h2></div>
                  <p>Players with a documented spell at {club.name}. This is a coverage snapshot, not a current squad or transfer list.</p>
                </div>
                <div className={styles.squadControls}>
                  <label>
                    <span>Search players</span>
                    <input value={squadQuery} onChange={(event) => setSquadQuery(event.target.value)} placeholder="Name, nationality, role…" />
                  </label>
                  <label>
                    <span>Role</span>
                    <select value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)}>
                      {ROLES.map((role) => <option key={role.id} value={role.id}>{role.label}</option>)}
                    </select>
                  </label>
                  <span className={styles.squadCount}>{squad.length} of {club.squad.length} players</span>
                </div>
                <div className={styles.squadTableWrap}>
                  <table className={`${styles.dataTable} ${styles.squadTable} ${styles.squadFullTable}`}>
                    <thead><tr><th>Player</th><th>Role</th><th>Nationality</th><th>Recorded spell</th><th>Born</th></tr></thead>
                    <tbody>
                      {squad.map((player) => (
                        <tr key={player.id}>
                          <td><Link to={player.href} className={styles.tableLink}>{player.name}</Link></td>
                          <td>{player.roleName}</td>
                          <td>{player.nationality}</td>
                          <td>{player.spellLabel}</td>
                          <td>{player.birthLabel}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {!squad.length ? <p className={styles.emptyState}>No players match that search and role combination.</p> : null}
                </div>
                <p className={styles.sourceNote}>{dataNotes.squads} The table includes only players already present in the curated dataset.</p>
              </div>
            ) : null}

            {tab === 'statistics' ? (
              <div className={styles.clubPanel}>
                <div className={styles.statsHead}>
                  <div><span className={styles.eyebrow}>Statistics</span><h2>The record we can prove</h2></div>
                  <p>Honours, recorded title seasons and coverage. No invented all-time table.</p>
                </div>
                <div className={styles.clubStatsGrid}>
                  <div>
                    <HonoursTable honours={club.honours} />
                    <p className={styles.sourceNote}>{dataNotes.honours}</p>

                    <div className={styles.titleLedger}>
                      <div className={styles.panelHead}>
                        <div><span className={styles.eyebrow}>Title seasons</span><h3>Recorded, not assumed.</h3></div>
                        <span>Season list coverage</span>
                      </div>
                      {club.honours.map((honour) => (
                        <div key={honour.competition} className={styles.titleLedgerRow}>
                          <div className={styles.titleLedgerHead}><strong>{honour.competition}</strong><span>{honour.count} recorded titles</span></div>
                          <div className={styles.titleChips}>
                            {honour.seasons.length ? honour.seasons.map((season) => (
                              <span key={`${honour.competition}-${season.label}`}>{season.label}</span>
                            )) : <span>No season list recorded</span>}
                          </div>
                        </div>
                      ))}
                      <p className={styles.sourceNote}>The season list is the subset recorded in the dataset. A count can be larger than the number of labels shown; the count is not derived from the visible list.</p>
                    </div>
                  </div>

                  <aside className={styles.clubSide}>
                    <div className={styles.clubFactCard}>
                      <span className={styles.eyebrow}>Coverage by role</span>
                      <div className={styles.roleBars}>
                        {['GK', 'DF', 'MF', 'FW'].map((role) => {
                          const count = club.roleCounts[role] || 0;
                          const width = club.squad.length ? Math.max(8, (count / club.squad.length) * 100) : 0;
                          return (
                            <div key={role} className={styles.roleBarRow}>
                              <span>{roleLabel(role)}</span>
                              <div><i style={{ width: `${width}%`, background: club.colors.primary }} /></div>
                              <strong>{count}</strong>
                            </div>
                          );
                        })}
                      </div>
                      <p>{club.squad.length} players in the coverage snapshot.</p>
                    </div>

                    {club.recordPlayer ? (
                      <div className={styles.clubRecordCard}>
                        <span className={styles.kickerLight}>Recorded club record</span>
                        <div className={styles.clubRecordPlayer}>
                          <img src="/design-lab/messi-wc2022.jpg" alt="Lionel Messi" />
                          <div><strong>Lionel Messi</strong><span>Barcelona · first team</span></div>
                        </div>
                        <div className={styles.clubRecordNumbers}>
                          <div><strong>{club.recordPlayer.apps}</strong><span>apps</span></div>
                          <div><strong>{club.recordPlayer.goals}</strong><span>goals</span></div>
                        </div>
                        <p>Source: Wikipedia career statistics fixture. Club totals include first-team competitions. Portrait: Hossein Zohrevand / CC BY 4.0.</p>
                      </div>
                    ) : null}

                    <div className={styles.clubFactCard}>
                      <span className={styles.eyebrow}>Data gap</span>
                      <p>All-time appearance leaders, season-by-season club totals and complete historical standings are not in the current sourced dataset. Those tables are not shown rather than estimated.</p>
                      <Link to="/sources" className={styles.sourceLink}>Read the data policy →</Link>
                    </div>
                  </aside>
                </div>
              </div>
            ) : null}

            {tab === 'history' ? (
              <div className={styles.clubPanel}>
                <div className={styles.statsHead}>
                  <div><span className={styles.eyebrow}>History</span><h2>How the club was made</h2></div>
                  <p>Original FootyCompass editorial, linked to the sources on this page.</p>
                </div>
                <div className={styles.guideLayout}>
                  <div className={styles.guideBody}>
                    {historySections.length ? historySections.map((section, index) => (
                      <section key={section.heading} className={styles.guideSection}>
                        <h3>{section.heading}</h3>
                        {section.paragraphs.map((paragraph, paragraphIndex) => (
                          <p key={`${section.heading}-${paragraphIndex}`} className={index === 0 && paragraphIndex === 0 ? styles.dropCap : undefined}>{paragraph}</p>
                        ))}
                      </section>
                    )) : <p className={styles.emptyState}>A longer history is not yet written for this club.</p>}
                  </div>
                  <aside className={styles.guideAside}>
                    <div className={styles.clubFactCard}>
                      <span className={styles.eyebrow}>Key facts</span>
                      <dl className={styles.factList}>
                        <div><dt>Founded</dt><dd>{club.founded || 'Not recorded'}</dd></div>
                        <div><dt>Stadium</dt><dd>{club.stadium || 'Not recorded'}</dd></div>
                        <div><dt>League</dt><dd>{club.league || 'Not recorded'}</dd></div>
                        <div><dt>Recorded honours</dt><dd>{club.titleCount}</dd></div>
                      </dl>
                    </div>
                    <div className={styles.clubFactCard}>
                      <span className={styles.eyebrow}>Sources</span>
                      <div className={styles.sourceList}>
                        {(club.guide?.sources || []).map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}
                        <Link to={club.guide?.href || '/learn'}>Open the full guide →</Link>
                      </div>
                    </div>
                  </aside>
                </div>
              </div>
            ) : null}

            {tab === 'honours' ? (
              <div className={styles.clubPanel}>
                <div className={styles.statsHead}>
                  <div><span className={styles.eyebrow}>Honours</span><h2>The recorded cabinet</h2></div>
                  <p>Counts and season lists are kept separate so a partial list cannot masquerade as a complete history.</p>
                </div>
                <div className={styles.honoursLedger}>
                  {club.honours.map((honour, index) => (
                    <article key={honour.competition} className={styles.honoursLedgerRow}>
                      <span className={styles.honourIndex}>{String(index + 1).padStart(2, '0')}</span>
                      <div className={styles.honoursLedgerMain}>
                        <span className={styles.eyebrow}>{honour.type}</span>
                        <h3>{honour.competition}</h3>
                        <div className={styles.titleChips}>
                          {honour.seasons.length ? honour.seasons.map((season) => <span key={season.label}>{season.label}</span>) : <span>No season list recorded</span>}
                        </div>
                      </div>
                      <strong className={styles.honoursLedgerCount}>{honour.count}×</strong>
                    </article>
                  ))}
                </div>
                <p className={styles.sourceNote}>{dataNotes.honours} For {club.name}, the recorded count is {club.titleCount} across {club.honours.length} competitions. The season list may be shorter than the count.</p>
              </div>
            ) : null}

            {tab === 'fan-guide' ? (
              <div className={styles.clubPanel}>
                <div className={styles.statsHead}>
                  <div><span className={styles.eyebrow}>Fan Guide</span><h2>The matchday guide</h2></div>
                  <p>Integrated into the club file: culture, rituals and a way in for a first visit.</p>
                </div>
                <div className={styles.guideLayout}>
                  <div className={styles.guideBody}>
                    <div className={styles.fanCallout}>
                      <span className={styles.eyebrow}>First visit?</span>
                      <p>Start with the ground, then the rivalry, then a European night. The guide is written for supporters who want context, not a list of attractions.</p>
                    </div>
                    {fanSections.length ? fanSections.map((section) => (
                      <section key={section.heading} className={styles.guideSection}>
                        <h3>{section.heading}</h3>
                        {section.paragraphs.map((paragraph, index) => <p key={`${section.heading}-${index}`}>{paragraph}</p>)}
                      </section>
                    )) : <p className={styles.emptyState}>The matchday guide is still being expanded for this club.</p>}
                  </div>
                  <aside className={styles.guideAside}>
                    <div className={styles.clubFactCard}>
                      <span className={styles.eyebrow}>The short version</span>
                      <p>{club.guide?.dek}</p>
                      <dl className={styles.factList}>
                        <div><dt>Ground</dt><dd>{club.stadium || 'Not recorded'}</dd></div>
                        <div><dt>City</dt><dd>{club.city}</dd></div>
                        <div><dt>League</dt><dd>{club.league || 'Not recorded'}</dd></div>
                      </dl>
                    </div>
                    <div className={styles.clubFactCard}>
                      <span className={styles.eyebrow}>Sources & next step</span>
                      <div className={styles.sourceList}>
                        {(club.guide?.sources || []).slice(0, 4).map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}
                        <Link to={club.guide?.href || '/learn'}>Open the full guide in Learn →</Link>
                      </div>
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
