import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import GameShell, { SideCard, GameProgress, GameFeedback, GameLinks } from '../components/games/GameShell.jsx';
import AnswerForm from '../components/games/AnswerForm.jsx';
import ShareResult from '../components/games/ShareResult.jsx';
import PlayerCard from '../components/football/PlayerCard.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import { Button } from '../components/ui/Button.jsx';
import {
  checkTypedAnswer,
  compareCareerGuess,
  createRandomCareerRound,
  findPlayerByAnswer,
  getAnswerSuggestions,
  getCareerGuessPool,
} from '../lib/games.js';
import { getClub, getPlayer } from '../lib/football.js';
import { readJson, writeJson, STORAGE_KEYS } from '../lib/storage.js';
import { useGameAudio } from '../lib/useGameAudio.js';
import styles from '../styles/games.module.css';

const CHALLENGES = {
  easy: { label: 'Club', initialClues: 3, attempts: 4, hints: 2, revealCost: 8, wrongCost: 12, hintCost: 6, base: 100, copy: 'More clues, more attempts, gentler costs.' },
  normal: { label: 'Scout', initialClues: 2, attempts: 3, hints: 1, revealCost: 12, wrongCost: 18, hintCost: 10, base: 120, copy: 'The balanced five-round challenge.' },
  hard: { label: 'Analyst', initialClues: 1, attempts: 2, hints: 0, revealCost: 16, wrongCost: 24, hintCost: 0, base: 140, copy: 'One club, two attempts, no hints.' },
};
const TOTAL_ROUNDS = 5;

function roundScore(config, { revealedClues, wrongAttempts, hintsUsed, won }) {
  if (!won) return 0;
  const base = Math.max(10, config.base - Math.max(0, revealedClues - config.initialClues) * config.revealCost - wrongAttempts * config.wrongCost - hintsUsed * config.hintCost);
  const firstGuess = wrongAttempts === 0 && revealedClues === config.initialClues && hintsUsed === 0;
  return Math.min(config.base + 20, base + (firstGuess ? 20 : 0));
}

