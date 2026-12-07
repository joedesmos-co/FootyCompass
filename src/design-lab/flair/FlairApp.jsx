import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import ClubMark from '../../components/ui/ClubMark.jsx';
import PlayerPortrait from '../../components/ui/PlayerPortrait.jsx';
import ShareResult from '../../components/games/ShareResult.jsx';
import useDesignLabReady from '../useDesignLabReady.js';
import { getClubColors, getClubCode } from '../../data/brand.js';
import { players, getPlayer, getClub, getClubPlayers } from '../../lib/football.js';
import { getClubGuide } from '../../content/articles.js';
import { getVerifiedSquad, getFormerPlayers, getLegendsForClub } from '../../lib/squads.js';
import { FORMATIONS, getFormation } from '../../lib/formations.js';
import { checkTypedAnswer, compareCareerGuess, createRandomCareerRound, getAnswerSuggestions, getCareerGuessPool } from '../../lib/games.js';
import { useGameAudio } from '../../lib/useGameAudio.js';
import clubSeasons from '../../data/clubSeasons.json';
import featuredSeasons from '../../data/featuredSeasons.json';
import careerIndex from '../../data/playerCareerIndex.json';
import flairPlayerIds from '../../data/flairPlayerIds.json';
import styles from './flair.module.css';

const PROFILE_CLUBS = ['arsenal', 'barcelona', 'athletic-club'];
const NAV = [['Home', ''], ['Players', 'players'], ['Clubs', 'clubs/barcelona'], ['Arcade', 'arcade'], ['My Club', 'my-club'], ['XI', 'xi']];
const ROLE_LABEL = { GK: 'Goalkeeper', DF: 'Defender', MF: 'Midfielder', FW: 'Forward' };
const CAREER_MODES = {
  open: { label: 'Open file', clues: 3, attempts: 4, reveal: 50, wrong: 80, hint: 60, base: 700, pool: 'easy', copy: 'Three clubs, four attempts. A forgiving first watch.' },
  scout: { label: 'Scout', clues: 2, attempts: 3, reveal: 80, wrong: 120, hint: 90, base: 1000, pool: 'normal', copy: 'The balanced five-round feature. Two clubs, three attempts.' },
  deep: { label: 'Deep cover', clues: 1, attempts: 2, reveal: 120, wrong: 180, hint: 120, base: 1300, pool: 'hard', copy: 'One club, two attempts. No safety net.' },
};
const profileClubs = PROFILE_CLUBS.map((id) => getClub(id)).filter(Boolean);
const directoryPlayers = flairPlayerIds.map((id) => getPlayer(id)).filter(Boolean);

function useFlairPath() {
  const { pathname } = useLocation();
  const path = pathname.replace(/^\/design-lab\/flair\/?/, '').replace(/\/$/, '');
  const parts = path ? path.split('/') : [];
  return { path, view: parts[0] || 'home', id: parts[1] || null };
}

function FlairNav({ view }) {
  return (
    <header className={styles.nav}>
      <Link to="/design-lab/flair" className={styles.brand}><span className={styles.brandMark}>FC</span><span>FootyCompass<small>Flair</small></span></Link>
      <nav aria-label="Flair navigation">
        {NAV.map(([label, href]) => <Link key={label} to={`/design-lab/flair/${href}`} className={(view === (href.split('/')[0] || 'home')) ? styles.navActive : ''}>{label}</Link>)}
      </nav>
      <Link to="/design-lab/review" className={styles.reviewLink}>Review hub ↗</Link>
    </header>
  );
}

