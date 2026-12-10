import { useEffect, useMemo, useState } from 'react';
import Seo from '../components/layout/Seo.jsx';
import GameShell, { SideCard, GameProgress, GameFeedback, GameResult, GameLinks, GameEntityLink } from '../components/games/GameShell.jsx';
import ShareResult from '../components/games/ShareResult.jsx';
import Badge from '../components/ui/Badge.jsx';
import { Button, ButtonLink } from '../components/ui/Button.jsx';
import { createDailyChallenge, getShareGrid, getUtcDateKey } from '../lib/games.js';
import { readJson, writeJson, STORAGE_KEYS } from '../lib/storage.js';
import { useGameAudio } from '../lib/useGameAudio.js';
import styles from '../styles/games.module.css';

const TYPE_LABEL = {
  career: 'Career path',
  'club-year': 'Club history',
  country: 'Nationality',
  league: 'League knowledge',
  birth: 'Birth year',
  'club-player': 'Club identity',
  'club-honour': 'Honours',
  'club-stadium': 'Home ground',
};

function formatUtcDate(dateKey) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${dateKey}T12:00:00Z`));
}

function yesterdayKey(dateKey) {
  const d = new Date(`${dateKey}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

function countdownLabel(now) {
  const d = new Date(now);
  const next = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1);
  const diff = Math.max(0, next - now);
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export default function DailyChallengePage() {
  const audio = useGameAudio();
  const today = getUtcDateKey();
  const puzzle = useMemo(() => createDailyChallenge(today), [today]);
  const total = puzzle.questions.length;
  const [saved] = useState(() => readJson(STORAGE_KEYS.daily, null));
  const hasSavedToday = saved?.dateKey === today && Array.isArray(saved.answers) && saved.answers.length === total;
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(() => (hasSavedToday ? saved.answers : []));
  const [finished, setFinished] = useState(() => hasSavedToday);
  const [streak, setStreak] = useState(() => readJson(STORAGE_KEYS.dailyStreak, { current: 0, best: 0, bestScore: 0, lastDate: null }));
  const [now, setNow] = useState(() => Date.now());
  const [feedback, setFeedback] = useState(null);
  const completedToday = finished || hasSavedToday;

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const question = puzzle.questions[current] || null;
  const answer = answers[current] || null;
  const score = answers.filter((item) => item?.correct).length;

  function choose(index) {
    if (!question || answer) return;
    const next = [...answers];
    next[current] = { chosen: index, correct: index === question.correctIndex };
    setAnswers(next);
    setFeedback({ correct: index === question.correctIndex });
    audio.play(index === question.correctIndex ? 'correct' : 'wrong');
  }

  function finishGame(nextAnswers) {
    const finalScore = nextAnswers.filter((item) => item?.correct).length;
    setAnswers(nextAnswers);
    setFinished(true);
    writeJson(STORAGE_KEYS.daily, {
      dateKey: today,
      answers: nextAnswers,
      score: finalScore,
      total,
      completedAt: new Date().toISOString(),
    });
    const previous = readJson(STORAGE_KEYS.dailyStreak, { current: 0, best: 0, bestScore: 0, lastDate: null });
    let nextCurrent = 0;
    if (finalScore >= 3) {
      if (previous.lastDate === today) nextCurrent = previous.current || 1;
      else if (previous.lastDate === yesterdayKey(today)) nextCurrent = (previous.current || 0) + 1;
      else nextCurrent = 1;
    }
    const nextStreak = {
      current: nextCurrent,
      best: Math.max(previous.best || 0, nextCurrent),
      bestScore: Math.max(previous.bestScore || 0, finalScore),
      lastDate: today,
    };
    setStreak(nextStreak);
    writeJson(STORAGE_KEYS.dailyStreak, nextStreak);
    audio.play('result');
  }

  function advance() {
    if (!answer) return;
    if (current + 1 >= total) {
      finishGame(answers);
      return;
    }
    setCurrent((n) => n + 1);
    setFeedback(null);
  }

  const shareText = `FootyCompass Daily · ${formatUtcDate(today)}\n${getShareGrid(answers.map((item) => Boolean(item?.correct)))} ${score}/${total}\nStreak ${streak.current || 0} · footycompass.com/play/daily`;

  return (
    <>
      <Seo
        title="Daily Challenge — one shared football puzzle"
        description="Five sourced football questions, one shared puzzle per UTC day. Play, see explanations, keep a local streak and share a spoiler-free result."
        path="/play/daily"
      />
      <GameShell
        eyebrow="Play / daily challenge"
        title="Five questions. One shared date."
        intro="A deterministic football challenge built from the same sourced pool as the rest of FootyCompass. Everyone gets the same puzzle for the UTC day; your answers, score and streak stay in your browser."
        crumbs={[{ label: 'Play', href: '/play' }, { label: 'Daily Challenge' }]}
        meta={[formatUtcDate(today), `${total} questions`, 'UTC daily']}
        audio={audio}
        side={(
          <>
            <SideCard eyebrow="Daily rhythm" title="One shared puzzle.">
              <p>The daily challenge uses one difficulty so results are comparable. It resets at 00:00 UTC and is generated from the calendar date, not from a random draw each time you reload.</p>
              <ul>
                <li>{total} questions, mixed formats.</li>
                <li>Immediate feedback and explanations.</li>
                <li>A score of 3/5 or better extends the streak.</li>
                <li>Streak, best score and completion stay in this browser.</li>
                <li>Share a spoiler-free grid.</li>
              </ul>
            </SideCard>
            <SideCard eyebrow="Your record" title="Local, not a profile.">
              <div className={styles.dailySummary}>
                <div className={styles.dailySummaryRow}><span>Current streak</span><span>{streak.current || 0} days</span></div>
                <div className={styles.dailySummaryRow}><span>Best streak</span><span>{streak.best || 0} days</span></div>
                <div className={styles.dailySummaryRow}><span>Best score</span><span>{streak.bestScore || 0}/{total}</span></div>
                <div className={styles.dailySummaryRow}><span>Today</span><span>{completedToday ? 'Completed' : 'Available'}</span></div>
              </div>
              <p className={styles.dailyResultNote}>No account. No server-side score. Clearing site data resets the streak.</p>
            </SideCard>
            <SideCard eyebrow="Data note" title="Every answer is sourced.">
              <p>Questions are generated from identity records, dated spells, club records and league membership. We do not use live match data or invented trivia. <a href="/sources">Data policy →</a></p>
            </SideCard>
          </>
        )}
      >
        <div className={styles.dailyHead}>
          <div>
            <span className={styles.dailyDate}>{formatUtcDate(today)}</span>
            <span className={styles.dailyCountdown}> · shared challenge</span>
          </div>
          <div className={styles.dailyCountdown}>Next challenge in {countdownLabel(now)} UTC</div>
        </div>

        {finished ? (
          <div style={{ marginTop: '1.2rem' }}>
            <GameResult
              title={score === total ? 'Perfect daily. No notes.' : 'Daily complete.'}
              score={score}
              total={total}
              message={score === total ? 'Five from five. The explanations are still worth reading.' : 'The explanations are the useful part. Come back tomorrow for a new shared puzzle.'}
              actions={<>
                <ShareResult text={shareText} label="Share spoiler-free result" />
                <ButtonLink to="/play/career-guess" variant="ghost">Play Career Guess</ButtonLink>
                <ButtonLink to="/play/mystery-player" variant="ghost">Play Mystery Player</ButtonLink>
              </>}
              footer={<GameLinks links={[{ label: 'All games', to: '/play' }, { label: 'Player directory', to: '/explore/players' }]} />}
            >
              <div className={styles.resultGrid} aria-label="Daily result grid">
                {answers.map((item, index) => (
                  <span key={index} className={item?.correct ? styles.filled : ''}>{item?.correct ? '■' : '□'}</span>
                ))}
              </div>
              <div className={styles.dailyTypeGrid}>
                {Object.entries(puzzle.questions.reduce((counts, item, index) => { const key = TYPE_LABEL[item.type] || 'Question'; counts[key] = counts[key] || { correct: 0, total: 0 }; counts[key].total += 1; counts[key].correct += answers[index]?.correct ? 1 : 0; return counts; }, {})).map(([label, record]) => <div key={label}><span>{label}</span><strong>{record.correct}/{record.total}</strong></div>)}
              </div>
              <div className={styles.dailySummary}>
                {puzzle.questions.map((item, index) => (
                  <div key={item.id} className={styles.dailySummaryItem}>
                    <div className={styles.dailySummaryRow}>
                      <span>{index + 1}. {item.prompt}</span>
                      <span>{answers[index]?.correct ? 'Correct' : 'Incorrect'} · {TYPE_LABEL[item.type] || 'Question'}</span>
                    </div>
                    <p className={styles.dailyExplanation}>{item.explanation}</p>
                    <GameEntityLink entity={item.entity} />
                  </div>
                ))}
              </div>
              <p className={styles.dailyResultNote}>Streak: {streak.current || 0} day{streak.current === 1 ? '' : 's'} · Best: {streak.best || 0} · Best score: {streak.bestScore || score}/{total}. A 3/5 or better keeps the streak alive. The grid is spoiler-free; the explanations stay on this page.</p>
            </GameResult>
          </div>
        ) : question ? (
          <>
            <GameProgress current={current} total={total} score={score} />
            <div className={styles.questionCard}>
              <div className={styles.questionMeta}>
                <span>{TYPE_LABEL[question.type] || 'Daily question'}</span>
                <Badge tone="outline">UTC daily</Badge>
              </div>
              <h2 className={styles.questionPrompt}>{question.prompt}</h2>
              <p className={styles.questionDetail}>{question.detail}</p>
              <div className={styles.optionGrid}>
                {question.options.map((option, index) => {
                  const selected = answer?.chosen === index;
                  const correct = answer && index === question.correctIndex;
                  const wrong = answer && selected && !correct;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      className={`${styles.option} ${correct ? styles.optionCorrect : ''} ${wrong ? styles.optionWrong : ''} ${answer && !selected && !correct ? styles.optionDim : ''}`}
                      onClick={() => choose(index)}
                      disabled={Boolean(answer)}
                    >
                      <span aria-hidden="true" style={{ color: correct ? 'var(--ink)' : 'var(--slate)', marginRight: '0.5rem', fontSize: '0.62rem', letterSpacing: '0.08em' }}>{String.fromCharCode(65 + index)}</span>
                      {option.label}
                    </button>
                  );
                })}
              </div>
              {feedback ? (
                <GameFeedback correct={feedback.correct} title={feedback.correct ? 'Correct' : 'Not quite'}>
                  <p>{question.explanation}</p>
                  <GameEntityLink entity={question.entity} />
                </GameFeedback>
              ) : null}
              <div className={styles.questionActions}>
                <span className={styles.dailyCountdown}>{answer ? (score + (total - current - 1) < 3 ? 'Streak needs a strong finish.' : 'Answer locked') : `Select an option · ${Math.max(0, 3 - score)} more correct keeps the streak alive`}</span>
                {answer ? <Button variant="primary" onClick={advance}>{current + 1 >= total ? 'See result' : 'Next question'}</Button> : null}
              </div>
            </div>
          </>
        ) : (
          <p className={styles.dailyResultNote}>Today’s puzzle could not be generated from the current archive. The rest of the games are still available.</p>
        )}
      </GameShell>
    </>
  );
}
