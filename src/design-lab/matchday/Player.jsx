import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import ClubMark from '../../components/ui/ClubMark.jsx';
import { getClub, formatSpellRange, roleLabel } from '../../lib/football.js';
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

function TabBar({ active, onChange }) {
  return (
    <div className={styles.tabBar} role="tablist" aria-label="Player sections">
      {TABS.map((tab) => (
        <button key={tab.id} type="button" role="tab" aria-selected={active === tab.id} className={active === tab.id ? styles.tabActive : ''} onClick={() => onChange(tab.id)}>
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default function MatchdayPlayer() {
  const [tab, setTab] = useState('overview');
  const [season, setSeason] = useState('all');
  const [competition, setCompetition] = useState('all');
  const interMiami = getClub('inter-miami');
  const currentSeason = messiStats.seasons[0];
  const rows = useMemo(
    () => messiStats.seasons.filter((row) => season === 'all' || row.id === season),
    [season],
  );
  const selectedTotals = rows.reduce(
    (total, row) => {
      const metric = competition === 'all' ? row.total : row[competition];
      return { apps: total.apps + metric.apps, goals: total.goals + metric.goals };
    },
    { apps: 0, goals: 0 },
  );
  const compLabel = COMPETITIONS.find((item) => item.id === competition)?.label;

  return (
    <Frame active="player">
      <Seo
        title="Lionel Messi — Matchday player profile concept"
        description="A light, data-dense player profile concept with career statistics, honours, career path and verified biography."
        noindex
      />
      <div className={styles.breadcrumbBar}>
        <div className={`${styles.container} ${styles.breadcrumb}`}>
          <Link to="/design-lab/matchday">Home</Link><span>/</span><Link to="/explore/players">Players</Link><span>/</span><strong>Lionel Messi</strong>
        </div>
      </div>

      <section className={styles.playerHero}>
        <div className={`${styles.container} ${styles.playerHeroGrid}`}>
          <div className={styles.portraitCard}>
            <img src="/design-lab/messi-wc2022.jpg" alt="Lionel Messi in Argentina kit" />
            <span>Messi with Argentina, 2022 · Hossein Zohrevand / CC BY 4.0</span>
          </div>
          <div className={styles.playerIntro}>
            <div className={styles.playerEyebrow}><span>Forward</span><span>Argentina</span><span>Inter Miami</span></div>
            <h1>Lionel<br /><em>Messi</em></h1>
            <p className={styles.playerLede}>Career record, club path, honours and verified profile details for one of the most decorated forwards in the game.</p>
            <div className={styles.playerMetaGrid}>
              <div><span>Born</span><strong>24 Jun 1987 · 39</strong></div>
              <div><span>Birthplace</span><strong>Rosario, Argentina</strong></div>
              <div><span>Height</span><strong>1.70 m</strong></div>
              <div><span>Preferred foot</span><strong>Left</strong></div>
              <div><span>Shirt number</span><strong>10</strong></div>
              <div><span>Last recorded club</span><strong className={styles.metaClub}><ClubMark club={interMiami || { name: 'Inter Miami' }} size={20} />{interMiami?.name || 'Inter Miami'}</strong></div>
            </div>
          </div>
          <aside className={styles.playerSnapshot}>
            <span className={styles.kicker}>Career snapshot</span>
            <div><strong>{messiStats.totals.career.apps.toLocaleString('en-GB')}</strong><span>appearances</span></div>
            <div><strong>{messiStats.totals.career.goals.toLocaleString('en-GB')}</strong><span>goals</span></div>
            <div><strong>{messiStats.totals.international.apps}</strong><span>Argentina caps</span></div>
            <div><strong>8</strong><span>Ballon d’Or awards</span></div>
            <small>All competitions · Wikipedia career table · retrieved 30 Nov 2026</small>
          </aside>
        </div>
        <div className={`${styles.container} ${styles.tabContainer}`}>
          <TabBar active={tab} onChange={setTab} />
        </div>
      </section>

      <section className={styles.profileBody}>
        <div className={`${styles.container} ${styles.profileGrid}`}>
          <div className={styles.profileMain}>
            {tab === 'overview' ? (
              <div className={styles.tabPanel}>
                <div className={styles.panelHead}>
                  <div><span className={styles.kicker}>2026 season</span><h2>Current campaign</h2></div>
                  <span className={styles.panelSource}>Club record only · not a live feed</span>
                </div>
                <div className={styles.statCards}>
                  <div><strong>{currentSeason.total.apps}</strong><span>appearances</span></div>
                  <div><strong>{currentSeason.total.goals}</strong><span>goals</span></div>
                  <div><strong>{currentSeason.league.goals}</strong><span>league goals</span></div>
                  <div><strong>{currentSeason.continental.goals + currentSeason.other.goals}</strong><span>non-league goals</span></div>
                </div>
                <div className={styles.overviewColumns}>
                  <div>
                    <h3>Season record by competition</h3>
                    <table className={styles.table}>
                      <thead><tr><th>Competition</th><th>Apps</th><th>Goals</th></tr></thead>
                      <tbody>
                        {[
                          ['Major League Soccer', currentSeason.league],
                          ['Continental', currentSeason.continental],
                          ['Other competitions', currentSeason.other],
                          ['Total', currentSeason.total],
                        ].map(([label, metric]) => (
                          <tr key={label}><td>{label}</td><td className={styles.tableNumber}>{metric.apps}</td><td className={styles.tableNumber}>{metric.goals}</td></tr>
                        ))}
                      </tbody>
                    </table>
                    <p className={styles.dataNote}>2026 season figures are from the Wikipedia career table, updated 27 November 2026. Competition totals include league, cup, continental and other matches as recorded.</p>
                  </div>
                  <div>
                    <h3>Club-by-club</h3>
                    <table className={styles.table}>
                      <thead><tr><th>Club</th><th>Apps</th><th>Goals</th></tr></thead>
                      <tbody>
                        {messiStats.clubTotals.map((club) => (
                          <tr key={club.club}><td>{club.club}</td><td className={styles.tableNumber}>{club.apps}</td><td className={styles.tableNumber}>{club.goals}</td></tr>
                        ))}
                      </tbody>
                    </table>
                    <p className={styles.dataNote}>First-team and development records as recorded in the source. A spell is not a current registration claim.</p>
                  </div>
                </div>
              </div>
            ) : null}

            {tab === 'statistics' ? (
              <div className={styles.tabPanel}>
                <div className={styles.panelHead}>
                  <div><span className={styles.kicker}>Statistics</span><h2>Career record</h2></div>
                  <span className={styles.panelSource}>Source: Wikipedia · CC BY-SA 4.0</span>
                </div>
                <div className={styles.statSummary}>
                  <div><strong>{messiStats.totals.career.apps.toLocaleString('en-GB')}</strong><span>career appearances</span></div>
                  <div><strong>{messiStats.totals.career.goals.toLocaleString('en-GB')}</strong><span>career goals</span></div>
                  <div><strong>{messiStats.totals.league.goals}</strong><span>league goals</span></div>
                  <div><strong>{messiStats.totals.international.goals}</strong><span>international goals</span></div>
                </div>
                <div className={styles.filterBar}>
                  <label>Season<select value={season} onChange={(event) => setSeason(event.target.value)}><option value="all">All seasons</option>{messiStats.seasons.map((row) => <option key={row.id} value={row.id}>{row.season}</option>)}</select></label>
                  <label>Competition<select value={competition} onChange={(event) => setCompetition(event.target.value)}>{COMPETITIONS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
                  <span>{rows.length} season{rows.length === 1 ? '' : 's'} · {selectedTotals.apps} apps · {selectedTotals.goals} goals in view</span>
                </div>
                <div className={styles.tableScroll}>
                  <table className={`${styles.table} ${styles.statsTable}`}>
                    <thead>
                      {competition === 'all' ? (
                        <tr><th>Season</th><th>Club</th><th>League</th><th>Apps</th><th>Goals</th><th>Cup apps</th><th>Cup goals</th><th>Cont. apps</th><th>Cont. goals</th><th>Other apps</th><th>Other goals</th><th>Total apps</th><th>Total goals</th></tr>
                      ) : (
                        <tr><th>Season</th><th>Club</th><th>Competition</th><th>Apps</th><th>Goals</th></tr>
                      )}
                    </thead>
                    <tbody>
                      {rows.map((row) => {
                        const metric = competition === 'all' ? row.total : row[competition];
                        return competition === 'all' ? (
                          <tr key={row.id}>
                            <td>{row.season}</td><td>{row.club}</td><td>{row.competition}</td>
                            <td>{row.league.apps}</td><td>{row.league.goals}</td>
                            <td>{row.cup.apps}</td><td>{row.cup.goals}</td>
                            <td>{row.continental.apps}</td><td>{row.continental.goals}</td>
                            <td>{row.other.apps}</td><td>{row.other.goals}</td>
                            <td className={styles.tableStrong}>{row.total.apps}</td><td className={styles.tableStrong}>{row.total.goals}</td>
                          </tr>
                        ) : (
                          <tr key={row.id}><td>{row.season}</td><td>{row.club}</td><td>{compLabel}</td><td>{metric.apps}</td><td>{metric.goals}</td></tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div className={styles.dataBlock}>
                  <p><strong>Coverage and method.</strong> Career totals and season rows are from the Wikipedia club career table retrieved 30 November 2026. The table records appearances and goals only; assists, minutes and competition-specific shot data are not in this fixture. No numbers have been inferred or invented.</p>
                  <p><strong>Career total check.</strong> {messiStats.totals.firstTeamClubs.apps} first-team club appearances + 32 Barcelona B/C appearances = {messiStats.totals.career.apps}. First-team club goals + 11 development goals = {messiStats.totals.career.goals}. The UI labels the development record separately.</p>
                  <a href={messiStats.source.url} target="_blank" rel="noreferrer">Open the source table ↗</a>
                </div>
              </div>
            ) : null}

            {tab === 'career' ? (
              <div className={styles.tabPanel}>
                <div className={styles.panelHead}><div><span className={styles.kicker}>Career</span><h2>Club path</h2></div><span className={styles.panelSource}>{messi.spells.length} documented spells</span></div>
                <table className={styles.table}>
                  <thead><tr><th>Club</th><th>Period</th><th>Record</th></tr></thead>
                  <tbody>
                    {messi.spells.map((spell) => {
                      const club = getClub(spell.clubId);
                      return (
                        <tr key={`${spell.clubId}-${spell.start}`}>
                          <td><span className={styles.tableClub}><ClubMark club={club || { name: spell.clubName }} size={26} />{spell.clubName}</span></td>
                          <td>{formatSpellRange(spell)}</td>
                          <td>{club ? `${club.playerCount || 1} players in coverage` : 'Club outside profile set'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {messi.development?.length ? <p className={styles.dataNote}>Development record: {messi.development.map((item) => item.clubName).join(', ')}. These entries are separated from the senior career.</p> : null}
              </div>
            ) : null}

            {tab === 'honours' ? (
              <div className={styles.tabPanel}>
                <div className={styles.panelHead}><div><span className={styles.kicker}>Honours</span><h2>Trophy record</h2></div><span className={styles.panelSource}>Source: Wikipedia · CC BY-SA 4.0</span></div>
                <div className={styles.honourTable}>
                  {messiStats.honours.map((honour) => (
                    <div key={honour.label}><span>{honour.label}</span><strong>{honour.count}</strong><span>{honour.years}</span></div>
                  ))}
                </div>
                <p className={styles.dataNote}>Team honours are presented as a verified summary from the source. The Honours tab is designed to hold club-by-club and season-specific trophy records once a complete stats feed is licensed.</p>
              </div>
            ) : null}

            {tab === 'about' ? (
              <div className={styles.tabPanel}>
                <div className={styles.panelHead}><div><span className={styles.kicker}>About</span><h2>Player record</h2></div><span className={styles.panelSource}>Identity: FootyCompass dataset</span></div>
                <div className={styles.aboutColumns}>
                  <div>
                    <h3>Lionel Andrés Messi</h3>
                    <p>Lionel Messi is an Argentine forward born in Rosario. He came through Barcelona’s academy and went on to represent Barcelona, Paris Saint-Germain and Inter Miami, with a senior international career for Argentina.</p>
                    <p>FootyCompass separates the identity and career record (Wikidata) from the statistics fixture (Wikipedia). The profile shows what the source actually supports: club path, career totals, international record and honours. Preferred foot is recorded from the source article, not inferred.</p>
                  </div>
                  <div>
                    <h3>Source and limitations</h3>
                    <p>Career statistics: <a href={messiStats.source.url} target="_blank" rel="noreferrer">Wikipedia career statistics</a>, CC BY-SA 4.0, retrieved 30 November 2026. Identity: <a href={messi.source.wikidata} target="_blank" rel="noreferrer">Wikidata</a>.</p>
                    <p>This design reference is not a live registration feed. “Last recorded club” and “open-ended” are source states, not current-squad claims. Photo: Hossein Zohrevand, CC BY 4.0, via Wikimedia Commons.</p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          <aside className={styles.profileSide}>
            <div className={styles.sidePanel}>
              <span className={styles.kicker}>At a glance</span>
              <dl>
                <div><dt>Nationality</dt><dd>Argentina</dd></div>
                <div><dt>Position</dt><dd>{roleLabel(messi.role)}</dd></div>
                <div><dt>Age</dt><dd>39</dd></div>
                <div><dt>Preferred foot</dt><dd>Left</dd></div>
                <div><dt>Height</dt><dd>1.70 m</dd></div>
                <div><dt>Last club</dt><dd>Inter Miami</dd></div>
              </dl>
            </div>
            <div className={styles.sidePanel}>
              <span className={styles.kicker}>Quick links</span>
              <Link to="/design-lab/matchday/club">Club reference: Barcelona →</Link>
              <Link to="/design-lab/matchday">Homepage reference →</Link>
              <Link to="/connections?player=lionel-messi">Documented connections →</Link>
            </div>
            <div className={styles.sourcePanel}>
              <span>Data status</span>
              <p>Identity and career spells: sourced. Season statistics: design fixture from Wikipedia. No subjective ratings.</p>
            </div>
          </aside>
        </div>
      </section>
    </Frame>
  );
}