function FlairHome() {
  const haaland = getPlayer('erling-haaland');
  const barcelona = getClub('barcelona');
  const arsenal = getClub('arsenal');
  const athletic = getClub('athletic-club');
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroImage}><img src="/images/stadiums/camp-nou-aerial.jpg" alt="Aerial view of Camp Nou" /></div>
        <div className={styles.heroCopy}>
          <span className={styles.kicker}>FootyCompass Flair · a working experiment</span>
          <h1>Football<br /><em>played loud.</em></h1>
          <p>Real careers, real clubs, real noise. One record, three ways in: the archive, the arcade and the clubhouse. No invented ratings. No account.</p>
          <div className={styles.heroActions}><Link to="/design-lab/flair/players">Enter the player atlas →</Link><Link to="/design-lab/flair/arcade">Play the arcade</Link></div>
          <div className={styles.heroStats}><div><strong>{players.length.toLocaleString('en-GB')}</strong><span>careers</span></div><div><strong>{profileClubs.length}</strong><span>club case studies</span></div><div><strong>05</strong><span>games</span></div></div>
        </div>
        <Link to="/design-lab/flair/players/lionel-messi" className={styles.heroPoster}>
          <span className={styles.posterNumber}>09</span>
          <img src={haaland?.id ? '/images/players/erling-haaland.jpg' : '/images/stadiums/camp-nou-aerial.jpg'} alt={haaland?.name || 'Football player'} />
          <div><span>Record in focus</span><strong>{haaland?.name || 'Erling Haaland'}</strong><small>{haaland?.nationality} · {careerIndex[haaland?.id]?.goals || '—'} career goals</small></div>
        </Link>
      </section>

      <section className={styles.ticker}><span>On the record</span><b>Messi · 31 / 26 / 17</b><b>Haaland · 13 / 11</b><b>De Bruyne · 13 goals · 20 assists</b><Link to="/design-lab/flair/players">All careers →</Link></section>

      <section className={styles.threeWay}>
        <Link to="/design-lab/flair/players" className={styles.wayCard}><span>01</span><strong>The player atlas</strong><p>Portraits, career paths, clubs and the people who shared a dressing room.</p><b>Open →</b></Link>
        <Link to="/design-lab/flair/clubs/barcelona" className={styles.wayCard}><span>02</span><strong>The club file</strong><p>Barcelona, Arsenal and Athletic Club: identity, legends, history and the way in.</p><b>Open →</b></Link>
        <Link to="/design-lab/flair/arcade" className={styles.wayCard}><span>03</span><strong>The arcade</strong><p>Career Challenge, Connection Five, Club Mastery, Mystery and the Daily.</p><b>Play →</b></Link>
      </section>

      <section className={styles.clubStrip}>
        <div className={styles.sectionHead}><div><span className={styles.kicker}>Club case studies</span><h2>Three clubs. Three voices.</h2></div><Link to="/design-lab/flair/clubs/barcelona">Barcelona →</Link></div>
        <div className={styles.clubGrid}>
          {[barcelona, arsenal, athletic].filter(Boolean).map((club) => {
            const squad = getVerifiedSquad(club.id);
            const guide = getClubGuide(club.id);
            return <Link key={club.id} to={`/design-lab/flair/clubs/${club.id}`} className={styles.clubCard} style={{ '--club': getClubColors(club).primary }}>
              <span className={styles.clubCode}>{getClubCode(club)}</span>
              <ClubMark club={club} size={44} />
              <h3>{club.name}</h3>
              <p>{club.stadium || club.leagueName || 'Club record'} · {squad ? `${squad.players.length} verified players` : 'historical record'}</p>
              <small>{guide ? `${guide.readingTime} min guide` : 'no guide yet'} · {club.playerCount} careers</small>
              <b>Enter the club →</b>
            </Link>;
          })}
        </div>
      </section>
    </>
  );
}

function PlayerAtlas() {
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('');
  const [nation, setNation] = useState('');
  const nations = useMemo(() => [...new Set(directoryPlayers.map((player) => player.nationality).filter(Boolean))].sort().slice(0, 16), []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return directoryPlayers.filter((player) => {
      if (role && player.role !== role) return false;
      if (nation && player.nationality !== nation) return false;
      if (!q) return true;
      return `${player.name} ${player.nationality} ${player.lastClubName}`.toLowerCase().includes(q);
    });
  }, [query, role, nation]);
  return (
    <section className={styles.pageSection}>
      <div className={styles.sectionHead}><div><span className={styles.kicker}>Player atlas</span><h1>Pick a career. Follow the trail.</h1></div><p>Every card uses the same sourced record as the main site. No ratings, rarity or invented potential.</p></div>
      <div className={styles.filters}>
        <label><span className="sr-only">Search players</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a player, nation or club" /></label>
        <select value={role} onChange={(event) => setRole(event.target.value)}><option value="">All roles</option>{Object.entries(ROLE_LABEL).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select>
        <select value={nation} onChange={(event) => setNation(event.target.value)}><option value="">All nations</option>{nations.map((item) => <option key={item} value={item}>{item}</option>)}</select>
        <span>{filtered.length} shown</span>
      </div>
      <div className={styles.atlasGrid}>{filtered.map((player, index) => {
        const club = getClub(player.lastClubId);
        const career = careerIndex[player.id];
        return <Link key={player.id} to={flairPlayerIds.includes(player.id) ? `/design-lab/flair/players/${player.id}` : `/players/${player.id}`} className={styles.playerCard}>
          <span className={styles.cardNumber}>{String(index + 1).padStart(3, '0')}</span>
          <div className={styles.cardPortrait}><PlayerPortrait player={player} size="profile" shape="profile" /></div>
          <span className={styles.cardRole}>{player.role}</span>
          <h3>{player.name}</h3>
          <p>{player.nationality} · {club?.name || player.lastClubName || 'Club not recorded'}</p>
          <div className={styles.cardFoot}><span>{career ? `${career.apps} apps` : 'career table pending'}</span><span>{career ? `${career.goals} goals` : '—'}</span></div>
        </Link>;
      })}</div>
    </section>
  );
}

