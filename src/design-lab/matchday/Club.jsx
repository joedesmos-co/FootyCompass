import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import ClubMark from '../../components/ui/ClubMark.jsx';
import { barcelona, barcelonaEuropeanHonours, barcelonaGuide, barcelonaLeagueHonours, barcelonaRoleCounts, barcelonaSquad, messiStats } from '../demoData.js';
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

const ROLE_ORDER = ['GK', 'DF', 'MF', 'FW'];

function TabBar({ active, onChange }) {
  return (
    <div className={styles.clubTabBar} role="tablist" aria-label="Club sections">
      {TABS.map((tab) => <button key={tab.id} type="button" role="tab" aria-selected={active === tab.id} className={active === tab.id ? styles.clubTabActive : ''} onClick={() => onChange(tab.id)}>{tab.label}</button>)}
    </div>
  );
}

function SquadTable({ rows, compact = false }) {
  return (
    <div className={compact ? styles.squadCompact : styles.tableScroll}>
      <table className={`${styles.table} ${styles.squadTable}`}>
        <thead><tr><th>Player</th><th>Position</th><th>Nationality</th><th>Age / born</th>{compact ? null : <th>Last recorded club</th>}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td><Link to={row.id === 'lionel-messi' ? '/design-lab/matchday/player' : `/players/${row.id}`} className={styles.playerCell}><span className={styles.playerDot} data-role={row.role} />{row.name}</Link></td>
              <td>{row.position}</td>
              <td>{row.nationality}</td>
              <td>{row.ageLabel || '—'}</td>
              {compact ? null : <td>{row.lastClub}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function MatchdayClub() {
  const [tab, setTab] = useState('overview');
  const barcelonaRecord = messiStats.clubTotals.find((club) => club.clubId === barcelona.id);
  const featuredSquad = barcelonaSquad.slice(0, 8);

  return (
    <Frame active="club">
      <Seo
        title="Barcelona — Matchday club profile concept"
        description="A compact club profile concept with squad, statistics, history, honours and a fan guide integrated into the club page."
        noindex
      />
      <section className={styles.clubHero}>
        <img src="/design-lab/camp-nou-aerial.jpg" alt="Aerial view of Camp Nou" />
        <div className={styles.clubHeroShade} />
        <div className={`${styles.container} ${styles.clubHeroContent}`}>
          <div className={styles.breadcrumb}><Link to="/design-lab/matchday">Home</Link><span>/</span><Link to="/explore/clubs">Clubs</Link><span>/</span><strong>Barcelona</strong></div>
          <div className={styles.clubIdentity}>
            <ClubMark club={barcelona} size={96} />
            <div>
              <span className={styles.clubLeague}>La Liga · Spain</span>
              <h1>Barcelona</h1>
              <p>Camp Nou · Est. 1899 · 31 players in FootyCompass coverage</p>
            </div>
            <div className={styles.clubHeroStats}>
              <div><strong>{barcelonaLeagueHonours?.count || 29}</strong><span>La Liga titles</span></div>
              <div><strong>{barcelonaEuropeanHonours?.count || 5}</strong><span>European Cups</span></div>
            </div>
          </div>
          <span className={styles.photoCredit}>Camp Nou aerial · Oh-Barcelona.com / CC BY 2.0</span>
        </div>
      </section>

      <div className={styles.clubTabWrap}>
        <div className={`${styles.container} ${styles.clubTabContainer}`}>
          <TabBar active={tab} onChange={setTab} />
          <div className={styles.clubTabMeta}>{tab === 'squad' ? `${barcelonaSquad.length} players in coverage` : 'Coverage snapshot · 29 November 2026'}</div>
        </div>
      </div>

      <section className={styles.clubBody}>
        <div className={`${styles.container} ${styles.clubGrid}`}>
          <div className={styles.clubMain}>
            {tab === 'overview' ? (
              <div className={styles.tabPanel}>
                <div className={styles.panelHead}><div><span className={styles.kicker}>Overview</span><h2>The club at a glance</h2></div><Link to="/design-lab/matchday/player" className={styles.textLink}>Featured player →</Link></div>
                <div className={styles.clubFactGrid}>
                  <div><span>League</span><strong>La Liga</strong></div>
                  <div><span>Stadium</span><strong>Camp Nou</strong></div>
                  <div><span>City</span><strong>Barcelona</strong></div>
                  <div><span>Founded</span><strong>1899</strong></div>
                </div>
                <div className={styles.overviewColumns}>
                  <div>
                    <h3>Players in coverage</h3>
                    <SquadTable rows={featuredSquad} compact />
                    <button type="button" className={styles.inlineButton} onClick={() => setTab('squad')}>View full squad →</button>
                  </div>
                  <div className={styles.clubRecordPanel}>
                    <span className={styles.kicker}>Club record</span>
                    <div className={styles.recordPlayer}><img src="/design-lab/messi-wc2022.jpg" alt="Lionel Messi" /><div><strong>Lionel Messi</strong><span>Barcelona, 2004–2021</span></div></div>
                    <div className={styles.recordNumbers}><div><strong>{barcelonaRecord?.apps || 778}</strong><span>appearances</span></div><div><strong>{barcelonaRecord?.goals || 672}</strong><span>goals</span></div></div>
                    <p>All competitions, first team. Source: Wikipedia career statistics, CC BY-SA 4.0.</p>
                    <Link to="/design-lab/matchday/player" className={styles.darkButton}>Open player profile</Link>
                  </div>
                </div>
                <div className={styles.guideStrip}>
                  <div><span className={styles.kicker}>Fan guide</span><h3>{barcelonaGuide?.title}</h3><p>{barcelonaGuide?.dek}</p></div>
                  <button type="button" onClick={() => setTab('fan-guide')} className={styles.outlineButton}>Read the guide →</button>
                </div>
              </div>
            ) : null}

            {tab === 'squad' ? (
              <div className={styles.tabPanel}>
                <div className={styles.panelHead}><div><span className={styles.kicker}>Squad</span><h2>Players with a documented spell</h2></div><span className={styles.panelSource}>All eras · not a live squad list</span></div>
                <SquadTable rows={barcelonaSquad} />
                <p className={styles.dataNote}>This is a sourced coverage snapshot, not a full registration list. Active players show age; retired or unknown-status players show birth year.</p>
              </div>
            ) : null}

            {tab === 'statistics' ? (
              <div className={styles.tabPanel}>
                <div className={styles.panelHead}><div><span className={styles.kicker}>Statistics</span><h2>Club record</h2></div><span className={styles.panelSource}>Titles recorded in Wikidata</span></div>
                <div className={styles.statCards}>
                  <div><strong>{barcelonaLeagueHonours?.count || 29}</strong><span>La Liga titles</span></div>
                  <div><strong>{barcelonaEuropeanHonours?.count || 5}</strong><span>European Cups</span></div>
                  <div><strong>{barcelonaSquad.length}</strong><span>players in coverage</span></div>
                  <div><strong>1899</strong><span>founded</span></div>
                </div>
                <div className={styles.overviewColumns}>
                  <div>
                    <h3>Recorded La Liga titles</h3>
                    <div className={styles.seasonList}>
                      {(barcelonaLeagueHonours?.seasons || []).slice(-10).reverse().map((season) => <span key={season.label}>{season.label}</span>)}
                    </div>
                    <p className={styles.dataNote}>Latest ten recorded seasons shown. The source may lag the official record.</p>
                  </div>
                  <div>
                    <h3>Coverage by role</h3>
                    <div className={styles.roleBars}>
                      {ROLE_ORDER.map((role) => {
                        const count = barcelonaRoleCounts[role] || 0;
                        return <div key={role}><span>{role}</span><div><i style={{ width: `${(count / barcelonaSquad.length) * 100}%` }} /></div><strong>{count}</strong></div>;
                      })}
                    </div>
                    <h3 className={styles.subHeading}>Appearance leaders</h3>
                    <p className={styles.dataNote}>A verified appearance-leader table needs a licensed season statistics feed. The only club record shown here is Messi’s sourced first-team total; no other totals are inferred.</p>
                  </div>
                </div>
              </div>
            ) : null}

            {tab === 'history' ? (
              <div className={styles.tabPanel}>
                <div className={styles.panelHead}><div><span className={styles.kicker}>History</span><h2>Identity and idea</h2></div><span className={styles.panelSource}>Original FootyCompass guide</span></div>
                <div className={styles.historyText}>
                  {barcelonaGuide?.sections.slice(0, 4).map((section) => (
                    <div key={section.heading}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}</div>
                  ))}
                </div>
                <div className={styles.keyDates}>
                  <span className={styles.kicker}>Key dates</span>
                  <div><strong>1899</strong><span>Club founded</span></div>
                  <div><strong>1957</strong><span>Camp Nou opened</span></div>
                  <div><strong>1992</strong><span>First European Cup</span></div>
                  <div><strong>2009</strong><span>Treble under Guardiola</span></div>
                  <div><strong>2023</strong><span>La Liga title in the post-Messi rebuild</span></div>
                </div>
              </div>
            ) : null}

            {tab === 'honours' ? (
              <div className={styles.tabPanel}>
                <div className={styles.panelHead}><div><span className={styles.kicker}>Honours</span><h2>Trophy record</h2></div><span className={styles.panelSource}>Recorded in Wikidata</span></div>
                <div className={styles.honoursGrid}>
                  {(barcelona.honours || []).map((honour) => (
                    <div key={honour.competition}><span>{honour.competition}</span><strong>{honour.count}</strong><p>{honour.seasons.slice(-5).map((season) => season.label).join(' · ')}</p></div>
                  ))}
                </div>
                <p className={styles.dataNote}>Counts are distinct season winners recorded in the source. Non-league tournaments and cross-country records are excluded. The list may be incomplete.</p>
              </div>
            ) : null}

            {tab === 'fan-guide' ? (
              <div className={styles.tabPanel}>
                <div className={styles.guideHero}>
                  <span className={styles.kicker}>Fan guide</span>
                  <h2>{barcelonaGuide?.title}</h2>
                  <p>{barcelonaGuide?.dek}</p>
                </div>
                <div className={styles.guideBody}>
                  {barcelonaGuide?.sections.map((section) => (
                    <div key={section.heading}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}</div>
                  ))}
                </div>
                <p className={styles.dataNote}>Fan guide copy is original FootyCompass editorial. Sources are listed on the article page; this integration is a design reference.</p>
              </div>
            ) : null}
          </div>

          <aside className={styles.clubSide}>
            <div className={styles.sidePanel}>
              <span className={styles.kicker}>Club facts</span>
              <dl>
                <div><dt>Country</dt><dd>Spain</dd></div>
                <div><dt>League</dt><dd>La Liga</dd></div>
                <div><dt>Stadium</dt><dd>Camp Nou</dd></div>
                <div><dt>Founded</dt><dd>1899</dd></div>
                <div><dt>Players in coverage</dt><dd>{barcelonaSquad.length}</dd></div>
                <div><dt>Recorded honours</dt><dd>{barcelona.honours?.length || 2} competitions</dd></div>
              </dl>
            </div>
            <div className={styles.sidePanel}>
              <span className={styles.kicker}>Explore</span>
              <Link to="/design-lab/matchday/player">Player reference: Messi →</Link>
              <Link to="/play/club-mastery?club=barcelona">Test this club →</Link>
              <Link to="/tools/xi-builder?club=barcelona">Build a Barcelona XI →</Link>
            </div>
            <div className={styles.sourcePanel}>
              <span>Data status</span>
              <p>Club identity, honours and coverage are sourced. Squad table is a coverage snapshot, not a live registration list.</p>
            </div>
          </aside>
        </div>
      </section>
    </Frame>
  );
}
