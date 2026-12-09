import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ClubMark from '../../components/ui/ClubMark.jsx';
import { getClubColors, getClubCode } from '../../data/brand.js';
import clubs from '../../data/flairClubIndex.json';
import { loadClubProfile } from '../../lib/clubProfileData.js';
import styles from './flair.module.css';

const ROLE_LABEL = { GK: 'Goalkeepers', DF: 'Defenders', MF: 'Midfielders', FW: 'Forwards' };

function ClubPicker() {
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(48);
  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();
    return clubs.filter((club) => !value || `${club.name} ${club.leagueName} ${club.country}`.toLowerCase().includes(value));
  }, [query]);
  const shown = filtered.slice(0, limit);
  return (
    <section className={styles.pageSection}>
      <div className={styles.sectionHead}><div><span className={styles.kicker}>Club files · {clubs.length} routable clubs</span><h1>Every club has a way in.</h1></div><p>Search the full club universe. Open identity, legends, seasons, honours, squad state and the supporter guide.</p></div>
      <div className={styles.filters}><label><span className="sr-only">Search clubs</span><input value={query} onChange={(event) => { setQuery(event.target.value); setLimit(48); }} placeholder="Search a club, league or country" /></label><span>{filtered.length} matching · {shown.length} shown</span></div>
      <div className={styles.pickGrid}>{shown.map((club) => <Link key={club.id} to={`/design-lab/flair/clubs?id=${club.id}`} className={styles.pickCard}><ClubMark club={club} size={38} /><strong>{club.name}</strong><span>{club.leagueName || club.country}</span><small>{club.playerCount} careers · {club.hasSquad ? 'current squad' : 'historical record'}</small></Link>)}</div>
      {shown.length < filtered.length ? <button type="button" className={styles.loadButton} onClick={() => setLimit((value) => value + 48)}>Load more clubs →</button> : null}
      {!filtered.length ? <p className={styles.copy}>No club matches that search. Try a shorter name or a league.</p> : null}
    </section>
  );
}

