import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import puzzlesData from '../../data/connectionsPuzzles.json';
import { copyOrShare, shareNote } from '../../lib/shareResults.js';
import ShareImageButton from './ShareImageButton.jsx';
import styles from './flair.module.css';

const ROUNDS = 5;
const TYPES = { teammate: 'Teammate connection', club: 'Former-club connection', international: 'National-team connection' };
const shuffle = (values, seed = 7) => { const list = [...values]; let state = seed; for (let index = list.length - 1; index > 0; index -= 1) { state = (state * 1664525 + 1013904223) >>> 0; const swap = state % (index + 1); [list[index], list[swap]] = [list[swap], list[index]]; } return list; };

export default function FlairConnection() {
  const [seed, setSeed] = useState(17);
  const [mode, setMode] = useState('rising');
  const pool = useMemo(() => puzzlesData.puzzles, []);
  const rounds = useMemo(() => {
    if (mode !== 'rising') return shuffle(pool.filter((puzzle) => puzzle.difficulty === mode), seed).slice(0, ROUNDS);
    const plan = ['easy', 'easy', 'normal', 'normal', 'hard'];
    const selected = []; const used = new Set();
    for (const tier of plan) { const next = shuffle(pool.filter((puzzle) => puzzle.difficulty === tier), seed + selected.length * 11).find((puzzle) => !used.has(puzzle.id)); if (next) { selected.push(next); used.add(next.id); } }
    return selected;
  }, [pool, seed, mode]);
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [results, setResults] = useState([]);
  const [finished, setFinished] = useState(false);
  const [shareStatus, setShareStatus] = useState('');
  const round = rounds[index];
  const correct = choice === round?.correctId;
  const score = results.reduce((sum, result) => sum + result.points, 0);
  function choose(id) {
    if (choice) return;
    const isCorrect = id === round.correctId;
    const streak = results.filter((result) => result.correct).length;
    const points = isCorrect ? ({ easy: 100, normal: 150, hard: 200 }[round.difficulty] || 150) + streak * 25 : 0;
    setChoice(id); setResults((previous) => [...previous, { roundId: round.id, correct: isCorrect, points }]);
  }
  function next() { if (index + 1 >= ROUNDS) { setFinished(true); return; } setIndex((value) => value + 1); setChoice(null); }
  function replay(nextMode = mode) { setMode(nextMode); setSeed((value) => value + 31); setIndex(0); setChoice(null); setResults([]); setFinished(false); }
  const maxScore = rounds.reduce((sum, puzzle) => sum + ({ easy: 100, normal: 150, hard: 200 }[puzzle.difficulty] || 150), 0) + 250;
  async function shareRun() {
    const text = `FootyCompass Flair · Connection Five\n${score}/${maxScore} points\n${results.map((result) => (result.correct ? '●' : '○')).join('')}\nfootycompass.com/design-lab/flair/connections`;
    const outcome = await copyOrShare({ title: 'FootyCompass Flair — Connection Five', text, url: window.location.href });
    setShareStatus(shareNote(outcome));
  }
  if (finished) return <section className={styles.pageSection}><div className={styles.resultHero}><span className={styles.kicker}>Full time · Connection Five</span><h1>{score >= 500 ? 'The web is yours.' : score >= 250 ? 'A useful map.' : 'The connections held.'}</h1><p>{score} of {maxScore} points across five documented bridges.</p><div className={styles.shareCard}><span>Connection Five · {mode}</span><strong>{score} points</strong><p>{results.map((result) => (result.correct ? '●' : '○')).join('')}</p><div className={styles.resultActions}><button type="button" onClick={shareRun}>Share the five</button><ShareImageButton card={{ eyebrow: 'Connection Five', title: `${score} POINTS`, subtitle: `${mode} mode · ${results.filter((result) => result.correct).length} of 5 bridges`, big: results.map((result) => (result.correct ? '■' : '□')).join(''), lines: results.map((result, index) => { const puzzle = rounds.find((item) => item.id === result.roundId) || rounds[index]; return `${index + 1}. ${puzzle?.a.name} ↔ ${puzzle?.b.name}`; }), filename: 'footycompass-connection-five.png' }} /><span className={styles.shareHint}>Link + result</span></div>{shareStatus ? <small aria-live="polite">{shareStatus}</small> : null}</div><div className={styles.resultGrid}>{results.map((result, resultIndex) => { const puzzle = rounds.find((item) => item.id === result.roundId) || rounds[resultIndex]; return <div key={result.roundId}><span>{String(resultIndex + 1).padStart(2, '0')}</span><strong>{puzzle?.a.name} ↔ {puzzle?.b.name}</strong><small>{puzzle?.options.find((option) => option.correct)?.name}</small><b>{result.correct ? '●' : '○'}</b></div>; })}</div><div className={styles.resultActions}><button type="button" onClick={() => replay()}>Play another five →</button><Link to="/design-lab/flair/arcade">Back to arcade</Link></div></div></section>;
  return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Connection Five · rising mode · round {index + 1}/5</span><h1>Two careers. One bridge.</h1></div><p>Find the player who connects both. Every connection is checked against documented teammate spells.</p></div><div className={styles.connectionBoard}><div className={styles.connectionPlayer}><div className={styles.connectionPortrait}>{round.a.portrait ? <img src={round.a.portrait} alt={`${round.a.name} portrait`} /> : <span>{round.a.name.slice(0, 2)}</span>}</div><strong>{round.a.name}</strong><small>{round.a.nationality} · {round.a.role}</small><div className={styles.clubChips}>{round.a.clubs.map((club) => <span key={club}>{club}</span>)}</div></div><div className={styles.bridge}><span>?</span><small>{TYPES[round.connectionType]}</small></div><div className={styles.connectionPlayer}><div className={styles.connectionPortrait}>{round.b.portrait ? <img src={round.b.portrait} alt={`${round.b.name} portrait`} /> : <span>{round.b.name.slice(0, 2)}</span>}</div><strong>{round.b.name}</strong><small>{round.b.nationality} · {round.b.role}</small><div className={styles.clubChips}>{round.b.clubs.map((club) => <span key={club}>{club}</span>)}</div></div></div><div className={styles.connectionOptions}>{round.options.map((option) => <button key={option.id} type="button" className={`${styles.connectionOption} ${choice && option.correct ? styles.connectionCorrect : ''} ${choice === option.id && !option.correct ? styles.connectionWrong : ''}`} onClick={() => choose(option.id)} disabled={Boolean(choice)}><strong>{option.name}</strong><b>{choice ? (option.correct ? '✓' : option.id === choice ? '×' : '') : '→'}</b></button>)}</div>{choice ? <div className={`${styles.feedback} ${correct ? styles.feedbackGood : ''}`}>{correct ? <span className={styles.goalStamp} aria-hidden="true">GOAL</span> : null}<strong>{correct ? 'Correct bridge.' : 'Not the bridge.'}</strong><p>{round.explanation}</p><div className={styles.resultActions}><button type="button" onClick={next}>{index + 1 >= ROUNDS ? 'See final score →' : 'Next connection →'}</button></div></div> : null}</section>;
}
