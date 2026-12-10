import { useMemo, useRef, useState } from 'react';
import Seo from '../components/layout/Seo.jsx';
import GameShell, { SideCard, GameProgress, GameFeedback, GameResult, GameLinks } from '../components/games/GameShell.jsx';
import AnswerForm from '../components/games/AnswerForm.jsx';
import ShareResult from '../components/games/ShareResult.jsx';
import PlayerCard from '../components/football/PlayerCard.jsx';
import { Button, ButtonLink } from '../components/ui/Button.jsx';
import {
  checkTypedAnswer,
  compareCareerGuess,
  createRandomMysteryRound,
  findPlayerByAnswer,
  getAnswerSuggestions,
  getMysteryPool,
} from '../lib/games.js';
import { getPlayer } from '../lib/football.js';
import { readJson, writeJson, STORAGE_KEYS } from '../lib/storage.js';
import { useGameAudio } from '../lib/useGameAudio.js';
import styles from '../styles/games.module.css';

const DIFFICULTIES = {
  easy: { label: 'Easy', initial: 3, attempts: 4, hints: 2, revealCost: 5, wrongCost: 10, hintCost: 5 },
  normal: { label: 'Normal', initial: 2, attempts: 3, hints: 2, revealCost: 6, wrongCost: 12, hintCost: 6 },
  hard: { label: 'Hard', initial: 1, attempts: 2, hints: 1, revealCost: 8, wrongCost: 15, hintCost: 8 },
};

function scoreFor(config, revealed, wrong, hints) {
  const extra = Math.max(0, revealed - config.initial);
  return Math.max(10, 100 - extra * config.revealCost - wrong * config.wrongCost - hints * config.hintCost);
}

