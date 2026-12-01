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
    <div className={compact ? styles.squadCompact : styles.tableScroll}>
      <table className={`${styles.table} ${styles.squadTable}`}>
        <thead><tr><th>Player</th><th>Position</th><th>Nationality</th><th>Age / born</th>{compact ? null : <th>Last club</th>}</tr></thead>
        <tbody>{rows.map((row) => <tr key={row.id}><td><Link to={row.id === 'lionel-messi' ? '/design-lab/night/player' : `/players/${row.id}`}>{row.name}</Link></td><td>{row.position}</td><td>{row.nationality}</td><td>{row.ageLabel || '—'}</td>{compact ? null : <td>{row.lastClub || '—'}</td>}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function NightClub() {
  const [tab, setTab] = useState('overview');
  const barcelonaRecord = messiStats.clubTotals.find((club) => club.clubId === barcelona.id);
  return (
    <Frame active="club">
      <Seo title="Barcelona — Night Match club profile concept" description="A photo-led, dark club profile concept with squad, statistics, history, honours and a fan guide." noindex />
      <section className={styles.clubHero}>
        <img src="/design-lab/camp-nou-aerial.jpg" alt="Camp Nou aerial" />
        <div className={styles.clubShade} />
        <div className={`${styles.container} ${styles.clubHeroInner}`}>
          <div className={`${styles.breadcrumb} ${styles.breadcrumbHero}`}><Link to="/design-lab/night">Home</Link><span>/</span><Link to="/explore/clubs">Clubs</Link><span>/</span><strong>Barcelona</strong></div>
          <div className={styles.clubIdentity}>
            <ClubMark club={barcelona} size={92} />
            <div><span>La Liga / Spain / Est. 1899</span><h1>Barcelona</h1><p>Camp Nou · 31 players in coverage</p></div>
            <div className={styles.clubHeroNumbers}><div><strong>{barcelonaLeagueHonours?.count || 29}</strong><span>La Liga</span></div><div><strong>{barcelonaEuropeanHonours?.count || 5}</strong><span>European Cups</span></div></div>
          </div>
          <span className={styles.heroCredit}>Camp Nou aerial · Oh-Barcelona.com / CC BY 2.0</span>
        </div>
      </section>

      <div className={styles.clubTabs}>
        <div className={`${styles.container} ${styles.clubTabRow}`} role="tablist" aria-label="Club sections">
          {TABS.map((item) => <button key={item.id} type="button" role="tab" aria-selected={tab === item.id} className={tab === item.id ? styles.tabActive : ''} onClick={() => setTab(item.id)}>{item.label}</button>)}
        </div>
      </div>

      <section className={styles.clubBody}>
        <div className={`${styles.container} ${styles.clubBodyGrid}`}>
          <div>
            {tab === 'overview' ? (
              <div className={styles.panel}>
                <div className={styles.panelHead}><div><span className={styles.kicker}>Overview</span><h2>The club, in data</h2></div><Link to="/design-lab/night/player">Messi record →</Link></div>
                <div className={styles.clubFacts}><div><span>League</span><strong>La Liga</strong></div><div><span>Stadium</span><strong>Camp Nou</strong></div><div><span>Founded</span><strong>1899</strong></div><div><span>Coverage</span><strong>31 players</strong></div></div>
                <div className={styles.twoCols}>
                  <div><h3>Players in coverage</h3><SquadTable rows={barcelonaSquad.slice(0, 8)} compact /><button type="button" className={styles.textButton} onClick={() => setTab('squad')}>Open full squad →</button></div>
                  <div className={styles.recordPanel}><span className={styles.kicker}>Club record</span><div className={styles.recordPlayer}><img src="/design-lab/messi-wc2022.jpg" alt="Lionel Messi" /><div><strong>Lionel Messi</strong><span>2004–2021</span></div></div><div className={styles.recordNumbers}><div><strong>{barcelonaRecord?.apps || 778}</strong><span>apps</span></div><div><strong>{barcelonaRecord?.goals || 672}</strong><span>goals</span></div></div><Link to="/design-lab/night/player">Player profile →</Link></div>
                </div>
                <div className={styles.clubGuideStrip}><span className={styles.kicker}>Fan guide</span><h3>{barcelonaGuide?.title}</h3><p>{barcelonaGuide?.dek}</p><button type="button" className={styles.textButton} onClick={() => setTab('fan-guide')}>Read the guide →</button></div>
              </div>
            ) : null}

            {tab === 'squad' ? (
              <div className={styles.panel}><div className={styles.panelHead}><div><span className={styles.kicker}>Squad</span><h2>Documented spells</h2></div><span>Not a live squad list</span></div><p className={styles.note}>A coverage snapshot across eras. Active players show age; retired or unknown-status players show birth year.</p><SquadTable rows={barcelonaSquad} /></div>
            ) : null}

            {tab === 'statistics' ? (
              <div className={styles.panel}><div className={styles.panelHead}><div><span className={styles.kicker}>Statistics</span><h2>Titles and coverage</h2></div><span>Wikidata season winners</span></div><div className={styles.statGrid}><div><strong>{barcelonaLeagueHonours?.count || 29}</strong><span>La Liga</span></div><div><strong>{barcelonaEuropeanHonours?.count || 5}</strong><span>European Cups</span></div><div><strong>{barcelonaSquad.length}</strong><span>players</span></div><div><strong>1899</strong><span>founded</span></div></div><div className={styles.twoCols}><div><h3>Recorded La Liga seasons</h3><div className={styles.seasonTags}>{(barcelonaLeagueHonours?.seasons || []).slice(-12).reverse().map((season) => <span key={season.label}>{season.label}</span>)}</div><p className={styles.note}>A verified appearance-leader table requires a licensed season statistics feed. Only Messi’s sourced club record is shown.</p></div><div><h3>Coverage by role</h3><div className={styles.roleRows}>{ROLE_ORDER.map((role) => <div key={role}><span>{role}</span><div><i style={{ width: `${((barcelonaRoleCounts[role] || 0) / barcelonaSquad.length) * 100}%` }} /></div><strong>{barcelonaRoleCounts[role] || 0}</strong></div>)}</div></div></div></div>
            ) : null}

            {tab === 'history' ? (
              <div className={styles.panel}><div className={styles.panelHead}><div><span className={styles.kicker}>History</span><h2>The idea</h2></div><span>Original guide</span></div><div className={styles.proseGrid}>{barcelonaGuide?.sections.slice(0, 5).map((section) => <div key={section.heading}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 36)}>{paragraph}</p>)}</div>)}</div></div>
            ) : null}

            {tab === 'honours' ? (
              <div className={styles.panel}><div className={styles.panelHead}><div><span className={styles.kicker}>Honours</span><h2>The cabinet</h2></div><span>Recorded titles</span></div><div className={styles.honoursList}>{(barcelona.honours || []).map((honour) => <div key={honour.competition}><strong>{honour.competition}</strong><span>{honour.count}</span><p>{honour.seasons.slice(-6).map((season) => season.label).join(' · ')}</p></div>)}</div><p className={styles.note}>Season winners recorded in Wikidata. Counts may lag the official record; non-league tournaments are excluded.</p></div>
            ) : null}

            {tab === 'fan-guide' ? (
              <div className={styles.panel}><div className={styles.panelHead}><div><span className={styles.kicker}>Fan guide</span><h2>{barcelonaGuide?.title}</h2></div><span>Original editorial</span></div><p className={styles.standfirst}>{barcelonaGuide?.dek}</p><div className={styles.proseGrid}>{barcelonaGuide?.sections.map((section) => <div key={section.heading}><h3>{section.heading}</h3>{section.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 36)}>{paragraph}</p>)}</div>)}</div></div>
            ) : null}
          </div>
          <aside className={styles.side}>
            <div className={styles.sidePanel}><span className={styles.kicker}>Club facts</span><dl><div><dt>Country</dt><dd>Spain</dd></div><div><dt>League</dt><dd>La Liga</dd></div><div><dt>Stadium</dt><dd>Camp Nou</dd></div><div><dt>Founded</dt><dd>1899</dd></div><div><dt>Players</dt><dd>31</dd></div></dl></div>
            <div className={styles.sidePanel}><span className={styles.kicker}>Explore</span><Link to="/design-lab/night/player">Messi profile →</Link><Link to="/play/club-mastery?club=barcelona">Test this club →</Link><Link to="/tools/xi-builder?club=barcelona">Build a Barcelona XI →</Link></div>
            <p className={styles.sourceNote}>Club marks are original FootyCompass graphics. No official crests.</p>
          </aside>
        </div>
      </section>
    </Frame>
  );
}