function PlayerFlairPage({ id }) {
  const player = getPlayer(id) || getPlayer('erling-haaland');
  if (!player) return null;
  const club = getClub(player.lastClubId);
  const career = careerIndex[player.id];
  const related = club ? getClubPlayers(club).filter((item) => item.id !== player.id).slice(0, 6) : [];
  return (
    <section className={styles.pageSection}>
      <div className={styles.profileHero} style={{ '--club': getClubColors(club || player.id).primary }}>
        <div className={styles.profilePortrait}><PlayerPortrait player={player} club={club} size="profile" shape="profile" /></div>
        <div className={styles.profileCopy}>
          <span className={styles.kicker}>Player file · {player.role}</span>
          <h1>{player.name}</h1>
          <p>{player.nationality} · {player.birthYear || 'birth year not recorded'} · {club?.name || player.lastClubName}</p>
          <div className={styles.profileStats}><div><strong>{career?.apps ?? '—'}</strong><span>career apps</span></div><div><strong>{career?.goals ?? '—'}</strong><span>career goals</span></div><div><strong>{player.honours?.length || 0}</strong><span>honours</span></div><div><strong>{player.spells?.length || 0}</strong><span>club spells</span></div></div>
          <div className={styles.profileLinks}><Link to={`/players/${player.id}`}>Full statistics →</Link><Link to={`/design-lab/flair/players`}>Back to atlas</Link></div>
        </div>
      </div>
      <div className={styles.careerRibbon}>{player.spells.filter((spell) => spell.start).slice(-8).map((spell) => <div key={`${spell.clubId}-${spell.start}`}><span>{spell.start?.slice(0, 4)}{spell.end ? `–${spell.end.slice(2, 4)}` : spell.ongoing ? '–now' : ''}</span><strong>{spell.clubName}</strong></div>)}</div>
      <div className={styles.twoCol}>
        <div><div className={styles.sectionHead}><div><span className={styles.kicker}>The record</span><h2>What the source holds.</h2></div></div><p className={styles.copy}>Identity and dated spells come from Wikidata. Career totals come from the Wikipedia table where available. A dash is not zero. This is a compact Flair reading of the same profile, not a new statistical source.</p>{related.length ? <div className={styles.relatedGrid}>{related.map((item) => <Link key={item.id} to={`/players/${item.id}`} className={styles.relatedCard}><PlayerPortrait player={item} club={club} size="xs" /><span><strong>{item.name}</strong><small>{item.role} · {item.nationality}</small></span></Link>)}</div> : null}</div>
        <aside className={styles.aside}><span className={styles.kicker}>Club colours</span><div className={styles.colourBlock} style={{ background: getClubColors(club || player.id).primary }} /><p>{club?.name || player.lastClubName}</p><Link to={club ? `/clubs/${club.id}` : '/design-lab/flair/clubs/barcelona'}>Open the full club record →</Link><Link to="/design-lab/flair/arcade">Play the arcade →</Link></aside>
      </div>
    </section>
  );
}

