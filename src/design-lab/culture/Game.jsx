import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import { createDailyChallenge, getShareGrid, getUtcDateKey } from '../../lib/games.js';
import { readJson, writeJson } from '../../lib/storage.js';
import Frame from './Frame.jsx';
import styles from './styles.module.css';

const TYPE_LABEL = {
  career: 'Career path',
  'club-year': 'Club history',
  country: 'Nationality',
  league: 'League knowledge',
  birth: 'Birth year',
  'club-player': 'Club identity',
};

const SAVED_KEY = 'design-lab.culture.daily.v1';
const BEST_KEY = 'design-lab.culture.daily.best.v1';

function dateLabel(dateKey) {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${dateKey}T12:00:00Z`));
}

function ScoreLamps({ answers, current, total }) {
  return (
    <div className={styles.gameLamps} aria-hidden="true">
      {Array.from({ length: total }, (_, index) => {
        const answered = answers[index];
        return (
          <span
            key={index}
            className={`${answered?.correct ? styles.lampGoal : answered ? styles.lampMiss : ''} ${index === current ? styles.lampCurrent : ''}`}
          />
        );
      })}
    </div>
  );
}

export default function CultureGame() {
  const today = useMemo(() => getUtcDateKey(), []);
  const puzzle = useMemo(() => createDailyChallenge(today), [today]);
  const total = puzzle.questions.length;
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [best, setBest] = useState(null);
  const [copied, setCopied] = useState('idle');

  useEffect(() => {
    setBest(readJson(BEST_KEY, 0));
    const saved = readJson(SAVED_KEY, null);
    if (saved?.dateKey === today && Array.isArray(saved.answers) && saved.answers.length === total) {
      setAnswers(saved.answers);
      setFinished(true);
    }
  }, [today, total]);

  const question = puzzle.questions[current] || null;
  const answer = answers[current] || null;
  const score = answers.filter((item) => item?.correct).length;

  function choose(index) {
    if (!question || answer || finished) return;
    const next = [...answers];
    next[current] = { chosen: index, correct: index === question.correctIndex };
    setAnswers(next);
    setFeedback({ correct: index === question.correctIndex });
  }

  function finish(nextAnswers) {
    const finalScore = nextAnswers.filter((item) => item?.correct).length;
    const nextBest = Math.max(best || 0, finalScore);
    setAnswers(nextAnswers);
    setFinished(true);
    setBest(nextBest);
    writeJson(SAVED_KEY, {
      dateKey: today,
      answers: nextAnswers,
      score: finalScore,
      total,
      completedAt: new Date().toISOString(),
    });
    writeJson(BEST_KEY, nextBest);
  }

  function advance() {
    if (!answer) return;
    if (current + 1 >= total) {
      finish(answers);
      return;
    }
    setCurrent((value) => value + 1);
    setFeedback(null);
  }

  function replay() {
    setCurrent(0);
    setAnswers([]);
    setFinished(false);
    setFeedback(null);
    setCopied('idle');
  }

  async function share() {
    const text = `FootyCompass Daily · ${dateLabel(today)}\n${getShareGrid(answers.map((item) => Boolean(item?.correct)))} ${score}/${total}\nA shared football challenge · footycompass.com/play/daily`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied('ok');
    } catch {
      setCopied('fail');
    }
  }

  return (
    <Frame active="game">
      <Seo
        title="Daily Challenge — Football Culture game reference"
        description="A scoreboard-inspired daily football game built from the same sourced identity and career records as FootyCompass. Five questions, immediate feedback and a local result card."
        noindex
      />

      <section className={styles.gameHero}>
        <div className={styles.gameHeroImage} aria-hidden="true" />
        <div className={`${styles.container} ${styles.gameHeroInner}`}>
          <div className={styles.breadcrumbRow}>
            <span><Link to="/design-lab/culture">Front page</Link> / Games / Daily Challenge</span>
            <span className={styles.fileNumber}>Daily No. 001</span>
          </div>
          <div className={styles.gameHeroGrid}>
            <div className={styles.gameHeroCopy}>
              <span className={styles.kickerLight}>Play / daily challenge</span>
              <h1>Five questions.<br /><em>One shared game.</em></h1>
              <p>A deterministic football challenge built from the same sourced records as the archive. Everyone gets the same puzzle for the UTC day. Your score stays in this browser.</p>
              <div className={styles.gameMeta}>
                <span>{dateLabel(today)}</span>
                <span>5 questions</span>
                <span>Resets 00:00 UTC</span>
              </div>
            </div>
            <div className={styles.gameScoreboard}>
              <div className={styles.gameScoreTop}>
                <span>Matchday scoreboard</span>
                <span>{finished ? 'Full time' : `Question ${String(current + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`}</span>
              </div>
              <div className={styles.gameScoreMain}>
                <div><strong>{String(score).padStart(2, '0')}</strong><span>score</span></div>
                <div className={styles.gameScoreDash}>/</div>
                <div><strong>{String(total).padStart(2, '0')}</strong><span>questions</span></div>
              </div>
              <ScoreLamps answers={answers} current={current} total={total} />
              <div className={styles.gameBest}>
                <span>Your best</span>
                <strong>{best === null ? '—' : `${best}/${total}`}</strong>
              </div>
              <p>No account. No server-side score. Clearing site data resets the record.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.gameBody}>
        <div className={`${styles.container} ${styles.gameBodyGrid}`}>
          <div>
            {!puzzle.questions.length ? (
              <div className={styles.gameMissing}>
                <span className={styles.eyebrow}>Data gap</span>
                <h2>Today’s puzzle could not be generated.</h2>
                <p>The current dataset did not produce a complete five-question set. Nothing has been invented to fill it.</p>
                <Link to="/play" className={styles.button}>See all games</Link>
              </div>
            ) : finished ? (
              <div className={styles.resultCard} aria-live="polite">
                <div className={styles.resultTop}>
                  <span className={styles.eyebrow}>Daily result</span>
                  <span>{dateLabel(today)}</span>
                </div>
                <div className={styles.fullTime}>
                  <span>Full time</span>
                  <div><strong>{score}</strong><em>/</em><strong>{total}</strong></div>
                  <p>{score === total ? 'Five from five. The record is yours.' : score >= 3 ? 'A serious score. Read the notes back.' : 'The explanations are the useful part.'}</p>
                </div>
                <div className={styles.resultGrid} aria-label="Spoiler-free result grid">
                  {answers.map((item, index) => (
                    <span key={index} className={item?.correct ? styles.resultGoal : styles.resultMiss}>{item?.correct ? '■' : '□'}</span>
                  ))}
                </div>
                <div className={styles.resultBest}>
                  <span>Personal best</span>
                  <strong>{Math.max(best || 0, score)}/{total}</strong>
                  <span>Stored locally on this device</span>
                </div>
                <div className={styles.resultActions}>
                  <button type="button" className={styles.button} onClick={share}>{copied === 'ok' ? 'Copied' : copied === 'fail' ? 'Copy unavailable' : 'Share result'}</button>
                  <button type="button" className={styles.buttonGhost} onClick={replay}>Play the demo again</button>
                  <Link to="/design-lab/culture/xi" className={styles.textLink}>Build an XI <span aria-hidden="true">→</span></Link>
                </div>
                <div className={styles.resultReview}>
                  <div className={styles.panelHead}>
                    <div><span className={styles.eyebrow}>Match notes</span><h2>Every answer, sourced.</h2></div>
                    <span>Explanations stay here</span>
                  </div>
                  {puzzle.questions.map((item, index) => (
                    <div key={item.id} className={styles.resultReviewRow}>
                      <span className={styles.resultReviewIndex}>{String(index + 1).padStart(2, '0')}</span>
                      <div>
                        <strong>{item.prompt}</strong>
                        <p>{item.explanation}</p>
                      </div>
                      <span className={answers[index]?.correct ? styles.reviewGoal : styles.reviewMiss}>{answers[index]?.correct ? 'Goal' : 'Miss'}</span>
                    </div>
                  ))}
                </div>
                <p className={styles.sourceNote}>Scores and completion are stored in this browser only. The production game remains the source of truth for the shared daily challenge.</p>
              </div>
            ) : question ? (
              <div className={styles.questionCard}>
                <div className={styles.questionTop}>
                  <span className={styles.questionNumber}>{String(current + 1).padStart(2, '0')}</span>
                  <div>
                    <span className={styles.eyebrow}>{TYPE_LABEL[question.type] || 'Daily question'}</span>
                    <span className={styles.questionMeta}>Question {current + 1} of {total} · {dateLabel(today)}</span>
                  </div>
                </div>
                <h2>{question.prompt}</h2>
                <p className={styles.questionDetail}>{question.detail}</p>
                <div className={styles.optionGrid}>
                  {question.options.map((option, index) => {
                    const selected = answer?.chosen === index;
                    const correct = Boolean(answer) && index === question.correctIndex;
                    const wrong = Boolean(answer) && selected && !correct;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        className={`${styles.option} ${correct ? styles.optionCorrect : ''} ${wrong ? styles.optionWrong : ''} ${answer && !selected && !correct ? styles.optionDim : ''}`}
                        onClick={() => choose(index)}
                        disabled={Boolean(answer)}
                      >
                        <span>{String.fromCharCode(65 + index)}</span>
                        {option.label}
                      </button>
                    );
                  })}
                </div>
                {feedback ? (
                  <div className={`${styles.feedback} ${feedback.correct ? styles.feedbackGoal : styles.feedbackMiss}`} role="status">
                    <div className={styles.feedbackStamp}>{feedback.correct ? 'Goal' : 'Off target'}</div>
                    <div>
                      <strong>{feedback.correct ? 'Correct.' : 'Not quite.'}</strong>
                      <p>{question.explanation}</p>
                    </div>
                  </div>
                ) : null}
                <div className={styles.questionActions}>
                  <span>{answer ? 'Answer locked' : 'Select an option to continue'}</span>
                  {answer ? <button type="button" className={styles.button} onClick={advance}>{current + 1 >= total ? 'See full time' : 'Next question'}</button> : null}
                </div>
              </div>
            ) : null}
          </div>

          <aside className={styles.gameSide}>
            <div className={styles.gameProgressCard}>
              <span className={styles.eyebrow}>Match progress</span>
              <div className={styles.progressList}>
                {puzzle.questions.map((item, index) => (
                  <div key={item.id} className={`${styles.progressRow} ${index === current && !finished ? styles.progressCurrent : ''} ${answers[index] ? styles.progressAnswered : ''}`}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{TYPE_LABEL[item.type] || 'Question'}</strong>
                    <i aria-hidden="true">{answers[index]?.correct ? '■' : answers[index] ? '□' : '·'}</i>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.gameSideCard}>
              <span className={styles.eyebrow}>How it works</span>
              <p>Five sourced questions, one per category. Answers lock when selected. The result grid is spoiler-free; explanations stay on this page.</p>
              <div className={styles.gameRules}>
                <div><strong>01</strong><span>Read the record</span></div>
                <div><strong>02</strong><span>Make the call</span></div>
                <div><strong>03</strong><span>Check the explanation</span></div>
              </div>
            </div>

            <div className={styles.gameSideCard}>
              <span className={styles.eyebrow}>Data note</span>
              <p>Questions are generated from identity records, dated spells, club records and league membership. No live match data, fake scores or invented trivia.</p>
              <Link to="/sources" className={styles.sourceLink}>Read the data policy →</Link>
            </div>
          </aside>
        </div>
      </section>
    </Frame>
  );
}