function ChallengeRound({ round, roundIndex, config, onComplete, onNext, isLast, audio, runResults }) {
  const player = getPlayer(round.playerId);
  const [guess, setGuess] = useState('');
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [revealedClues, setRevealedClues] = useState(config.initialClues);
  const [status, setStatus] = useState('playing');
  const [feedback, setFeedback] = useState(null);
  const [revealedHints, setRevealedHints] = useState([]);
  const suggestions = getAnswerSuggestions(guess, getCareerGuessPool(), 5);
  const clues = round.clues.slice(0, revealedClues);
  const hiddenClues = Math.max(0, round.clues.length - revealedClues);
  const potential = roundScore(config, { revealedClues, wrongAttempts, hintsUsed, won: true });
  const revealPenalty = Math.max(0, revealedClues - config.initialClues) * config.revealCost;
  const wrongPenalty = wrongAttempts * config.wrongCost;
  const hintPenalty = hintsUsed * config.hintCost;
  const cleanBonus = wrongAttempts === 0 && revealedClues === config.initialClues && hintsUsed === 0 ? 20 : 0;

  function submit(event) {
    event.preventDefault();
    if (status !== 'playing' || !guess.trim()) return;
    const result = checkTypedAnswer(guess, player, getCareerGuessPool());
    if (result.correct) {
      const score = roundScore(config, { revealedClues, wrongAttempts, hintsUsed, won: true });
      setStatus('won');
      setFeedback({ correct: true, title: 'Career identified', body: `${player.name} — ${player.spells.map((spell) => spell.clubName).join(' → ')}.` });
      audio.play('correct');
      onComplete({ playerId: player.id, won: true, score, clues: revealedClues, wrong: wrongAttempts, hints: hintsUsed });
      return;
    }
    if (result.ambiguous) {
      setFeedback({ correct: false, title: 'That surname is shared', body: 'More than one player matches. Use the full name; this guess does not cost an attempt.' });
      return;
    }
    const nextWrong = wrongAttempts + 1;
    setWrongAttempts(nextWrong);
    setGuess('');
    const revealNextOnMiss = nextWrong < config.attempts && revealedClues < round.clues.length;
    if (revealNextOnMiss) setRevealedClues((count) => Math.min(count + 1, round.clues.length));
    const guessedPlayer = findPlayerByAnswer(guess, getCareerGuessPool());
    const comparison = guessedPlayer ? compareCareerGuess(guessedPlayer, player) : [];
    if (nextWrong >= config.attempts) {
      setStatus('lost');
      setFeedback({ correct: false, title: 'Out of attempts', body: `The answer was ${player.name}. ${comparison.join(' ')}`.trim() });
      audio.play('wrong');
      onComplete({ playerId: player.id, won: false, score: 0, clues: revealedClues, wrong: nextWrong, hints: hintsUsed });
    } else {
      audio.play('wrong');
      setFeedback({ correct: false, title: 'Not quite', body: `${config.attempts - nextWrong} ${config.attempts - nextWrong === 1 ? 'attempt' : 'attempts'} left. ${revealNextOnMiss ? 'One more documented club has been revealed. ' : ''}${comparison.length ? comparison.join(' ') : 'Read the club order and the years.'}` });
    }
  }

  function revealClue() {
    if (revealedClues >= round.clues.length || status !== 'playing') return;
    setRevealedClues((count) => count + 1);
    audio.play('reveal');
    setFeedback(null);
  }

  function revealHint(type) {
    if (hintsUsed >= config.hints || revealedHints.includes(type)) return;
    setRevealedHints((list) => [...list, type]);
    setHintsUsed((count) => count + 1);
    audio.play('reveal');
  }

  return (
    <>
      <div className={styles.runStrip} aria-label="Five-round run">
        {Array.from({ length: TOTAL_ROUNDS }).map((_, index) => {
          const result = runResults[index];
          return <div key={index} className={`${styles.runStep} ${index === roundIndex ? styles.runStepCurrent : ''} ${result?.won ? styles.runStepWon : result ? styles.runStepLost : ''}`}><span>{String(index + 1).padStart(2, '0')}</span><strong>{result ? (result.won ? `${result.score} pts` : 'Missed') : index === roundIndex ? 'Live' : '—'}</strong></div>;
        })}
      </div>
      <div className={styles.progress}>
        <span>Round {roundIndex + 1} of {TOTAL_ROUNDS} · {config.label}</span>
        <span>{wrongAttempts}/{config.attempts} attempts used · {potential} pts potential</span>
      </div>
      <div className={styles.cluePanel}>
        <div className={styles.questionMeta}><span>The career</span><span>{clues.length} visible · {hiddenClues} hidden</span></div>
        <div className={styles.clueList} style={{ marginTop: '0.8rem' }}>
          {clues.map((clue, index) => {
            const club = getClub(clue.clubId);
            return (
              <div key={`${clue.clubId}-${clue.start}-${index}`} className={styles.clueRow}>
                <span className={styles.clueYear}>{clue.start ? clue.start.slice(0, 4) : '—'}</span>
                <ClubMark club={club || { name: clue.clubName }} size={34} />
                <span><span className={styles.clueClub}>{clue.clubName}</span><span className={styles.clueRange}> · {clue.range}{clue.clubCountry ? ` · ${clue.clubCountry}` : ''}</span></span>
                <span className={styles.clueIndex}>{String(index + 1).padStart(2, '0')}</span>
              </div>
            );
          })}
          {hiddenClues ? (
            <div className={styles.clueLocked}><span>{hiddenClues} more documented club{hiddenClues === 1 ? '' : 's'} hidden</span><button type="button" className={styles.hintButton} onClick={revealClue}>Reveal another club (−{config.revealCost})</button></div>
          ) : null}
        </div>
      </div>
      {status === 'playing' ? (
        <>
          <GameProgress current={wrongAttempts} total={config.attempts} score={potential} caption={`${config.attempts - wrongAttempts} attempt${config.attempts - wrongAttempts === 1 ? '' : 's'} left · ${potential} pts potential`} label="Attempt" />
          <AnswerForm value={guess} onChange={setGuess} onSubmit={submit} suggestions={suggestions} disabled={status !== 'playing'} label="Who is it?" hint="Full name or unique surname. Ambiguous surnames do not cost an attempt." />
          <div className={styles.hintRow}>
            <button type="button" className={styles.hintButton} disabled={hintsUsed >= config.hints || revealedHints.includes('nationality')} onClick={() => revealHint('nationality')}>{revealedHints.includes('nationality') ? round.hints.nationality : 'Reveal nationality'}</button>
            <button type="button" className={styles.hintButton} disabled={hintsUsed >= config.hints || revealedHints.includes('birth')} onClick={() => revealHint('birth')}>{revealedHints.includes('birth') ? `Born ${round.hints.birthYear}` : 'Reveal birth year'}</button>
            <button type="button" className={styles.hintButton} disabled={hintsUsed >= config.hints || revealedHints.includes('position')} onClick={() => revealHint('position')}>{revealedHints.includes('position') ? round.hints.position : 'Reveal position'}</button>
          </div>
        </>
      ) : null}
      {feedback ? <GameFeedback correct={feedback.correct} title={feedback.title}><p>{feedback.body}</p></GameFeedback> : null}
      {status !== 'playing' ? (
        <>
          <div className={styles.roundDebrief}>
            <div className={styles.debriefHead}>
              <div><span className="eyebrow">Round debrief</span><h3>{player.name}</h3><p>{player.nationality || 'Nationality not recorded'} · {round.hints.position} · born {round.hints.birthYear}</p></div>
              <Link to={`/players/${player.id}`} className={styles.debriefLink}>Open the full profile →</Link>
            </div>
            <div className={styles.careerTimeline} aria-label={`${player.name} career path`}>
              {player.spells.slice(0, 8).map((spell) => <div key={`${spell.clubId}-${spell.start}`}><span>{spell.start ? spell.start.slice(0, 4) : '—'}{spell.end ? `–${spell.end.slice(2, 4)}` : spell.ongoing ? '–now' : ''}</span><strong>{spell.clubName}</strong></div>)}
            </div>
            <div className={styles.scoreBreakdown}>
              <span><b>{config.base}</b> base</span>
              <span><b>−{revealPenalty}</b> clues</span>
              <span><b>−{wrongPenalty}</b> wrong</span>
              <span><b>−{hintPenalty}</b> hints</span>
              <span><b>+{cleanBonus}</b> clean bonus</span>
              <strong>{status === 'won' ? roundScore(config, { revealedClues, wrongAttempts, hintsUsed, won: true }) : 0} pts</strong>
            </div>
          </div>
          <div className={styles.challengeNext}>
            <div><span className="eyebrow">{status === 'won' ? 'Round won' : 'Round complete'}</span><strong>{status === 'won' ? `${roundScore(config, { revealedClues, wrongAttempts, hintsUsed, won: true })} points` : 'The full career is above'}</strong></div>
            <Button variant="primary" onClick={onNext}>{isLast ? 'See final results →' : 'Next round →'}</Button>
          </div>
        </>
      ) : <div style={{ marginTop: '1rem' }}><Button variant="quiet" onClick={() => { onComplete({ playerId: player.id, won: false, score: 0, clues: revealedClues, wrong: wrongAttempts, hints: hintsUsed }); onNext(); }}>Give up this round →</Button></div>}
    </>
  );
}