function ClubFlairPage({ id }) {
  const club = getClub(id) || getClub('barcelona');
  const [tab, setTab] = useState('overview');
  if (!club) return null;
  const guide = getClubGuide(club.id);
  const squad = getVerifiedSquad(club.id);
  const legends = getLegendsForClub(club.id).slice(0, 6);
  const former = getFormerPlayers(club).slice(0, 8);
  const seasons = clubSeasons.clubs[club.id]?.seasons || [];
  const featured = featuredSeasons.seasons.find((item) => item.clubId === club.id);
  const colors = getClubColors(club);
  const photo = club.id === 'barcelona' ? '/images/stadiums/camp-nou-aerial.jpg' : null;
  return (
    <section className={styles.pageSection}>
      <div className={styles.clubHero} style={{ '--club': colors.primary }}>
        {photo ? <img src={photo} alt={`${club.stadium || club.name} stadium`} /> : <div className={styles.clubGraphic}>{getClubCode(club)}</div>}
        <div className={styles.clubHeroCopy}><span className={styles.kicker}>Club file · {club.leagueName}</span><h1>{club.name}</h1><p>{[club.stadium, club.city, club.country, club.foundedYear ? `founded ${club.foundedYear}` : null].filter(Boolean).join(' · ')}</p><div className={styles.profileLinks}><Link to={`/clubs/${club.id}`}>Full club record →</Link>{guide ? <Link to={guide.href}>Supporter guide →</Link> : null}</div></div>
      </div>
      <div className={styles.clubTabs} role="tablist" aria-label="Club sections">{['overview', 'players', 'history', 'honours'].map((item) => <button key={item} type="button" role="tab" aria-selected={tab === item} className={tab === item ? styles.tabActive : ''} onClick={() => setTab(item)}>{item}</button>)}</div>
      {tab === 'overview' ? <div className={styles.twoCol}><div><div className={styles.sectionHead}><div><span className={styles.kicker}>The club</span><h2>{guide?.title || `${club.name}: the record`}</h2></div></div><p className={styles.copy}>{guide?.dek || `${club.name} in the FootyCompass record. Identity, ground, honours and the players whose careers pass through the club.`}</p><div className={styles.factGrid}><div><span>Honours</span><strong>{club.honours?.length || 0}</strong></div><div><span>Careers</span><strong>{club.playerCount || 0}</strong></div><div><span>Seasons</span><strong>{seasons.length}</strong></div><div><span>Legends</span><strong>{legends.length}</strong></div></div>{featured ? <div className={styles.featureBox}><span>Time Machine</span><strong>{featured.season} · {featured.title}</strong><p>{featured.summary}</p><Link to={`/design-lab/time-machine?club=${club.id}&season=${featured.season}`}>Open the season →</Link></div> : null}</div><aside className={styles.aside}><span className={styles.kicker}>The way in</span><Link to={`/design-lab/flair/clubs/${club.id}`}>This club file</Link><Link to={`/play/club-mastery?club=${club.id}`}>Club Mastery →</Link><Link to={`/tools/xi-builder?club=${club.id}`}>Build an XI →</Link>{guide ? <Link to={guide.href}>Read the guide →</Link> : null}<Link to="/design-lab/flair/arcade">Flair arcade →</Link></aside></div> : null}
      {tab === 'players' ? <div className={styles.listGrid}><div><h2>Current squad</h2>{squad ? squad.players.slice(0, 14).map((entry) => <div key={`${entry.name}-${entry.number}`} className={styles.listRow}><strong>{entry.name}</strong><span>{entry.position} · {entry.nationality || '—'}</span></div>) : <p className={styles.copy}>No verified current squad. The historical record remains.</p>}</div><div><h2>Former players</h2>{former.map((item) => <Link key={item.id} to={`/players/${item.id}`} className={styles.listRow}><strong>{item.name}</strong><span>{item.role} · {item.nationality}</span></Link>)}</div><div><h2>Legends</h2>{legends.map((entry) => <Link key={entry.player.id} to={`/players/${entry.player.id}`} className={styles.listRow}><strong>{entry.player.name}</strong><span>{entry.reason}</span></Link>)}</div></div> : null}
      {tab === 'history' ? <div><div className={styles.sectionHead}><div><span className={styles.kicker}>Historical record</span><h2>Seasons in the file.</h2></div></div><div className={styles.seasonTable}>{seasons.slice(0, 12).map((season) => <div key={`${season.season}-${season.leagueId}`}><strong>{season.season}</strong><span>{season.league}</span><span>{season.position || '—'}</span><span>{season.points ?? '—'} pts</span><span>{season.wins}–{season.draws}–{season.losses}</span></div>)}</div><p className={styles.copy}>OpenFootball CC0 match-derived records. Positions are calculated, not official final standings.</p></div> : null}
      {tab === 'honours' ? <div><div className={styles.sectionHead}><div><span className={styles.kicker}>Trophy cabinet</span><h2>Recorded honours.</h2></div></div><div className={styles.honoursGrid}>{(club.honours || []).map((honour) => <div key={honour.competition}><strong>{honour.count}×</strong><span>{honour.competition}</span></div>)}</div>{!(club.honours || []).length ? <p className={styles.copy}>No honours are recorded in the current source.</p> : null}</div> : null}
    </section>
  );
}

function ArcadeHome() {
  const games = [
    ['Career Challenge', 'Five progressive careers. Read the path, name the player, protect the score.', '/design-lab/flair/career', 'Flagship'],
    ['Connection Five', 'Find the player who links two careers through documented spells.', '/design-lab/connections', 'Rising'],
    ['Club Mastery', 'A three-level journey through one club.', '/play/club-mastery', 'Club'],
    ['Mystery Player', 'Reveal the career by category and name the player.', '/play/mystery-player', 'Clues'],
    ['Daily Challenge', 'Five shared questions, one UTC date.', '/play/daily', 'Daily'],
  ];
  return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Football arcade</span><h1>Play the record.</h1></div><p>Real careers, real clubs, no invented ratings. Start with the flagship five-round Career Challenge.</p></div><div className={styles.arcadeGrid}>{games.map(([title, copy, href, tag], index) => <Link key={href} to={href} className={styles.arcadeCard}><span>{String(index + 1).padStart(2, '0')} · {tag}</span><h2>{title}</h2><p>{copy}</p><b>Play →</b></Link>)}</div></section>;
}

