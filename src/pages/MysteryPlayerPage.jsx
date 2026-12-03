import { useMemo, useRef, useState } from 'react';
import Seo from '../components/layout/Seo.jsx';
import GameShell, { SideCard, GameProgress, GameFeedback, GameResult, GameLinks } from '../components/games/GameShell.jsx';
import AnswerForm from '../components/games/AnswerForm.jsx';
import ShareResult from '../components/games/ShareResult.jsx';
import PlayerCard from '../components/football/PlayerCard.jsx';
import { Button } from '../components/ui/Button.jsx';
import { ButtonLink } from '../components/ui/Button.jsx';
import {
  checkTypedAnswer,
  compareCareerGuess,
  createRandomMysteryRound,
  findPlayerByAnswer,
  getAnswerSuggestions,
  getMysteryPool,
} from '../lib/games.js';
import { readJson, writeJson, STORAGE_KEYS } from '../lib/storage.js';
import { getPlayer } from '../lib/football.js';
import styles from '../styles/games.module.css';

const DIFFICULTIES = {
  easy: { label: 'Easy', initial: 3, attempts: 4, hints: 3, base: 50 },
  normal: { label: 'Normal', initial: 2, attempts: 3, hints: 2, base: 75 },
  hard: { label: 'Hard', initial: 1, attempts: 2, hints: 0, base: 100 },
};

function scoreFor(difficulty, wrong, hints, extraClues) {
  const config = DIFFICULTIES[difficulty];
  return Math.max(10, config.base - wrong * 10 - hints * 5 - extraClues * 5);
}

