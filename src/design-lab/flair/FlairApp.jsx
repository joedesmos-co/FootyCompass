import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import ClubMark from '../../components/ui/ClubMark.jsx';
import { getClubColors, getClubCode } from '../../data/brand.js';
import home from '../../data/flairHomeData.json';
import useDesignLabReady from '../useDesignLabReady.js';
import styles from './flair.module.css';

const Players = lazy(() => import('./FlairPlayers.jsx'));
const PlayerFileRoute = lazy(() => import('./FlairPlayerFile.jsx'));
const Clubs = lazy(() => import('./FlairClubs.jsx'));
const Arcade = lazy(() => import('./FlairArcade.jsx'));
const Career = lazy(() => import('./FlairCareer.jsx'));
const Connection = lazy(() => import('./FlairConnection.jsx'));
const Leagues = lazy(() => import('./FlairLeagues.jsx'));
const TimeMachine = lazy(() => import('./FlairTimeMachine.jsx'));
const HeadToHead = lazy(() => import('./FlairHeadToHead.jsx'));
const Journey = lazy(() => import('./FlairJourney.jsx'));
const Passport = lazy(() => import('./FlairPassport.jsx'));
const Mystery = lazy(() => import('./FlairMystery.jsx'));
const Daily = lazy(() => import('./FlairDaily.jsx'));
const ClubMastery = lazy(() => import('./FlairClubMastery.jsx'));

const NAV = [['Home', ''], ['Players', 'players'], ['Clubs', 'clubs'], ['Leagues', 'leagues'], ['Arcade', 'arcade'], ['Time Machine', 'time-machine'], ['Head to Head', 'head-to-head'], ['Journey', 'journey'], ['Passport', 'passport'], ['My Club', 'my-club']];

function useView() {
  const [params] = useSearchParams();
  const { pathname } = useLocation();
  const path = pathname.replace(/^\/design-lab\/flair\/?/, '').replace(/\/$/, '');
  const parts = path.split('/');
  const view = parts[0] || 'home';
  const pathId = parts[1] || null;
  return { view, id: params.get('id') || params.get('player') || params.get('club') || pathId || null, pathname };
}

function Nav({ view }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);
  return <header className={styles.nav}>
    <Link to="/design-lab/flair" className={styles.brand}><span className={styles.brandMark}>FC</span><span>FootyCompass<small>Flair</small></span></Link>
    <button type="button" className={`${styles.navToggle} ${open ? styles.navToggleOpen : ''}`} aria-expanded={open} aria-controls="flair-navigation" onClick={() => setOpen((value) => !value)}><span className="sr-only">{open ? 'Close Flair menu' : 'Open Flair menu'}</span><b aria-hidden="true" /><b aria-hidden="true" /><b aria-hidden="true" /></button>
    <nav id="flair-navigation" aria-label="Flair navigation" className={open ? styles.navOpen : ''}>{NAV.map(([label, href]) => <Link key={label} to={`/design-lab/flair${href ? `/${href}` : ''}`} className={view === (href || 'home') || (view === 'player' && href === 'players') ? styles.navActive : ''}>{label}</Link>)}<Link to="/design-lab/review" className={styles.navReview}>Review hub ↗</Link><Link to="/" className={styles.navProduction}>Production site ↗</Link></nav>
    <Link to="/" className={styles.exitLink}>Production site ↗</Link>
  </header>;
}


