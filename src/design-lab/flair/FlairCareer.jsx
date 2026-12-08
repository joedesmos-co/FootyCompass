import { useState } from 'react';
import { Link } from 'react-router-dom';
import ClubMark from '../../components/ui/ClubMark.jsx';
import { getClub, getPlayer } from '../../lib/football.js';
import { checkTypedAnswer, compareCareerGuess, createRandomCareerRound, getAnswerSuggestions, getCareerGuessPool } from '../../lib/games.js';
import { useGameAudio } from '../../lib/useGameAudio.js';
import { copyOrShare, shareNote } from '../../lib/shareResults.js';
import ShareImageButton from './ShareImageButton.jsx';
import styles from './flair.module.css';

const MODES = {
  open: { label: 'Open file', clues: 3, attempts: 4, reveal: 50, wrong: 80, hint: 60, base: 700, pool: 'easy', copy: 'Three clubs, four attempts. A forgiving first watch.' },
  scout: { label: 'Scout', clues: 2, attempts: 3, reveal: 80, wrong: 120, hint: 90, base: 1000, pool: 'normal', copy: 'The balanced five-round feature. Two clubs, three attempts.' },
  deep: { label: 'Deep cover', clues: 1, attempts: 2, reveal: 120, wrong: 180, hint: 120, base: 1300, pool: 'hard', copy: 'One club, two attempts. No safety net.' },
};
const ROLE = { GK: 'Goalkeeper', DF: 'Defender', MF: 'Midfielder', FW: 'Forward' };

function roundScore(config, visible, wrong, hintCount) {
  return Math.max(100, config.base - Math.max(0, visible - config.clues) * config.reveal - wrong * config.wrong - hintCount * config.hint + (wrong === 0 && visible === config.clues && hintCount === 0 ? 150 : 0));
}

