import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import PlayerPortrait from '../components/ui/PlayerPortrait.jsx';
import useDesignLabReady from '../design-lab/useDesignLabReady.js';
import { getClubGuide } from '../content/articles.js';
import { timeMachineClubs, loadTimeMachineClub } from '../lib/experienceData.js';
import clubExtractIndex from '../data/clubExtractIndex.json';
import featuredSeasons from '../data/featuredSeasons.json';
import { loadClubExtract } from '../lib/clubExtracts.js';
import styles from '../styles/timeMachine.module.css';

const SEASON_CLUBS = timeMachineClubs;

function spellOverlapsSeason(spell, seasonLabel) {
  if (!spell.start || !seasonLabel) return false;
  const startYear = Number(seasonLabel.slice(0, 4));
  const endYear = startYear + 1;
  const spellStart = Number(spell.start.slice(0, 4));
  const spellEnd = spell.end ? Number(spell.end.slice(0, 4)) : 2027;
  return spellStart <= endYear && spellEnd >= startYear;
}

function positionLabel(season) {
  if (!season?.position) return 'Not recorded';
  const suffix = season.position === 1 ? 'st' : season.position === 2 ? 'nd' : season.position === 3 ? 'rd' : 'th';
  return `${season.position}${suffix}`;
}

function basisLabel(basis) {
  if (basis === 'calculated-final') return 'Calculated final';
  if (basis === 'calculated-partial') return 'Calculated partial';
  return basis || 'Not recorded';
}

