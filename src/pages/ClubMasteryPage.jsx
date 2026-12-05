import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import GameShell, { SideCard, GameProgress, GameFeedback, GameResult, GameLinks, GameEntityLink } from '../components/games/GameShell.jsx';
import ShareResult from '../components/games/ShareResult.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import { Button } from '../components/ui/Button.jsx';
import { createClubMasteryRound, getClubMasteryClubs } from '../lib/games.js';
import { getClub } from '../lib/football.js';
import { getClubGuide } from '../content/articles.js';
import { readJson, writeJson } from '../lib/storage.js';
import { useGameAudio } from '../lib/useGameAudio.js';
import styles from '../styles/games.module.css';

const TYPE_LABEL = {
  'club-player': 'Club identity',
  'club-year': 'Career path',
  'club-honour': 'Honours',
  'club-rival': 'Rivalry',
  'club-title': 'Title season',
  'club-stadium': 'Home ground',
  'club-founded': 'Club history',
  'club-manager': 'Manager',
  'club-culture': 'Supporter culture',
  position: 'Position',
  country: 'Nationality',
  birth: 'Birth year',
};

const CATEGORY_BY_TYPE = {
  'club-player': 'Players',
  position: 'Players',
  country: 'Players',
  birth: 'Players',
  'club-year': 'History',
  'club-title': 'History',
  'club-founded': 'History',
  'club-honour': 'Trophies',
  'club-rival': 'Rivalries',
  'club-manager': 'Managers',
  'club-stadium': 'Stadiums',
  'club-culture': 'Supporter culture',
};
const CATEGORIES = ['Players', 'History', 'Trophies', 'Rivalries', 'Managers', 'Stadiums', 'Supporter culture'];
const CATEGORY_TAB = { Players: 'squad', History: 'history', Trophies: 'honours', Rivalries: 'fan-guide', Managers: 'history', Stadiums: 'overview', 'Supporter culture': 'fan-guide' };

function categoryFor(type) {
  return CATEGORY_BY_TYPE[type] || 'History';
}

function mergeCategories(previous = {}, questions = [], answers = []) {
  const next = { ...previous };
  questions.forEach((question, index) => {
    const category = categoryFor(question.type);
    const record = next[category] || { correct: 0, total: 0 };
    next[category] = {
      correct: (record.correct || 0) + (answers[index]?.correct ? 1 : 0),
      total: (record.total || 0) + 1,
    };
  });
  return next;
}

function percentage(record) {
  return record?.total ? Math.round((record.correct / record.total) * 100) : 0;
}

const LEVELS = [
  { id: 'beginner', label: 'Beginner', length: 5, copy: 'Players, positions, nationality, ground and founding year.' },
  { id: 'intermediate', label: 'Intermediate', length: 7, copy: 'Careers, title seasons, honours and the managers who built the club.' },
  { id: 'expert', label: 'Expert', length: 10, copy: 'Rivalries, culture, title seasons and the harder club-history calls.' },
];

const PROGRESS_KEY = 'club-mastery-progress.v1';