function ClubFile({ id }) {
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState('loading');
  const [tab, setTab] = useState('overview');
  const [historyLimit, setHistoryLimit] = useState(16);
  useEffect(() => { let alive = true; setProfile(null); setStatus('loading'); setHistoryLimit(16); loadClubProfile(id).then((value) => { if (!alive) return; setProfile(value); setStatus(value ? 'ready' : 'missing'); }); return () => { alive = false; }; }, [id]);
  if (status === 'loading') return <div className={styles.loading}>Loading club record…</div>;
  if (status === 'missing' || !profile) return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Club file</span><h1>No record at this address.</h1></div><p>The club is not in the current snapshot. Search the directory for a routable club.</p></div><Link className={styles.loadButton} to="/design-lab/flair/clubs">Back to the club directory →</Link></section>;
  const { club, league, players, formerPlayers, currentSquad, legends, managers, culture, rivalries, notableSeasons, guide, seasonRecords, seasonTotals, stadiumPhoto, sourceHistory } = profile;
  const colors = getClubColors(club);
  const current = currentSquad?.players || [];
  const games = seasonTotals?.matches || 0;
  const honourTotal = (club.honours || []).reduce((sum, item) => sum + (item.count || 0), 0);
  const ppg = games && seasonTotals?.points != null ? (seasonTotals.points / games).toFixed(2) : '—';
  const roles = profile.roles || {};
  const roleTotal = Object.values(roles).reduce((sum, value) => sum + value, 0);
  return (
    <section className={styles.pageSection}>
      <div className={styles.clubHero} style={{ '--club': colors.primary }}>
        {stadiumPhoto?.file ? <img src={stadiumPhoto.file} alt={`${club.stadium || club.name} stadium`} /> : <div className={styles.clubGraphic}>{getClubCode(club)}</div>}
        <div className={styles.clubHeroCopy}>
          <span className={styles.kicker}>Club file · {league?.name || club.leagueName}</span>
          <h1>{club.name}</h1>
          <p>{[club.stadium, club.city, club.country, club.foundedYear ? `founded ${club.foundedYear}` : null].filter(Boolean).join(' · ')}</p>
          <div className={styles.profileLinks}><Link to={`/clubs/${club.id}`}>Full club record →</Link>{guide ? <Link to={guide.href}>Supporter guide →</Link> : null}<Link to={`/design-lab/flair/club-mastery?club=${club.id}`}>Play Club Mastery →</Link></div>{stadiumPhoto?.author ? <p className={styles.portraitCredit}>Stadium image: {stadiumPhoto.author}{stadiumPhoto.license ? ` · ${stadiumPhoto.license}` : ''}</p> : null}
        </div>
      </div>
      <div className={styles.clubTabs} role="tablist" aria-label="Club sections">{['overview', 'players', 'history', 'honours'].map((item) => <button key={item} type="button" role="tab" aria-selected={tab === item} className={tab === item ? styles.tabActive : ''} onClick={() => setTab(item)}>{item}</button>)}</div>

      {tab === 'overview' ? <div className={styles.twoCol}>
        <div>
          <div className={styles.sectionHead}><div><span className={styles.kicker}>The club</span><h2>{guide?.title || `${club.name}: the record`}</h2></div></div>
          <p className={styles.copy}>{guide?.dek || `${club.name} in the FootyCompass record. Identity, ground, honours and the players whose careers pass through the club.`}</p>
          <div className={styles.factGrid}>
            <div><span>Ground</span><strong className={styles.factText}>{club.stadium || '—'}</strong></div>
            <div><span>Founded</span><strong>{club.foundedYear || '—'}</strong></div>
            <div><span>City</span><strong className={styles.factText}>{club.city || '—'}</strong></div>
            <div><span>League</span><strong className={styles.factText}>{league?.name || club.leagueName || '—'}</strong></div>
          </div>
          <div className={styles.factGrid}>
            <div><span>Careers in coverage</span><strong>{club.playerCount || players.length}</strong></div>
            <div><span>Recorded seasons</span><strong>{seasonRecords.length}</strong></div>
            <div><span>Legends</span><strong>{legends.length}</strong></div>
            <div><span>Recorded titles</span><strong>{honourTotal}</strong></div>
          </div>
          {seasonTotals?.matches ? <div className={styles.clubTotals}>
            <div className={styles.panelHead}><span className={styles.kicker}>Recorded league seasons</span><span>{seasonTotals.matches} matches</span></div>
            <div className={styles.totalsGrid}>
              <div><span>Wins</span><strong>{seasonTotals.wins}</strong></div>
              <div><span>Draws</span><strong>{seasonTotals.draws}</strong></div>
              <div><span>Losses</span><strong>{seasonTotals.losses}</strong></div>
              <div><span>Goals for</span><strong>{seasonTotals.goalsFor}</strong></div>
              <div><span>Goals against</span><strong>{seasonTotals.goalsAgainst}</strong></div>
              <div><span>Points / match</span><strong>{ppg}</strong></div>
            </div>
            <p className={styles.copy}>OpenFootball CC0 match-derived totals across the seasons in coverage. Positions are calculated, not official final standings. Coverage is not a complete club history.</p>
          </div> : null}
          {roleTotal ? <div className={styles.roleBlock}>
            <div className={styles.panelHead}><span className={styles.kicker}>Careers by role</span><span>{roleTotal} players</span></div>
            <div className={styles.roleBars}>{Object.entries(roles).map(([role, value]) => <div key={role}><span>{ROLE_LABEL[role] || role}<b>{value}</b></span><i><em style={{ width: `${Math.round((value / roleTotal) * 100)}%` }} /></i></div>)}</div>
          </div> : null}
          {guide?.sections?.[0]?.paragraphs?.[0] ? <p className={styles.copy}>{guide.sections[0].paragraphs[0]}</p> : null}
          <p className={styles.copy}>{club.capacity ? `Capacity ${Number(club.capacity).toLocaleString('en-GB')}. ` : ''}{club.formerNames?.length ? `Former names: ${club.formerNames.join(' · ')}.` : 'No former name is recorded.'}</p>
          {sourceHistory?.url ? <p className={styles.copy}>Club identity source: <a href={sourceHistory.url}>Wikipedia — {sourceHistory.title} ↗</a>. Honours and identity are source rows, not a claim of completeness.</p> : null}
        </div>
        <aside className={styles.aside}>
          <span className={styles.kicker}>The way in</span>
          <Link to={`/design-lab/flair/club-mastery?club=${club.id}`}>Club Mastery →</Link>
          <Link to={`/design-lab/flair/xi`}>Build an XI →</Link>
          {guide ? <Link to={guide.href}>Read the supporter guide →</Link> : null}
          <Link to="/design-lab/flair/time-machine">Time Machine →</Link>
          <Link to={`/design-lab/flair/players`}>Player atlas →</Link>
          {legends.slice(0, 4).map((entry) => <Link key={entry.id} to={`/design-lab/flair/player/${entry.id}`}>{entry.name} →</Link>)}
          {rivalries?.length ? <><span className={styles.kicker}>Rivalries</span>{rivalries.slice(0, 3).map((rivalry) => <span key={rivalry.name}>{rivalry.name}{rivalry.opponentId ? <> · <Link to={`/design-lab/flair/clubs?id=${rivalry.opponentId}`}>opponent file →</Link></> : null}</span>)}</> : null}
          <span className={styles.kicker}>Colours</span>
          <div className={styles.colourBlock} style={{ background: colors.primary }} />
          <div className={styles.colourRow}><span style={{ background: colors.secondary || colors.primary }} /><span style={{ background: colors.accent || colors.primary }} /></div>
        </aside>
      </div> : null}

      {tab === 'players' ? <div>
        <div className={styles.listGrid}>
          <div><h2>Current squad</h2>{current.length ? current.slice(0, 16).map((entry) => <div key={`${entry.name}-${entry.number}`} className={styles.listRow}><strong>{entry.name}</strong><span>{entry.position} · {entry.nationality || '—'}</span></div>) : <p className={styles.copy}>No verified current squad. The historical record remains.</p>}</div>
          <div><h2>Legends</h2>{legends.map((entry) => <Link key={entry.id} to={`/design-lab/flair/player/${entry.id}`} className={styles.listRow}><strong>{entry.name}</strong><span>{entry.reason}</span></Link>)}</div>
          <div><h2>Former players</h2>{formerPlayers.slice(0, 12).map((item) => <Link key={item.id} to={`/design-lab/flair/player/${item.id}`} className={styles.listRow}><strong>{item.name}</strong><span>{item.role} · {item.nationality}</span></Link>)}</div>
        </div>
        {legends.length ? <><div className={styles.sectionHead}><div><span className={styles.kicker}>Faces of the club</span><h2>Legends in the file.</h2></div></div><div className={styles.legendGrid}>{legends.slice(0, 8).map((entry) => <Link key={entry.id} to={`/design-lab/flair/player/${entry.id}`} className={styles.legendCard}>{entry.portrait?.file ? <img src={entry.portrait.file} alt={`${entry.name} portrait`} loading="lazy" /> : <span>{entry.name.slice(0, 2)}</span>}<strong>{entry.name}</strong><small>{entry.reason}</small></Link>)}</div></> : null}
      </div> : null}

      {tab === 'history' ? <div className={styles.clubHistory}>
        <div className={styles.sectionHead}><div><span className={styles.kicker}>Historical record</span><h2>Seasons in the file.</h2></div><p>{seasonRecords.length} recorded league seasons. OpenFootball CC0 match-derived records.</p></div>
        {notableSeasons?.length ? <div className={styles.featureBox}><span>Defining seasons</span><strong>{notableSeasons.map((season) => season.season).join(' · ')}</strong><p>{notableSeasons.map((season) => `${season.season} — ${season.note}`).join(' ')}</p></div> : null}
        {seasonTotals?.matches ? <div className={styles.factGrid}><div><span>Matches</span><strong>{seasonTotals.matches}</strong></div><div><span>Wins</span><strong>{seasonTotals.wins}</strong></div><div><span>Goals for</span><strong>{seasonTotals.goalsFor}</strong></div><div><span>Points / match</span><strong>{ppg}</strong></div></div> : null}
        <div className={styles.historyTable}>
          <div><strong>Season</strong><span>League</span><span>Pos</span><span>Pts</span><span>W–D–L</span><span>GF–GA</span></div>
          {seasonRecords.slice(0, historyLimit).map((season) => <div key={`${season.season}-${season.leagueId}`}><strong>{season.season}</strong><span>{season.league}</span><span>{season.position || '—'}</span><span>{season.points ?? '—'}</span><span>{season.wins}–{season.draws}–{season.losses}</span><span>{season.goalsFor}–{season.goalsAgainst}</span></div>)}
        </div>
        {seasonRecords.length > historyLimit ? <button type="button" className={styles.loadButton} onClick={() => setHistoryLimit((value) => value + 20)}>Show more seasons →</button> : null}
        <p className={styles.copy}>Positions are calculated, not official final standings. A missing season is absent coverage, not a season without football.</p>
        {managers?.length ? <div className={styles.managerBlock}><div className={styles.sectionHead}><div><span className={styles.kicker}>Manager eras</span><h2>The people who shaped it.</h2></div><p>Broad historical ranges, not exact appointment dates.</p></div><div className={styles.managerGrid}>{managers.map((manager) => <div key={manager.name}><span>{manager.era}</span><strong>{manager.name}</strong><p>{manager.note}</p></div>)}</div></div> : null}
        {culture?.prompt ? <div className={styles.featureBox}><span>Supporter culture</span><strong>{culture.prompt}</strong><p>{culture.explanation}</p></div> : null}
      </div> : null}

      {tab === 'honours' ? <div>
        <div className={styles.sectionHead}><div><span className={styles.kicker}>Trophy cabinet</span><h2>Recorded honours.</h2></div><p>{honourTotal} recorded titles across {(club.honours || []).length} competitions. Source rows, not a claim to a complete medal cabinet. {club.heritageSource ? <a href={club.heritageSource} target="_blank" rel="noreferrer">Club history source ↗</a> : null}</p></div>
        <div className={styles.honourGrid}>{((club.honours) || []).map((honour) => <div key={honour.competition} className={styles.honourCard}><span>{honour.type || 'Honour'}</span><strong>{honour.count}×</strong><h3>{honour.competition}</h3>{honour.seasons?.length ? <p>{honour.seasons.slice(-6).map((season) => season.label).join(' · ')}</p> : null}</div>)}</div>
        {!(club.honours || []).length ? <p className={styles.copy}>No honours are recorded in the current source.</p> : null}
      </div> : null}
    </section>
  );
}

export default function Clubs() {
  const [params] = useSearchParams();
  const id = params.get('id') || params.get('club');
  return id ? <ClubFile id={id} /> : <ClubPicker />;
}
