import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import PlayerPortrait from '../components/ui/PlayerPortrait.jsx';
import ShareResult from '../components/games/ShareResult.jsx';
import useDesignLabReady from '../design-lab/useDesignLabReady.js';
import puzzlesData from '../data/connectionsPuzzles.json';
import styles from '../styles/connections.module.css';

const ROUNDS = 5;
const DIFFICULTIES = {
  easy: { label: 'Easy', points: 100, copy: 'More decorated bridges and familiar careers.' },
  normal: { label: 'Normal', points: 150, copy: 'A mix of famous and deeper career links.' },
  hard: { label: 'Hard', points: 200, copy: 'Less decorated bridges and more obscure paths.' },
};
const MODES = { rising: 'Rising', easy: 'Easy', normal: 'Normal', hard: 'Hard' };
const RISING_PLAN = ['easy', 'easy', 'normal', 'normal', 'hard'];
const TYPE_LABEL = { teammate: 'Teammate connection', club: 'Former-club connection', international: 'National-team connection' };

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
  const [difficulty, setDifficulty] = useState('rising');
  const pool = useMemo(() => puzzlesData.puzzles, []);
  const rounds = useMemo(() => {
    if (difficulty !== 'rising') return shuffle(pool.filter((puzzle) => puzzle.difficulty === difficulty), seed).slice(0, ROUNDS);
    const byDifficulty = new Map();
    for (const puzzle of pool) {
      if (!byDifficulty.has(puzzle.difficulty)) byDifficulty.set(puzzle.difficulty, []);
      byDifficulty.get(puzzle.difficulty).push(puzzle);
    }
    const selected = [];
    const used = new Set();
    for (const tier of RISING_PLAN) {
      const candidate = shuffle(byDifficulty.get(tier) || [], seed + selected.length * 17).find((puzzle) => !used.has(puzzle.id));
      if (candidate) { selected.push(candidate); used.add(candidate.id); }
    }
    for (const puzzle of shuffle(pool, seed)) {
      if (selected.length >= ROUNDS) break;
      if (!used.has(puzzle.id)) { selected.push(puzzle); used.add(puzzle.id); }
    }
    return selected;
  }, [pool, seed, difficulty]);
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [results, setResults] = useState([]);
  const [finished, setFinished] = useState(false);
  const round = rounds[index];
  const correct = choice === round?.correctId;
  const score = results.reduce((total, result) => total + (result.points || 0), 0);

  function choose(id) {
    if (choice) return;
    const correct = id === round.correctId;
    const streak = results.filter((result) => result.correct).length;
    const points = correct ? (DIFFICULTIES[round.difficulty]?.points || 150) + streak * 25 : 0;
    setChoice(id);
    setResults((previous) => [...previous, { roundId: round.id, correct, points }]);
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

  const maxScore = rounds.reduce((total, puzzle) => total + (DIFFICULTIES[puzzle.difficulty]?.points || 150), 0) + 250;
  const shareText = `FootyCompass · Connection Five\n${score}/${maxScore} · ${MODES[difficulty]}\n${results.map((result) => result.correct ? '●' : '○').join('')}\nfootycompass.com/design-lab/connections`;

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
              <p>Two careers that never overlapped. One player who connects both. Pick the bridge; every connection is checked against documented club, teammate or national-team spells.</p>
              <div className={styles.difficultyRow} role="group" aria-label="Difficulty"><button type="button" className={difficulty === 'rising' ? styles.difficultyActive : styles.difficultyButton} onClick={() => { setDifficulty('rising'); setSeed((value) => value + 7); setIndex(0); setChoice(null); setResults([]); setFinished(false); }} aria-pressed={difficulty === 'rising'}>Rising<small>Two easy, two normal, one hard. The run gets harder.</small></button>{Object.entries(DIFFICULTIES).map(([key, item]) => <button key={key} type="button" className={difficulty === key ? styles.difficultyActive : styles.difficultyButton} onClick={() => { setDifficulty(key); setSeed((value) => value + 7); setIndex(0); setChoice(null); setResults([]); setFinished(false); }} aria-pressed={difficulty === key}>{item.label}<small>{item.copy}</small></button>)}</div>
              <div className={styles.scoreBar}><div><span>Score</span><strong>{score}</strong></div><div><span>Round</span><strong>{String(index + 1).padStart(2, '0')} / 05</strong></div><div><span>Correct</span><strong>{results.filter((result) => result.correct).length}</strong></div><div><span>Mode</span><strong>{MODES[difficulty]}</strong></div></div>
              <div className={styles.roundTrail} aria-label="Connection run">
                {Array.from({ length: ROUNDS }).map((_, roundIndex) => {
                  const result = results[roundIndex];
                  return <span key={roundIndex} className={`${styles.roundDot} ${roundIndex === index ? styles.roundDotCurrent : ''} ${result?.correct ? styles.roundDotWon : result ? styles.roundDotLost : ''}`}>{result?.correct ? '●' : result ? '○' : String(roundIndex + 1)}</span>;
                })}
                <span className={styles.roundTrailLabel}>{round ? TYPE_LABEL[round.connectionType] : ''}</span>
              </div>
            </section>

            <section className={styles.board}>
              <PlayerSide player={round.a} side="a" />
              <div className={styles.bridge} aria-hidden="true"><span>?</span><small>shared club<br />with both</small></div>
              <PlayerSide player={round.b} side="b" />
            </section>

            <section className={styles.answerSection}>
              <div className={styles.answerHead}><span className={styles.kicker}>Who connects both? · {TYPE_LABEL[round.connectionType] || 'Connection'} · {DIFFICULTIES[round.difficulty]?.label || 'Normal'}</span><span>{choice ? 'Answer locked' : 'One correct bridge'}</span></div>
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
                  {(() => { const bridge = round.options.find((option) => option.correct); return <div className={styles.connectionTrace} aria-label="Connection trace"><div><span>Player A</span><strong>{round.a.name}</strong><small>{bridge?.aClub || 'documented club'}</small></div><b aria-hidden="true">→</b><div className={styles.traceBridge}><span>{TYPE_LABEL[round.connectionType]}</span><strong>{bridge?.name}</strong><small>{bridge?.bClub || 'documented club'}</small></div><b aria-hidden="true">→</b><div><span>Player B</span><strong>{round.b.name}</strong><small>{bridge?.bClub || 'documented club'}</small></div></div>; })()}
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
            <p>{score} of {maxScore} points on {MODES[difficulty]}. {results.filter((result) => result.correct).length} of 5 bridges identified from documented career links.</p>
            <div className={styles.resultScore}><strong>{score}</strong><span>/ {maxScore}</span></div>
            <div className={styles.typeBreakdown}>{['teammate', 'club', 'international'].map((type) => { const typeRounds = results.map((result, resultIndex) => ({ result, puzzle: rounds.find((item) => item.id === result.roundId) || rounds[resultIndex] })).filter((item) => item.puzzle?.connectionType === type); return <div key={type}><span>{TYPE_LABEL[type]}</span><strong>{typeRounds.filter((item) => item.result.correct).length}/{typeRounds.length}</strong></div>; })}</div>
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