function CareerGame() {
  const audio = useGameAudio();
  const [mode, setMode] = useState('scout');
  const config = CAREER_MODES[mode];
  const [started, setStarted] = useState(false);
  const [roundIndex, setRoundIndex] = useState(0);
  const [seed, setSeed] = useState(() => Date.now());
  const [used, setUsed] = useState([]);
  const [round, setRound] = useState(null);
  const [visible, setVisible] = useState(config.clues);
  const [guess, setGuess] = useState('');
  const [wrong, setWrong] = useState(0);
  const [hints, setHints] = useState([]);
  const [status, setStatus] = useState('playing');
  const [feedback, setFeedback] = useState(null);
  const [results, setResults] = useState([]);
  const [finished, setFinished] = useState(false);
  const player = round ? getPlayer(round.playerId) : null;
  const clues = round?.clues || [];
  const suggestions = guess.trim() ? getAnswerSuggestions(guess, getCareerGuessPool(), 5) : [];
  const score = status === 'won' && player ? Math.max(100, config.base - Math.max(0, visible - config.clues) * config.reveal - wrong * config.wrong - hints.length * config.hint + (wrong === 0 && visible === config.clues && hints.length === 0 ? 150 : 0)) : 0;

  function newRound(nextMode = mode, nextIndex = 0, nextUsed = []) {
    const nextConfig = CAREER_MODES[nextMode];
    const next = createRandomCareerRound(seed + nextIndex + 3, nextConfig.pool, nextUsed);
    setRound(next); setVisible(nextConfig.clues); setGuess(''); setWrong(0); setHints([]); setStatus('playing'); setFeedback(null); setRoundIndex(nextIndex); setSeed((value) => value + 17);
  }
  function start(nextMode = mode) {
    setMode(nextMode); setStarted(true); setResults([]); setFinished(false); setUsed([]); setRoundIndex(0);
    const nextConfig = CAREER_MODES[nextMode];
    const next = createRandomCareerRound(Date.now(), nextConfig.pool, []);
    setRound(next); setVisible(nextConfig.clues); setGuess(''); setWrong(0); setHints([]); setStatus('playing'); setFeedback(null);
  }
  function submit(event) {
    event.preventDefault();
    if (!round || status !== 'playing' || !guess.trim()) return;
    const result = checkTypedAnswer(guess, player, getCareerGuessPool());
    if (result.correct) {
      const finalScore = Math.max(100, config.base - Math.max(0, visible - config.clues) * config.reveal - wrong * config.wrong - hints.length * config.hint + (wrong === 0 && visible === config.clues && hints.length === 0 ? 150 : 0));
      setStatus('won'); setFeedback({ correct: true, title: 'Career identified', body: `${player.name} — ${player.spells.filter((spell) => spell.start).map((spell) => spell.clubName).join(' → ')}.` }); audio.play('correct');
      setResults((previous) => [...previous, { playerId: player.id, won: true, score: finalScore, clues: visible, wrong }]);
    } else if (result.ambiguous) {
      setFeedback({ correct: false, title: 'That surname is shared', body: 'Use the full name. This guess does not cost an attempt.' });
    } else {
      const nextWrong = wrong + 1; setWrong(nextWrong); setGuess(''); const comparison = compareCareerGuess(guess, player);
      if (nextWrong >= config.attempts) { setStatus('lost'); setFeedback({ correct: false, title: 'Out of attempts', body: `The answer was ${player.name}. ${comparison.join(' ')}`.trim() }); audio.play('wrong'); setResults((previous) => [...previous, { playerId: player.id, won: false, score: 0, clues: visible, wrong: nextWrong }]); }
      else { audio.play('wrong'); setFeedback({ correct: false, title: 'Not quite', body: `${config.attempts - nextWrong} attempts left. ${comparison.join(' ') || 'Read the club order and the years.'}` }); }
    }
  }
  function next() {
    if (roundIndex + 1 >= 5) { setFinished(true); audio.play('result'); return; }
    const nextUsed = [...used, round.playerId]; setUsed(nextUsed); newRound(mode, roundIndex + 1, nextUsed);
  }
  function restart() { start(mode); }
  const totalScore = results.reduce((sum, result) => sum + result.score, 0);
  const wins = results.filter((result) => result.won).length;
  const shareText = `FootyCompass Flair · Career Challenge\n${totalScore} pts · ${wins}/5 careers identified · ${config.label}\n${results.map((result) => result.won ? '●' : '○').join('')}\nfootycompass.com/design-lab/flair/career`;

  if (!started) return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Flagship game · five rounds</span><h1>Read the career. Name the player.</h1></div><p>Choose your file access. The clubs reveal in order; every wrong name and extra clue costs points. The first clean answer earns a bonus.</p></div><div className={styles.modeGrid}>{Object.entries(CAREER_MODES).map(([key, item]) => <button key={key} type="button" className={styles.modeCard} onClick={() => start(key)}><span>{item.label}</span><strong>{item.base} base</strong><p>{item.copy}</p><small>{item.clues} starting clubs · {item.attempts} attempts · {item.hint > 0 ? 'hints available' : 'no hints'}</small><b>Start the five →</b></button>)}</div></section>;

  if (finished) return <section className={styles.pageSection}><div className={styles.resultHero}><span className={styles.kicker}>Full time · five careers</span><h1>{wins >= 4 ? 'The archive is yours.' : wins >= 2 ? 'A real run.' : 'The record wins this one.'}</h1><div className={styles.resultScore}>{totalScore}<span>/ {5 * (config.base + 150)}</span></div><p>{wins} of 5 careers identified. {results.filter((result) => result.won).length ? 'The debrief below shows exactly where the path opened.' : 'Run it back with a different file access.'}</p><div className={styles.resultGrid}>{results.map((result, index) => { const person = getPlayer(result.playerId); return <Link key={result.playerId} to={`/design-lab/flair/players/${result.playerId}`}><span>{String(index + 1).padStart(2, '0')}</span><strong>{person?.name}</strong><small>{result.won ? `${result.score} pts · ${result.clues} clubs` : 'Not identified'}</small><b>{result.won ? '●' : '○'}</b></Link>; })}</div><div className={styles.resultActions}><button type="button" onClick={restart}>Play another five →</button><ShareResult text={shareText} /><button type="button" onClick={() => setStarted(false)}>Change access</button></div></div></section>;

  return <section className={styles.pageSection}>
    <div className={styles.gameTop}><div><span className={styles.kicker}>Career Challenge · {config.label} · round {roundIndex + 1}/5</span><h1>{status === 'playing' ? 'Who is this career?' : player?.name}</h1></div><div className={styles.gameMeta}><span>{totalScore} pts</span><span>{wins} won</span><button type="button" onClick={audio.toggle}>Sound {audio.enabled ? 'on' : 'off'}</button></div></div>
    <div className={styles.runStrip}>{Array.from({ length: 5 }).map((_, index) => <span key={index} className={index === roundIndex ? styles.runLive : results[index]?.won ? styles.runWon : results[index] ? styles.runLost : ''}>{index + 1}</span>)}</div>
    <div className={styles.careerBoard}>
      <div className={styles.careerClubs}>{clues.slice(0, visible).map((clue, index) => { const club = getClub(clue.clubId); return <div key={`${clue.clubId}-${index}`} className={styles.clubReveal}><ClubMark club={club || { name: clue.clubName }} size={36} /><span><strong>{clue.clubName}</strong><small>{clue.range}{clue.clubCountry ? ` · ${clue.clubCountry}` : ''}</small></span><b>{String(index + 1).padStart(2, '0')}</b></div>; })}</div>
      <aside className={styles.careerSide}><span className={styles.kicker}>The file</span><p>{visible} of {clues.length} clubs visible · {config.attempts - wrong} attempts left</p><button type="button" className={styles.revealButton} disabled={visible >= clues.length || status !== 'playing'} onClick={() => { setVisible((value) => value + 1); audio.play('reveal'); }}>{visible >= clues.length ? 'All clubs revealed' : `Reveal another club (−${config.reveal})`}</button><div className={styles.hintRow}>{['nationality', 'birth', 'position'].map((type) => <button key={type} type="button" disabled={hints.includes(type) || hints.length >= 1 || status !== 'playing'} onClick={() => { setHints((value) => [...value, type]); audio.play('reveal'); }}>{hints.includes(type) ? round.hints[type] : `Hint: ${type}`}</button>)}</div></aside>
    </div>
    {status === 'playing' ? <form className={styles.answerForm} onSubmit={submit}><label htmlFor="flair-answer">Who is it?</label><div><input id="flair-answer" value={guess} onChange={(event) => setGuess(event.target.value)} placeholder="Full name or unique surname" autoComplete="off" /><button type="submit">Submit</button></div>{suggestions.length ? <div className={styles.suggestions}>{suggestions.map((item) => <button key={item.id} type="button" onClick={() => { setGuess(item.name); }}>{item.name}</button>)}</div> : null}<small>Ambiguous surnames do not cost an attempt. A wrong name costs {config.wrong} points.</small></form> : null}
    {feedback ? <div className={`${styles.feedback} ${feedback.correct ? styles.feedbackGood : ''}`}><strong>{feedback.title}</strong><p>{feedback.body}</p></div> : null}
    {status !== 'playing' ? <div className={styles.debrief}><div className={styles.debriefHead}><div><span className={styles.kicker}>Round debrief</span><h2>{player.name}</h2><p>{player.nationality} · {ROLE_LABEL[player.role]} · born {round.hints.birthYear}</p></div><Link to={`/design-lab/flair/players/${player.id}`}>Open the player file →</Link></div><div className={styles.timeline}>{player.spells.filter((spell) => spell.start).slice(0, 9).map((spell) => <div key={`${spell.clubId}-${spell.start}`}><span>{spell.start?.slice(0, 4)}{spell.end ? `–${spell.end.slice(2, 4)}` : spell.ongoing ? '–now' : ''}</span><strong>{spell.clubName}</strong></div>)}</div><div className={styles.scoreParts}><span>{config.base} base</span><span>−{Math.max(0, visible - config.clues) * config.reveal} clues</span><span>−{wrong * config.wrong} wrong</span><span>−{hints.length * config.hint} hints</span><strong>{status === 'won' ? score : 0} pts</strong></div><div className={styles.resultActions}><button type="button" onClick={next}>{roundIndex + 1 >= 5 ? 'See full time →' : 'Next career →'}</button><button type="button" onClick={() => { setResults((previous) => [...previous, { playerId: player.id, won: false, score: 0, clues: visible, wrong }]); next(); }}>Skip this one</button></div></div> : null}
  </section>;
}

