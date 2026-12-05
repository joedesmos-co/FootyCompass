import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import ClubMark from '../../components/ui/ClubMark.jsx';
import PlayerPortrait from '../../components/ui/PlayerPortrait.jsx';
import useDesignLabReady from '../useDesignLabReady.js';
import { careerClubs, dataset, directoryPlayers, featured, honourCount, playerStats } from './data.js';
import '../fonts.css';
import './directions.css';

const NAV = [
  ['home', 'Front page'],
  ['directory', 'The register'],
  ['player', 'Player story'],
  ['club', 'Club file'],
  ['game', 'Programme quiz'],
];

export default function CultureDirection() {
  useDesignLabReady();
  const { player, club, question } = featured.culture;
  const stats = playerStats(player.id);
  const [choice, setChoice] = useState(null);
  const correct = choice === question.correct;
  return (
    <div className="cul-page">
      <Seo title="Football Culture — design experiment" description="A supporter-culture editorial direction for FootyCompass: matchday programme composition, terrace photography, club files, player stories and a programme quiz." noindex />
      <div className="cul-utility"><span>Saturday 5 December 2026</span><span>Issue 01 · Football, kept in print</span><Link to="/design-lab">Design lab index ↗</Link></div>
      <header className="cul-header">
        <Link to="/design-lab" className="cul-brand"><span className="cul-mark">FC</span><span><strong>FootyCompass</strong><small>The football culture archive</small></span></Link>
        <nav className="cul-nav" aria-label="Experiment sections">{NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <div className="cul-headerMeta"><span>Programme · £0.00</span><Link to="/sources">Sources</Link></div>
      </header>

      <main>
        <section className="cul-hero" id="home">
          <div className="cul-heroGrid">
            <div className="cul-cover">
              <div className="cul-coverTop"><span>FootyCompass</span><span>Issue 01</span></div>
              <h1>The game<br /><em>beyond the 90.</em></h1>
              <div className="cul-coverPortrait"><PlayerPortrait player={player} size="profile" /><span className="cul-coverCaption">{player.name} · {player.nationality} · {player.role}</span></div>
              <div className="cul-coverFoot"><span>Players · Clubs · Culture · Games</span><span>05 Dec 2026</span></div>
            </div>
            <div className="cul-heroCopy">
              <span className="cul-kicker">The lead story · supporter culture</span>
              <h2>Football is a record.<br />It is also a place.</h2>
              <p>A player profile is not only a table. It is the club that made them, the terrace that watched them and the game that keeps the story alive. This direction treats the archive as a football publication, not a dashboard.</p>
              <div className="cul-storyLinks"><Link to={`/players/${player.id}`}>Read the Marta file →</Link><Link to={`/clubs/${club.club.id}`}>Open the Boca club file →</Link><Link to="/learn">Browse the culture archive →</Link></div>
              <div className="cul-heroFacts"><div><strong>{dataset.players}</strong><span>player files</span></div><div><strong>{dataset.clubs}</strong><span>clubs in the graph</span></div><div><strong>{dataset.guides}</strong><span>original guides</span></div><div><strong>{dataset.leagues}</strong><span>leagues</span></div></div>
            </div>
            <figure className="cul-terrace"><img src="/design-lab/culture/terrace-crowd.jpg" alt="A packed football terrace" /><figcaption><span>The terrace is part of the record.</span><span>Archive photograph · design-lab reference</span></figcaption></figure>
          </div>
        </section>

        <section className="cul-section cul-directory" id="directory">
          <div className="cul-sectionHead"><div><span className="cul-kicker">The register</span><h2>People worth following.</h2></div><p>An editorial index of the football register. Read the name, the club and the career; open the full file when a story catches you.</p></div>
          <div className="cul-index">{directoryPlayers.map((item, index) => <Link to={`/players/${item.id}`} key={item.id} className="cul-indexRow"><span className="cul-indexNumber">{String(index + 1).padStart(2, '0')}</span><PlayerPortrait player={item} size="xs" /><span className="cul-indexName"><strong>{item.name}</strong><small>{item.nationality} · {item.role} · {item.lastClubName}</small></span><span className="cul-indexMeta">{item.careerStartYear || '—'}–{item.status === 'active' ? 'now' : '—'}<small>{honourCount(item)} honours</small></span><span className="cul-indexArrow">→</span></Link>)}</div>
        </section>

        <section className="cul-section cul-player" id="player">
          <div className="cul-playerGrid">
            <div className="cul-playerMedia"><PlayerPortrait player={player} size="profile" /><span className="cul-photoCredit">Portrait from the FootyCompass licensed portrait archive.</span></div>
            <div className="cul-playerCopy">
              <span className="cul-kicker">Player story · {player.nationality}</span>
              <h2>{player.name}</h2>
              <p className="cul-deck">A career that crosses countries, clubs and eras. The file keeps the path in order and leaves the missing details visible.</p>
              <blockquote>“The record is not the whole story. It is the part we can source.”</blockquote>
              <div className="cul-statRow"><div><strong>{stats?.career?.apps ?? '—'}</strong><span>career apps</span></div><div><strong>{stats?.career?.goals ?? '—'}</strong><span>career goals</span></div><div><strong>{stats?.latestSeason?.total?.goals ?? '—'}</strong><span>2026–27 goals</span></div><div><strong>{honourCount(player)}</strong><span>honours</span></div></div>
              <div className="cul-path"><span className="cul-kicker">The path</span>{careerClubs(player).slice(0, 8).map((name, index) => <span key={name}><b>{String(index + 1).padStart(2, '0')}</b>{name}</span>)}</div>
              <Link to={`/players/${player.id}`} className="cul-primary">Read the full file →</Link>
            </div>
          </div>
        </section>

        <section className="cul-section cul-club" id="club">
          <div className="cul-clubGrid">
            <div className="cul-clubCopy">
              <span className="cul-kicker">Club file · {club.club.leagueName}</span>
              <div className="cul-clubTitle"><ClubMark club={club.club} size={64} /><h2>{club.club.name}</h2></div>
              <p className="cul-deck">{club.guide?.dek || 'A club file built from identity, ground, honours, players and supporter culture.'}</p>
              <div className="cul-clubFacts"><div><span>Ground</span><strong>{club.club.stadium || 'Not recorded'}</strong></div><div><span>City</span><strong>{club.club.city || club.club.country || 'Not recorded'}</strong></div><div><span>Players in coverage</span><strong>{club.club.playerCount}</strong></div><div><span>Recorded honours</span><strong>{club.honours.length}</strong></div></div>
              <div className="cul-honours">{club.honours.map((honour) => <span key={honour.competition}><b>{honour.count}×</b>{honour.competition}</span>)}</div>
              <div className="cul-actions"><Link to={`/clubs/${club.club.id}`} className="cul-primary">Open the club file →</Link><Link to="/play/club-mastery" className="cul-secondary">Test your club knowledge →</Link></div>
            </div>
            <div className="cul-clubVisual">{club.stadiumPhoto ? <img src={club.stadiumPhoto} alt={`${club.club.stadium || club.club.name} stadium`} /> : <img src="/design-lab/culture/wembley-1956.jpg" alt="A historic football ground" />}<div className="cul-clubSquad"><span className="cul-kicker">In the file</span>{club.players.slice(0, 5).map((item) => <Link key={item.id} to={`/players/${item.id}`}><PlayerPortrait player={item} size="xs" /><span>{item.name}<small>{item.nationality} · {item.role}</small></span><b>→</b></Link>)}</div></div>
          </div>
        </section>

        <section className="cul-section cul-game" id="game">
          <div className="cul-gameGrid">
            <div>
              <span className="cul-kicker">The programme quiz · one question</span>
              <h2>Football knowledge,<br />with the explanation.</h2>
              <p>A quiz should leave you knowing something. Each answer comes with the career path that explains it, and a route into the club or player file.</p>
              <div className="cul-gameNote"><span>Round</span><strong>01 / 05</strong><span>Score</span><strong>{choice ? (correct ? '100' : '0') : '—'}</strong></div>
            </div>
            <div className="cul-question">
              <div className="cul-questionTop"><span>Programme quiz</span><span>{question.detail}</span></div>
              <h3>{question.prompt}</h3>
              <div className="cul-options">{question.options.map((option) => <button key={option} type="button" className={choice ? (option === question.correct ? 'cul-optionCorrect' : option === choice ? 'cul-optionWrong' : '') : ''} onClick={() => setChoice(option)} disabled={Boolean(choice)}>{option}<span>{choice && option === question.correct ? '✓' : choice === option ? '×' : '→'}</span></button>)}</div>
              {choice ? <div className={`cul-feedback ${correct ? 'cul-feedbackGood' : ''}`}><strong>{correct ? 'Correct.' : 'Not quite.'}</strong><p>{question.explanation}</p><button type="button" onClick={() => setChoice(null)}>Try again</button></div> : <p className="cul-questionNote">Choose one answer to read the explanation.</p>}
            </div>
          </div>
        </section>
      </main>

      <footer className="cul-footer"><Link to="/design-lab" className="cul-brand"><span className="cul-mark">FC</span><span><strong>FootyCompass</strong><small>The football culture archive</small></span></Link><p>Design experiment only. Archive photographs are existing licensed design-lab references. Data from the FootyCompass snapshot.</p><div><Link to="/design-lab/broadcast">Broadcast direction →</Link><Link to="/design-lab/collection">Collection direction →</Link><Link to="/design-lab">All experiments →</Link></div></footer>
    </div>
  );
}
