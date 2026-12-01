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

function SquadTable({ rows, compact = false }) {
  return (
    <div className={compact ? styles.squadCompact : styles.scrollTable}>
      <table className={`${styles.table} ${styles.squadTable}`}>
        <thead><tr><th>Player</th><th>Position</th><th>Nationality</th><th>Age / born</th>{compact ? null : <th>Last recorded club</th>}</tr></thead>
        <tbody>{rows.map((row) => <tr key={row.id}><td><Link to={row.id === 'lionel-messi' ? '/design-lab/heritage/player' : `/players/${row.id}`}>{row.name}</Link></td><td>{row.position}</td><td>{row.nationality}</td><td>{row.ageLabel || '—'}</td>{compact ? null : <td>{row.lastClub || '—'}</td>}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function HeritageClub() {
  const [tab, setTab] = useState('overview');
  const barcelonaRecord = messiStats.clubTotals.find((club) => club.clubId === barcelona.id);

  return (
    <Frame active="club">
      <Seo title="Barcelona — Heritage club profile concept" description="An editorial club profile concept with squad, statistics, history, honours and the fan guide integrated into the page." noindex />
      <div className={`${styles.container} ${styles.breadcrumb}`}><Link to="/design-lab/heritage">Home</Link><span>/</span><Link to="/explore/clubs">Clubs</Link><span>/</span><strong>Barcelona</strong></div>

      <section className={styles.clubHeroB}>
        <div className={`${styles.container}`}>
          <figure><img src="/design-lab/camp-nou-aerial.jpg" alt="Aerial view of Camp Nou" /><figcaption>Camp Nou, Barcelona. Oh-Barcelona.com · CC BY 2.0.</figcaption></figure>
          <div className={styles.clubTitleRow}>
            <ClubMark club={barcelona} size={76} />
            <div><span className={styles.kicker}>La Liga · Spain · Est. 1899</span><h1>Barcelona</h1><p>Camp Nou · 31 players in coverage · 29 La Liga titles recorded</p></div>
            <Link to="/design-lab/heritage/player" className={styles.outlineLink}>Featured record: Messi →</Link>
          </div>
        </div>
      </section>

      <div className={styles.tabsB}>
        <div className={`${styles.container} ${styles.tabsBRow}`} role="tablist" aria-label="Club sections">
          {TABS.map((item) => <button key={item.id} type="button" role="tab" aria-selected={tab === item.id} className={tab === item.id ? styles.tabActive : ''} onClick={() => setTab(item.id)}>{item.label}</button>)}
        </div>
      </div>

      <section className={styles.clubBodyB}>
        <div className={`${styles.container} ${styles.clubContentGrid}`}>
          <div className={styles.clubMainB}>
            {tab === 'overview' ? (
              <div>
                <div className={styles.proseHead}><span className={styles.kicker}>Overview</span><h2>A club defined by an idea.</h2></div>
                <p className={styles.dropCap}>{barcelonaGuide?.sections[0].paragraphs[0]}</p>
                <p>{barcelonaGuide?.sections[0].paragraphs[1]}</p>
                <div className={styles.clubFactsB}>
                  <div><span>League</span><strong>La Liga</strong></div>
                  <div><span>Stadium</span><strong>Camp Nou</strong></div>
                  <div><span>Founded</span><strong>1899</strong></div>
                  <div><span>Players in coverage</span><strong>31</strong></div>
                </div>
                <div className={styles.clubOverviewSplit}>
                  <div><h3>Players in coverage</h3><SquadTable rows={barcelonaSquad.slice(0, 7)} compact /><button type="button" className={styles.inlineButton} onClick={() => setTab('squad')}>Full squad →</button></div>
                  <aside className={styles.clubRecordB}><span className={styles.kicker}>Club record</span><div className={styles.recordB}><img src="/design-lab/messi-wc2022.jpg" alt="Lionel Messi" /><div><strong>Lionel Messi</strong><span>2004–2021 · first team</span></div></div><div className={styles.recordNumbersB}><strong>{barcelonaRecord?.apps || 778}</strong><span>appearances</span><strong>{barcelonaRecord?.goals || 672}</strong><span>goals</span></div><Link to="/design-lab/heritage/player">Read the player profile →</Link></aside>
                </div>
                <div className={styles.guideNote}><span className={styles.kicker}>Fan guide</span><h3>{barcelonaGuide?.title}</h3><p>{barcelonaGuide?.dek}</p><button type="button" className={styles.inlineButton} onClick={() => setTab('fan-guide')}>Read the full guide →</button></div>
              </div>
            ) : null}

            {tab === 'squad' ? (
              <div><div className={styles.proseHead}><span className={styles.kicker}>Squad</span><h2>Documented spells in coverage.</h2></div><p className={styles.standfirst}>A coverage snapshot across eras, not a current squad list. Active players show age; retired or unknown-status players show birth year.</p><SquadTable rows={barcelonaSquad} /></div>
            ) : null}

            {tab === 'statistics' ? (
              <div><div className={styles.proseHead}><span className={styles.kicker}>Statistics</span><h2>Titles and coverage.</h2></div><div className={styles.statRowB}><div><strong>{barcelonaLeagueHonours?.count || 29}</strong><span>La Liga</span></div><div><strong>{barcelonaEuropeanHonours?.count || 5}</strong><span>European Cups</span></div><div><strong>{barcelonaSquad.length}</strong><span>players</span></div><div><strong>1899</strong><span>founded</span></div></div><div className={styles.twoTables}><div><h3>Recorded La Liga seasons</h3><div className={styles.seasonTagsB}>{(barcelonaLeagueHonours?.seasons || []).slice(-12).reverse().map((season) => <span key={season.label}>{season.label}</span>)}</div></div><div><h3>Coverage by role</h3><div className={styles.roleRowsB}>{ROLE_ORDER.map((role) => <div key={role}><span>{role}</span><div><i style={{ width: `${((barcelonaRoleCounts[role] || 0) / barcelonaSquad.length) * 100}%` }} /></div><strong>{barcelonaRoleCounts[role] || 0}</strong></div>)}</div></div></div><p className={styles.dataNote}>A verified appearance-leader table requires a licensed season statistics feed. Only Messi’s sourced club record is displayed; no other totals are inferred.</p></div>
            ) : null}

            {tab === 'history' ? (
              <div><div className={styles.proseHead}><span className={styles.kicker}>History</span><h2>The institution and its idea.</h2></div><div className={styles.historyB}>{barcelonaGuide?.sections.slice(0, 5).map((section) => <div key={section.heading}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 36)}>{paragraph}</p>)}</div>)}</div></div>
            ) : null}

            {tab === 'honours' ? (
              <div><div className={styles.proseHead}><span className={styles.kicker}>Honours</span><h2>The trophy record.</h2></div><div className={styles.honoursB}>{(barcelona.honours || []).map((honour) => <div key={honour.competition}><strong>{honour.competition}</strong><span>{honour.count}</span><p>{honour.seasons.slice(-6).map((season) => season.label).join(' · ')}</p></div>)}</div><p className={styles.dataNote}>Season winners recorded in Wikidata. Counts may lag the official record; non-league competitions are excluded.</p></div>
            ) : null}

            {tab === 'fan-guide' ? (
              <div><div className={styles.proseHead}><span className={styles.kicker}>Fan guide</span><h2>{barcelonaGuide?.title}</h2><p className={styles.standfirst}>{barcelonaGuide?.dek}</p></div><div className={styles.guideB}>{barcelonaGuide?.sections.map((section) => <div key={section.heading}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 36)}>{paragraph}</p>)}</div>)}</div><p className={styles.dataNote}>Original FootyCompass editorial. Sources are listed on the article page.</p></div>
            ) : null}
          </div>
          <aside className={styles.clubSideB}>
            <div><span className={styles.kicker}>Club facts</span><dl><div><dt>Country</dt><dd>Spain</dd></div><div><dt>League</dt><dd>La Liga</dd></div><div><dt>Stadium</dt><dd>Camp Nou</dd></div><div><dt>Founded</dt><dd>1899</dd></div><div><dt>Players in coverage</dt><dd>31</dd></div><div><dt>Recorded honours</dt><dd>{barcelona.honours?.length || 2} competitions</dd></div></dl></div>
            <div><span className={styles.kicker}>Explore</span><Link to="/design-lab/heritage/player">Player reference: Messi →</Link><Link to="/play/club-mastery?club=barcelona">Test this club →</Link><Link to="/tools/xi-builder?club=barcelona">Build a Barcelona XI →</Link></div>
            <p className={styles.sideNote}>Design reference only. Club marks are original FootyCompass graphics, not official crests.</p>
          </aside>
        </div>
      </section>
    </Frame>
  );
}
