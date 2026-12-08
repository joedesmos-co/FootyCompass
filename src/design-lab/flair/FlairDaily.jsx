import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { createDailyChallenge, getShareGrid, getUtcDateKey } from '../../lib/games.js';
import { readJson, writeJson, STORAGE_KEYS } from '../../lib/storage.js';
import { useGameAudio } from '../../lib/useGameAudio.js';
import { copyOrShare, shareNote } from '../../lib/shareResults.js';
import ShareImageButton from './ShareImageButton.jsx';
import styles from './flair.module.css';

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

export default function FlairDaily() {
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
  const [shareStatus, setShareStatus] = useState('');
  const question = puzzle.questions[current] || null;
  const answer = answers[current] || null;
  const score = answers.filter((item) => item?.correct).length;
  const dayNumber = Math.floor(Date.parse(`${today}T00:00:00Z`) / 86400000) - 20000;

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  function choose(index) {
    if (!question || answer) return;
    const next = [...answers];
    next[current] = { chosen: index, correct: index === question.correctIndex };
    setAnswers(next);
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
    setCurrent((value) => value + 1);
  }

  async function share() {
    const text = `FootyCompass Flair Daily · ${formatUtcDate(today)}\n${getShareGrid(answers.map((item) => Boolean(item?.correct)))} ${score}/${total}\nStreak ${streak.current || 0} · footycompass.com/design-lab/flair/daily`;
    const result = await copyOrShare({ title: 'FootyCompass Flair — Daily Challenge', text, url: window.location.href });
    setShareStatus(shareNote(result));
  }

  if (finished) {
    const perfect = score === total;
    return (
      <section className={styles.pageSection}>
        <div className={styles.gameTop}>
          <div><span className={styles.kicker}>Flair Arcade · Daily no. {dayNumber}</span><h1>{perfect ? 'Perfect daily.' : 'Full time, daily.'}</h1></div>
          <div className={styles.gameMeta}><span>{formatUtcDate(today)}</span><span>{score}/{total}</span></div>
        </div>
        <div className={styles.dailyResultLayout}>
          <div className={styles.dailyResultCopy}>
            <span className={styles.kicker}>Your score</span>
            <div className={styles.bigScore}>{score}<span>/{total}</span></div>
            <p className={styles.copy}>{perfect ? 'Five from five. The explanations are still worth reading.' : score >= 3 ? 'The streak survives. Read the explanations while they are here.' : 'A hard day. The explanations are the useful part; tomorrow resets the board.'}</p>
            <div className={styles.resultActions}>
              <button type="button" onClick={share}>Share spoiler-free result</button>
              <ShareImageButton card={{ eyebrow: `Daily no. ${dayNumber}`, title: formatUtcDate(today), subtitle: 'Five sourced questions · one UTC date', big: `${score}/${total}`, marks: getShareGrid(answers.map((item) => Boolean(item?.correct))), lines: [`${streak.current || 0} day streak · best ${streak.best || 0}`, `${total - score} to review`, 'footycompass.com/design-lab/flair/daily'], filename: `footycompass-daily-${today}.png` }} />
              <Link to="/design-lab/flair/mystery">Play Mystery Player</Link>
              <Link to="/design-lab/flair/arcade">Back to arcade</Link>
            </div>
            {shareStatus ? <p className={styles.copy} aria-live="polite">{shareStatus}</p> : null}
            <p className={styles.copy}>Next challenge in {countdownLabel(now)} UTC · streak {streak.current || 0} · best {streak.best || 0}.</p>
          </div>
          <div className={styles.shareCard}>
            <span>FootyCompass Flair · Daily {dayNumber}</span>
            <strong>{getShareGrid(answers.map((item) => Boolean(item?.correct)))} {score}/{total}</strong>
            <p>{formatUtcDate(today)} · {streak.current || 0} day streak</p>
            <div className={styles.dailyTypeChips}>
              {puzzle.questions.map((item, index) => <i key={item.id} className={answers[index]?.correct ? styles.shareMarkOn : ''} title={TYPE_LABEL[item.type] || 'Question'} />)}
            </div>
            <small>footycompass.com/design-lab/flair/daily</small>
          </div>
        </div>
        <div className={styles.dailyReview}>
          <span className={styles.kicker}>The answers, with context</span>
          {puzzle.questions.map((item, index) => (
            <div key={item.id} className={styles.dailyReviewRow}>
              <span className={answers[index]?.correct ? styles.reviewGood : styles.reviewBad}>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{item.prompt}</strong>
                <p>{item.explanation}</p>
                {item.entity?.type === 'player' ? <Link to={`/design-lab/flair/player?id=${item.entity.id}`}>Open the player file →</Link> : null}
                {item.entity?.type === 'club' ? <Link to={`/design-lab/flair/clubs?id=${item.entity.id}`}>Open the club file →</Link> : null}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!question) {
    return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Flair Arcade · Daily Challenge</span><h1>No puzzle today.</h1></div><p>The current dataset could not generate the daily. The rest of the arcade is still open.</p></div><Link to="/design-lab/flair/arcade">Back to the arcade →</Link></section>;
  }

  return (
    <section className={styles.pageSection}>
      <div className={styles.gameTop}>
        <div><span className={styles.kicker}>Flair Arcade · Daily no. {dayNumber}</span><h1>Five. One date.</h1></div>
        <div className={styles.gameMeta}>
          <button type="button" onClick={audio.toggle}>{audio.enabled ? 'Sound on' : 'Sound off'}</button>
          <span>{formatUtcDate(today)}</span>
          <span>Next in {countdownLabel(now)}</span>
        </div>
      </div>
      <div className={styles.dailyRunStrip} aria-label={`Question ${current + 1} of ${total}`}>
        {puzzle.questions.map((item, index) => <span key={item.id} className={`${answers[index]?.correct ? styles.runWon : answers[index] ? styles.runLost : ''} ${index === current ? styles.runLive : ''}`}>{answers[index] ? (answers[index].correct ? '■' : '□') : String(index + 1).padStart(2, '0')}</span>)}
      </div>
      <div className={styles.dailyBoard}>
        <div className={styles.questionCardFlair}>
          <div className={styles.panelHead}><span className={styles.kicker}>{TYPE_LABEL[question.type] || 'Daily question'} · {current + 1}/{total}</span><span>{score} correct</span></div>
          <h2>{question.prompt}</h2>
          <p className={styles.copy}>{question.detail}</p>
          <div className={styles.optionGridFlair}>
            {question.options.map((option, index) => {
              const selected = answer?.chosen === index;
              const correct = answer && index === question.correctIndex;
              const wrong = answer && selected && !correct;
              return <button key={option.id} type="button" className={`${styles.optionFlair} ${correct ? styles.connectionCorrect : ''} ${wrong ? styles.connectionWrong : ''}`} onClick={() => choose(index)} disabled={Boolean(answer)}><span>{String.fromCharCode(65 + index)}</span>{option.label}<b>{correct ? '✓' : wrong ? '×' : ''}</b></button>;
            })}
          </div>
          {answer ? <div className={`${styles.feedback} ${answer.correct ? styles.feedbackGood : ''}`} aria-live="polite">{answer.correct ? <span className={styles.goalStamp} aria-hidden="true">GOAL</span> : null}<strong>{answer.correct ? 'Correct.' : 'Not quite.'}</strong><p>{question.explanation}</p><div className={styles.resultActions}><button type="button" onClick={advance}>{current + 1 >= total ? 'See the result →' : 'Next question →'}</button>{question.entity?.type === 'player' ? <Link to={`/design-lab/flair/player?id=${question.entity.id}`}>Open the player file</Link> : null}</div></div> : <p className={styles.copy}>Pick one. The explanation appears immediately and the answer locks.</p>}
        </div>
        <aside className={styles.gameSide}>
          <div className={styles.scoreCard}><span className={styles.kicker}>Today</span><strong>{score}<small>/{total}</small></strong><p>{getShareGrid(puzzle.questions.map((item, index) => Boolean(answers[index]?.correct)))}</p></div>
          <div className={styles.sideBlock}><span className={styles.kicker}>The rule</span><p>Three correct keeps the daily streak alive. Every puzzle is generated from the UTC date, so the board is the same for everyone.</p></div>
          <div className={styles.sideBlock}><span className={styles.kicker}>Local record</span><div className={styles.statLines}><div><span>Streak</span><strong>{streak.current || 0} days</strong></div><div><span>Best</span><strong>{streak.best || 0} days</strong></div><div><span>Best score</span><strong>{streak.bestScore || 0}/{total}</strong></div></div></div>
          <div className={styles.sideBlock}><Link className={styles.skipButton} to="/design-lab/flair/arcade">Back to the arcade →</Link></div>
        </aside>
      </div>
    </section>
  );
}