export default function FlairCareer() {
  const audio = useGameAudio();
  const [mode, setMode] = useState('scout');
  const [started, setStarted] = useState(false);
  const [round, setRound] = useState(null);
  const [roundIndex, setRoundIndex] = useState(0);
  const [visible, setVisible] = useState(2);
  const [guess, setGuess] = useState('');
  const [wrong, setWrong] = useState(0);
  const [hints, setHints] = useState([]);
  const [status, setStatus] = useState('playing');
  const [feedback, setFeedback] = useState(null);
  const [results, setResults] = useState([]);
  const [finished, setFinished] = useState(false);
  const [shareStatus, setShareStatus] = useState('');
  const config = MODES[mode];
  const player = round ? getPlayer(round.playerId) : null;
  const suggestions = guess.trim() ? getAnswerSuggestions(guess, getCareerGuessPool(), 5) : [];
  const score = status === 'won' ? roundScore(config, visible, wrong, hints.length) : 0;

  function begin(nextMode = mode) {
    const nextConfig = MODES[nextMode];
    const next = createRandomCareerRound(Date.now(), nextConfig.pool, []);
    setMode(nextMode); setStarted(true); setRound(next); setRoundIndex(0); setVisible(nextConfig.clues); setGuess(''); setWrong(0); setHints([]); setStatus('playing'); setFeedback(null); setResults([]); setFinished(false);
  }
  function submit(event) {
    event.preventDefault();
    if (!round || status !== 'playing' || !guess.trim()) return;
    const result = checkTypedAnswer(guess, player, getCareerGuessPool());
    if (result.correct) {
      const finalScore = roundScore(config, visible, wrong, hints.length);
      setStatus('won'); setFeedback({ correct: true, title: 'Career identified', body: `${player.name} — ${player.spells.filter((spell) => spell.start).map((spell) => spell.clubName).join(' → ')}.` }); audio.play('correct'); setResults((previous) => [...previous, { playerId: player.id, won: true, score: finalScore, clues: visible, wrong }]);
    } else if (result.ambiguous) { setFeedback({ correct: false, title: 'That surname is shared', body: 'Use the full name. This guess does not cost an attempt.' }); }
    else {
      const nextWrong = wrong + 1; setWrong(nextWrong); setGuess(''); const comparison = compareCareerGuess(guess, player);
      if (nextWrong >= config.attempts) { setStatus('lost'); setFeedback({ correct: false, title: 'Out of attempts', body: `The answer was ${player.name}. ${comparison.join(' ')}`.trim() }); audio.play('wrong'); setResults((previous) => [...previous, { playerId: player.id, won: false, score: 0, clues: visible, wrong: nextWrong }]); }
      else { audio.play('wrong'); setFeedback({ correct: false, title: 'Not quite', body: `${config.attempts - nextWrong} attempts left. ${comparison.join(' ') || 'Read the club order and the years.'}` }); }
    }
  }
  function next() {
    if (roundIndex + 1 >= 5) { setFinished(true); audio.play('result'); return; }
    const used = results.map((item) => item.playerId);
    const nextRound = createRandomCareerRound(Date.now() + roundIndex + 9, config.pool, used);
    setRound(nextRound); setVisible(config.clues); setGuess(''); setWrong(0); setHints([]); setStatus('playing'); setFeedback(null); setRoundIndex((value) => value + 1);
  }
  const total = results.reduce((sum, result) => sum + result.score, 0);
  const wins = results.filter((result) => result.won).length;
  const shareText = `FootyCompass Flair · Career Challenge\n${total} pts · ${wins}/5 careers · ${config.label}\n${results.map((result) => result.won ? '●' : '○').join('')}\nfootycompass.com/design-lab/flair/career`;
  async function shareRun() {
    const outcome = await copyOrShare({ title: 'FootyCompass Flair — Career Challenge', text: shareText, url: window.location.href });
    setShareStatus(shareNote(outcome));
  }

  if (!started) return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Flagship game · five rounds</span><h1>Read the career. Name the player.</h1></div><p>Choose your file access. The clubs reveal in order; every wrong name and extra clue costs points. A clean first answer earns a bonus.</p></div><div className={styles.modeGrid}>{Object.entries(MODES).map(([key, item]) => <button key={key} type="button" className={styles.modeCard} onClick={() => begin(key)}><span>{item.label}</span><strong>{item.base} base</strong><p>{item.copy}</p><small>{item.clues} starting clubs · {item.attempts} attempts · hints available</small><b>Start the five →</b></button>)}</div></section>;

  if (finished) return <section className={styles.pageSection}><div className={styles.resultHero}><span className={styles.kicker}>Full time · five careers</span><h1>{wins >= 4 ? 'The archive is yours.' : wins >= 2 ? 'A real run.' : 'The record wins this one.'}</h1><p>{wins} of 5 careers identified. Share the run or go again.</p><div className={styles.resultScore}>{total}<span>/ {5 * (config.base + 150)}</span></div><div className={styles.shareCard}><span>Career Challenge · {config.label}</span><strong>{total} pts · {wins}/5</strong><p>{results.map((result, index) => { const person = getPlayer(result.playerId); return `${index + 1}. ${person?.name || 'Unknown'}${result.won ? ` (${result.score})` : ''}`; }).join(' · ')}</p><div className={styles.shareMarks}>{results.map((result) => <i key={result.playerId} className={result.won ? styles.shareMarkOn : ''} />)}</div><div className={styles.resultActions}><button type="button" onClick={shareRun}>Share the run</button><ShareImageButton card={{ eyebrow: 'Career Challenge', title: config.label, subtitle: `${wins} of 5 careers identified · ${total} points`, big: `${total} PTS`, marks: results.map((result) => (result.won ? '■' : '□')).join(''), lines: results.map((result, index) => `${index + 1}. ${getPlayer(result.playerId)?.name || 'Unknown'}${result.won ? ` · ${result.score} pts` : ' · not identified'}`), filename: `footycompass-career-${config.label.toLowerCase().replace(/\s+/g, '-')}.png` }} /><span className={styles.shareHint}>Link + result</span></div>{shareStatus ? <small aria-live="polite">{shareStatus}</small> : null}</div><div className={styles.resultGrid}>{results.map((result, index) => { const person = getPlayer(result.playerId); return <Link key={result.playerId} to={`/design-lab/flair/player?id=${result.playerId}`}><span>{String(index + 1).padStart(2, '0')}</span><strong>{person?.name}</strong><small>{result.won ? `${result.score} pts · ${result.clues} clubs` : 'Not identified'}</small><b>{result.won ? '●' : '○'}</b></Link>; })}</div><div className={styles.resultActions}><button type="button" onClick={() => begin(mode)}>Play another five →</button><button type="button" onClick={() => setStarted(false)}>Change access</button><Link to="/design-lab/flair/arcade">Back to arcade</Link></div></div></section>;

  return <section className={styles.pageSection}><div className={styles.gameTop}><div><span className={styles.kicker}>Career Challenge · {config.label} · round {roundIndex + 1}/5</span><h1>{status === 'playing' ? 'Who is this career?' : player?.name}</h1></div><div className={styles.gameMeta}><span>{total} pts</span><span>{wins} won</span><button type="button" onClick={audio.toggle}>Sound {audio.enabled ? 'on' : 'off'}</button></div></div><div className={styles.runStrip}>{Array.from({ length: 5 }).map((_, index) => <span key={index} className={index === roundIndex ? styles.runLive : results[index]?.won ? styles.runWon : results[index] ? styles.runLost : ''}>{index + 1}</span>)}</div><div className={styles.careerBoard}><div className={styles.careerClubs}>{round.clues.slice(0, visible).map((clue, index) => { const club = getClub(clue.clubId); return <div key={`${clue.clubId}-${index}`} className={styles.clubReveal}><ClubMark club={club || { name: clue.clubName }} size={36} /><span><strong>{clue.clubName}</strong><small>{clue.range}</small></span><b>{String(index + 1).padStart(2, '0')}</b></div>; })}</div><aside className={styles.careerSide}><span className={styles.kicker}>The file</span><p>{visible} of {round.clues.length} clubs visible · {config.attempts - wrong} attempts left</p><button type="button" className={styles.revealButton} disabled={visible >= round.clues.length || status !== 'playing'} onClick={() => { setVisible((value) => value + 1); audio.play('reveal'); }}>{visible >= round.clues.length ? 'All clubs revealed' : `Reveal another club (−${config.reveal})`}</button><div className={styles.hintRow}>{['nationality', 'birth', 'position'].map((type) => <button key={type} type="button" disabled={hints.includes(type) || hints.length >= 1 || status !== 'playing'} onClick={() => { setHints((value) => [...value, type]); audio.play('reveal'); }}>{hints.includes(type) ? round.hints[type] : `Hint: ${type}`}</button>)}</div></aside></div>{status === 'playing' ? <form className={styles.answerForm} onSubmit={submit}><label htmlFor="flair-answer">Who is it?</label><div><input id="flair-answer" value={guess} onChange={(event) => setGuess(event.target.value)} placeholder="Full name or unique surname" autoComplete="off" /><button type="submit">Submit</button></div>{suggestions.length ? <div className={styles.suggestions}>{suggestions.map((item) => <button key={item.id} type="button" onClick={() => setGuess(item.name)}>{item.name}</button>)}</div> : null}<small>Ambiguous surnames are free. A wrong name costs {config.wrong} points.</small></form> : null}{feedback ? <div className={`${styles.feedback} ${feedback.correct ? styles.feedbackGood : ''}`}>{feedback.correct ? <span className={styles.goalStamp} aria-hidden="true">GOAL</span> : null}<strong>{feedback.title}</strong><p>{feedback.body}</p></div> : null}{status !== 'playing' ? <div className={styles.debrief}><div className={styles.debriefHead}><div><span className={styles.kicker}>Round debrief</span><h2>{player.name}</h2><p>{player.nationality} · {ROLE[player.role]} · born {round.hints.birthYear}</p></div><Link to={`/design-lab/flair/player?id=${player.id}`}>Open the player file →</Link></div><div className={styles.timeline}>{player.spells.filter((spell) => spell.start).slice(0, 9).map((spell) => <div key={`${spell.clubId}-${spell.start}`}><span>{spell.start?.slice(0, 4)}{spell.end ? `–${spell.end.slice(2, 4)}` : spell.ongoing ? '–now' : ''}</span><strong>{spell.clubName}</strong></div>)}</div><div className={styles.scoreParts}><span>{config.base} base</span><span>−{Math.max(0, visible - config.clues) * config.reveal} clues</span><span>−{wrong * config.wrong} wrong</span><span>−{hints.length * config.hint} hints</span><strong>{score} pts</strong></div><div className={styles.resultActions}><button type="button" onClick={next}>{roundIndex + 1 >= 5 ? 'See full time →' : 'Next career →'}</button></div></div> : null}</section>;
}
