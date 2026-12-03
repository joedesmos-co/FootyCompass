import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import GameShell, { SideCard, GameProgress, GameFeedback, GameResult, GameLinks } from '../components/games/GameShell.jsx';
import ShareResult from '../components/games/ShareResult.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import { Button } from '../components/ui/Button.jsx';
import { createClubMasteryRound, getClubMasteryClubs } from '../lib/games.js';
import { getClub } from '../lib/football.js';
import styles from '../styles/games.module.css';

const TYPE_LABEL = {
  'club-player': 'Club identity',
  'club-year': 'Career path',
  'club-honour': 'Honours',
  'club-rival': 'Rivalry',
  'club-title': 'Title season',
  'club-stadium': 'Home ground',
  'club-founded': 'Club history',
  position: 'Position',
  country: 'Nationality',
  birth: 'Birth year',
};

export default function ClubMasteryPage() {
  const [params, setParams] = useSearchParams();
  const clubs = getClubMasteryClubs();
  const initial = clubs.find((club) => club.id === params.get('club'))?.id || null;
  const [clubId, setClubId] = useState(initial);
  const [started, setStarted] = useState(Boolean(initial));
  const [length, setLength] = useState(10);
  const [seed, setSeed] = useState(() => Date.now());
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const club = getClub(clubId);
  const round = useMemo(() => (clubId ? createClubMasteryRound(clubId, seed) : null), [clubId, seed]);
  const questions = round ? round.questions.slice(0, length) : [];
  const question = questions[current] || null;
  const answer = answers[current] || null;
  const score = answers.filter((item) => item?.correct).length;

  function startClub(id) {
    setClubId(id);
    setStarted(true);
    setCurrent(0);
    setAnswers([]);
    setFinished(false);
    setSeed(Date.now());
    const next = new URLSearchParams(params);
    next.set('club', id);
    setParams(next, { replace: true });
  }

  function choose(index) {
    if (!question || answer) return;
    const next = [...answers];
    next[current] = { chosen: index, correct: index === question.correctIndex };
    setAnswers(next);
  }

  function advance() {
    if (current + 1 >= questions.length) {
      setFinished(true);
      return;
    }
    setCurrent((n) => n + 1);
  }

  function replay() {
    setSeed(Date.now());
    setCurrent(0);
    setAnswers([]);
    setFinished(false);
    setStarted(true);
  }

  function changeClub() {
    setStarted(false);
    setClubId(null);
    setCurrent(0);
    setAnswers([]);
    setFinished(false);
    setParams(new URLSearchParams(), { replace: true });
  }

  const shareText = `FootyCompass · Club Mastery\n${club?.name || 'Club'} · ${score}/${questions.length}`;

  return (
    <>
      <Seo
        title="Club Mastery — test your knowledge of a club"
        description="Choose a supported club and answer sourced questions about its players, positions, nationality, birth years and league. Immediate feedback and a shareable result."
        path="/play/club-mastery"
      />
      <GameShell
        eyebrow="Play / club mastery"
        title="How well do you know this club?"
        intro="Choose a club, then answer questions generated from the players and history in the dataset. Every option is checked against the same source; every answer gets an explanation."
        crumbs={[{ label: 'Play', href: '/play' }, { label: 'Club Mastery' }]}
        meta={club ? [club.name, `${questions.length} questions`, `${clubs.length}-club pool`] : [`${clubs.length} supported clubs`, '5 or 10 questions', 'sourced options']}
        side={(
          <>
            <SideCard eyebrow="How it works" title="A club-specific quiz.">
              <p>Questions are generated from the players linked to the club, their documented spells, positions, nationalities and birth years, plus the club’s recorded honours, rivalries, home ground and founding year.</p>
              <ul>
                <li>Choose a club to start.</li>
                <li>Pick 5 or 10 questions.</li>
                <li>Every answer is graded immediately.</li>
                <li>Replay with a new question order.</li>
              </ul>
            </SideCard>
            <SideCard eyebrow="Supported clubs" title="Deep enough to be fair.">
              <p>Club Mastery offers clubs with a deep player pool or a supported fan guide. The guide clubs bring honours, rivalries and club-history questions, so the quiz stays specific rather than padded.</p>
              <div className={styles.gameLinks} style={{ marginTop: '0.7rem' }}>
                <Link to="/explore/clubs">Browse all club profiles →</Link>
              </div>
            </SideCard>
            <SideCard eyebrow="Data note" title="Options are not random filler.">
              <p>Distractors are other real players, clubs, competitions and seasons from the dataset. If a fact is missing in the source, that question type is not used. <Link to="/sources">Data policy →</Link></p>
            </SideCard>
          </>
        )}
      >
        {!started || !club ? (
          <div>
            <div className={styles.questionMeta}>
              <span>Choose a club</span>
              <span>Question set</span>
            </div>
            <div className={styles.dailyHead} style={{ marginTop: '0.8rem' }}>
              <div className="pillRow">
                <button type="button" className={`${styles.hintButton} ${length === 5 ? styles.optionCorrect : ''}`} onClick={() => setLength(5)} aria-pressed={length === 5}>Short · 5 questions</button>
                <button type="button" className={`${styles.hintButton} ${length === 10 ? styles.optionCorrect : ''}`} onClick={() => setLength(10)} aria-pressed={length === 10}>Full · 10 questions</button>
              </div>
              <span className={styles.dailyCountdown}>{clubs.length} clubs available</span>
            </div>
            <div className={styles.setupGrid} style={{ marginTop: '1rem' }}>
              {clubs.map((item) => (
                <button key={item.id} type="button" className={styles.setupCard} onClick={() => startClub(item.id)}>
                  <ClubMark club={item} size={44} />
                  <h3>{item.name}</h3>
                  <p>{item.leagueName || 'League not recorded'} · {item.playerCount} players</p>
                  <span>Start →</span>
                </button>
              ))}
            </div>
          </div>
        ) : finished ? (
          <GameResult
            title={score === questions.length ? 'Full marks. The club is yours.' : 'Club mastery result'}
            score={score}
            total={questions.length}
            message={score === questions.length ? `Perfect score on ${club.name}. Try another club or a shorter set.` : `You scored ${score} of ${questions.length} on ${club.name}. The explanations below are the useful part.`}
            actions={<>
              <Button variant="primary" onClick={replay}>Replay {club.name}</Button>
              <ShareResult text={shareText} />
              <Button variant="ghost" onClick={changeClub}>Choose another club</Button>
            </>}
            footer={<GameLinks links={[{ label: 'Club profile', to: `/clubs/${club.id}` }, { label: 'Daily Challenge', to: '/play/daily' }, { label: 'All games', to: '/play' }]} />}
          >
            <div className={styles.dailySummary}>
              {questions.map((item, index) => (
                <div key={item.id} className={styles.dailySummaryItem}>
                  <div className={styles.dailySummaryRow}>
                    <span>{index + 1}. {item.prompt}</span>
                    <span>{answers[index]?.correct ? 'Correct' : 'Incorrect'}</span>
                  </div>
                  <p className={styles.dailyExplanation}>{item.explanation}</p>
                </div>
              ))}
            </div>
          </GameResult>
        ) : (
          <>
            <GameProgress current={current} total={questions.length} score={score} />
            <div className={styles.questionCard}>
              <div className={styles.questionMeta}>
                <span>{TYPE_LABEL[question.type] || 'Question'}</span>
                <span>{club.name}</span>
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
              {answer ? (
                <GameFeedback correct={answer.correct} title={answer.correct ? 'Correct' : 'Not quite'}>
                  <p>{question.explanation}</p>
                </GameFeedback>
              ) : null}
              <div className={styles.questionActions}>
                <button type="button" className={styles.hintButton} onClick={changeClub}>Change club</button>
                {answer ? (
                  <Button variant="primary" onClick={advance}>
                    {current + 1 >= questions.length ? 'See result' : 'Next question'}
                  </Button>
                ) : (
                  <span className={styles.dailyCountdown}>Select an option to continue</span>
                )}
              </div>
            </div>
          </>
        )}
      </GameShell>
    </>
  );
}
