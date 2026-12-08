import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import players from '../../data/flairPlayerIndex.json';
import {
  checkTypedAnswer,
  compareCareerGuess,
  createRandomMysteryRound,
  findPlayerByAnswer,
  getAnswerSuggestions,
  getMysteryPool,
} from '../../lib/games.js';
import { getPlayer } from '../../lib/football.js';
import { readJson, writeJson, STORAGE_KEYS } from '../../lib/storage.js';
import { useGameAudio } from '../../lib/useGameAudio.js';
import { copyOrShare, shareNote } from '../../lib/shareResults.js';
import ShareImageButton from './ShareImageButton.jsx';
import styles from './flair.module.css';

const DIFFICULTIES = {
  easy: { label: 'Easy', initial: 3, attempts: 4, hints: 2, revealCost: 5, wrongCost: 10, hintCost: 5 },
  normal: { label: 'Normal', initial: 2, attempts: 3, hints: 2, revealCost: 6, wrongCost: 12, hintCost: 6 },
  hard: { label: 'Hard', initial: 1, attempts: 2, hints: 1, revealCost: 8, wrongCost: 15, hintCost: 8 },
};

function scoreFor(config, revealed, wrong, hints) {
  const extra = Math.max(0, revealed - config.initial);
  return Math.max(10, 100 - extra * config.revealCost - wrong * config.wrongCost - hints * config.hintCost);
}