export default function ClubMasteryPage() {
  const audio = useGameAudio();
  const [params, setParams] = useSearchParams();
  const clubs = getClubMasteryClubs();
  const initial = clubs.find((club) => club.id === params.get('club'))?.id || null;
  const [clubId, setClubId] = useState(initial);
  const [started, setStarted] = useState(Boolean(initial));
  const [playing, setPlaying] = useState(false);
  const [level, setLevel] = useState('beginner');
  const [seed, setSeed] = useState(() => Date.now());
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [query, setQuery] = useState('');
  const [progress, setProgress] = useState(() => readJson(PROGRESS_KEY, {}));
  const club = getClub(clubId);
  const clubGuide = club ? getClubGuide(club.id) : null;
  const round = useMemo(() => (clubId ? createClubMasteryRound(clubId, seed, level) : null), [clubId, seed, level]);
  const questions = round ? round.questions : [];
  const question = questions[current] || null;
  const answer = answers[current] || null;
  const score = answers.filter((item) => item?.correct).length;

  const filteredClubs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? clubs.filter((item) => `${item.name} ${item.leagueName} ${item.country}`.toLowerCase().includes(q)) : clubs;
  }, [clubs, query]);

  function chooseClub(id) {
    setClubId(id);
    setStarted(true);
    setPlaying(false);
    setLevel('beginner');
    setCurrent(0);
    setAnswers([]);
    setFinished(false);
    const next = new URLSearchParams(params);
    next.set('club', id);
    setParams(next, { replace: true });
  }

  function startLevel(nextLevel = level) {
    setLevel(nextLevel);
    setSeed(Date.now());
    setPlaying(true);
    setCurrent(0);
    setAnswers([]);
    setFinished(false);
    audio.play('click');
  }

  function choose(index) {
    if (!question || answer) return;
    const next = [...answers];
    next[current] = { chosen: index, correct: index === question.correctIndex };
    setAnswers(next);
    audio.play(index === question.correctIndex ? 'correct' : 'wrong');
  }

  function advance() {
    if (current + 1 >= questions.length) {
      const finalScore = answers.filter((item) => item?.correct).length;
      const previous = progress?.[clubId]?.[level] || { best: 0, attempts: 0 };
      const next = {
        ...progress,
        [clubId]: {
          ...(progress[clubId] || {}),
          [level]: { best: Math.max(previous.best || 0, finalScore), attempts: (previous.attempts || 0) + 1 },
          categories: mergeCategories(progress?.[clubId]?.categories, questions, answers),
        },
      };
      setProgress(next);
      writeJson(PROGRESS_KEY, next);
      setFinished(true);
      audio.play('result');
      return;
    }
    setCurrent((n) => n + 1);
    audio.play('click');
  }

  function changeClub() {
    setStarted(false);
    setPlaying(false);
    setClubId(null);
    setCurrent(0);
    setAnswers([]);
    setFinished(false);
    setParams(new URLSearchParams(), { replace: true });
  }

  const shareText = `FootyCompass · Club Mastery\n${club?.name || 'Club'} · ${level} · ${score}/${questions.length}`;
  const nextLevel = LEVELS[LEVELS.findIndex((item) => item.id === level) + 1];
  const clubCategories = progress?.[clubId]?.categories || {};
  const categoryRows = CATEGORIES.map((category) => ({ category, ...(clubCategories[category] || { correct: 0, total: 0 }), pct: percentage(clubCategories[category]) }));
  const attemptedCategories = categoryRows.filter((row) => row.total > 0);
  const strongest = [...attemptedCategories].sort((a, b) => b.pct - a.pct || b.total - a.total)[0];
  const weakest = [...attemptedCategories].sort((a, b) => a.pct - b.pct || b.total - a.total)[0];
  const recommendedLevel = LEVELS.find((item) => !progress?.[clubId]?.[item.id]?.best) || LEVELS[LEVELS.length - 1];

  return (
    <>
      <Seo
        title="Club Mastery — become an expert on your club"
        description="A club-specific football challenge with beginner, intermediate and expert levels. Players, managers, honours, rivalries, stadiums and supporter culture, all sourced and explained."
        path="/play/club-mastery"
      />
      <GameShell
        eyebrow="Play / club mastery"
        title="Become an expert on one club."
        intro="Start with the players and the ground. Then move into careers, managers, honours, rivalries and the culture that makes the club itself. Every answer has a reason."
        crumbs={[{ label: 'Play', href: '/play' }, { label: 'Club Mastery' }]}
        meta={club ? [club.name, `${questions.length || LEVELS.find((item) => item.id === level)?.length || 0} questions`, level] : [`${clubs.length} clubs`, '3 levels', 'local progress']}
        audio={audio}
        side={(
          <>
            <SideCard eyebrow="How it works" title="Three levels. One club.">
              <p>Beginner is identity and place. Intermediate adds careers, honours and managers. Expert asks about rivalries, supporter culture and the harder history.</p>
              <ul>
                <li>Choose a club.</li>
                <li>Pick a level.</li>
                <li>Every answer is explained.</li>
                <li>Your best score and attempts stay in this browser.</li>
              </ul>
            </SideCard>
            <SideCard eyebrow="Your progress" title={club ? club.name : 'Pick a club'}>
              {club ? (
                <div className={styles.dailySummary}>
                  {LEVELS.map((item) => (
                    <div key={item.id} className={styles.dailySummaryRow}><span>{item.label}</span><span>{progress?.[club.id]?.[item.id]?.best ?? 0}/{item.length}</span></div>
                  ))}
                </div>
              ) : <p>Choose a club to see your beginner, intermediate and expert bests.</p>}
            </SideCard>
            <SideCard eyebrow="Knowledge map" title={club ? `${club.name} strengths` : 'Strength map'}>
              {club && attemptedCategories.length ? (
                <>
                  <div className={styles.knowledgeMap}>{categoryRows.map((row) => <div key={row.category} className={styles.knowledgeRow}><span>{row.category}</span><div className={styles.knowledgeBar}><span style={{ width: `${row.pct}%` }} /></div><b>{row.total ? `${row.pct}%` : '—'}</b></div>)}</div>
                  <p className={styles.dailyResultNote}>Strongest: {strongest?.category || '—'} · Needs work: {weakest?.category || '—'}. Stored locally across attempts.</p>
                </>
              ) : <p>Complete a round to build a category-level knowledge map: players, history, trophies, rivalries, managers, stadiums and supporter culture.</p>}
            </SideCard>
            <SideCard eyebrow="Supported clubs" title="Deep enough to be fair.">
              <p>Club Mastery uses clubs with a deep player pool or a supported fan guide. The guide clubs bring honours, rivalries, managers and culture questions.</p>
              <div className={styles.gameLinks} style={{ marginTop: '0.7rem' }}><Link to="/explore/clubs">Browse all club profiles →</Link></div>
            </SideCard>
          </>
        )}
      >
        {!started || !club ? (
          <div>
            <div className={styles.questionMeta}><span>Choose a club</span><span>{clubs.length} available</span></div>
            <label className={styles.pickerSearch} style={{ marginTop: '0.8rem' }}>
              <span className="sr-only">Search clubs</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a club or league" />
            </label>
            <div className={styles.setupGrid} style={{ marginTop: '1rem' }}>
              {filteredClubs.map((item) => (
                <button key={item.id} type="button" className={styles.setupCard} onClick={() => chooseClub(item.id)}>
                  <ClubMark club={item} size={44} />
                  <h3>{item.name}</h3>
                  <p>{item.leagueName || 'League not recorded'} · {item.playerCount} players</p>
                  <span>Choose club →</span>
                </button>
              ))}
            </div>
          </div>
        ) : !playing ? (
          <div>
            <div className={styles.clubMasteryHead}>
              <ClubMark club={club} size={60} />
              <div><span className="eyebrow">Your club</span><h2>{club.name}</h2><p>{club.leagueName || 'League not recorded'} · {club.stadium || 'Ground not recorded'}</p></div>
              <button type="button" className={styles.hintButton} onClick={changeClub}>Change club</button>
            </div>
            <div className={styles.levelGrid}>
              {LEVELS.map((item) => {
                const record = progress?.[club.id]?.[item.id];
                return (
                  <button key={item.id} type="button" className={`${styles.levelCard} ${level === item.id ? styles.levelCardActive : ''}`} onClick={() => setLevel(item.id)}>
                    <span className={styles.levelNumber}>{String(LEVELS.indexOf(item) + 1).padStart(2, '0')}</span>
                    <strong>{item.label}</strong>
                    <p>{item.copy}</p>
                    <span className={styles.levelMeta}>{item.length} questions · best {record?.best ?? 0}/{item.length}</span>
                  </button>
                );
              })}
            </div>
            <div className={styles.levelActions}>
              <Button variant="primary" onClick={() => startLevel(level)}>Start {LEVELS.find((item) => item.id === level)?.label} →</Button>
              <span>No timer. Recommended next: {recommendedLevel.label}.</span>
            </div>
            {attemptedCategories.length ? <div className={styles.knowledgePanel}><div className={styles.knowledgeHead}><span className="eyebrow">Your knowledge map</span><strong>{strongest?.category} is strongest · {weakest?.category} needs work</strong></div><div className={styles.knowledgeMap}>{categoryRows.map((row) => <div key={row.category} className={styles.knowledgeRow}><span>{row.category}</span><div className={styles.knowledgeBar}><span style={{ width: `${row.pct}%` }} /></div><b>{row.total ? `${row.pct}%` : '—'}</b></div>)}</div></div> : null}
          </div>
        ) : finished ? (
          <GameResult
            title={score === questions.length ? 'Full marks. The club is yours.' : 'Club mastery result'}
            score={score}
            total={questions.length}
            message={score === questions.length ? `Perfect ${level} score on ${club.name}. ${nextLevel ? `Try ${nextLevel.label} next.` : 'You have completed the expert round.'}` : `You scored ${score} of ${questions.length} on ${club.name} at ${level}. The explanations are the useful part.`}
            actions={<>
              <Button variant="primary" onClick={() => startLevel(level)}>Replay {level}</Button>
              {nextLevel ? <Button variant="ghost" onClick={() => startLevel(nextLevel.id)}>Try {nextLevel.label}</Button> : null}
              <ShareResult text={shareText} />
              <Button variant="ghost" onClick={changeClub}>Choose another club</Button>
            </>}
            footer={<GameLinks links={[{ label: 'Club profile', to: `/clubs/${club.id}` }, { label: 'Daily Challenge', to: '/play/daily' }, { label: 'All games', to: '/play' }]} />}
          >
            {weakest?.total ? <div className={styles.knowledgeNext}><span>Next step</span><strong>{weakest.category} · {weakest.pct}%</strong><Link to={`/clubs/${club.id}?tab=${CATEGORY_TAB[weakest.category] || 'overview'}`}>Open the club's {weakest.category.toLowerCase()} record →</Link>{clubGuide ? <Link to={clubGuide.href}>Read the club guide →</Link> : null}</div> : null}
            <div className={styles.dailySummary}>
              {questions.map((item, index) => (
                <div key={item.id} className={styles.dailySummaryItem}>
                  <div className={styles.dailySummaryRow}><span>{index + 1}. {item.prompt}</span><span>{answers[index]?.correct ? 'Correct' : 'Incorrect'} · {categoryFor(item.type)} · {TYPE_LABEL[item.type] || 'Question'}</span></div>
                  <p className={styles.dailyExplanation}>{item.explanation}</p>
                  <GameEntityLink entity={item.entity} />
                </div>
              ))}
            </div>
          </GameResult>
        ) : (
          <>
            <GameProgress current={current} total={questions.length} score={score} />
            <div className={styles.questionCard}>
              <div className={styles.questionMeta}><span>{categoryFor(question.type)} · {TYPE_LABEL[question.type] || 'Question'}</span><span>{club.name} · {level}</span></div>
              <h2 className={styles.questionPrompt}>{question.prompt}</h2>
              <p className={styles.questionDetail}>{question.detail}</p>
              <div className={styles.optionGrid}>
                {question.options.map((option, index) => {
                  const selected = answer?.chosen === index;
                  const correct = answer && index === question.correctIndex;
                  const wrong = answer && selected && !correct;
                  return (
                    <button key={option.id} type="button" className={`${styles.option} ${correct ? styles.optionCorrect : ''} ${wrong ? styles.optionWrong : ''} ${answer && !selected && !correct ? styles.optionDim : ''}`} onClick={() => choose(index)} disabled={Boolean(answer)}>
                      <span aria-hidden="true" style={{ color: correct ? 'var(--ink)' : 'var(--slate)', marginRight: '0.5rem', fontSize: '0.62rem', letterSpacing: '0.08em' }}>{String.fromCharCode(65 + index)}</span>
                      {option.label}
                    </button>
                  );
                })}
              </div>
              {answer ? <GameFeedback correct={answer.correct} title={answer.correct ? 'Correct' : 'Not quite'}><p>{question.explanation}</p><GameEntityLink entity={question.entity} />{!answer.correct && clubGuide ? <Link to={clubGuide.href} className={styles.entityLink}>Read the {club.name} guide →</Link> : null}</GameFeedback> : null}
              <div className={styles.questionActions}>
                <button type="button" className={styles.hintButton} onClick={changeClub}>Change club</button>
                {answer ? <Button variant="primary" onClick={advance}>{current + 1 >= questions.length ? 'See result' : 'Next question'}</Button> : <span className={styles.dailyCountdown}>Select an option to continue</span>}
              </div>
            </div>
          </>
        )}
      </GameShell>
    </>
  );
}