function DailyBoard() {
  const daily = home.daily;
  if (!daily) return null;
  const seed = [...new Date().toISOString().slice(0, 10)].reduce((total, char) => total + char.charCodeAt(0), 0);
  const pick = (list) => (list?.length ? list[seed % list.length] : null);
  const player = pick(daily.players);
  const club = pick(daily.clubs);
  const season = pick(daily.seasons);
  const connection = pick(daily.connections);
  const record = home.topPlayers?.length ? home.topPlayers[(seed + 1) % home.topPlayers.length] : null;
  return <section className={styles.dailyBoardSection}>
    <div className={styles.sectionHead}><div><span className={styles.kicker}>Matchday board · changes daily</span><h2>Six ways into the record.</h2></div><p>Deterministic daily picks from the sourced archive. No news, transfers or invented match results.</p></div>
    <div className={styles.dailyBoard}>
      {player ? <Link to={`/design-lab/flair/player/${player.id}`} className={styles.dailyCard}><span className={styles.dailyCardKicker}>Player of the day</span>{player.portrait ? <img src={player.portrait} alt={`${player.name} portrait`} loading="lazy" /> : null}<strong>{player.name}</strong><small>{player.nationality} · {player.role}</small><p>{player.careerApps ?? '—'} career apps · {player.careerGoals ?? '—'} goals · {player.teamTitles} team titles · {player.individualAwards} individual awards</p><b>Open the file →</b></Link> : null}
      {club ? <Link to={`/design-lab/flair/clubs?id=${club.id}`} className={styles.dailyCard}><span className={styles.dailyCardKicker}>Club of the day</span><ClubMark club={club} size={54} /><strong>{club.name}</strong><small>{club.leagueName || club.country}</small><p>{club.playerCount} documented careers{club.hasGuide ? ' · original guide' : ''}</p><b>Enter the club →</b></Link> : null}
      {season ? <Link to={`/design-lab/flair/time-machine?club=${season.clubId}`} className={styles.dailyCard}><span className={styles.dailyCardKicker}>Season to revisit</span><strong>{season.clubName}</strong><small>{season.season} · {season.manager}</small><p>{season.title}. {season.achievement}.</p><b>Set the Time Machine →</b></Link> : null}
      {connection ? <Link to="/design-lab/flair/connections" className={styles.dailyCard}><span className={styles.dailyCardKicker}>Connection to trace</span><strong className={styles.dailyVs}>{connection.a.name}<i>↔</i>{connection.b.name}</strong><small>{connection.type === 'teammate' ? 'Teammate bridge' : connection.type === 'club' ? 'Former-club bridge' : 'National-team bridge'}</small><p>{connection.a.clubs?.[0] || 'Career A'} · {connection.b.clubs?.[0] || 'Career B'}</p><b>Play Connection Five →</b></Link> : null}
      {record ? <Link to={`/design-lab/flair/player/${record.id}`} className={styles.dailyCard}><span className={styles.dailyCardKicker}>Honours, separated</span><strong>{record.name}</strong><small>{record.teamTitles} team titles · {record.individualAwards} individual awards</small><p>Team titles are winning-squad rows; individual awards are counted separately. They are not combined into one ranking.</p><b>Read the record →</b></Link> : null}
      <Link to="/design-lab/flair/daily" className={`${styles.dailyCard} ${styles.dailyCardAccent}`}><span className={styles.dailyCardKicker}>Daily challenge</span><strong>Five.<br />One date.</strong><small>UTC daily · same puzzle for everyone</small><p>Five sourced questions, immediate explanations and a spoiler-free share grid.</p><b>Play today →</b></Link>
    </div>
  </section>;
}

function Home() {
  return <>
    <section className={styles.hero}>
      <div className={styles.heroImage}><picture><source srcSet="/images/stadiums/camp-nou-aerial-480.webp 480w, /images/stadiums/camp-nou-aerial.webp 760w" sizes="100vw" type="image/webp" /><img src="/images/stadiums/camp-nou-aerial.jpg" alt="Aerial view of Camp Nou" width="760" height="570" loading="eager" fetchPriority="high" decoding="async" /></picture></div>
      <div className={styles.heroCopy}><span className={styles.kicker}>FootyCompass Flair</span><h1>Football<br /><em>played loud.</em></h1><p>Real careers, real clubs, real noise. The whole archive, the arcade and the clubhouse — no invented ratings, no account.</p><div className={styles.heroActions}><Link to="/design-lab/flair/players">Enter the player atlas →</Link><Link to="/design-lab/flair/arcade">Play the arcade</Link></div><div className={styles.heroStats}><div><strong>{home.counts.players.toLocaleString('en-GB')}</strong><span>careers</span></div><div><strong>{home.counts.clubs}</strong><span>clubs</span></div><div><strong>05</strong><span>games</span></div></div></div>
      <Link to={`/design-lab/flair/player/${home.featuredPlayers[0]?.id || 'lionel-messi'}`} className={styles.heroPoster}><span className={styles.posterNumber}>09</span><img src={home.featuredPlayers[0]?.portrait || '/images/stadiums/camp-nou-aerial.webp'} alt={home.featuredPlayers[0]?.name || 'Football player'} width="400" height="500" loading="eager" fetchPriority="high" decoding="async" /><div><span>Record in focus</span><strong>{home.featuredPlayers[0]?.name || 'Lionel Messi'}</strong><small>{home.featuredPlayers[0]?.nationality} · {home.featuredPlayers[0]?.careerGoals ?? '—'} career goals</small></div></Link>
    </section>
    <section className={styles.ticker}><span>On the record</span>{home.topPlayers.slice(0, 3).map((player) => <b key={player.id}>{player.name} · {player.teamTitles} titles / {player.individualAwards} awards</b>)}<Link to="/design-lab/flair/players">All careers →</Link></section>
    <section className={styles.threeWay}><Link to="/design-lab/flair/players" className={styles.wayCard}><span>01</span><strong>The player atlas</strong><p>Every core career, every portrait, every club path and the people who shared a dressing room.</p><b>Open →</b></Link><Link to="/design-lab/flair/clubs" className={styles.wayCard}><span>02</span><strong>The club file</strong><p>Every routable club: identity, legends, seasons, honours and the way in.</p><b>Open →</b></Link><Link to="/design-lab/flair/arcade" className={styles.wayCard}><span>03</span><strong>The arcade</strong><p>Career Challenge, Connection Five, Club Mastery, Mystery and the Daily.</p><b>Play →</b></Link></section>
    <DailyBoard />
    <section className={styles.clubStrip}><div className={styles.sectionHead}><div><span className={styles.kicker}>Club case studies</span><h2>Three clubs. Three voices.</h2></div><Link to="/design-lab/flair/clubs">All clubs →</Link></div><div className={styles.clubGrid}>{home.featuredClubs.map((club) => <Link key={club.id} to={`/design-lab/flair/clubs?id=${club.id}`} className={styles.clubCard} style={{ '--club': getClubColors(club).primary }}><span className={styles.clubCode}>{getClubCode(club)}</span><ClubMark club={club} size={44} /><h3>{club.name}</h3><p>{club.stadium || club.leagueName || 'Club record'} · {club.hasSquad ? 'verified squad' : 'historical record'}</p><small>{club.hasGuide ? 'original guide' : 'club file'} · {club.playerCount} careers</small><b>Enter the club →</b></Link>)}</div></section>
  </>;
}