export default function FlairMystery() {
  const audio = useGameAudio();
  const [difficulty, setDifficulty] = useState('normal');
  const [seed, setSeed] = useState(() => Date.now());
  const recentRef = useRef(readJson(STORAGE_KEYS.mysteryRecent, []));
  const [streak, setStreak] = useState(() => readJson(STORAGE_KEYS.mysteryStreak, { current: 0, best: 0, bestScore: 0 }));
  const round = useMemo(() => createRandomMysteryRound(seed, difficulty, recentRef.current), [seed, difficulty]);
  const player = getPlayer(round.playerId);
  const portrait = players.find((item) => item.id === player.id)?.portrait || null;
  const config = DIFFICULTIES[difficulty];
  const [visible, setVisible] = useState(() => new Set(Array.from({ length: DIFFICULTIES.normal.initial }, (_, index) => index)));
  const [guess, setGuess] = useState('');
  const [wrong, setWrong] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hintText, setHintText] = useState([]);
  const [guesses, setGuesses] = useState([]);
  const [status, setStatus] = useState('playing');
  const [session, setSession] = useState({ score: 0, rounds: 0 });
  const [feedback, setFeedback] = useState(null);
  const [shareStatus, setShareStatus] = useState('');
  const suggestions = getAnswerSuggestions(guess, getMysteryPool(), 5);
  const revealed = visible.size;
  const score = scoreFor(config, revealed, wrong, hintsUsed);
  const surname = player.name.split(' ').filter(Boolean).slice(-1)[0];

  function reset(nextDifficulty = difficulty) {
    const nextConfig = DIFFICULTIES[nextDifficulty];
    setDifficulty(nextDifficulty);
    setSeed(Date.now());
    setVisible(new Set(Array.from({ length: nextConfig.initial }, (_, index) => index)));
    setGuess('');
    setWrong(0);
    setHintsUsed(0);
    setHintText([]);
    setGuesses([]);
    setStatus('playing');
    setFeedback(null);
    setShareStatus('');
    audio.play('click');
  }

  function finishRound(won) {
    const ids = [player.id, ...recentRef.current.filter((id) => id !== player.id)].slice(0, 12);
    recentRef.current = ids;
    writeJson(STORAGE_KEYS.mysteryRecent, ids);
    setStreak((previous) => {
      const current = won ? (previous.current || 0) + 1 : 0;
      const next = {
        current,
        best: Math.max(previous.best || 0, current),
        bestScore: won ? Math.max(previous.bestScore || 0, score) : (previous.bestScore || 0),
      };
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
    setWrong(next);
    setGuesses((previous) => [...previous, { name: value }]);
    setGuess('');
    if (next >= config.attempts) {
      setStatus('lost');
      finishRound(false);
      setFeedback({ correct: false, title: 'Out of attempts', body: `The answer was ${player.name}. ${comparison.join(' ')}`.trim() });
    } else {
      audio.play('wrong');
      setFeedback({
        correct: false,
        title: 'Not quite',
        body: `${config.attempts - next} ${config.attempts - next === 1 ? 'attempt' : 'attempts'} left. ${comparison.length ? comparison.join(' ') : 'Reveal another clue if you want a wider view.'}`,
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

  async function share() {
    const text = status === 'won'
      ? `FootyCompass Flair · Mystery Player\n${score}/100 · ${config.label} · ${revealed} clues · ${wrong + 1}/${config.attempts} guesses${hintsUsed ? ` · ${hintsUsed} hints` : ''}`
      : `FootyCompass Flair · Mystery Player\n${config.label} · ${config.attempts}/${config.attempts} guesses used`;
    const result = await copyOrShare({ title: 'FootyCompass Flair — Mystery Player', text, url: window.location.href });
    setShareStatus(shareNote(result));
  }

  if (status !== 'playing') {
    return (
      <section className={styles.pageSection}>
        <div className={styles.gameTop}>
          <div><span className={styles.kicker}>Flair Arcade · Mystery Player</span><h1>{status === 'won' ? 'Career identified.' : 'The career was…'}</h1></div>
          <div className={styles.gameMeta}><button type="button" onClick={audio.toggle}>{audio.enabled ? 'Sound on' : 'Sound off'}</button></div>
        </div>
        <div className={styles.resultHero}>
          <div className={styles.mysteryReveal}>
            <div className={styles.mysteryRevealPortrait}>{portrait ? <img src={portrait} alt={`${player.name} portrait`} /> : <span>{player.name.slice(0, 2).toUpperCase()}</span>}</div>
            <div>
              <span className={styles.kicker}>{player.nationality} · {player.role}</span>
              <h2>{player.name}</h2>
              <p>{player.spells.length} documented club spells · {player.birthYear || 'birth year not recorded'}</p>
              <div className={styles.resultActions}>
                <button type="button" onClick={() => reset()}>Play another player →</button>
                <Link to={`/design-lab/flair/player?id=${player.id}`}>Open the career file</Link>
              </div>
            </div>
          </div>
          <div className={styles.shareCard}>
            <span>Mystery Player · {config.label}</span>
            <strong>{status === 'won' ? `${score}/100` : 'Unsolved'}</strong>
            <p>{revealed} clues · {hintsUsed} hints · {wrong + (status === 'won' ? 1 : 0)} guesses</p>
            <div className={styles.shareMarks}>{round.clues.map((clue, index) => <i key={clue} className={visible.has(index) ? styles.shareMarkOn : ''} />)}</div>
            <div className={styles.resultActions}>
              <button type="button" onClick={share}>Share result</button>
              <ShareImageButton card={{ eyebrow: 'Mystery Player', title: player.name, subtitle: `${config.label} · ${player.nationality} · ${player.role}`, big: status === 'won' ? `${score}/100` : 'UNSOLVED', lines: [`${revealed} clues · ${hintsUsed} hints · ${wrong + (status === 'won' ? 1 : 0)} guesses`, `${player.spells.length} documented clubs`, 'Real careers. No invented ratings.'], image: portrait, filename: `footycompass-mystery-${player.id}.png` }} />
              <Link to="/design-lab/flair/mystery">New mystery</Link>
            </div>
            {shareStatus ? <small aria-live="polite">{shareStatus}</small> : null}
          </div>
        </div>
        <div className={styles.scoreParts}><span>Session: {session.rounds} rounds · {session.score} points</span><span>Streak {streak.current || 0} · best {streak.best || 0}</span><strong>{score} pts</strong></div>
      </section>
    );
  }

  return (
    <section className={styles.pageSection}>
      <div className={styles.gameTop}>
        <div><span className={styles.kicker}>Flair Arcade · Mystery Player</span><h1>Who is this career?</h1></div>
        <div className={styles.gameMeta}>
          <button type="button" onClick={audio.toggle}>{audio.enabled ? 'Sound on' : 'Sound off'}</button>
          <span>{wrong}/{config.attempts} guesses</span>
          <span>{score} pts potential</span>
        </div>
      </div>
      <div className={styles.runStrip} aria-label="Clue progress">
        {round.clues.map((clue, index) => <span key={clue} className={visible.has(index) ? styles.runWon : ''}>{String(index + 1).padStart(2, '0')}</span>)}
      </div>
      <div className={styles.gameSplit}>
        <div className={styles.gameMain}>
          <div className={styles.clueBoard}>
            <div className={styles.panelHead}><span className={styles.kicker}>The clues</span><span>{revealed} visible · {round.clues.length - revealed} locked</span></div>
            <div className={styles.clueList}>
              {round.clues.map((clue, index) => (
                <div key={clue} className={`${styles.clueRow} ${!visible.has(index) ? styles.clueLocked : ''}`}>
                  <span className={styles.clueIndex}>{String(index + 1).padStart(2, '0')}</span>
                  <span>{visible.has(index) ? clue : <button type="button" onClick={() => revealClue(index)}>Locked {round.clueCategories?.[index]?.toLowerCase() || 'clue'} · reveal for {config.revealCost} pts</button>}</span>
                </div>
              ))}
            </div>
          </div>
          {guesses.length ? <div className={styles.guessHistory} aria-label="Wrong guesses"><span>Wrong guesses</span>{guesses.map((item, index) => <b key={`${item.name}-${index}`}>{item.name}</b>)}</div> : null}
          <form className={styles.answerForm} onSubmit={submit}>
            <label htmlFor="flair-mystery-answer">Who is the mystery player?</label>
            <div><input id="flair-mystery-answer" value={guess} onChange={(event) => setGuess(event.target.value)} placeholder="Type a full name or unique surname" autoComplete="off" /><button type="submit">Guess</button></div>
            <small>Full name or a unique surname. Accents are optional. A shared surname costs no attempt.</small>
            {suggestions.length ? <div className={styles.suggestions}>{suggestions.map((item) => <button key={item.id} type="button" onClick={() => submit(null, item.name)}>{item.name}</button>)}</div> : null}
          </form>
          {feedback ? <div className={`${styles.feedback} ${feedback.correct ? styles.feedbackGood : ''}`} aria-live="polite">{feedback.correct ? <span className={styles.goalStamp} aria-hidden="true">GOAL</span> : null}<strong>{feedback.title}</strong><p>{feedback.body}</p></div> : null}
        </div>
        <aside className={styles.gameSide}>
          <div className={styles.scoreCard}>
            <span className={styles.kicker}>Potential score</span>
            <strong>{score}<small>/100</small></strong>
            <p>{revealed - config.initial > 0 ? `${revealed - config.initial} extra clue${revealed - config.initial === 1 ? '' : 's'}` : 'No extra clues yet'} · {wrong} wrong · {hintsUsed} hints</p>
          </div>
          <div className={styles.sideBlock}>
            <span className={styles.kicker}>Difficulty</span>
            <div className={styles.pillRow}>
              {Object.entries(DIFFICULTIES).map(([key, item]) => <button key={key} type="button" className={difficulty === key ? styles.pillActive : ''} aria-pressed={difficulty === key} onClick={() => reset(key)}>{item.label}</button>)}
            </div>
            <p>{config.initial} starting clues · {config.attempts} guesses · {config.hints} hint{config.hints === 1 ? '' : 's'}.</p>
          </div>
          <div className={styles.sideBlock}>
            <span className={styles.kicker}>Hints · {config.hints - hintsUsed} left</span>
            <div className={styles.hintRow}>
              <button type="button" disabled={hintsUsed >= config.hints || hintText.includes('initial')} onClick={() => revealHint('initial')}>{hintText.includes('initial') ? `Starts with ${surname?.[0] || '?'}` : 'Surname initial'}</button>
              <button type="button" disabled={hintsUsed >= config.hints || hintText.includes('clubs')} onClick={() => revealHint('clubs')}>{hintText.includes('clubs') ? `${player.spells.length} clubs` : 'Club count'}</button>
              <button type="button" disabled={hintsUsed >= config.hints || hintText.includes('shape')} onClick={() => revealHint('shape')}>{hintText.includes('shape') ? round.hints.careerShape : 'Career shape'}</button>
            </div>
          </div>
          <div className={styles.sideBlock}>
            <span className={styles.kicker}>Your run</span>
            <div className={styles.statLines}>
              <div><span>Current streak</span><strong>{streak.current || 0}</strong></div>
              <div><span>Best streak</span><strong>{streak.best || 0}</strong></div>
              <div><span>Best score</span><strong>{streak.bestScore || 0}/100</strong></div>
              <div><span>Session</span><strong>{session.rounds} rounds</strong></div>
            </div>
          </div>
          <div className={styles.sideBlock}><button type="button" className={styles.skipButton} onClick={() => reset()}>Skip this player →</button></div>
        </aside>
      </div>
    </section>
  );
}