function MyClubFlair() {
  const [clubId, setClubId] = useState(() => { try { return localStorage.getItem('flair-club') || ''; } catch { return ''; } });
  const candidates = profileClubs;
  const club = getClub(clubId) || null;
  const choose = (id) => { setClubId(id); try { localStorage.setItem('flair-club', id); } catch { /* local only */ } };
  if (!club) return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>My Club · local only</span><h1>Give the record a home end.</h1></div><p>Pick a club. The clubhouse keeps its legends, guide, seasons, games and XI one click away. No account.</p></div><div className={styles.pickGrid}>{candidates.map((item) => <button key={item.id} type="button" className={styles.pickCard} onClick={() => choose(item.id)}><ClubMark club={item} size={38} /><strong>{item.name}</strong><span>{item.leagueName}</span><small>{item.playerCount} careers</small></button>)}</div></section>;
  const guide = getClubGuide(club.id);
  const squad = getVerifiedSquad(club.id);
  const legends = getLegendsForClub(club.id).slice(0, 5);
  const seasons = (clubSeasons.clubs[club.id]?.seasons || []).slice(0, 4);
  const featured = featuredSeasons.seasons.find((item) => item.clubId === club.id);
  return <section className={styles.pageSection}><div className={styles.clubHero} style={{ '--club': getClubColors(club).primary }}>{club.id === 'barcelona' ? <img src="/images/stadiums/camp-nou-aerial.jpg" alt="Camp Nou" /> : <div className={styles.clubGraphic}>{getClubCode(club)}</div>}<div className={styles.clubHeroCopy}><span className={styles.kicker}>My Club · {club.leagueName}</span><h1>{club.name}</h1><p>{[club.stadium, club.country, squad ? `${squad.players.length} verified players` : 'historical record'].filter(Boolean).join(' · ')}</p><button type="button" onClick={() => { setClubId(''); try { localStorage.removeItem('flair-club'); } catch { /* local only */ } }}>Change club</button></div></div><div className={styles.clubhouseGrid}><div className={styles.panel}><span className={styles.kicker}>Legends</span>{legends.map((entry) => <Link key={entry.playerId} to={`/players/${entry.playerId}`}><strong>{entry.player.name}</strong><small>{entry.reason}</small></Link>)}</div><div className={styles.panel}><span className={styles.kicker}>Guide</span>{guide ? <><h3>{guide.title}</h3><p>{guide.dek}</p><Link to={guide.href}>Read the guide →</Link></> : <p>No original guide yet. The record remains.</p>}</div><div className={styles.panel}><span className={styles.kicker}>Seasons</span>{seasons.map((season) => <div key={season.season} className={styles.miniSeason}><strong>{season.season}</strong><span>{season.position || '—'} · {season.points ?? '—'} pts</span></div>)}{featured ? <Link to={`/design-lab/time-machine?club=${club.id}&season=${featured.season}`}>Time Machine: {featured.season} →</Link> : null}</div><div className={styles.panel}><span className={styles.kicker}>Play</span><Link to={`/design-lab/flair/career`}>Career Challenge →</Link><Link to={`/play/club-mastery?club=${club.id}`}>Club Mastery →</Link><Link to={`/design-lab/flair/xi`}>Build an XI →</Link><Link to={`/design-lab/flair/clubs/${club.id}`}>Club file →</Link></div></div></section>;
}