export default function CareerChallengePage() {
  const audio = useGameAudio();
  const [roundIndex, setRoundIndex] = useState(0);
  const [round, setRound] = useState(() => createRandomCareerRound(Date.now(), 'normal', []));
  const [usedIds, setUsedIds] = useState([]);
  const [results, setResults] = useState([]);
  const [finished, setFinished] = useState(false);
  const [difficulty, setDifficulty] = useState('normal');
  const config = CHALLENGES[difficulty];
  const best = readJson(STORAGE_KEYS.careerStreak, { bestScore: 0 });
  const totalScore = results.reduce((total, result) => total + result.score, 0);
  const wins = results.filter((result) => result.won).length;
  const maxScore = TOTAL_ROUNDS * (config.base + 20);

  function complete(result) {
    setResults((previous) => previous.some((item) => item.playerId === result.playerId) ? previous : [...previous, result]);
    const next = { ...best, bestScore: Math.max(best.bestScore || 0, totalScore + result.score) };
    writeJson(STORAGE_KEYS.careerStreak, next);
  }

  function next() {
    if (roundIndex + 1 >= TOTAL_ROUNDS) { setFinished(true); audio.play('result'); return; }
    const nextUsed = [...usedIds, round.playerId];
    setUsedIds(nextUsed);
    setRound(createRandomCareerRound(Date.now() + roundIndex + 7, difficulty, nextUsed));
    setRoundIndex((index) => index + 1);
    audio.play('click');
  }

  function restart(nextDifficulty = 'normal') {
    setDifficulty(nextDifficulty);
    setRoundIndex(0);
    setRound(createRandomCareerRound(Date.now(), nextDifficulty, []));
    setUsedIds([]);
    setResults([]);
    setFinished(false);
    audio.play('click');
  }

  const shareText = `FootyCompass · Career Challenge\n${totalScore}/${maxScore} · ${wins}/5 rounds won\n${results.map((result) => result.won ? '●' : '○').join('')}\nfootycompass.com/play/career-guess/challenge`;

  return (
    <>
      <Seo title="Career Challenge — five rounds, one career at a time" description="A five-round football challenge: read a progressive career, name the player, protect your score and carry the run into the final results." path="/play/career-guess/challenge" />
      <GameShell
        eyebrow="Play / career challenge"
        title="Five rounds. One career at a time."
        intro="A complete five-round run built from the same sourced career records. Start with two clubs, reveal only what you need and carry your score to the final whistle. Early correct answers are worth more."
        crumbs={[{ label: 'Play', href: '/play' }, { label: 'Career Guess', href: '/play/career-guess' }, { label: 'Challenge' }]}
        meta={finished ? [`${totalScore}/${maxScore} points`, `${wins}/5 rounds won`, config.label] : [`Round ${roundIndex + 1}/5`, `${results.reduce((total, result) => total + result.score, 0)} points`, config.label]}
        audio={audio}
        side={<>
          <SideCard eyebrow="The format" title="Five rounds. No reset."><p>{config.copy} A reveal costs {config.revealCost}; a wrong name costs {config.wrongCost}. A clean first-guess win earns a 20-point bonus.</p><div className={styles.levelRow}>{(Object.entries(CHALLENGES)).map(([key, item]) => <button key={key} type="button" className={`${styles.hintButton} ${difficulty === key ? styles.optionCorrect : ''}`} onClick={() => restart(key)} aria-pressed={difficulty === key}>{item.label}</button>)}</div><ul><li>Round score carries into the total.</li><li>{config.hints} hint{config.hints === 1 ? '' : 's'} per round.</li><li>Every answer opens the sourced career.</li></ul></SideCard>
          <SideCard eyebrow="Your record" title="Local, no account."><div className={styles.dailySummary}><div className={styles.dailySummaryRow}><span>Best challenge</span><span>{best.bestScore || 0}</span></div><div className={styles.dailySummaryRow}><span>Rounds this run</span><span>{results.length}/5</span></div><div className={styles.dailySummaryRow}><span>Current total</span><span>{totalScore}</span></div></div></SideCard>
          <SideCard eyebrow="Prefer one round?" title="Quick play is still here."><p>The original single-round Career Guess is unchanged.</p><div className={styles.gameLinks}><Link to="/play/career-guess">Play single round →</Link><Link to="/play">All games →</Link></div></SideCard>
        </>}
      >
        {finished ? (
          <div className={styles.challengeResult}>
            <span className="eyebrow">Full time</span>
            <h2>{wins >= 4 ? 'The career is yours.' : wins >= 2 ? 'A strong run.' : 'The record wins this one.'}</h2>
            <p>{totalScore} of {maxScore} points across five rounds. {wins === 5 ? 'Every player identified. That is a clean sweep.' : `${wins} of 5 rounds won. The breakdown shows where the path got away.`}</p>
            <div className={styles.challengeScore}><strong>{totalScore}</strong><span>/ {maxScore}</span></div>
            <div className={styles.challengeBreakdown}>{results.map((result, index) => { const player = getPlayer(result.playerId); return <Link key={result.playerId} to={`/players/${result.playerId}`}><span>{String(index + 1).padStart(2, '0')}</span><strong>{player?.name || 'Player'}</strong><small>{result.won ? `${result.score} pts · ${result.clues} clubs` : 'Not identified'}</small><b>{result.won ? '●' : '○'}</b></Link>; })}</div>
            <div className={styles.challengeActions}><Button variant="primary" onClick={() => restart(difficulty)}>Play another five</Button><ShareResult text={shareText} /><Link to="/play/career-guess" className={styles.challengeLink}>Single-round mode →</Link></div>
            <div style={{ marginTop: '1rem' }}><PlayerCard player={getPlayer(results[results.length - 1]?.playerId) || getPlayer(round.playerId)} variant="feature" /></div>
            <GameLinks links={[{ label: 'Club Mastery', to: '/play/club-mastery' }, { label: 'Daily Challenge', to: '/play/daily' }, { label: 'All games', to: '/play' }]} />
          </div>
        ) : (
          <ChallengeRound key={`${roundIndex}-${round.playerId}`} round={round} roundIndex={roundIndex} config={config} onComplete={complete} onNext={next} isLast={roundIndex + 1 >= TOTAL_ROUNDS} audio={audio} runResults={results} />
        )}
      </GameShell>
    </>
  );
}
