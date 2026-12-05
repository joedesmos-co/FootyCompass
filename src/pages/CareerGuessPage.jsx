import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import GameShell, { SideCard, GameProgress, GameFeedback, GameResult, GameLinks } from '../components/games/GameShell.jsx';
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

const DIFFICULTIES = {
  easy: { label: 'Easy', initialClues: 4, attempts: 4, hints: 2, revealCost: 6, wrongCost: 12, hintCost: 6 },
  normal: { label: 'Normal', initialClues: 3, attempts: 3, hints: 2, revealCost: 8, wrongCost: 15, hintCost: 8 },
  hard: { label: 'Hard', initialClues: 2, attempts: 2, hints: 1, revealCost: 10, wrongCost: 20, hintCost: 10 },
};

function scoreFor(config, revealedClues, wrongAttempts, hintsUsed) {
  const extra = Math.max(0, revealedClues - config.initialClues);
  return Math.max(10, 100 - extra * config.revealCost - wrongAttempts * config.wrongCost - hintsUsed * config.hintCost);
}

export default function CareerGuessPage() {
  const audio = useGameAudio();
  const [difficulty, setDifficulty] = useState('normal');
  const [seed, setSeed] = useState(() => Date.now());
  const recentRef = useRef(readJson(STORAGE_KEYS.careerRecent, []));
  const [streak, setStreak] = useState(() => readJson(STORAGE_KEYS.careerStreak, { current: 0, best: 0, bestScore: 0 }));
  const round = useMemo(() => createRandomCareerRound(seed, difficulty, recentRef.current), [seed, difficulty]);
  const player = getPlayer(round.playerId);
  const config = DIFFICULTIES[difficulty];
  const [guess, setGuess] = useState('');
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [revealedClues, setRevealedClues] = useState(config.initialClues);
  const [status, setStatus] = useState('playing');
  const [session, setSession] = useState({ score: 0, rounds: 0 });
  const [feedback, setFeedback] = useState(null);
  const [revealedHints, setRevealedHints] = useState([]);
  const suggestions = getAnswerSuggestions(guess, getCareerGuessPool(), 5);
  const clues = round.clues.slice(0, revealedClues);
  const hiddenClues = Math.max(0, round.clues.length - revealedClues);
  const score = scoreFor(config, revealedClues, wrongAttempts, hintsUsed);

  function reset(nextDifficulty = difficulty) {
    setDifficulty(nextDifficulty);
    setSeed(Date.now());
    setRevealedClues(DIFFICULTIES[nextDifficulty].initialClues);
    setGuess('');
    setWrongAttempts(0);
    setHintsUsed(0);
    setStatus('playing');
    setFeedback(null);
    setRevealedHints([]);
    audio.play('click');
  }

  function finishRound(won) {
    const ids = [player.id, ...recentRef.current.filter((id) => id !== player.id)].slice(0, 12);
    recentRef.current = ids;
    writeJson(STORAGE_KEYS.careerRecent, ids);
    setStreak((previous) => {
      const current = won ? (previous.current || 0) + 1 : 0;
      const next = { current, best: Math.max(previous.best || 0, current), bestScore: won ? Math.max(previous.bestScore || 0, score) : (previous.bestScore || 0) };
      writeJson(STORAGE_KEYS.careerStreak, next);
      return next;
    });
    setSession((previous) => ({ score: previous.score + (won ? score : 0), rounds: previous.rounds + 1 }));
    audio.play(won ? 'correct' : 'wrong');
  }

  function submit(event, explicitValue) {
    event?.preventDefault();
    if (status !== 'playing') return;
    const value = explicitValue ?? guess;
    if (!value.trim()) return;
    const result = checkTypedAnswer(value, player, getCareerGuessPool());
    if (result.correct) {
      setStatus('won');
      finishRound(true);
      setFeedback({ correct: true, title: 'Career identified', body: `${player.name} — ${player.spells.map((spell) => spell.clubName).join(' → ')}.` });
      setGuess('');
      return;
    }
    if (result.ambiguous) {
      setFeedback({
        correct: false,
        title: 'That surname is shared',
        body: 'More than one player in the pool matches that name. Use the full name to keep the round fair. This guess did not cost an attempt.',
      });
      return;
    }
    const nextWrong = wrongAttempts + 1;
    setWrongAttempts(nextWrong);
    setGuess('');
    const guessedPlayer = findPlayerByAnswer(value, getCareerGuessPool());
    const comparison = guessedPlayer ? compareCareerGuess(guessedPlayer, player) : [];
    if (nextWrong >= config.attempts) {
      setStatus('lost');
      finishRound(false);
      setFeedback({ correct: false, title: 'Out of attempts', body: `The answer was ${player.name}. ${comparison.join(' ')}`.trim() });
    } else {
      audio.play('wrong');
      setFeedback({
        correct: false,
        title: 'Not quite',
        body: `${config.attempts - nextWrong} ${config.attempts - nextWrong === 1 ? 'attempt' : 'attempts'} left. ${comparison.length ? comparison.join(' ') : 'Read the club order and the eras again. You can reveal another club for ${config.revealCost} points.'}`,
      });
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

  const shareText = status === 'won'
    ? `FootyCompass · Career Guess\n${score}/100 · ${config.label} · ${revealedClues} clues · ${wrongAttempts + 1}/${config.attempts} attempts${hintsUsed ? ` · ${hintsUsed} hints` : ''}`
    : `FootyCompass · Career Guess\n${config.label} · ${config.attempts}/${config.attempts} attempts used`;

  return (
    <>
      <Seo
        title="Career Guess — read the career, name the player"
        description="A progressive football guessing game. Reveal a player’s documented clubs one at a time, name the player and protect your score. Sourced career records, fair answer matching and local streaks."
        path="/play/career-guess"
      />
      <GameShell
        eyebrow="Play / career guess"
        title="Read the career. Name the player."
        intro="Every clue is a dated club spell. Start with a short path, reveal more only when you need them, and spend your score carefully. The player is always sourced; the difficulty is in the shape of the career."
        crumbs={[{ label: 'Play', href: '/play' }, { label: 'Career Guess' }]}
        meta={[`${revealedClues}/${round.clues.length} clubs visible`, `${config.attempts} attempts`, `${score} pts potential`]}
        audio={audio}
        side={(
          <>
            <SideCard eyebrow="Five-round mode" title="Take the full challenge.">
              <p>A complete run: five players, one score, a final breakdown and a shareable result. The single-round game stays exactly where it is.</p>
              <div className={styles.gameLinks}><Link to="/play/career-guess/challenge">Start the five-round challenge →</Link></div>
            </SideCard>
            <SideCard eyebrow="How to play" title="Reveal, then commit.">
              <p>You begin with {config.initialClues} clubs. Each extra club costs {config.revealCost} points. A wrong name costs {config.wrongCost}.</p>
              <ul>
                <li>Clues are in chronological order.</li>
                <li>Type a full name or a unique surname.</li>
                <li>Accents are optional.</li>
                <li>A shared surname does not cost an attempt.</li>
              </ul>
            </SideCard>
            <SideCard eyebrow="Difficulty" title="Choose your margin.">
              <div className="pillRow">
                {Object.entries(DIFFICULTIES).map(([key, item]) => (
                  <button key={key} type="button" className={`${styles.hintButton} ${difficulty === key ? styles.optionCorrect : ''}`} onClick={() => reset(key)} aria-pressed={difficulty === key}>{item.label}</button>
                ))}
              </div>
              <p style={{ marginTop: '0.7rem' }}>{config.initialClues} clubs · {config.attempts} attempts · {config.hints} hints. Easy gives you more of the path; hard starts with two clubs and two guesses.</p>
            </SideCard>
            <SideCard eyebrow="Your run" title="Streak, not a grind.">
              <div className={styles.dailySummary}>
                <div className={styles.dailySummaryRow}><span>Current streak</span><span>{streak.current || 0}</span></div>
                <div className={styles.dailySummaryRow}><span>Best streak</span><span>{streak.best || 0}</span></div>
                <div className={styles.dailySummaryRow}><span>Best score</span><span>{streak.bestScore || 0}/100</span></div>
                <div className={styles.dailySummaryRow}><span>Score potential</span><span>{score}/100</span></div>
                <div className={styles.dailySummaryRow}><span>Session rounds</span><span>{session.rounds}</span></div>
                <div className={styles.dailySummaryRow}><span>Session points</span><span>{session.score}</span></div>
              </div>
              <p className={styles.dailyResultNote}>A win extends the streak; a lost round resets it. Stored only in this browser.</p>
            </SideCard>
          </>
        )}
      >
        <div className={styles.progress}>
          <span>{config.label} · {revealedClues} of {round.clues.length} clubs</span>
          <span>{wrongAttempts}/{config.attempts} attempts used · {score} pts potential</span>
        </div>

        <div className={styles.cluePanel}>
          <div className={styles.questionMeta}>
            <span>The career</span>
            <span>{clues.length} visible · {hiddenClues} hidden</span>
          </div>
          <div className={styles.clueList} style={{ marginTop: '0.8rem' }}>
            {clues.map((clue, index) => {
              const club = getClub(clue.clubId);
              return (
                <div key={`${clue.clubId}-${clue.start}`} className={styles.clueRow}>
                  <span className={styles.clueYear}>{clue.start ? clue.start.slice(0, 4) : '—'}</span>
                  <ClubMark club={club || { name: clue.clubName }} size={34} />
                  <span>
                    <span className={styles.clueClub}>{clue.clubName}</span>
                    <span className={styles.clueRange}> · {clue.range}{clue.clubCountry ? ` · ${clue.clubCountry}` : ''}</span>
                  </span>
                  <span className={styles.clueIndex}>{String(index + 1).padStart(2, '0')}</span>
                </div>
              );
            })}
            {hiddenClues ? (
              <div className={styles.clueLocked}>
                <span>{hiddenClues} more documented club{hiddenClues === 1 ? '' : 's'} hidden</span>
                <button type="button" className={styles.hintButton} onClick={revealClue}>Reveal another club (−{config.revealCost})</button>
              </div>
            ) : null}
          </div>
        </div>

        {status === 'playing' ? (
          <>
            <GameProgress current={wrongAttempts} total={config.attempts} score={score} caption={`${config.attempts - wrongAttempts} attempt${config.attempts - wrongAttempts === 1 ? '' : 's'} left · ${score} pts potential`} label="Attempt" />
            <AnswerForm
              value={guess}
              onChange={setGuess}
              onSubmit={submit}
              suggestions={suggestions}
              disabled={status !== 'playing'}
              label="Who is it?"
              hint="Full name or unique surname. Ambiguous surnames do not cost an attempt."
            />
            <div className={styles.hintRow}>
              <button type="button" className={styles.hintButton} disabled={hintsUsed >= config.hints || revealedHints.includes('nationality')} onClick={() => revealHint('nationality')}>
                {revealedHints.includes('nationality') ? round.hints.nationality : 'Reveal nationality'}
              </button>
              <button type="button" className={styles.hintButton} disabled={hintsUsed >= config.hints || revealedHints.includes('position')} onClick={() => revealHint('position')}>
                {revealedHints.includes('position') ? round.hints.position : 'Reveal position'}
              </button>
              <button type="button" className={styles.hintButton} disabled={hintsUsed >= config.hints || revealedHints.includes('birth')} onClick={() => revealHint('birth')}>
                {revealedHints.includes('birth') ? `Born ${round.hints.birthYear}` : 'Reveal birth year'}
              </button>
              <button type="button" className={styles.hintButton} disabled={hintsUsed >= config.hints || revealedHints.includes('shape')} onClick={() => revealHint('shape')}>
                {revealedHints.includes('shape') ? round.hints.careerShape : 'Reveal career shape'}
              </button>
            </div>
          </>
        ) : null}

        {feedback ? <GameFeedback correct={feedback.correct} title={feedback.title}><p>{feedback.body}</p></GameFeedback> : null}

        {status !== 'playing' ? (
          <div style={{ marginTop: '1.2rem' }}>
            <GameResult
              title={status === 'won' ? 'Career identified.' : 'The career was …'}
              score={status === 'won' ? score : 0}
              total={100}
              message={status === 'won' ? `${player.name}, solved with ${revealedClues} clubs and ${wrongAttempts + 1} attempt${wrongAttempts === 0 ? '' : 's'}.` : `The player is ${player.name}. The full profile shows the clubs the round did not reveal.`}
              actions={<>
                <Button variant="primary" onClick={() => reset()}>Play another player</Button>
                <ShareResult text={shareText} />
                <Link to={`/players/${player.id}`} className={styles.answerSubmit} style={{ display: 'inline-flex', alignItems: 'center', background: 'transparent', color: 'var(--paper)' }}>Open profile →</Link>
              </>}
              footer={<GameLinks links={[{ label: 'Mystery Player', to: '/play/mystery-player' }, { label: 'Daily Challenge', to: '/play/daily' }, { label: 'All games', to: '/play' }]} />}
            >
              <PlayerCard player={player} variant="feature" />
            </GameResult>
          </div>
        ) : (
          <div style={{ marginTop: '1rem' }}>
            <Button variant="quiet" onClick={() => reset()}>Skip and load another player →</Button>
          </div>
        )}
      </GameShell>
    </>
  );
}
