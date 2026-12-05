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
  ['home', 'The album'],
  ['directory', 'Card index'],
  ['player', 'Player card'],
  ['club', 'Club file'],
  ['game', 'Card quiz'],
];

function Card({ item, index, large = false }) {
  return (
    <Link to={`/players/${item.id}`} className={`col-card ${large ? 'col-cardLarge' : ''}`} style={{ '--col-club': item.lastClubId ? `var(--club-${item.lastClubId}, #2b3a2f)` : '#2b3a2f' }}>
      <div className="col-cardTop"><span>No. {String(index + 1).padStart(3, '0')}</span><span>{item.nationality}</span></div>
      <div className="col-cardFace"><PlayerPortrait player={item} size={large ? 'profile' : 'md'} /><span className="col-cardRole">{item.role}</span><span className="col-cardNation">{item.nationality?.slice(0, 3).toUpperCase()}</span></div>
      <div className="col-cardName"><h3>{item.name}</h3><span>{item.lastClubName || 'Club not recorded'} · {item.careerStartYear || '—'}–</span></div>
      <div className="col-cardFoot"><span>Career {careerClubs(item).length} clubs</span><span>{honourCount(item)} honours</span></div>
    </Link>
  );
}

export default function CollectionDirection() {
  useDesignLabReady();
  const { player, club, question } = featured.collection;
  const stats = playerStats(player.id);
  const [choice, setChoice] = useState(null);
  const correct = choice === question.correct;
  return (
    <div className="col-page">
      <Seo title="Football Collection — design experiment" description="A collectible football album direction for FootyCompass: player cards, club files, career stamps and a card quiz. No invented ratings or rarity." noindex />
      <header className="col-header">
        <Link to="/design-lab" className="col-brand"><span className="col-mark">FC</span><span>FootyCompass<small>The football album</small></span></Link>
        <nav className="col-nav" aria-label="Experiment sections">{NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <div className="col-headerMeta"><span>Album 01</span><span>{dataset.players} entries</span><Link to="/design-lab">Lab index ↗</Link></div>
      </header>

      <main>
        <section className="col-hero" id="home">
          <div className="col-heroGrid">
            <div className="col-heroCopy">
              <span className="col-kicker">A football album · not a ratings game</span>
              <h1>Collect the career.<br /><em>Keep the record.</em></h1>
              <p>Every card is a real player file: portrait, clubs, career path and honours. No artificial rarity, no invented scores — just the football record, kept like a sticker album.</p>
              <div className="col-heroActions"><a href="#directory" className="col-primary">Open the card index</a><a href="#game" className="col-secondary">Play the card quiz →</a></div>
              <div className="col-albumStats"><div><strong>{dataset.portraits}</strong><span>portrait cards</span></div><div><strong>{dataset.players}</strong><span>album entries</span></div><div><strong>{dataset.clubsWithSquads}</strong><span>club files</span></div><div><strong>{dataset.guides}</strong><span>guides</span></div></div>
            </div>
            <div className="col-heroCards">
              <div className="col-cardStack col-cardStackBack"><span>Career path</span><strong>{careerClubs(player).slice(-3).join(' → ')}</strong></div>
              <div className="col-cardStack col-cardStackMid"><span>Club file</span><strong>{club.club.name}</strong></div>
              <Card item={player} index={0} large />
            </div>
          </div>
          <div className="col-packStrip"><span>Inside this album</span><p>Portraits · career paths · club files · honours · stadiums · guides</p><a href="#directory">Turn the page →</a></div>
        </section>

        <section className="col-section col-directory" id="directory">
          <div className="col-sectionHead"><div><span className="col-kicker">Card index</span><h2>Sixteen entries from the register.</h2></div><p>Cards are ordered by the football record, not by a made-up rarity. Open one to see the full career file.</p></div>
          <div className="col-cardGrid">{directoryPlayers.map((item, index) => <Card key={item.id} item={item} index={index} />)}</div>
        </section>

        <section className="col-section col-player" id="player">
          <div className="col-playerGrid">
            <div className="col-playerCardWrap"><Card item={player} index={0} large /><div className="col-cardNote"><span>Entry 001</span><p>Portrait, career and honours are sourced from the FootyCompass dataset. The card is a presentation layer, not a rating.</p></div></div>
            <div className="col-playerCopy">
              <span className="col-kicker">Player card · {player.nationality}</span>
              <h2>{player.name}</h2>
              <p className="col-deck">The album entry keeps the career in order: clubs, seasons and the record that connects them. No overall rating, no chemistry, no artificial scarcity.</p>
              <div className="col-stats"><div><strong>{stats?.career?.apps ?? '—'}</strong><span>career apps</span></div><div><strong>{stats?.career?.goals ?? '—'}</strong><span>career goals</span></div><div><strong>{stats?.latestSeason?.total?.goals ?? '—'}</strong><span>2026–27 goals</span></div><div><strong>{honourCount(player)}</strong><span>honours</span></div></div>
              <div className="col-stamps"><span className="col-kicker">Career stamps</span>{careerClubs(player).slice(0, 8).map((name, index) => <span key={name}><b>{String(index + 1).padStart(2, '0')}</b>{name}</span>)}</div>
              <div className="col-actions"><Link to={`/players/${player.id}`} className="col-primary">Open the full file</Link><Link to="/explore/players" className="col-secondary">Browse the album →</Link></div>
            </div>
          </div>
        </section>

        <section className="col-section col-club" id="club">
          <div className="col-clubGrid">
            <div className="col-clubCopy">
              <span className="col-kicker">Club file · {club.club.leagueName}</span>
              <div className="col-clubTitle"><ClubMark club={club.club} size={64} /><h2>{club.club.name}</h2></div>
              <p className="col-deck">{club.guide?.dek || 'A club file with identity, ground, honours and the players whose careers pass through it.'}</p>
              <div className="col-clubFacts"><div><span>Ground</span><strong>{club.club.stadium || 'Not recorded'}</strong></div><div><span>City</span><strong>{club.club.city || club.club.country || 'Not recorded'}</strong></div><div><span>Players in coverage</span><strong>{club.club.playerCount}</strong></div><div><span>Recorded honours</span><strong>{club.honours.length}</strong></div></div>
              <div className="col-clubHonours">{club.honours.map((honour) => <span key={honour.competition}><b>{honour.count}×</b>{honour.competition}</span>)}</div>
              <div className="col-actions"><Link to={`/clubs/${club.club.id}`} className="col-primary">Open the club file</Link><Link to={`/play/club-mastery?club=${club.club.id}`} className="col-secondary">Club Mastery →</Link></div>
            </div>
            <div className="col-clubPanel">
              <div className="col-clubPanelHead"><span>Club checklist</span><span>{club.players.length} profiled</span></div>
              {club.players.slice(0, 5).map((item, index) => <Link to={`/players/${item.id}`} key={item.id}><span>{String(index + 1).padStart(2, '0')}</span><PlayerPortrait player={item} size="xs" /><strong>{item.name}</strong><small>{item.nationality}</small><b>→</b></Link>)}
              <div className="col-clubPanelFoot"><span>Next page</span><strong>Test the club in Club Mastery</strong></div>
            </div>
          </div>
        </section>

        <section className="col-section col-game" id="game">
          <div className="col-gameGrid">
            <div>
              <span className="col-kicker">Card quiz · one question</span>
              <h2>Turn the card over.<br />Name the move.</h2>
              <p>Each round is built from a documented career. Pick a club, see the explanation, and keep the card in the album either way.</p>
              <div className="col-gameScore"><span>Round</span><strong>01 / 05</strong><span>Score</span><strong>{choice ? (correct ? '100' : '0') : '—'}</strong></div>
            </div>
            <div className="col-questionCard">
              <div className="col-questionTop"><span>Career card</span><span>{question.detail}</span></div>
              <h3>{question.prompt}</h3>
              <div className="col-options">{question.options.map((option) => <button key={option} type="button" className={choice ? (option === question.correct ? 'col-optionCorrect' : option === choice ? 'col-optionWrong' : '') : ''} onClick={() => setChoice(option)} disabled={Boolean(choice)}>{option}<span>{choice && option === question.correct ? '✓' : choice === option ? '×' : '→'}</span></button>)}</div>
              {choice ? <div className={`col-feedback ${correct ? 'col-feedbackGood' : ''}`}><strong>{correct ? 'Card kept.' : 'Turn it over.'}</strong><p>{question.explanation}</p><button type="button" onClick={() => setChoice(null)}>Try again</button></div> : <p className="col-questionNote">Choose one club to check the card.</p>}
            </div>
          </div>
        </section>
      </main>

      <footer className="col-footer"><Link to="/design-lab" className="col-brand"><span className="col-mark">FC</span><span>FootyCompass<small>The football album</small></span></Link><p>Design experiment only. No artificial player ratings, rarity or pack mechanics. Data from the FootyCompass snapshot.</p><div><Link to="/design-lab/broadcast">Broadcast direction →</Link><Link to="/design-lab/culture-proof">Culture direction →</Link><Link to="/design-lab">All experiments →</Link></div></footer>
    </div>
  );
}
