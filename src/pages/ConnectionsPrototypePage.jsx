import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import PlayerPortrait from '../components/ui/PlayerPortrait.jsx';
import ShareResult from '../components/games/ShareResult.jsx';
import useDesignLabReady from '../design-lab/useDesignLabReady.js';
import puzzlesData from '../data/connectionsPuzzles.json';
import styles from '../styles/connections.module.css';

const ROUNDS = 5;

function shuffle(values, seed) {
  const list = [...values];
  let state = seed || 7;
  for (let index = list.length - 1; index > 0; index -= 1) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const swap = state % (index + 1);
    [list[index], list[swap]] = [list[swap], list[index]];
  }
  return list;
}

function PlayerSide({ player, side }) {
  return (
    <div className={`${styles.playerSide} ${side === 'b' ? styles.playerSideB : ''}`}>
      <div className={styles.playerPhoto}>{player.portrait ? <img src={player.portrait} alt={`${player.name} portrait`} /> : <span>{player.name.slice(0, 2)}</span>}</div>
      <div className={styles.playerMeta}><span>{side === 'a' ? 'Player A' : 'Player B'}</span><h2>{player.name}</h2><p>{player.nationality} · {player.role}</p></div>
      <div className={styles.clubChips}>{player.clubs.map((club) => <span key={club}>{club}</span>)}</div>
    </div>
  );
}

export default function ConnectionsPrototypePage() {
  useDesignLabReady();
  const [seed, setSeed] = useState(17);
  const rounds = useMemo(() => shuffle(puzzlesData.puzzles, seed).slice(0, ROUNDS), [seed]);
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [results, setResults] = useState([]);
  const [finished, setFinished] = useState(false);
  const round = rounds[index];
  const correct = choice === round?.correctId;
  const score = results.filter((result) => result.correct).length * 100;

  function choose(id) {
    if (choice) return;
    setChoice(id);
    setResults((previous) => [...previous, { roundId: round.id, correct: id === round.correctId }]);
  }

  function next() {
    if (index + 1 >= ROUNDS) { setFinished(true); return; }
    setIndex((value) => value + 1);
    setChoice(null);
  }

  function replay() {
    setSeed((value) => value + 31);
    setIndex(0);
    setChoice(null);
    setResults([]);
    setFinished(false);
  }

  const shareText = `FootyCompass · Connection Five\n${score}/500\n${results.map((result) => result.correct ? '●' : '○').join('')}\nfootycompass.com/design-lab/connections`;

  return (
    <div className={styles.page}>
      <Seo title="Connection Five — playable prototype" description="An isolated football connections prototype: find the player who links two careers through documented teammate spells." noindex />
      <header className={styles.header}>
        <Link to="/design-lab" className={styles.brand}><span className={styles.mark}>FC</span><span>FootyCompass<small>Connections prototype</small></span></Link>
        <div className={styles.headerMeta}><span>Design lab · not in Games navigation</span><Link to="/design-lab">Back to experiments ↗</Link></div>
      </header>

      <main className={styles.main}>
        {!finished ? (
          <>
            <section className={styles.hero}>
              <span className={styles.kicker}>Connection Five · round {index + 1} of {ROUNDS}</span>
              <h1>Football is a web.<br /><em>Find the link.</em></h1>
              <p>Two careers that never overlapped. One player who shared a club with both. Pick the bridge; every connection is checked against documented teammate spells.</p>
              <div className={styles.scoreBar}><div><span>Score</span><strong>{score}</strong></div><div><span>Round</span><strong>{String(index + 1).padStart(2, '0')} / 05</strong></div><div><span>Correct</span><strong>{results.filter((result) => result.correct).length}</strong></div></div>
            </section>

            <section className={styles.board}>
              <PlayerSide player={round.a} side="a" />
              <div className={styles.bridge} aria-hidden="true"><span>?</span><small>shared club<br />with both</small></div>
              <PlayerSide player={round.b} side="b" />
            </section>

            <section className={styles.answerSection}>
              <div className={styles.answerHead}><span className={styles.kicker}>Who connects both?</span><span>{choice ? 'Answer locked' : 'One correct bridge'}</span></div>
              <div className={styles.options}>
                {round.options.map((option) => (
                  <button key={option.id} type="button" className={`${styles.option} ${choice ? (option.correct ? styles.optionCorrect : option.id === choice ? styles.optionWrong : styles.optionDim) : ''}`} onClick={() => choose(option.id)} disabled={Boolean(choice)}>
                    <PlayerPortrait player={{ id: option.id, name: option.name }} size="sm" />
                    <span>{option.name}</span>
                    <b>{choice ? (option.correct ? '✓' : option.id === choice ? '×' : '') : '→'}</b>
                  </button>
                ))}
              </div>
              {choice ? (
                <div className={`${styles.feedback} ${correct ? styles.feedbackGood : ''}`}>
                  <div><strong>{correct ? 'Correct bridge.' : 'Not the bridge.'}</strong><p>{round.explanation}</p></div>
                  <div className={styles.feedbackLinks}><Link to={`/players/${round.correctId}`}>Open the bridge profile →</Link><Link to={`/players/${round.a.id}`}>Player A →</Link><Link to={`/players/${round.b.id}`}>Player B →</Link></div>
                  <button type="button" className={styles.nextButton} onClick={next}>{index + 1 >= ROUNDS ? 'See final score →' : 'Next connection →'}</button>
                </div>
              ) : <p className={styles.hint}>Every distractor is checked not to connect both players through documented teammate spells. No guesswork about the rules.</p>}
            </section>
          </>
        ) : (
          <section className={styles.result}>
            <span className={styles.kicker}>Full time · connection five</span>
            <h1>{score >= 400 ? 'The web is yours.' : score >= 200 ? 'A useful map.' : 'The connections held.'}</h1>
            <p>{score} of 500 points. {results.filter((result) => result.correct).length} of 5 bridges identified from documented career overlaps.</p>
            <div className={styles.resultScore}><strong>{score}</strong><span>/ 500</span></div>
            <div className={styles.resultGrid}>{results.map((result, resultIndex) => { const puzzle = rounds.find((item) => item.id === result.roundId); return <div key={result.roundId}><span>{String(resultIndex + 1).padStart(2, '0')}</span><strong>{puzzle?.a.name} ↔ {puzzle?.b.name}</strong><small>{puzzle?.options.find((option) => option.correct)?.name}</small><b>{result.correct ? '●' : '○'}</b></div>; })}</div>
            <div className={styles.resultActions}><button type="button" className={styles.primary} onClick={replay}>Play another five</button><ShareResult text={shareText} /><Link to="/design-lab" className={styles.secondary}>Back to the design lab →</Link></div>
            <p className={styles.note}>Prototype only. The game is not in the main Games navigation until it has been reviewed and played repeatedly.</p>
          </section>
        )}
      </main>

      <footer className={styles.footer}><span>FootyCompass · Connection Five prototype</span><span>Validated teammate overlaps · no invented relationships</span><Link to="/design-lab">Design lab ↗</Link></footer>
    </div>
  );
}