export default function TimeMachinePrototypePage() {
  useDesignLabReady();
  const [params, setParams] = useSearchParams();
  const initialClub = SEASON_CLUBS.find((club) => club.id === params.get('club')) || SEASON_CLUBS.find((club) => club.id === 'arsenal') || SEASON_CLUBS[0];
  const [clubId, setClubId] = useState(initialClub?.id || '');
  const [clubData, setClubData] = useState(null);
  const [sourceHistory, setSourceHistory] = useState(null);
  const [seasonLabel, setSeasonLabel] = useState(params.get('season') || '');
  const seasonLabelRef = useRef(seasonLabel);
  seasonLabelRef.current = seasonLabel;
  const club = clubData?.club || null;
  const seasons = clubData ? [...(clubData.seasons || [])].sort((a, b) => String(b.season).localeCompare(String(a.season))) : [];
  const season = seasons.find((item) => item.season === seasonLabel) || seasons[0] || null;
  const seasonIndex = season ? seasons.findIndex((item) => item.season === season.season) : -1;
  const earlierSeason = seasonIndex >= 0 ? seasons[seasonIndex + 1] : null;
  const laterSeason = seasonIndex > 0 ? seasons[seasonIndex - 1] : null;
  const guide = club ? getClubGuide(club.id) : null;
  const context = guide?.sections?.[0]?.paragraphs?.[0] || sourceHistory?.paragraphs?.[0] || null;

  useEffect(() => {
    let alive = true;
    setClubData(null);
    setSourceHistory(null);
    loadTimeMachineClub(clubId).then((value) => {
      if (!alive || !value) return;
      setClubData(value);
      const previous = seasonLabelRef.current;
      const nextSeason = value.seasons?.some((item) => item.season === previous) ? previous : value.seasons?.[0]?.season || '';
      setSeasonLabel(nextSeason);
      if (nextSeason !== previous) {
        setParams((current) => {
          const next = new URLSearchParams(current);
          next.set('club', clubId);
          if (nextSeason) next.set('season', nextSeason); else next.delete('season');
          return next;
        }, { replace: true });
      }
    });
    if (clubExtractIndex.clubs?.[clubId]) loadClubExtract(clubId).then((value) => { if (alive) setSourceHistory(value); });
    return () => { alive = false; };
  }, [clubId]);
  const squad = useMemo(() => {
    if (!club || !season) return [];
    return (clubData?.players || []).filter((player) => spellOverlapsSeason(player.spell, season.season)).map((player) => {
      const key = Object.keys(player.seasonStats || {}).find((item) => item === season.season || item.startsWith(String(season.season).slice(0, 4)));
      return { player, spell: player.spell, stats: key ? player.seasonStats[key] : null };
    }).sort((a, b) => (a.player.role || '').localeCompare(b.player.role || '') || a.player.name.localeCompare(b.player.name));
  }, [club, clubData, season]);
  const honours = club && season ? (club.honours || []).filter((honour) => (honour.seasons || []).some((item) => item.label?.includes(season.season) || item.year === Number(String(season.season).slice(0, 4)) + 1 || item.year === Number(String(season.season).slice(0, 4)))) : [];

  function chooseClub(id) {
    const next = new URLSearchParams(params);
    next.set('club', id);
    next.delete('season');
    setParams(next, { replace: true });
    setClubId(id);
    setSeasonLabel('');
  }
  function chooseSeason(label) {
    if (!label) return;
    const next = new URLSearchParams(params);
    next.set('club', clubId);
    next.set('season', label);
    setParams(next, { replace: true });
    setSeasonLabel(label);
  }
  function chooseFeatured(item) {
    const next = new URLSearchParams(params);
    next.set('club', item.clubId);
    next.set('season', item.season);
    setParams(next, { replace: true });
    setClubId(item.clubId);
    setSeasonLabel(item.season);
  }

  return (
    <div className={styles.page}>
      <Seo title="Football Time Machine — historical club explorer prototype" description="An isolated historical club explorer: season records, players in coverage, honours and context from the FootyCompass snapshot." noindex />
      <header className={styles.header}>
        <Link to="/design-lab" className={styles.brand}><span className={styles.mark}>FC</span><span>FootyCompass<small>Football Time Machine · prototype</small></span></Link>
        <div className={styles.headerMeta}><span>Design lab · not in main navigation</span><Link to="/design-lab">Back to experiments ↗</Link></div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <div><span className={styles.kicker}>Football Time Machine · historical club explorer</span><h1>Set the dial.<br /><em>Read the season.</em></h1><p>Choose a club and a season. The record shows what the source holds — league performance, players in coverage, honours and context — without pretending an inferred squad is a confirmed lineup.</p></div>
          <div className={styles.controls}>
            <label htmlFor="tm-club">Club</label>
            <select id="tm-club" value={clubId} onChange={(event) => chooseClub(event.target.value)}>{SEASON_CLUBS.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
            <label htmlFor="tm-season">Season</label>
            <select id="tm-season" value={season?.season || ''} onChange={(event) => chooseSeason(event.target.value)}>{seasons.map((item) => <option key={item.season} value={item.season}>{item.season}{item.seasonComplete ? '' : ' · partial'}</option>)}</select>
            <div className={styles.seasonStep}>
              <button type="button" onClick={() => chooseSeason(earlierSeason?.season)} disabled={!earlierSeason}>← Earlier</button>
              <span>{seasons.length ? `${seasonIndex + 1} of ${seasons.length}` : 'No seasons'}</span>
              <button type="button" onClick={() => chooseSeason(laterSeason?.season)} disabled={!laterSeason}>Later →</button>
            </div>
            <span className={styles.controlNote}>{seasons.length} mapped seasons · OpenFootball CC0</span>
          </div>
        </section>

        <section className={styles.featured} aria-label="Featured historical seasons">
          <div className={styles.featuredHead}><div><span className={styles.kicker}>Deep dives</span><h2>Seasons that changed the story.</h2></div><p>Curated demonstrations. Match records come from OpenFootball; the context is original copy with sources listed in the data file.</p></div>
          <div className={styles.featuredGrid}>{featuredSeasons.seasons.map((item) => <button key={item.id} type="button" className={item.clubId === clubId && item.season === season?.season ? styles.featuredCardActive : styles.featuredCard} onClick={() => chooseFeatured(item)}><span className={styles.featuredKicker}>{item.clubName} · {item.season}</span><strong>{item.title}</strong><small>{item.manager} · {item.achievement}</small><p>{item.summary}</p>{item.analysis ? <p className={styles.featuredAnalysis}>{item.analysis}</p> : null}<span className={styles.featuredAction}>{item.clubId === clubId && item.season === season?.season ? 'Viewing this season' : 'Open this season →'}</span></button>)}</div>
        </section>

        {club && season ? (
          <>
            <nav className={styles.seasonRail} aria-label={`Seasons mapped for ${club.name}`}>
              {seasons.map((item) => <button key={item.season} type="button" className={item.season === season.season ? styles.seasonActive : styles.seasonChip} aria-current={item.season === season.season ? 'date' : undefined} onClick={() => chooseSeason(item.season)}><strong>{item.season}</strong><span>{positionLabel(item)}{item.seasonComplete ? '' : ' · partial'}</span></button>)}
            </nav>
            <section className={styles.dial}>
              <div className={styles.clubIdentity}><ClubMark club={club} size={66} /><div><span>{club.leagueName || 'League not recorded'} · {club.country || 'Country not recorded'}</span><h2>{club.name}</h2><p>{club.stadium || 'Ground not recorded'} · {season.season} season</p></div></div>
              <div className={styles.scoreboard}><div><strong>{positionLabel(season)}</strong><span>league position</span></div><div><strong>{season.points ?? '—'}</strong><span>points{season.pointsDeducted ? ` (−${season.pointsDeducted})` : ''}</span></div><div><strong>{season.wins ?? '—'}–{season.draws ?? '—'}–{season.losses ?? '—'}</strong><span>won–drawn–lost</span></div><div><strong>{season.goalsFor ?? '—'}:{season.goalsAgainst ?? '—'}</strong><span>goals for:against</span></div><div><strong>{season.matches ?? '—'}</strong><span>matches in source</span></div></div>
            </section>

            <section className={styles.panels}>
              <div className={styles.panel}><span className={styles.kicker}>The record</span><h3>What the season file says.</h3><dl className={styles.facts}><div><dt>Competition</dt><dd>{season.league || club.leagueName || 'Not recorded'}</dd></div><div><dt>Position basis</dt><dd>{basisLabel(season.positionBasis)}</dd></div><div><dt>Teams in source</dt><dd>{season.teamsInSource ?? '—'}</dd></div><div><dt>Season status</dt><dd>{season.seasonComplete ? 'Complete in source' : 'Partial in source'}</dd></div>{season.pointsDeducted ? <div><dt>Deduction</dt><dd>−{season.pointsDeducted} · {season.deductionReason || 'reason not recorded'}</dd></div> : null}</dl><p className={styles.note}>Calculated positions are derived from the match file. They are not presented as official final tables.</p><a href={season.sourceUrl} target="_blank" rel="noreferrer" className={styles.sourceLink}>OpenFootball source ↗</a></div>
              <div className={styles.panel}><span className={styles.kicker}>Context</span><h3>Where the season sits.</h3>{context ? <p>{context}</p> : <p>No club history summary is recorded for this club yet.</p>}{honours.length ? <div className={styles.honours}>{honours.map((honour) => <span key={honour.competition}><b>{honour.count}×</b>{honour.competition}</span>)}</div> : null}{(club.heritageHonours || []).length ? <div className={styles.note}><strong>Recorded honours:</strong> {club.heritageHonours.map((honour) => `${honour.count}× ${honour.competition}`).join(' · ')}</div> : null}{!honours.length && !(club.heritageHonours || []).length ? <p className={styles.note}>No honour row is mapped to this club.</p> : null}{(club.notableSeasons || []).length ? <div className={styles.note}><strong>Defining seasons:</strong> {(club.notableSeasons || []).map((item) => `${item.season} — ${item.note}`).join(' · ')}</div> : null}{(club.managers || []).length ? <div className={styles.note}><strong>Manager eras:</strong> {(club.managers || []).map((manager) => `${manager.name} (${manager.era})`).join(' · ')}</div> : null}{(club.rivalries || []).length ? <div className={styles.note}><strong>Rivalries:</strong> {(club.rivalries || []).map((rivalry) => rivalry.name).join(' · ')}</div> : null}<Link to={`/clubs/${club.id}`} className={styles.sourceLink}>Open the club profile →</Link></div>
            </section>

            <section className={styles.squadSection}>
              <div className={styles.sectionHead}><div><span className={styles.kicker}>Players in coverage</span><h2>The season squad, as recorded.</h2></div><p>{squad.length} player{squad.length === 1 ? '' : 's'} have a documented spell overlapping {season.season}. This is coverage, not a confirmed starting XI.</p></div>
              <div className={styles.squadGrid}>{squad.map(({ player, spell, stats }) => <Link key={player.id} to={`/players/${player.id}`} className={styles.playerRow}><PlayerPortrait player={player} size="sm" /><span><strong>{player.name}</strong><small>{player.nationality} · {player.role} · {spell.start?.slice(0, 4) || '—'}–{spell.end?.slice(0, 4) || (spell.ongoing ? 'now' : '—')}</small></span><span className={styles.playerStat}>{stats ? `${stats.apps ?? '—'} apps · ${stats.goals ?? '—'} goals` : 'Season stat row not mapped'}</span><span className={styles.playerArrow}>→</span></Link>)}</div>
              {!squad.length ? <p className={styles.empty}>No player in the current coverage has a documented spell overlapping this season.</p> : null}
              <div className={styles.squadActions}><Link to={`/tools/xi-builder?club=${club.id}`} className={styles.primary}>Build a historical XI →</Link><Link to={`/clubs/${club.id}`} className={styles.secondary}>Club profile →</Link><Link to="/play/club-mastery" className={styles.secondary}>Test the club →</Link></div>
            </section>

            <details className={styles.accessible}><summary>Accessible squad table</summary><div className={styles.tableWrap}><table><caption>{club.name} {season.season} — players in coverage, not a confirmed lineup</caption><thead><tr><th>Player</th><th>Role</th><th>Nationality</th><th>Spell</th><th>Season apps</th><th>Season goals</th></tr></thead><tbody>{squad.map(({ player, spell, stats }) => <tr key={player.id}><td>{player.name}</td><td>{player.role}</td><td>{player.nationality}</td><td>{spell.start?.slice(0, 4) || '—'}–{spell.end?.slice(0, 4) || (spell.ongoing ? 'now' : '—')}</td><td>{stats?.apps ?? '—'}</td><td>{stats?.goals ?? '—'}</td></tr>)}</tbody></table></div></details>
          </>
        ) : <p className={styles.empty}>No season records are mapped for this club yet.</p>}
      </main>
      <footer className={styles.footer}><span>FootyCompass · Football Time Machine prototype</span><span>OpenFootball CC0 season files · Wikidata players · no inferred lineups</span><Link to="/design-lab">Design lab ↗</Link></footer>
    </div>
  );
}