export default function FlairApp() {
  const { view, id, pathname } = useView();
  useDesignLabReady(view === 'player' && Boolean(id));
  const markReady = () => { document.body.dataset.ready = 'true'; window.__FOOTYCOMPASS_READY__ = true; };
  const titles = {
    home: ['FootyCompass Flair — football played loud', 'The public-beta Flair experience: the whole player and club universe, five games, My Club and the XI builder.'],
    players: [id ? 'Flair player file' : 'Flair Player Atlas — every career', 'The complete player atlas with portraits, career paths, clubs and related players.'],
    player: ['Flair player file — the full sourced record', 'A sourced player profile with statistics, international totals, honours, chronology and biography.'],
    clubs: [id ? 'Flair club file' : 'Flair Club Files — the football universe', 'Routable clubs with identity, legends, seasons, honours and supporter guides.'],
    arcade: ['Flair Arcade — play the record', 'Five football games built from the real FootyCompass record.'],
    connections: ['Flair Connection Five — two careers, one bridge', 'A visual five-round connection game using validated teammate overlaps.'],
    leagues: [id ? 'Flair league file' : 'Flair League Atlas — supported competitions', 'Leagues, clubs, recorded careers and historical coverage.'],
    'time-machine': ['Flair Time Machine — historical club seasons', 'Season records, players in coverage, honours and context.'],
    'head-to-head': ['Flair Head to Head — compatible comparisons', 'Career and international records without invented ratings.'],
    journey: ['Flair Football Journey — one career, every stop', 'A visual chronology of documented club spells.'],
    passport: ['Flair Football Passport — local discoveries', 'Local milestones for players, clubs and games. No account.'],
    career: ['Flair Career Challenge — five progressive careers', 'A five-round career guessing game with club reveals, score decisions and player debriefs.'],
    mystery: ['Flair Mystery Player — reveal the career', 'A progressive clue game built from sourced careers, with hints, scoring and local streaks.'],
    daily: ['Flair Daily Challenge — five questions, one UTC date', 'A shared five-question football challenge with explanations, streaks and a spoiler-free share grid.'],
    'club-mastery': ['Flair Club Mastery — three levels, one club', 'A three-level club quiz built from documented players, honours, stadiums and history.'],
    'my-club': ['Flair My Club — a local football clubhouse', 'Pick a club for legends, guide, history, games and XI building.'],
    xi: ['Flair XI — a working tactics board', 'Pick a formation and eleven real footballers on a working pitch.'],
  };
  const [title, description] = titles[view] || titles.home;
  return <div className={styles.page}><Seo title={title} description={description} path={view === 'player' ? pathname : `/design-lab/flair${view === 'home' ? '' : `/${view}`}`} noindex /><Nav view={view} /><main><Suspense fallback={<div className={styles.loading}>Loading the football universe…</div>}>{view === 'players' ? <Players /> : view === 'player' ? <PlayerFileRoute id={id} onReady={markReady} /> : view === 'clubs' ? <Clubs /> : view === 'arcade' ? <Arcade view="arcade" /> : view === 'connections' ? <Connection /> : view === 'leagues' ? <Leagues /> : view === 'time-machine' ? <TimeMachine /> : view === 'head-to-head' ? <HeadToHead /> : view === 'journey' ? <Journey /> : view === 'passport' ? <Passport /> : view === 'career' ? <Career /> : view === 'mystery' ? <Mystery /> : view === 'daily' ? <Daily /> : view === 'club-mastery' ? <ClubMastery /> : view === 'my-club' ? <Arcade view="my-club" /> : view === 'xi' ? <Arcade view="xi" /> : <Home />}</Suspense></main><footer className={styles.footer}><span>FootyCompass · football discovery</span><span>Sourced records · no invented ratings</span><Link to="/">FootyCompass home ↗</Link></footer></div>;
}