export default function MysteryPlayerPage() {
  const audio = useGameAudio();
  const [difficulty, setDifficulty] = useState('normal');
  const [seed, setSeed] = useState(() => Date.now());
  const recentRef = useRef(readJson(STORAGE_KEYS.mysteryRecent, []));
  const [streak, setStreak] = useState(() => readJson(STORAGE_KEYS.mysteryStreak, { current: 0, best: 0, bestScore: 0 }));
  const round = useMemo(() => createRandomMysteryRound(seed, difficulty, recentRef.current), [seed, difficulty]);
  const player = getPlayer(round.playerId);
  const config = DIFFICULTIES[difficulty];
  const [visible, setVisible] = useState(() => new Set(Array.from({ length: config.initial }, (_, index) => index)));
  const [guess, setGuess] = useState('');
  const [wrong, setWrong] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hintText, setHintText] = useState([]);
  const [guesses, setGuesses] = useState([]);
  const [status, setStatus] = useState('playing');
  const [session, setSession] = useState({ score: 0, rounds: 0 });
  const [feedback, setFeedback] = useState(null);
  const suggestions = getAnswerSuggestions(guess, getMysteryPool(), 5);
  const revealed = visible.size;
  const score = scoreFor(config, revealed, wrong, hintsUsed);
  const hiddenClues = Math.max(0, round.clues.length - revealed);

  function reset(nextDifficulty = difficulty) {
    setDifficulty(nextDifficulty);
    setSeed(Date.now());
    setVisible(new Set(Array.from({ length: DIFFICULTIES[nextDifficulty].initial }, (_, index) => index)));
    setGuess('');
    setWrong(0);
    setHintsUsed(0);
    setHintText([]);
    setGuesses([]);
    setStatus('playing');
    setFeedback(null);
    audio.play('click');
  }

  function finishRound(won) {
    const ids = [player.id, ...recentRef.current.filter((id) => id !== player.id)].slice(0, 12);
    recentRef.current = ids;
    writeJson(STORAGE_KEYS.mysteryRecent, ids);
    setStreak((previous) => {
      const current = won ? (previous.current || 0) + 1 : 0;
      const next = { current, best: Math.max(previous.best || 0, current), bestScore: won ? Math.max(previous.bestScore || 0, score) : (previous.bestScore || 0) };
      writeJson(STORAGE_KEYS.mysteryStreak, next);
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
    const result = checkTypedAnswer(value, player, getMysteryPool());
    if (result.correct) {
      setStatus('won');
      finishRound(true);
      setFeedback({ correct: true, title: 'Mystery solved', body: `It is ${player.name}. You used ${revealed} clue${revealed === 1 ? '' : 's'} and ${wrong + 1} guess${wrong === 0 ? '' : 'es'}.` });
      setGuess('');
      return;
    }
    if (result.ambiguous) {
      setFeedback({ correct: false, title: 'That surname is shared', body: 'More than one player in the pool matches that name. Use the full name. This guess did not cost an attempt.' });
      return;
    }
    const next = wrong + 1;
    const guessedPlayer = findPlayerByAnswer(value, getMysteryPool());
    const comparison = guessedPlayer ? compareCareerGuess(guessedPlayer, player) : [];
    const revealNextOnMiss = next < config.attempts && hiddenClues > 0;
    setWrong(next);
    setGuesses((previous) => [...previous, { name: value, comparison }]);
    setGuess('');
    if (revealNextOnMiss) {
      const nextClue = round.clues.findIndex((_, clueIndex) => !visible.has(clueIndex));
      if (nextClue >= 0) setVisible((current) => new Set([...current, nextClue]));
    }
    if (next >= config.attempts) {
      setStatus('lost');
      finishRound(false);
      setFeedback({ correct: false, title: 'Out of attempts', body: `The answer was ${player.name}. ${comparison.join(' ')}`.trim() });
    } else {
      audio.play('wrong');
      setFeedback({
        correct: false,
        title: 'Not quite',
        body: `${config.attempts - next} ${config.attempts - next === 1 ? 'attempt' : 'attempts'} left. ${revealNextOnMiss ? 'One more clue has been revealed. ' : ''}${comparison.length ? comparison.join(' ') : 'Reveal another clue if you want a wider view.'}`,
      });
    }
  }

  function revealClue(index = null) {
    if (status !== 'playing') return;
    const next = index ?? round.clues.findIndex((_, clueIndex) => !visible.has(clueIndex));
    if (next < 0 || visible.has(next)) return;
    setVisible((current) => new Set([...current, next]));
    audio.play('reveal');
    setFeedback(null);
  }

  function revealHint(type) {
    if (hintsUsed >= config.hints || hintText.includes(type)) return;
    setHintsUsed((count) => count + 1);
    setHintText((list) => [...list, type]);
    audio.play('reveal');
  }

  const surname = player.name.split(' ').filter(Boolean).slice(-1)[0];
  const shareText = status === 'won'
    ? `FootyCompass · Mystery Player\n${score}/100 · ${config.label} · ${revealed} clues · ${wrong + 1}/${config.attempts} guesses${hintsUsed ? ` · ${hintsUsed} hints` : ''}`
    : `FootyCompass · Mystery Player\n${config.label} · ${config.attempts}/${config.attempts} guesses used`;

  return (
    <>
      <Seo
        title="Mystery Player — progressive football clues"
        description="A progressive football guessing game. Reveal sourced clues one at a time, name the player and protect your score. Fair answer matching, difficulty levels and local streaks."
        path="/play/mystery-player"
      />
      <GameShell
        eyebrow="Play / mystery player"
        title="A real career, revealed on your terms."
        intro="Start with one or two facts. Each extra clue costs points. Guess early for a bigger score, or reveal the career and settle for the answer. No invented clues, no trick names."
        crumbs={[{ label: 'Play', href: '/play' }, { label: 'Mystery Player' }]}
        meta={[`${revealed}/${round.clues.length} clues visible`, `${config.attempts} guesses`, `${score} pts potential`]}
        audio={audio}
        side={(
          <>
            <SideCard eyebrow="How to play" title="Narrow the field.">
              <p>You begin with {config.initial} clue{config.initial === 1 ? '' : 's'}. Each extra clue costs {config.revealCost} points; a wrong guess costs {config.wrongCost}.</p>
              <ul>
                <li>Clues move from broad to specific.</li>
                <li>Extra clues lower the score.</li>
                <li>Ambiguous surnames do not cost a guess.</li>
                <li>Hints are optional and cost points.</li>
              </ul>
            </SideCard>
            <SideCard eyebrow="Difficulty" title="Choose your start.">
              <div className="pillRow">
                {Object.entries(DIFFICULTIES).map(([key, item]) => (
                  <button key={key} type="button" className={`${styles.hintButton} ${difficulty === key ? styles.optionCorrect : ''}`} onClick={() => reset(key)} aria-pressed={difficulty === key}>{item.label}</button>
                ))}
              </div>
              <p style={{ marginTop: '0.7rem' }}>{config.initial} starting clue{config.initial === 1 ? '' : 's'} · {config.attempts} guesses · {config.hints} hints.</p>
            </SideCard>
            <SideCard eyebrow="Your run" title="A streak with a cost.">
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
          <span>{config.label} · {revealed} of {round.clues.length} clues</span>
          <span>{wrong}/{config.attempts} guesses used · {score} pts potential</span>
        </div>

        <div className={styles.mysteryPanel}>
          <div className={styles.mysteryMark} aria-hidden="true"><span>?</span><small>{player.role}</small></div>
          <div>
            <span className={styles.questionMeta}>The mystery player</span>
            <h2 className={styles.mysteryTitle}>Who is this career?</h2>
            <p>Every visible line is a verified fact. The locked lines stay hidden until you spend points.</p>
          </div>
        </div>

        <div className={styles.cluePanel}>
          <div className={styles.questionMeta}><span>The clues</span><span>{revealed} visible · {hiddenClues} hidden</span></div>
          <div className={styles.clueList} style={{ marginTop: '0.8rem' }}>
            {round.clues.map((clue, index) => (
              <div key={clue} className={`${styles.clueRow} ${!visible.has(index) ? styles.clueMuted : ''}`} style={{ gridTemplateColumns: '32px minmax(0, 1fr)' }}>
                <span className={styles.clueIndex}>{String(index + 1).padStart(2, '0')}</span>
                <span className={styles.clueClub}>{visible.has(index) ? clue : 'Locked clue — reveal to read it.'}</span>
              </div>
            ))}
          </div>
          <div className={styles.clueCategories}>
            {['Profile', 'Career', 'Record'].map((category) => {
              const next = round.clues.findIndex((_, index) => !visible.has(index) && round.clueCategories?.[index] === category);
              const total = (round.clueCategories || []).filter((item) => item === category).length;
              const shown = (round.clueCategories || []).filter((item, index) => item === category && visible.has(index)).length;
              return <button key={category} type="button" className={styles.clueCategory} disabled={next < 0 || status !== 'playing'} onClick={() => revealClue(next)}><span>{category}</span><strong>{shown}/{total}</strong><small>{next < 0 ? 'Complete' : `Reveal −${config.revealCost}`}</small></button>;
            })}
          </div>
          <div className={styles.hintRow}>
            <button type="button" className={styles.hintButton} disabled={revealed >= round.clues.length || status !== 'playing'} onClick={() => revealClue()}>
              {revealed >= round.clues.length ? 'All clues revealed' : `Reveal another clue (−${config.revealCost})`}
            </button>
          </div>
        </div>

        {status === 'playing' ? (
          <>
            <GameProgress current={wrong} total={config.attempts} score={score} caption={`${config.attempts - wrong} guess${config.attempts - wrong === 1 ? '' : 'es'} left · ${score} pts potential`} label="Guess" />
            <AnswerForm value={guess} onChange={setGuess} onSubmit={submit} suggestions={suggestions} disabled={status !== 'playing'} label="Who is the mystery player?" hint="Full name or unique surname. Accents are optional." />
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
          </>
        ) : null}

        {guesses.length ? <div className={styles.guessHistory} aria-label="Wrong guesses"><span>Wrong guesses</span>{guesses.map((item, index) => <b key={`${item.name}-${index}`}>{item.name}</b>)}</div> : null}
        {feedback ? <GameFeedback correct={feedback.correct} title={feedback.title}><p>{feedback.body}</p></GameFeedback> : null}

        {status !== 'playing' ? (
          <div style={{ marginTop: '1.2rem' }}>
            <GameResult
              title={status === 'won' ? 'Mystery solved.' : 'The player was …'}
              score={status === 'won' ? score : 0}
              total={100}
              message={status === 'won' ? `${player.name}, identified with ${revealed} clues and ${wrong + 1} guess${wrong === 0 ? '' : 'es'}.` : `The answer was ${player.name}. The profile shows the full career, not just the clues.`}
              actions={<>
                <Button variant="primary" onClick={() => reset()}>Play another player</Button>
                <ShareResult text={shareText} />
                <ButtonLink to={`/players/${player.id}`} variant="ghost">Open profile</ButtonLink>
              </>}
              footer={<GameLinks links={[{ label: 'Career Guess', to: '/play/career-guess' }, { label: 'Daily Challenge', to: '/play/daily' }, { label: 'All games', to: '/play' }]} />}
            >
              <div className={styles.solvedSummary}>
                <div><span className={styles.questionMeta}>How you solved it</span><p>{revealed} clue{revealed === 1 ? '' : 's'} · {hintsUsed} hint{hintsUsed === 1 ? '' : 's'} · {wrong + (status === 'won' ? 1 : 0)} guess{(wrong + (status === 'won' ? 1 : 0)) === 1 ? '' : 'es'}</p></div>
                <div className={styles.careerTimeline} aria-label={`${player.name} career path`}>{player.spells.slice(0, 8).map((spell) => <div key={`${spell.clubId}-${spell.start}`}><span>{spell.start ? spell.start.slice(0, 4) : '—'}{spell.end ? `–${spell.end.slice(2, 4)}` : spell.ongoing ? '–now' : ''}</span><strong>{spell.clubName}</strong></div>)}</div>
              </div>
              <PlayerCard player={player} variant="feature" />
            </GameResult>
          </div>
        ) : (
          <div style={{ marginTop: '1rem' }}><Button variant="quiet" onClick={() => reset()}>Skip and load another player →</Button></div>
        )}
      </GameShell>
    </>
  );
}