export default function MysteryPlayerPage() {
  const [difficulty, setDifficulty] = useState('normal');
  const [seed, setSeed] = useState(() => Date.now());
  const recentRef = useRef(readJson(STORAGE_KEYS.mysteryRecent, []));
  const [streak, setStreak] = useState(() => readJson(STORAGE_KEYS.mysteryStreak, { current: 0, best: 0 }));
  const round = useMemo(() => createRandomMysteryRound(seed, difficulty, recentRef.current), [seed, difficulty]);
  const player = getPlayer(round.playerId);
  const config = DIFFICULTIES[difficulty];
  const [revealed, setRevealed] = useState(config.initial);
  const [guess, setGuess] = useState('');
  const [wrong, setWrong] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hintText, setHintText] = useState([]);
  const [extraClues, setExtraClues] = useState(0);
  const [status, setStatus] = useState('playing');
  const [feedback, setFeedback] = useState(null);
  const suggestions = getAnswerSuggestions(guess, getMysteryPool(), 5);
  const score = scoreFor(difficulty, wrong, hintsUsed, extraClues);

  function reset(nextDifficulty = difficulty) {
    setDifficulty(nextDifficulty);
    setSeed(Date.now());
    setRevealed(DIFFICULTIES[nextDifficulty].initial);
    setGuess('');
    setWrong(0);
    setHintsUsed(0);
    setHintText([]);
    setExtraClues(0);
    setStatus('playing');
    setFeedback(null);
  }

  function finishRound(won) {
    const ids = [player.id, ...recentRef.current.filter((id) => id !== player.id)].slice(0, 12);
    recentRef.current = ids;
    writeJson(STORAGE_KEYS.mysteryRecent, ids);
    setStreak((previous) => {
      const current = won ? (previous.current || 0) + 1 : 0;
      const next = { current, best: Math.max(previous.best || 0, current) };
      writeJson(STORAGE_KEYS.mysteryStreak, next);
      return next;
    });
  }

  function submit(event, explicitValue) {
    event?.preventDefault();
    if (status !== 'playing') return;
    const value = explicitValue ?? guess;
    if (!value.trim()) return;
    const result = checkTypedAnswer(value, player, getMysteryPool());
    if (result.correct) {
      setStatus('won');
      finishRound(true);
      setFeedback({ correct: true, title: 'Player identified', body: `It is ${player.name}. You used ${revealed} clue${revealed === 1 ? '' : 's'}.` });
      setGuess('');
      return;
    }
    if (result.ambiguous) {
      setFeedback({ correct: false, title: 'That surname is shared', body: 'More than one player in the pool matches that name. Use the full name. This guess did not cost an attempt.' });
      return;
    }
    const next = wrong + 1;
    setWrong(next);
    setGuess('');
    const guessedPlayer = findPlayerByAnswer(value, getMysteryPool());
    const comparison = guessedPlayer ? compareCareerGuess(guessedPlayer, player) : [];
    if (next >= config.attempts) {
      setStatus('lost');
      finishRound(false);
      setFeedback({ correct: false, title: 'Out of attempts', body: `The answer was ${player.name}. ${comparison.join(' ')}`.trim() });
    } else {
      setFeedback({ correct: false, title: 'Not quite', body: `${config.attempts - next} ${config.attempts - next === 1 ? 'attempt' : 'attempts'} left. ${comparison.length ? comparison.join(' ') : 'Reveal another clue if you want a wider view.'}` });
    }
  }

  function revealClue() {
    if (revealed >= round.clues.length) return;
    setRevealed((n) => n + 1);
    setExtraClues((n) => n + 1);
  }

  function revealHint(type) {
    if (hintsUsed >= config.hints || hintText.includes(type)) return;
    setHintsUsed((n) => n + 1);
    setHintText((list) => [...list, type]);
  }

  const surname = player.name.split(' ').filter(Boolean).slice(-1)[0];
  const shareText = status === 'won'
    ? `FootyCompass · Mystery Player\n${score} points · ${config.label} · ${revealed} clues`
    : `FootyCompass · Mystery Player\n${config.label} · ${config.attempts}/${config.attempts} attempts used`;

  return (
    <>
      <Seo
        title="Mystery Player — progressive football clues"
        description="A sourced football guessing game: reveal progressive clues about a real player and name them. Fair answer matching, difficulty levels and immediate feedback."
        path="/play/mystery-player"
      />
      <GameShell
        eyebrow="Play / mystery player"
        title="A real career, revealed one clue at a time."
        intro="Every clue is a sourced fact about a real footballer: nationality, position, birth year, clubs and documented spells. Reveal more when you need them, but every extra clue costs points."
        crumbs={[{ label: 'Play', href: '/play' }, { label: 'Mystery Player' }]}
        meta={[`${round.clues.length} possible clues`, `${config.attempts} attempts`, config.label]}
        side={(
          <>
            <SideCard eyebrow="How to play" title="Start narrow, then widen.">
              <p>You begin with {config.initial} clue{config.initial === 1 ? '' : 's'}. Type a name or choose a suggestion. Ambiguous surnames do not cost an attempt.</p>
              <ul>
                <li>Every clue is a sourced fact.</li>
                <li>Extra clues lower your score.</li>
                <li>Hints are optional and also cost points.</li>
                <li>Hard mode starts with one clue.</li>
              </ul>
            </SideCard>
            <SideCard eyebrow="Difficulty" title="Choose your start.">
              <div className="pillRow">
                {Object.entries(DIFFICULTIES).map(([key, item]) => (
                  <button key={key} type="button" className={`${styles.hintButton} ${difficulty === key ? styles.optionCorrect : ''}`} onClick={() => reset(key)} aria-pressed={difficulty === key}>
                    {item.label}
                  </button>
                ))}
              </div>
              <p style={{ marginTop: '0.7rem' }}>{config.initial} starting clue{config.initial === 1 ? '' : 's'} · {config.attempts} attempts · {config.hints} hints.</p>
            </SideCard>
            <SideCard eyebrow="Your run" title="Keep the streak alive.">
              <div className={styles.dailySummary}>
                <div className={styles.dailySummaryRow}><span>Current streak</span><span>{streak.current || 0}</span></div>
                <div className={styles.dailySummaryRow}><span>Best streak</span><span>{streak.best || 0}</span></div>
              </div>
              <p className={styles.dailyResultNote}>A win extends the streak; a lost round resets it. Stored only in this browser.</p>
            </SideCard>
            <SideCard eyebrow="Data note" title="No invented clues.">
              <p>Clues come from the player’s identity record and dated career spells. If a field is missing in the source, the clue is not invented. <a href="/sources">Data sources →</a></p>
            </SideCard>
          </>
        )}
      >
        <div className={styles.progress}>
          <span>Clues revealed: {revealed} of {round.clues.length}</span>
          <span>{config.label} · {wrong}/{config.attempts} attempts used · streak {streak.current} (best {streak.best})</span>
        </div>

        <div className={styles.cluePanel}>
          <div className={styles.questionMeta}>
            <span>The clues</span>
            <span>{revealed} visible</span>
          </div>
          <div className={styles.clueList} style={{ marginTop: '0.8rem' }}>
            {round.clues.map((clue, index) => (
              <div key={clue} className={styles.clueRow} style={{ gridTemplateColumns: '36px 1fr', opacity: index < revealed ? 1 : 0.35 }}>
                <span className={styles.clueYear}>{String(index + 1).padStart(2, '0')}</span>
                <span className={styles.clueClub}>{index < revealed ? clue : 'Clue locked — reveal to read it.'}</span>
              </div>
            ))}
          </div>
          <div className={styles.hintRow}>
            <button type="button" className={styles.hintButton} disabled={revealed >= round.clues.length} onClick={revealClue}>
              {revealed >= round.clues.length ? 'All clues revealed' : 'Reveal another clue (-5)'}
            </button>
          </div>
        </div>

        {status === 'playing' ? (
          <>
            <GameProgress current={wrong} total={config.attempts} score={0} label="Attempt" />
            <AnswerForm
              value={guess}
              onChange={setGuess}
              onSubmit={submit}
              suggestions={suggestions}
              disabled={status !== 'playing'}
              label="Who is the mystery player?"
              hint="Full name or unique surname. Accents are optional."
            />
            {config.hints > 0 ? (
              <div className={styles.hintRow}>
                <button type="button" className={styles.hintButton} disabled={hintsUsed >= config.hints || hintText.includes('initial')} onClick={() => revealHint('initial')}>
                  {hintText.includes('initial') ? `Surname starts with ${surname?.[0] || '?'}` : 'Reveal surname initial'}
                </button>
                <button type="button" className={styles.hintButton} disabled={hintsUsed >= config.hints || hintText.includes('clubs')} onClick={() => revealHint('clubs')}>
                  {hintText.includes('clubs') ? `${player.spells.length} documented clubs` : 'Reveal club count'}
                </button>
                <button type="button" className={styles.hintButton} disabled={hintsUsed >= config.hints || hintText.includes('shape')} onClick={() => revealHint('shape')}>
                  {hintText.includes('shape') ? round.hints.careerShape : 'Reveal career shape'}
                </button>
              </div>
            ) : null}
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
              title={status === 'won' ? 'Mystery solved.' : 'The player was …'}
              score={status === 'won' ? score : 0}
              total={100}
              message={status === 'won' ? `${player.name}, identified with ${revealed} clues.` : `The answer was ${player.name}. The profile shows the full career, not just the clues.`}
              actions={<>
                <Button variant="primary" onClick={() => reset()}>Play another player</Button>
                <ShareResult text={shareText} />
                <ButtonLink to={`/players/${player.id}`} variant="ghost">Open profile</ButtonLink>
              </>}
              footer={<GameLinks links={[{ label: 'Career Guess', to: '/play/career-guess' }, { label: 'Daily Challenge', to: '/play/daily' }, { label: 'All games', to: '/play' }]} />}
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
