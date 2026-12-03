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
import { readJson, writeJson, STORAGE_KEYS } from '../lib/storage.js';
import { getClub, getPlayer } from '../lib/football.js';
import styles from '../styles/games.module.css';

const DIFFICULTIES = {
  easy: { label: 'Easy', clues: 6, attempts: 4, hints: 4, base: 50 },
  normal: { label: 'Normal', clues: 5, attempts: 3, hints: 3, base: 75 },
  hard: { label: 'Hard', clues: 3, attempts: 2, hints: 0, base: 100 },
};

function scoreFor(difficulty, wrongAttempts, hintsUsed) {
  const config = DIFFICULTIES[difficulty];
  return Math.max(10, config.base - wrongAttempts * 10 - hintsUsed * 5);
}

export default function CareerGuessPage() {
  const [difficulty, setDifficulty] = useState('normal');
  const [seed, setSeed] = useState(() => Date.now());
  const recentRef = useRef(readJson(STORAGE_KEYS.careerRecent, []));
  const [streak, setStreak] = useState(() => readJson(STORAGE_KEYS.careerStreak, { current: 0, best: 0 }));
  const round = useMemo(() => createRandomCareerRound(seed, difficulty, recentRef.current), [seed, difficulty]);
  const player = getPlayer(round.playerId);
  const config = DIFFICULTIES[difficulty];
  const [guess, setGuess] = useState('');
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [status, setStatus] = useState('playing');
  const [feedback, setFeedback] = useState(null);
  const [revealedHints, setRevealedHints] = useState([]);
  const suggestions = getAnswerSuggestions(guess, getCareerGuessPool(), 5);
  const clues = round.clues.slice(0, config.clues);
  const score = scoreFor(difficulty, wrongAttempts, hintsUsed);

  function reset(nextDifficulty = difficulty) {
    setDifficulty(nextDifficulty);
    setSeed(Date.now());
    setGuess('');
    setWrongAttempts(0);
    setHintsUsed(0);
    setStatus('playing');
    setFeedback(null);
    setRevealedHints([]);
  }

  function finishRound(won) {
    const ids = [player.id, ...recentRef.current.filter((id) => id !== player.id)].slice(0, 12);
    recentRef.current = ids;
    writeJson(STORAGE_KEYS.careerRecent, ids);
    setStreak((previous) => {
      const current = won ? (previous.current || 0) + 1 : 0;
      const next = { current, best: Math.max(previous.best || 0, current) };
      writeJson(STORAGE_KEYS.careerStreak, next);
      return next;
    });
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
      setFeedback({ correct: true, title: 'That is the player', body: `${player.name} — ${player.spells.map((s) => s.clubName).join(' → ')}.` });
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
      setFeedback({
        correct: false,
        title: 'Not quite',
        body: `${config.attempts - nextWrong} ${config.attempts - nextWrong === 1 ? 'attempt' : 'attempts'} left. ${comparison.length ? comparison.join(' ') : 'Check the order of the clubs and the eras.'}`,
      });
    }
  }

  function revealHint(type) {
    if (hintsUsed >= config.hints || revealedHints.includes(type)) return;
    setRevealedHints((list) => [...list, type]);
    setHintsUsed((n) => n + 1);
  }

  const shareText = status === 'won'
    ? `FootyCompass · Career Guess\n${score} points · ${config.label} · ${wrongAttempts + 1}/${config.attempts} attempts${hintsUsed ? ` · ${hintsUsed} hints` : ''}`
    : `FootyCompass · Career Guess\n${config.label} · ${config.attempts}/${config.attempts} attempts used`;

  return (
    <>
      <Seo
        title="Career Guess — name the player from the clubs"
        description="A sourced football game: read a player’s documented club career and name the footballer. Three difficulty levels, fair answer matching and immediate feedback."
        path="/play/career-guess"
      />
      <GameShell
        eyebrow="Play / career guess"
        title="Name the player. Trust the career."
        intro="We show a documented sequence of clubs. You name the footballer. Every clue comes from a dated career spell in the dataset — no invented transfers, no fake clubs, no hints that contradict the record."
        crumbs={[{ label: 'Play', href: '/play' }, { label: 'Career Guess' }]}
        meta={[`${clues.length} clubs`, `${config.attempts} attempts`, config.label]}
        side={(
          <>
            <SideCard eyebrow="How to play" title="Read the path.">
              <p>Each row is a documented club spell, in chronological order. Use the clubs, the eras and the shape of the career.</p>
              <ul>
                <li>Type a full name or a unique surname.</li>
                <li>Accents are optional.</li>
                <li>Hints cost points but do not end the round.</li>
                <li>A new player loads instantly.</li>
              </ul>
            </SideCard>
            <SideCard eyebrow="Difficulty" title="Choose your margin.">
              <div className="pillRow">
                {Object.entries(DIFFICULTIES).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    className={`${styles.hintButton} ${difficulty === key ? styles.optionCorrect : ''}`}
                    onClick={() => reset(key)}
                    aria-pressed={difficulty === key}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <p style={{ marginTop: '0.7rem' }}>{config.clues} clubs · {config.attempts} attempts · {config.hints} hints. Easy starts with the full path; hard trims it to three clues.</p>
            </SideCard>
            <SideCard eyebrow="Your run" title="Keep the streak alive.">
              <div className={styles.dailySummary}>
                <div className={styles.dailySummaryRow}><span>Current streak</span><span>{streak.current || 0}</span></div>
                <div className={styles.dailySummaryRow}><span>Best streak</span><span>{streak.best || 0}</span></div>
              </div>
              <p className={styles.dailyResultNote}>A win extends the streak; a lost round resets it. Stored only in this browser.</p>
            </SideCard>
            <SideCard eyebrow="Data note" title="A spell is not a rumour.">
              <p>Clubs are ordered by the start date recorded in Wikidata. Loans, youth spells and reserve teams are handled separately or excluded. <Link to="/sources">Read the data policy →</Link></p>
            </SideCard>
          </>
        )}
      >
        <div className={styles.progress}>
          <span>Round in progress</span>
          <span>{config.label} · {wrongAttempts}/{config.attempts} attempts used · streak {streak.current} (best {streak.best})</span>
        </div>

        <div className={styles.cluePanel}>
          <div className={styles.questionMeta}>
            <span>The career</span>
            <span>{clues.length} documented clubs</span>
          </div>
          <div className={styles.clueList} style={{ marginTop: '0.8rem' }}>
            {clues.map((clue) => {
              const club = getClub(clue.clubId);
              return (
                <div key={`${clue.clubId}-${clue.start}`} className={styles.clueRow}>
                  <span className={styles.clueYear}>{clue.start ? clue.start.slice(0, 4) : '—'}</span>
                  <ClubMark club={club || { name: clue.clubName }} size={34} />
                  <span>
                    <span className={styles.clueClub}>{clue.clubName}</span>
                    <span className={styles.clueRange}> · {clue.range}{clue.clubCountry ? ` · ${clue.clubCountry}` : ''}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {status === 'playing' ? (
          <>
            <GameProgress current={wrongAttempts} total={config.attempts} score={0} label="Attempt" />
            <AnswerForm
              value={guess}
              onChange={setGuess}
              onSubmit={submit}
              suggestions={suggestions}
              disabled={status !== 'playing'}
              label="Who is it?"
              hint="Full name or unique surname. Ambiguous surnames do not cost an attempt."
            />
            {config.hints > 0 ? (
              <div className={styles.hintRow}>
                <button type="button" className={styles.hintButton} disabled={hintsUsed >= config.hints || revealedHints.includes('nationality')} onClick={() => revealHint('nationality')}>
                  {revealedHints.includes('nationality') ? `${round.hints.nationality}` : 'Reveal nationality'}
                </button>
                <button type="button" className={styles.hintButton} disabled={hintsUsed >= config.hints || revealedHints.includes('position')} onClick={() => revealHint('position')}>
                  {revealedHints.includes('position') ? `${round.hints.position}` : 'Reveal position'}
                </button>
                <button type="button" className={styles.hintButton} disabled={hintsUsed >= config.hints || revealedHints.includes('birth')} onClick={() => revealHint('birth')}>
                  {revealedHints.includes('birth') ? `Born ${round.hints.birthYear}` : 'Reveal birth year'}
                </button>
                <button type="button" className={styles.hintButton} disabled={hintsUsed >= config.hints || revealedHints.includes('shape')} onClick={() => revealHint('shape')}>
                  {revealedHints.includes('shape') ? round.hints.careerShape : 'Reveal career shape'}
                </button>
              </div>
            ) : <p className={styles.answerHint}>Hard mode has no hints.</p>}
          </>
        ) : null}

        {feedback ? (
          <GameFeedback correct={feedback.correct} title={feedback.title}>
            <p>{feedback.body}</p>
          </GameFeedback>
        ) : null}

        {status !== 'playing' ? (
          <div style={{ marginTop: '1.2rem' }}>
            <GameResult
              title={status === 'won' ? 'Career identified.' : 'The career was …'}
              score={status === 'won' ? score : 0}
              total={100}
              message={status === 'won' ? `You named ${player.name} with ${config.attempts - wrongAttempts} attempt${config.attempts - wrongAttempts === 1 ? '' : 's'} to spare.` : `The player is ${player.name}. Use the profile to see the full timeline and the clubs we did not show.`}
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
