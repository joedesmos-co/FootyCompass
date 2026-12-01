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

export default function HeritagePlayer() {
  const [tab, setTab] = useState('overview');
  const [season, setSeason] = useState('all');
  const [competition, setCompetition] = useState('all');
  const rows = messiStats.seasons.filter((row) => season === 'all' || row.id === season);
  const current = messiStats.seasons[0];

  return (
    <Frame active="player">
      <Seo title="Lionel Messi — Heritage player profile concept" description="An editorial player profile concept with serif typography, career totals, honours, career path and verified biography." noindex />
      <div className={`${styles.container} ${styles.breadcrumb}`}><Link to="/design-lab/heritage">Home</Link><span>/</span><Link to="/explore/players">Players</Link><span>/</span><strong>Lionel Messi</strong></div>

      <section className={styles.profileHero}>
        <div className={`${styles.container} ${styles.profileHeroGrid}`}>
          <figure className={styles.profileFigure}>
            <img src="/design-lab/messi-wc2022.jpg" alt="Lionel Messi in Argentina kit" />
            <figcaption>Messi with Argentina, 2022. Hossein Zohrevand · CC BY 4.0.</figcaption>
          </figure>
          <div className={styles.profileIntro}>
            <span className={styles.kicker}>Player profile · Argentina</span>
            <h1>Lionel<br /><em>Messi</em></h1>
            <p className={styles.profileDek}>The record of a forward whose career spans Barcelona, Paris and Miami — with the numbers kept separate from the mythology.</p>
            <div className={styles.profileFacts}>
              <div><span>Born</span><strong>24 June 1987 · Rosario</strong></div>
              <div><span>Position</span><strong>Forward</strong></div>
              <div><span>Preferred foot</span><strong>Left</strong></div>
              <div><span>Last recorded club</span><strong>Inter Miami</strong></div>
            </div>
          </div>
        </div>
        <div className={`${styles.container} ${styles.profileNumbers}`}>
          <div><strong>{messiStats.totals.career.apps.toLocaleString('en-GB')}</strong><span>Appearances</span></div>
          <div><strong>{messiStats.totals.career.goals.toLocaleString('en-GB')}</strong><span>Goals</span></div>
          <div><strong>{messiStats.totals.international.apps}</strong><span>Argentina caps</span></div>
          <div><strong>8</strong><span>Ballon d’Or</span></div>
        </div>
      </section>

      <div className={styles.profileTabs}>
        <div className={`${styles.container} ${styles.tabRow}`} role="tablist" aria-label="Player sections">
          {TABS.map((item) => <button key={item.id} type="button" role="tab" aria-selected={tab === item.id} className={tab === item.id ? styles.tabActive : ''} onClick={() => setTab(item.id)}>{item.label}</button>)}
        </div>
      </div>

      <section className={styles.profileBody}>
        <div className={`${styles.container} ${styles.profileContentGrid}`}>
          <div className={styles.profileMain}>
            {tab === 'overview' ? (
              <div>
                <div className={styles.proseHead}><span className={styles.kicker}>Overview</span><h2>The forward, in context.</h2></div>
                <div className={styles.overviewGrid}>
                  <div>
                    <p className={styles.dropCap}>Lionel Messi is an Argentine forward whose senior career is recorded across Barcelona, Paris Saint-Germain and Inter Miami, with a long international career for Argentina. This profile separates sourced identity and career data from the career statistics table.</p>
                    <p>Messi’s 2026 club season is recorded as 38 appearances and 30 goals for Inter Miami across league, continental and other competitions. Career totals stand at 1,011 appearances and 822 goals, including development records; the table below shows the club breakdown without hiding that distinction.</p>
                    <div className={styles.marginQuote}><span>“</span><p>The record is extraordinary. The point of the page is to show exactly what it includes.</p></div>
                  </div>
                  <aside className={styles.seasonBox}>
                    <span className={styles.kicker}>2026 season</span>
                    <div><strong>{current.total.apps}</strong><span>appearances</span></div>
                    <div><strong>{current.total.goals}</strong><span>goals</span></div>
                    <div><strong>{current.league.goals}</strong><span>league goals</span></div>
                    <p>Inter Miami · all competitions. Wikipedia career table, updated 27 Nov 2026.</p>
                  </aside>
                </div>
                <div className={styles.twoTables}>
                  <div>
                    <h3>Club-by-club</h3>
                    <table className={styles.table}><thead><tr><th>Club</th><th>Apps</th><th>Goals</th></tr></thead><tbody>{messiStats.clubTotals.map((club) => <tr key={club.club}><td>{club.club}</td><td>{club.apps}</td><td>{club.goals}</td></tr>)}</tbody></table>
                  </div>
                  <div>
                    <h3>2026 by competition</h3>
                    <table className={styles.table}><thead><tr><th>Competition</th><th>Apps</th><th>Goals</th></tr></thead><tbody><tr><td>Major League Soccer</td><td>{current.league.apps}</td><td>{current.league.goals}</td></tr><tr><td>Continental</td><td>{current.continental.apps}</td><td>{current.continental.goals}</td></tr><tr><td>Other</td><td>{current.other.apps}</td><td>{current.other.goals}</td></tr><tr><td>Total</td><td>{current.total.apps}</td><td>{current.total.goals}</td></tr></tbody></table>
                  </div>
                </div>
                <p className={styles.dataNote}>First-team club totals plus 32 Barcelona B/C appearances = 1,011 career appearances. Development goals are included in the career total. Source: Wikipedia, CC BY-SA 4.0.</p>
              </div>
            ) : null}

            {tab === 'statistics' ? (
              <div>
                <div className={styles.proseHead}><span className={styles.kicker}>Statistics</span><h2>Season and competition record.</h2></div>
                <div className={styles.filterRow}>
                  <label>Season<select value={season} onChange={(event) => setSeason(event.target.value)}><option value="all">All seasons</option>{messiStats.seasons.map((row) => <option key={row.id} value={row.id}>{row.season}</option>)}</select></label>
                  <label>Competition<select value={competition} onChange={(event) => setCompetition(event.target.value)}>{COMPETITIONS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
                  <span>{rows.length} seasons in view</span>
                </div>
                <div className={styles.scrollTable}>
                  <table className={styles.table}>
                    <thead>{competition === 'all' ? <tr><th>Season</th><th>Club</th><th>League</th><th>Apps</th><th>Goals</th><th>Total apps</th><th>Total goals</th></tr> : <tr><th>Season</th><th>Club</th><th>Competition</th><th>Apps</th><th>Goals</th></tr>}</thead>
                    <tbody>{rows.map((row) => {
                      const metric = competition === 'all' ? row.total : row[competition];
                      return competition === 'all' ? <tr key={row.id}><td>{row.season}</td><td>{row.club}</td><td>{row.competition}</td><td>{row.league.apps}</td><td>{row.league.goals}</td><td>{row.total.apps}</td><td>{row.total.goals}</td></tr> : <tr key={row.id}><td>{row.season}</td><td>{row.club}</td><td>{COMPETITIONS.find((item) => item.id === competition)?.label}</td><td>{metric.apps}</td><td>{metric.goals}</td></tr>;
                    })}</tbody>
                  </table>
                </div>
                <div className={styles.sourceBox}><strong>Coverage note</strong><p>The fixture records appearances and goals only. Assists, minutes and per-competition shot data are not available in this source. No values are inferred. <a href={messiStats.source.url} target="_blank" rel="noreferrer">Open source table ↗</a></p></div>
              </div>
            ) : null}

            {tab === 'career' ? (
              <div>
                <div className={styles.proseHead}><span className={styles.kicker}>Career</span><h2>The path through the game.</h2></div>
                <div className={styles.careerList}>
                  {messi.spells.map((spell) => {
                    const club = getClub(spell.clubId);
                    return <div key={`${spell.clubId}-${spell.start}`}><span>{formatSpellRange(spell)}</span><strong>{spell.clubName}</strong><small>{club ? `${club.playerCount || 1} players in coverage` : 'Club outside profile set'}</small></div>;
                  })}
                </div>
                <p className={styles.dataNote}>Development record: {messi.development?.map((item) => item.clubName).join(', ')}. A spell is a documented association, not a current registration claim.</p>
              </div>
            ) : null}

            {tab === 'honours' ? (
              <div>
                <div className={styles.proseHead}><span className={styles.kicker}>Honours</span><h2>Trophies and recognition.</h2></div>
                <div className={styles.honourList}>
                  {messiStats.honours.map((honour) => <div key={honour.label}><strong>{honour.label}</strong><span>{honour.years}</span><b>{honour.count}</b></div>)}
                </div>
                <p className={styles.dataNote}>Verified summary from the source. This is not a full season-by-season trophy ledger.</p>
              </div>
            ) : null}

            {tab === 'about' ? (
              <div>
                <div className={styles.proseHead}><span className={styles.kicker}>About</span><h2>The person behind the record.</h2></div>
                <div className={styles.aboutGrid}>
                  <p>Lionel Andrés Messi was born in Rosario, Argentina, and came through Barcelona’s academy before becoming the defining forward of his generation. He later played for Paris Saint-Germain and Inter Miami. His international career includes the 2022 World Cup and Copa América titles.</p>
                  <div><span>Identity</span><p>Wikidata · <a href={messi.source.wikidata} target="_blank" rel="noreferrer">Q615</a></p><span>Statistics</span><p>Wikipedia career table · CC BY-SA 4.0 · retrieved 30 Nov 2026</p><span>Photo</span><p>Hossein Zohrevand · CC BY 4.0 · Wikimedia Commons</p></div>
                </div>
              </div>
            ) : null}
          </div>
          <aside className={styles.profileSideB}>
            <div><span className={styles.kicker}>Fact file</span><dl><div><dt>Nationality</dt><dd>Argentina</dd></div><div><dt>Age</dt><dd>39</dd></div><div><dt>Height</dt><dd>1.70 m</dd></div><div><dt>Shirt</dt><dd>10</dd></div><div><dt>Last club</dt><dd>Inter Miami</dd></div></dl></div>
            <div><span className={styles.kicker}>Read next</span><Link to="/design-lab/heritage/club">Barcelona club profile →</Link><Link to="/design-lab/heritage">Homepage reference →</Link><Link to="/learn/history/total-football">Total Football →</Link></div>
            <p className={styles.sideNote}>A design reference. Only sourced fields are shown; no subjective ratings.</p>
          </aside>
        </div>
      </section>
    </Frame>
  );
}
