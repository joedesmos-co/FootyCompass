import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import ClubMark from '../../components/ui/ClubMark.jsx';
import PlayerPortrait from '../../components/ui/PlayerPortrait.jsx';
import useDesignLabReady from '../useDesignLabReady.js';
import { careerClubs, dataset, directoryPlayers, featured, honourCount, portrait, player as getPlayer, playerStats } from './data.js';
import '../fonts.css';
import './directions.css';

const NAV = [
  ['home', 'Front page'],
  ['directory', 'Squad sheet'],
  ['player', 'Player file'],
  ['club', 'Club file'],
  ['game', 'The desk'],
];

function Stat({ value, label }) {
  return <div className="bw-stat"><strong>{value ?? '—'}</strong><span>{label}</span></div>;
}

export default function BroadcastDirection() {
  useDesignLabReady();
  const { player, club, question } = featured.broadcast;
  const stats = playerStats(player.id);
  const [choice, setChoice] = useState(null);
  const correct = choice === question.correct;
  return (
    <div className="bw-page">
      <Seo title="Football Broadcast — design experiment" description="A bold contemporary sports broadcast direction for FootyCompass: full-bleed photography, scoreboard data, squad sheets and a live-desk quiz." noindex />
      <header className="bw-header">
        <Link to="/design-lab" className="bw-brand"><span className="bw-brandMark">FC</span><span>FootyCompass<small>Broadcast lab</small></span></Link>
        <nav className="bw-nav" aria-label="Experiment sections">{NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <div className="bw-headerMeta"><span className="bw-liveDot" /> Data snapshot · 05 Dec 2026 <Link to="/design-lab">Lab index ↗</Link></div>
      </header>

      <main>
        <section className="bw-hero" id="home">
          <div className="bw-heroGrid">
            <div className="bw-heroCopy">
              <span className="bw-kicker">The football record · matchday presentation</span>
              <h1>The game,<br /><em>in full flight.</em></h1>
              <p>Careers, clubs and competitions presented like a live broadcast: clear scores, strong photography and the record underneath every number.</p>
              <div className="bw-heroActions"><a href="#directory" className="bw-primary">Open the squad sheet</a><a href="#game" className="bw-secondary">Play the desk →</a></div>
              <div className="bw-heroStats"><Stat value={dataset.players} label="player files" /><Stat value={dataset.portraits} label="portraits" /><Stat value={dataset.clubsWithSquads} label="verified squads" /><Stat value={dataset.leagues} label="leagues" /></div>
            </div>
            <div className="bw-heroMedia">
              <img src={portrait(player.id)} alt={`${player.name} portrait`} />
              <div className="bw-heroShade" />
              <div className="bw-heroBadge"><span>Profile 09</span><span>{player.nationality}</span></div>
              <div className="bw-heroName"><span>{player.lastClubName}</span><strong>{player.name}</strong><small>{player.role === 'FW' ? 'Forward' : player.role} · {player.birthYear}</small></div>
              <div className="bw-heroNumbers"><div><strong>{stats?.career?.apps ?? '—'}</strong><span>apps</span></div><div><strong>{stats?.career?.goals ?? '—'}</strong><span>goals</span></div><div><strong>{honourCount(player)}</strong><span>honours</span></div></div>
            </div>
          </div>
          <div className="bw-ticker"><span className="bw-tickerLabel">On the record</span><p><b>Haaland</b> {stats?.latestSeason?.total?.apps ?? '—'} apps · {stats?.latestSeason?.total?.goals ?? '—'} goals <small>2026–27 all club</small></p><p><b>Yamal</b> Barcelona · {getPlayer('lamine-yamal').spells.length} recorded spells</p><p><b>Marta</b> {careerClubs(getPlayer('marta')).length} clubs · {honourCount(getPlayer('marta'))} honours</p><a href="#directory">Full register →</a></div>
        </section>

        <section className="bw-section bw-directory" id="directory">
          <div className="bw-sectionHead"><div><span className="bw-kicker">The squad sheet</span><h2>Names on the board.</h2></div><p>Sixteen sourced profiles from the full register. No ratings, no invented squad numbers. Open a player, follow the career.</p></div>
          <div className="bw-table" aria-label="Player directory preview">
            <div className="bw-tableHead"><span>Player</span><span>Club</span><span>Nation</span><span>Career</span><span>Honours</span><span /></div>
            {directoryPlayers.slice(0, 10).map((item, index) => (
              <Link to={`/players/${item.id}`} className="bw-tableRow" key={item.id}>
                <span className="bw-tablePlayer"><span className="bw-index">{String(index + 1).padStart(2, '0')}</span><PlayerPortrait player={item} size="xs" /><strong>{item.name}</strong></span>
                <span>{item.lastClubName || 'Not recorded'}</span><span>{item.nationality}</span><span>{item.careerStartYear || '—'}–{item.status === 'active' ? 'now' : '—'}</span><span>{honourCount(item)}</span><span className="bw-arrow">→</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="bw-section bw-player" id="player">
          <div className="bw-playerGrid">
            <div className="bw-playerMedia"><img src={portrait(player.id)} alt={`${player.name} portrait`} /><span className="bw-playerNumber">09</span><div className="bw-playerMediaFoot"><span>{player.lastClubName}</span><span>{player.nationality}</span></div></div>
            <div className="bw-playerCopy">
              <span className="bw-kicker">Player file · {player.nationality}</span>
              <h2>{player.name}</h2>
              <p className="bw-deck">A career measured in clubs, seasons and the record underneath. The profile keeps identity, career path and statistics in separate layers.</p>
              <div className="bw-playerStats"><Stat value={stats?.career?.apps} label="career apps" /><Stat value={stats?.career?.goals} label="career goals" /><Stat value={stats?.latestSeason?.total?.apps} label="2026–27 apps" /><Stat value={honourCount(player)} label="recorded honours" /></div>
              <div className="bw-path"><span className="bw-kicker">The path</span>{careerClubs(player).slice(0, 7).map((name) => <span key={name}>{name}</span>)}</div>
              <div className="bw-actions"><Link to={`/players/${player.id}`} className="bw-primary">Open the full profile</Link><Link to="/explore/players" className="bw-secondary">All players →</Link></div>
            </div>
          </div>
        </section>

        <section className="bw-section bw-club" id="club">
          <div className="bw-clubGrid">
            <div className="bw-clubCopy">
              <span className="bw-kicker">Club file · {club.club.leagueName}</span>
              <div className="bw-clubTitle"><ClubMark club={club.club} size={74} /><h2>{club.club.name}</h2></div>
              <p className="bw-deck">{club.guide?.dek || `${club.club.name} in the FootyCompass record: identity, honours, players and the ground.`}</p>
              <div className="bw-clubStats"><Stat value={club.club.playerCount} label="players in coverage" /><Stat value={club.honours.length} label="recorded competitions" /><Stat value={club.players.length} label="profiled players" /></div>
              <div className="bw-honours">{club.honours.map((honour) => <div key={honour.competition}><strong>{honour.count}×</strong><span>{honour.competition}</span></div>)}</div>
              <div className="bw-actions"><Link to={`/clubs/${club.club.id}`} className="bw-primary">Open the club file</Link><Link to={`/play/club-mastery?club=${club.club.id}`} className="bw-secondary">Test your knowledge →</Link></div>
            </div>
            <div className="bw-clubMedia">
              {club.stadiumPhoto ? <img src={club.stadiumPhoto} alt={`${club.club.stadium || club.club.name} stadium`} /> : <img src="/design-lab/camp-nou-interior.jpg" alt="Camp Nou before a match" />}
              <div className="bw-clubSquad"><span className="bw-kicker">In the register</span>{club.players.slice(0, 5).map((item) => <Link key={item.id} to={`/players/${item.id}`}><PlayerPortrait player={item} size="xs" /><span>{item.name}<small>{item.nationality} · {item.role}</small></span><b>→</b></Link>)}</div>
            </div>
          </div>
        </section>

        <section className="bw-section bw-game" id="game">
          <div className="bw-gameGrid">
            <div>
              <span className="bw-kicker">The desk · round 1 of 5</span>
              <h2>Read the career.<br />Name the move.</h2>
              <p>Every question is built from a documented career. Pick an answer, get the explanation, then carry the score into the next round.</p>
              <div className="bw-scoreboard"><span>Round</span><strong>01 / 05</strong><span>Score</span><strong>{choice ? (correct ? '100' : '0') : '—'}</strong><span>Streak</span><strong>{correct ? '1' : '0'}</strong></div>
            </div>
            <div className="bw-question">
              <div className="bw-questionTop"><span>{question.detail}</span><span>Career path</span></div>
              <h3>{question.prompt}</h3>
              <div className="bw-options">{question.options.map((option) => <button key={option} type="button" className={choice ? (option === question.correct ? 'bw-optionCorrect' : option === choice ? 'bw-optionWrong' : '') : ''} onClick={() => setChoice(option)} disabled={Boolean(choice)}>{option}<span>{choice && option === question.correct ? '✓' : choice === option ? '×' : '→'}</span></button>)}</div>
              {choice ? <div className={`bw-feedback ${correct ? 'bw-feedbackGood' : ''}`}><strong>{correct ? 'Correct.' : 'Not quite.'}</strong><p>{question.explanation}</p><button type="button" onClick={() => setChoice(null)}>Try the round again</button></div> : <p className="bw-questionNote">Choose one club to see the explanation.</p>}
            </div>
          </div>
        </section>
      </main>

      <footer className="bw-footer"><Link to="/design-lab" className="bw-brand"><span className="bw-brandMark">FC</span><span>FootyCompass<small>Broadcast lab</small></span></Link><p>Design experiment only. Not in the main navigation, search index or production build. Data from the FootyCompass snapshot.</p><div><Link to="/design-lab/collection">Collection direction →</Link><Link to="/design-lab/culture-proof">Culture direction →</Link><Link to="/design-lab">All experiments →</Link></div></footer>
    </div>
  );
}
