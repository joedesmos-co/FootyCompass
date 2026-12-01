import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import { formatSpellRange, getClub } from '../../lib/football.js';
import { messi, messiStats } from '../demoData.js';
import Frame from './Frame.jsx';
import styles from './styles.module.css';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'statistics', label: 'Statistics' },
  { id: 'career', label: 'Career' },
  { id: 'honours', label: 'Honours' },
  { id: 'about', label: 'About' },
];

const COMPETITIONS = [
  { id: 'all', label: 'All competitions' },
  { id: 'league', label: 'League' },
  { id: 'cup', label: 'National cup' },
  { id: 'continental', label: 'Continental' },
  { id: 'other', label: 'Other' },
];

export default function NightPlayer() {
  const [tab, setTab] = useState('overview');
  const [season, setSeason] = useState('all');
  const [competition, setCompetition] = useState('all');
  const rows = messiStats.seasons.filter((row) => season === 'all' || row.id === season);
  const current = messiStats.seasons[0];

  return (
    <Frame active="player">
      <Seo title="Lionel Messi — Night Match player profile concept" description="A photo-led, dark broadcast player profile concept with career statistics, honours and career path." noindex />
      <div className={`${styles.container} ${styles.breadcrumb}`}><Link to="/design-lab/night">Home</Link><span>/</span><Link to="/explore/players">Players</Link><span>/</span><strong>Lionel Messi</strong></div>

      <section className={styles.playerHero}>
        <div className={`${styles.container} ${styles.playerHeroGrid}`}>
          <div className={styles.playerPhoto}>
            <img src="/design-lab/messi-wc2022.jpg" alt="Lionel Messi" />
            <span>Hossein Zohrevand / CC BY 4.0</span>
          </div>
          <div className={styles.playerIntro}>
            <span className={styles.kicker}>Player profile / Argentina</span>
            <h1>Lionel<br /><em>Messi</em></h1>
            <p>Career record and sourced career path for the Argentine forward. Numbers are shown only where the source supports them.</p>
            <div className={styles.playerMeta}>
              <div><span>Born</span><strong>24.06.1987</strong></div>
              <div><span>Age</span><strong>39</strong></div>
              <div><span>Position</span><strong>Forward</strong></div>
              <div><span>Foot</span><strong>Left</strong></div>
              <div><span>Club</span><strong>Inter Miami</strong></div>
              <div><span>Shirt</span><strong>10</strong></div>
            </div>
            <div className={styles.playerStatsStrip}>
              <div><strong>{messiStats.totals.career.apps.toLocaleString('en-GB')}</strong><span>apps</span></div>
              <div><strong>{messiStats.totals.career.goals.toLocaleString('en-GB')}</strong><span>goals</span></div>
              <div><strong>{messiStats.totals.international.apps}</strong><span>caps</span></div>
              <div><strong>8</strong><span>Ballon d’Or</span></div>
            </div>
          </div>
        </div>
        <div className={`${styles.container} ${styles.tabRow}`} role="tablist" aria-label="Player sections">
          {TABS.map((item) => <button key={item.id} type="button" role="tab" aria-selected={tab === item.id} className={tab === item.id ? styles.tabActive : ''} onClick={() => setTab(item.id)}>{item.label}</button>)}
        </div>
      </section>

      <section className={styles.playerBody}>
        <div className={`${styles.container} ${styles.playerBodyGrid}`}>
          <div>
            {tab === 'overview' ? (
              <div className={styles.panel}>
                <div className={styles.panelHead}><div><span className={styles.kicker}>Overview</span><h2>The 2026 record</h2></div><span>Club season · source snapshot</span></div>
                <div className={styles.statGrid}>
                  <div><strong>{current.total.apps}</strong><span>appearances</span></div>
                  <div><strong>{current.total.goals}</strong><span>goals</span></div>
                  <div><strong>{current.league.goals}</strong><span>league goals</span></div>
                  <div><strong>{current.continental.goals + current.other.goals}</strong><span>non-league goals</span></div>
                </div>
                <div className={styles.twoCols}>
                  <div><h3>Career clubs</h3><table className={styles.table}><thead><tr><th>Club</th><th>Apps</th><th>Goals</th></tr></thead><tbody>{messiStats.clubTotals.map((club) => <tr key={club.club}><td>{club.club}</td><td>{club.apps}</td><td>{club.goals}</td></tr>)}</tbody></table><p className={styles.note}>Development record is shown separately. Career total: {messiStats.totals.career.apps} apps / {messiStats.totals.career.goals} goals.</p></div>
                  <div><h3>2026 by competition</h3><table className={styles.table}><thead><tr><th>Competition</th><th>Apps</th><th>Goals</th></tr></thead><tbody><tr><td>MLS</td><td>{current.league.apps}</td><td>{current.league.goals}</td></tr><tr><td>Continental</td><td>{current.continental.apps}</td><td>{current.continental.goals}</td></tr><tr><td>Other</td><td>{current.other.apps}</td><td>{current.other.goals}</td></tr><tr><td>Total</td><td>{current.total.apps}</td><td>{current.total.goals}</td></tr></tbody></table></div>
                </div>
                <div className={styles.callout}><span>Data status</span><p>Identity and career spells are sourced from FootyCompass data. Season figures are from Wikipedia, CC BY-SA 4.0, retrieved 30 Nov 2026. No ratings or inferred numbers.</p><Link to={messiStats.source.url} target="_blank" rel="noreferrer">Open source table ↗</Link></div>
              </div>
            ) : null}

            {tab === 'statistics' ? (
              <div className={styles.panel}>
                <div className={styles.panelHead}><div><span className={styles.kicker}>Statistics</span><h2>Season matrix</h2></div><span>Apps / goals</span></div>
                <div className={styles.filters}><label>Season<select value={season} onChange={(event) => setSeason(event.target.value)}><option value="all">All seasons</option>{messiStats.seasons.map((row) => <option key={row.id} value={row.id}>{row.season}</option>)}</select></label><label>Competition<select value={competition} onChange={(event) => setCompetition(event.target.value)}>{COMPETITIONS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label><span>{rows.length} seasons in view</span></div>
                <div className={styles.tableScroll}><table className={styles.table}><thead>{competition === 'all' ? <tr><th>Season</th><th>Club</th><th>League</th><th>Apps</th><th>Goals</th><th>Total apps</th><th>Total goals</th></tr> : <tr><th>Season</th><th>Club</th><th>Competition</th><th>Apps</th><th>Goals</th></tr>}</thead><tbody>{rows.map((row) => { const metric = competition === 'all' ? row.total : row[competition]; return competition === 'all' ? <tr key={row.id}><td>{row.season}</td><td>{row.club}</td><td>{row.competition}</td><td>{row.league.apps}</td><td>{row.league.goals}</td><td>{row.total.apps}</td><td>{row.total.goals}</td></tr> : <tr key={row.id}><td>{row.season}</td><td>{row.club}</td><td>{COMPETITIONS.find((item) => item.id === competition)?.label}</td><td>{metric.apps}</td><td>{metric.goals}</td></tr>; })}</tbody></table></div>
                <p className={styles.note}>Only appearances and goals are available in this source. Assists, minutes and shot data are not included. Missing fields are not estimated.</p>
              </div>
            ) : null}

            {tab === 'career' ? (
              <div className={styles.panel}>
                <div className={styles.panelHead}><div><span className={styles.kicker}>Career</span><h2>The path</h2></div><span>{messi.spells.length} documented spells</span></div>
                <div className={styles.careerTimeline}>{messi.spells.map((spell) => { const club = getClub(spell.clubId); return <div key={`${spell.clubId}-${spell.start}`}><span>{formatSpellRange(spell)}</span><strong>{spell.clubName}</strong><small>{club ? `${club.playerCount || 1} players in coverage` : 'club outside profile set'}</small></div>; })}</div>
                <p className={styles.note}>Development record: {messi.development?.map((item) => item.clubName).join(', ')}. Spells are not current registration claims.</p>
              </div>
            ) : null}

            {tab === 'honours' ? (
              <div className={styles.panel}>
                <div className={styles.panelHead}><div><span className={styles.kicker}>Honours</span><h2>The record</h2></div><span>Verified summary</span></div>
                <div className={styles.honours}>{messiStats.honours.map((honour) => <div key={honour.label}><strong>{honour.label}</strong><span>{honour.years}</span><b>{honour.count}</b></div>)}</div>
                <p className={styles.note}>A verified summary, not a complete season-by-season trophy ledger.</p>
              </div>
            ) : null}

            {tab === 'about' ? (
              <div className={styles.panel}>
                <div className={styles.panelHead}><div><span className={styles.kicker}>About</span><h2>The record and its edges</h2></div><span>Source note</span></div>
                <div className={styles.twoCols}><p>Lionel Andrés Messi is an Argentine forward born in Rosario. He came through Barcelona’s academy and played for Barcelona, Paris Saint-Germain and Inter Miami, with a senior international career for Argentina.</p><div><p><strong>Identity</strong><br /><a href={messi.source.wikidata} target="_blank" rel="noreferrer">Wikidata Q615</a></p><p><strong>Statistics</strong><br />Wikipedia career table, CC BY-SA 4.0, retrieved 30 Nov 2026.</p><p><strong>Photo</strong><br />Hossein Zohrevand, CC BY 4.0, Wikimedia Commons.</p></div></div>
              </div>
            ) : null}
          </div>
          <aside className={styles.side}>
            <div className={styles.sidePanel}><span className={styles.kicker}>Fact file</span><dl><div><dt>Nationality</dt><dd>Argentina</dd></div><div><dt>Birthplace</dt><dd>Rosario</dd></div><div><dt>Height</dt><dd>1.70 m</dd></div><div><dt>Preferred foot</dt><dd>Left</dd></div><div><dt>Last club</dt><dd>Inter Miami</dd></div></dl></div>
            <div className={styles.sidePanel}><span className={styles.kicker}>Go deeper</span><Link to="/design-lab/night/club">Barcelona club reference →</Link><Link to="/design-lab/night">Homepage reference →</Link><Link to="/connections?player=lionel-messi">Connection record →</Link></div>
            <p className={styles.sourceNote}>No subjective ratings. No invented statistics.</p>
          </aside>
        </div>
      </section>
    </Frame>
  );
}
