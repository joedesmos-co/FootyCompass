import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import PlayerPortrait from '../components/ui/PlayerPortrait.jsx';
import useDesignLabReady from '../design-lab/useDesignLabReady.js';
import playerIndex from '../data/experience/playerIndex.json';
import clubIndex from '../data/experience/clubIndex.json';
import { getLayoutLeague } from '../lib/layoutIndex.js';

const getPlayer = (id) => playerIndex.players?.[id] || null;
const getClub = (id) => clubIndex.clubs?.[id] || null;
const getLeague = (id) => getLayoutLeague(id);
import { readPassport, resetPassport, setPassportEnabled, clearPassportCollection } from '../lib/passport.js';
import { readJson, STORAGE_KEYS } from '../lib/storage.js';
import styles from '../styles/passport.module.css';

function countMastery(progress) {
  return Object.values(progress || {}).reduce((total, club) => total + Object.values(club || {}).filter((level) => level && typeof level === 'object' && (level.attempts || level.best)).length, 0);
}

export default function PassportPrototypePage() {
  useDesignLabReady();
  const [passport, setPassport] = useState(() => readPassport());
  const [status, setStatus] = useState('');
  const daily = readJson(STORAGE_KEYS.daily, null);
  const career = readJson(STORAGE_KEYS.careerStreak, { bestScore: 0, best: 0 });
  const mystery = readJson(STORAGE_KEYS.mysteryStreak, { bestScore: 0, best: 0 });
  const mastery = readJson('club-mastery-progress.v1', {});
  const xi = readJson(STORAGE_KEYS.xi, null);
  const players = passport.players.map(getPlayer).filter(Boolean);
  const clubs = passport.clubs.map(getClub).filter(Boolean);
  const leagues = passport.leagues.map(getLeague).filter(Boolean);
  const masteryCount = countMastery(mastery);
  const xiCount = (xi?.slots || []).filter(Boolean).length;
  const milestones = useMemo(() => {
    const rows = [
      { id: 'first-player', label: 'First player file', current: players.length, target: 1, detail: 'Open any player profile.', to: '/explore/players' },
      { id: 'five-players', label: 'Five careers followed', current: players.length, target: 5, detail: 'Explore five different player files.', to: '/explore/players' },
      { id: 'ten-players', label: 'Ten careers followed', current: players.length, target: 10, detail: 'Explore ten different player files.', to: '/explore/players' },
      { id: 'first-club', label: 'First club file', current: clubs.length, target: 1, detail: 'Open any club profile.', to: '/explore/clubs' },
      { id: 'five-clubs', label: 'Five clubs explored', current: clubs.length, target: 5, detail: 'Open five club profiles.', to: '/explore/clubs' },
      { id: 'three-leagues', label: 'Three leagues explored', current: leagues.length, target: 3, detail: 'Open three league pages.', to: '/explore/leagues' },
      { id: 'daily', label: 'Daily Challenge completed', current: daily?.dateKey ? 1 : 0, target: 1, detail: 'Complete a Daily Challenge.', to: '/play/daily' },
      { id: 'career', label: 'Career Challenge played', current: career?.bestScore || career?.best ? 1 : 0, target: 1, detail: 'Finish a Career Challenge or single round.', to: '/play/career-guess/challenge' },
      { id: 'mystery', label: 'Mystery Player played', current: mystery?.bestScore || mystery?.best ? 1 : 0, target: 1, detail: 'Finish a Mystery Player round.', to: '/play/mystery-player' },
      { id: 'mastery', label: 'Club Mastery attempted', current: masteryCount, target: 1, detail: 'Complete a Club Mastery level.', to: '/play/club-mastery' },
      { id: 'xi', label: 'XI saved', current: xiCount, target: 11, detail: 'Save a full starting XI.', to: '/tools/xi-builder' },
    ];
    return rows.map((row) => ({ ...row, done: row.current >= row.target, percent: Math.min(100, Math.round((row.current / row.target) * 100)) }));
  }, [players.length, clubs.length, leagues.length, daily, career, mystery, masteryCount, xiCount]);
  const achieved = milestones.filter((item) => item.done).length;
  const overallPercent = Math.round((achieved / milestones.length) * 100);
  const nextMilestone = milestones.find((item) => !item.done) || null;

  function toggle() {
    const next = setPassportEnabled(!passport.enabled);
    setPassport(next);
    setStatus(next.enabled ? 'Passport recording is on.' : 'Passport recording is off. Existing stamps are kept.');
  }
  function reset() {
    if (!window.confirm('Reset all local passport stamps? This cannot be undone.')) return;
    setPassport(resetPassport());
    setStatus('Passport reset. No account data was ever stored.');
  }
  function clear(type) {
    setPassport(clearPassportCollection(type));
    setStatus(`${type} stamps cleared.`);
  }

  return (
    <div className={styles.page}>
      <Seo title="Football Passport — local discovery prototype" description="An optional local-first football passport: players, clubs, leagues, challenges and saved XIs. No account, no purchases, no streak pressure." noindex />
      <header className={styles.header}><Link to="/design-lab" className={styles.brand}><span className={styles.mark}>FC</span><span>FootyCompass<small>Football Passport · prototype</small></span></Link><div className={styles.headerMeta}><span>Design lab · local only</span><Link to="/design-lab">Back to experiments ↗</Link></div></header>
      <main className={styles.main}>
        <section className={styles.hero}><div><span className={styles.kicker}>Football Passport · local discovery</span><h1>Your football trail.<br /><em>Kept on this device.</em></h1><p>A quiet record of the players, clubs and leagues you have explored. No account, no purchases, no randomised packs and no pressure to keep a streak. You can switch it off or reset it at any time.</p><div className={styles.actions}><button type="button" className={styles.primary} onClick={toggle}>{passport.enabled ? 'Turn passport off' : 'Turn passport on'}</button><button type="button" className={styles.secondary} onClick={reset}>Reset passport</button>{status ? <span className={styles.status}>{status}</span> : null}</div></div><div className={styles.passportCover}><div className={styles.coverTop}><span>FootyCompass</span><span>Passport 01</span></div><div className={styles.coverMark}>FC</div><h2>Football<br />Passport</h2><div className={styles.coverStats}><div><strong>{players.length}</strong><span>{players.length === 1 ? 'player' : 'players'}</span></div><div><strong>{clubs.length}</strong><span>{clubs.length === 1 ? 'club' : 'clubs'}</span></div><div><strong>{leagues.length}</strong><span>{leagues.length === 1 ? 'league' : 'leagues'}</span></div><div><strong>{achieved}/{milestones.length}</strong><span>milestones</span></div></div><div className={styles.coverProgress}><div className={styles.coverTrack} role="progressbar" aria-label="Passport milestones recorded" aria-valuemin={0} aria-valuemax={milestones.length} aria-valuenow={achieved}><span style={{ width: `${overallPercent}%` }} /></div><span>{overallPercent}% of the optional trail recorded</span></div><span className={styles.coverNote}>Local only · no account</span></div></section>

        <section className={styles.section}><div className={styles.sectionHead}><div><span className={styles.kicker}>Milestones</span><h2>The football trail.</h2></div><p>Milestones are simple exploration markers. They are not rarity tiers, scores or a reason to keep playing when you do not want to.</p></div>{nextMilestone ? <p className={styles.nextUp}><span>Optional next marker</span><strong>{nextMilestone.label}</strong> · {Math.min(nextMilestone.current, nextMilestone.target)} of {nextMilestone.target}. <Link to={nextMilestone.to}>Continue exploring →</Link></p> : <p className={styles.nextUp}><span>Trail complete</span><strong>Every current marker is recorded.</strong> Nothing further is required.</p>}<div className={styles.milestoneGrid}>{milestones.map((item) => <div key={item.id} className={item.done ? styles.milestoneDone : styles.milestone}><span className={styles.milestoneMark}>{item.done ? '✓' : '○'}</span><div className={styles.milestoneBody}><div className={styles.milestoneTitle}><strong>{item.label}</strong><span>{Math.min(item.current, item.target)}/{item.target}</span></div><p>{item.detail}</p><div className={styles.miniTrack} role="progressbar" aria-label={`${item.label}: ${Math.min(item.current, item.target)} of ${item.target}`} aria-valuemin={0} aria-valuemax={item.target} aria-valuenow={Math.min(item.current, item.target)}><span style={{ width: `${item.percent}%` }} /></div></div></div>)}</div></section>

        <section className={styles.section}><div className={styles.sectionHead}><div><span className={styles.kicker}>Stamps</span><h2>Players, clubs and leagues.</h2></div><p>Stamps appear when you open a profile. They are stored in this browser and are never uploaded.</p></div><div className={styles.stampColumns}>
          <div><div className={styles.stampHead}><h3>Players</h3><button type="button" onClick={() => clear('players')}>Clear</button></div><div className={styles.stampGrid}>{players.length ? players.map((item) => <Link key={item.id} to={`/players/${item.id}`} className={styles.playerStamp}><PlayerPortrait player={item} size="sm" /><span>{item.name}<small>{item.nationality}</small></span></Link>) : <p className={styles.empty}>No player stamps yet. Open a player profile to begin.</p>}</div></div>
          <div><div className={styles.stampHead}><h3>Clubs</h3><button type="button" onClick={() => clear('clubs')}>Clear</button></div><div className={styles.clubStamps}>{clubs.length ? clubs.map((item) => <Link key={item.id} to={`/clubs/${item.id}`} className={styles.clubStamp}><ClubMark club={item} size={30} /><span>{item.name}<small>{item.country || 'Country not recorded'}</small></span></Link>) : <p className={styles.empty}>No club stamps yet. Open a club profile to begin.</p>}</div></div>
          <div><div className={styles.stampHead}><h3>Leagues</h3><button type="button" onClick={() => clear('leagues')}>Clear</button></div><div className={styles.leagueStamps}>{leagues.length ? leagues.map((item) => <Link key={item.id} to={`/leagues/${item.id}`} className={styles.leagueStamp}><span>{item.countryCode || '—'}</span><strong>{item.name}</strong></Link>) : <p className={styles.empty}>No league stamps yet. Open a league page to begin.</p>}</div></div>
        </div></section>

        <section className={styles.section}><div className={styles.sectionHead}><div><span className={styles.kicker}>Game record</span><h2>What you have played.</h2></div><p>Derived from the existing local game storage. The passport does not create a second game history.</p></div><div className={styles.gameGrid}><div><span>Daily Challenge</span><strong>{daily?.dateKey ? 'Completed' : 'Not yet'}</strong><Link to="/play/daily">Open daily →</Link></div><div><span>Career Challenge</span><strong>{career?.bestScore || career?.best ? `Best ${career.bestScore || 0}` : 'Not yet'}</strong><Link to="/play/career-guess/challenge">Open challenge →</Link></div><div><span>Mystery Player</span><strong>{mystery?.bestScore || mystery?.best ? `Best ${mystery.bestScore || 0}` : 'Not yet'}</strong><Link to="/play/mystery-player">Open mystery →</Link></div><div><span>Club Mastery</span><strong>{masteryCount ? `${masteryCount} levels attempted` : 'Not yet'}</strong><Link to="/play/club-mastery">Open mastery →</Link></div><div><span>Saved XI</span><strong>{(xi?.slots || []).filter(Boolean).length}/11</strong><Link to="/tools/xi-builder">Open XI builder →</Link></div></div></section>

        <section className={styles.section}><div className={styles.sectionHead}><div><span className={styles.kicker}>Privacy</span><h2>Local, optional, erasable.</h2></div><p>The passport is a browser-local record. There is no account, no server sync, no purchase and no algorithm deciding what you should collect next.</p></div><div className={styles.privacyGrid}><div><strong>Stored in this browser</strong><p>Players, clubs, leagues and the passport on/off state use localStorage.</p></div><div><strong>Game history stays separate</strong><p>The passport reads existing local game results rather than duplicating them.</p></div><div><strong>Reset or disable</strong><p>You can reset the whole passport or clear one collection at any time.</p></div></div></section>
      </main>
      <footer className={styles.footer}><span>FootyCompass · Football Passport prototype</span><span>Local only · no account · no purchases · no randomised packs</span><Link to="/design-lab">Design lab ↗</Link></footer>
    </div>
  );
}