function FlairXi() {
  const [formation, setFormation] = useState('4-3-3');
  const [picks, setPicks] = useState(() => { try { return JSON.parse(localStorage.getItem('flair-xi') || '{}'); } catch { return {}; } });
  const [active, setActive] = useState(null);
  const [query, setQuery] = useState('');
  const slots = getFormation(formation).slots;
  const activeSlot = slots.find((slot) => slot.id === active);
  const choices = useMemo(() => players.filter((player) => (!activeSlot || player.role === activeSlot.role) && (!query || `${player.name} ${player.nationality}`.toLowerCase().includes(query.toLowerCase()))).sort((a, b) => (b.honours?.length || 0) - (a.honours?.length || 0)).slice(0, 40), [activeSlot, query]);
  function choose(id) { const next = { ...picks, [active]: id }; setPicks(next); localStorage.setItem('flair-xi', JSON.stringify(next)); setActive(null); setQuery(''); }
  return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Flair XI · working tactics board</span><h1>Make the argument.</h1></div><p>Pick a formation, click a slot, choose a footballer. Saved only in this browser.</p></div><div className={styles.xiLayout}><div className={styles.pitch}>{slots.map((slot) => { const id = picks[slot.id]; const player = id ? getPlayer(id) : null; return <button key={slot.id} type="button" className={styles.pitchSlot} style={{ left: `${slot.x}%`, top: `${slot.y}%` }} onClick={() => setActive(slot.id)}><span>{slot.label}</span><strong>{player ? player.name.split(' ').slice(-1)[0] : 'Pick'}</strong></button>; })}</div><aside className={styles.xiSide}><label>Formation<select value={formation} onChange={(event) => { setFormation(event.target.value); setPicks({}); }}>{Object.keys(FORMATIONS).map((key) => <option key={key}>{key}</option>)}</select></label><button type="button" onClick={() => { setPicks({}); localStorage.removeItem('flair-xi'); }}>Reset XI</button>{activeSlot ? <div className={styles.picker}><div className={styles.pickerHead}><strong>{activeSlot.label}</strong><button type="button" onClick={() => setActive(null)}>Close</button></div><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search players" /> <div className={styles.pickerList}>{choices.map((player) => <button key={player.id} type="button" onClick={() => choose(player.id)}><PlayerPortrait player={player} size="xs" /><span>{player.name}<small>{player.role} · {player.nationality}</small></span></button>)}</div></div> : <p className={styles.copy}>Click a slot to choose a player. The board uses real roles and documented players; it does not invent ratings.</p>}</aside></div></section>;
}

export default function FlairApp() {
  useDesignLabReady();
  const { view, id } = useFlairPath();
  useEffect(() => { window.scrollTo(0, 0); }, [view, id]);
  const seoPlayer = view === 'players' && id ? getPlayer(id) : null;
  const seoClub = view === 'clubs' ? getClub(id || 'barcelona') : null;
  const seo = view === 'players' && id ? { title: `${seoPlayer?.name || 'Player'} — Flair player file`, description: `${seoPlayer?.name || 'Player'}: ${seoPlayer?.nationality || 'footballer'}, ${seoPlayer?.role || 'role'} — portrait, career ribbon and club context in the Flair player atlas.` } : view === 'players' ? { title: 'Flair Player Atlas — football careers in focus', description: 'A visual directory of real footballers, clubs, roles and career paths from the FootyCompass record.' } : view === 'clubs' ? { title: `${seoClub?.name || 'Club'} — Flair club file`, description: `${seoClub?.name || 'Club'}: squad, legends, history, honours and supporter guide in the Flair club case study.` } : view === 'arcade' ? { title: 'Flair Arcade — play the record', description: 'Five football games built from the real FootyCompass record.' } : view === 'career' ? { title: 'Flair Career Challenge — five progressive careers', description: 'A five-round career guessing game with club reveals, score decisions and player debriefs.' } : view === 'my-club' ? { title: 'Flair My Club — a local football clubhouse', description: 'Pick a club for legends, guide, history, games and XI building.' } : view === 'xi' ? { title: 'Flair XI — a working tactics board', description: 'Pick a formation and eleven real footballers on a working pitch.' } : { title: 'FootyCompass Flair — football played loud', description: 'A working Football Flair experiment: player atlas, club files, Career Challenge, My Club and XI builder using the real record.' };
  return <div className={styles.page}><Seo title={seo.title} description={seo.description} path={view === 'players' && id ? `/design-lab/flair/players/${id}` : view === 'clubs' ? `/design-lab/flair/clubs/${id || 'barcelona'}` : `/design-lab/flair${view && view !== 'home' ? `/${view}` : ''}`} noindex /><FlairNav view={view} /><main>{view === 'players' && id ? <PlayerFlairPage id={id} /> : view === 'players' ? <PlayerAtlas /> : view === 'clubs' ? <ClubFlairPage id={id || 'barcelona'} /> : view === 'arcade' ? <ArcadeHome /> : view === 'career' ? <CareerGame /> : view === 'my-club' ? <MyClubFlair /> : view === 'xi' ? <FlairXi /> : <FlairHome />}</main><footer className={styles.footer}><span>FootyCompass Flair · isolated working experiment</span><span>Real record · no invented ratings</span><Link to="/design-lab/review">Review hub ↗</Link></footer></div>;
}
