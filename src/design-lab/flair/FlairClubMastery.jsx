import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ClubMark from '../../components/ui/ClubMark.jsx';
import { getClubColors, getClubCode } from '../../data/brand.js';
import { createClubMasteryRound, getClubMasteryClubs, getClubMasteryLevels } from '../../lib/games.js';
import { readJson, writeJson } from '../../lib/storage.js';
import { useGameAudio } from '../../lib/useGameAudio.js';
import { copyOrShare, shareNote } from '../../lib/shareResults.js';
import ShareImageButton from './ShareImageButton.jsx';
import styles from './flair.module.css';

const LEVELS = [
  { id: 'beginner', label: 'Beginner', length: 5, copy: 'Players, positions, nationality, ground and founding year.' },
  { id: 'intermediate', label: 'Intermediate', length: 7, copy: 'Careers, title seasons, honours and the managers who built the club.' },
  { id: 'expert', label: 'Expert', length: 10, copy: 'Rivalries, culture, title seasons and the harder club-history calls.' },
];

const TYPE_LABEL = {
  'club-player': 'Players',
  'club-year': 'History',
  'club-honour': 'Trophies',
  'club-rival': 'Rivalries',
  'club-title': 'History',
  'club-stadium': 'Stadiums',
  'club-founded': 'History',
  'club-manager': 'Managers',
  'club-culture': 'Supporter culture',
  position: 'Players',
  country: 'Players',
  birth: 'Players',
};

const PROGRESS_KEY = 'club-mastery-progress.v1';

export default function FlairClubMastery() {
  const audio = useGameAudio();
  const [params, setParams] = useSearchParams();
  const clubs = useMemo(() => getClubMasteryClubs(), []);
  const initial = clubs.find((club) => club.id === params.get('club'))?.id || null;
  const [clubId, setClubId] = useState(initial);
  const [playing, setPlaying] = useState(false);
  const [level, setLevel] = useState('beginner');
  const [seed, setSeed] = useState(() => Date.now());
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [query, setQuery] = useState('');
  const [progress, setProgress] = useState(() => readJson(PROGRESS_KEY, {}));
  const [shareStatus, setShareStatus] = useState('');
  const club = clubs.find((item) => item.id === clubId) || null;
  const round = useMemo(() => (clubId ? createClubMasteryRound(clubId, seed, level) : null), [clubId, seed, level]);
  const questions = round ? round.questions : [];
  const question = questions[current] || null;
  const answer = answers[current] || null;
  const score = answers.filter((item) => item?.correct).length;
  const levels = useMemo(() => (club ? getClubMasteryLevels(club.id) : []), [club]);
  const filteredClubs = useMemo(() => {
    const value = query.trim().toLowerCase();
    return value ? clubs.filter((item) => `${item.name} ${item.leagueName} ${item.country}`.toLowerCase().includes(value)) : clubs;
  }, [clubs, query]);

  function chooseClub(id) {
    setClubId(id);
    setPlaying(false);
    setLevel('beginner');
    setCurrent(0);
    setAnswers([]);
    setFinished(false);
    setShareStatus('');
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
    setShareStatus('');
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
        },
      };
      setProgress(next);
      writeJson(PROGRESS_KEY, next);
      setFinished(true);
      audio.play('result');
      return;
    }
    setCurrent((value) => value + 1);
    audio.play('click');
  }

  async function share() {
    const text = `FootyCompass Flair · Club Mastery\n${club.name} · ${LEVELS.find((item) => item.id === level)?.label}\n${score}/${questions.length} · ${questions.map((item, index) => answers[index]?.correct).map((correct) => (correct ? '■' : '□')).join('')}`;
    const result = await copyOrShare({ title: `FootyCompass Flair — ${club.name} Club Mastery`, text, url: window.location.href });
    setShareStatus(shareNote(result));
  }

  if (!club) {
    return (
      <section className={styles.pageSection}>
        <div className={styles.gameTop}>
          <div><span className={styles.kicker}>Flair Arcade · Club Mastery</span><h1>Pick a club. Learn its record.</h1></div>
          <div className={styles.gameMeta}><button type="button" onClick={audio.toggle}>{audio.enabled ? 'Sound on' : 'Sound off'}</button><span>{clubs.length} clubs</span></div>
        </div>
        <div className={styles.clubPickHead}>
          <p className={styles.copy}>Three levels, built only from documented players, honours, stadiums and history. A wrong answer always comes with the reason.</p>
          <label className={styles.searchLabel}><span className="sr-only">Search clubs</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a club, league or country" /></label>
        </div>
        <div className={styles.clubPickGrid}>
          {filteredClubs.slice(0, 96).map((item) => (
            <button key={item.id} type="button" className={styles.clubPickCard} data-code={getClubCode(item)} style={{ '--club': getClubColors(item).primary }} onClick={() => chooseClub(item.id)}>
              <ClubMark club={item} size={34} />
              <strong>{item.name}</strong>
              <small>{item.leagueName || item.country}</small>
              <b>{item.playerCount} careers</b>
            </button>
          ))}
        </div>
        {!filteredClubs.length ? <p className={styles.copy}>No club matches that search.</p> : null}
      </section>
    );
  }

  if (finished) {
    const best = Math.max(progress?.[club.id]?.[level]?.best || 0, score);
    const perfect = score === questions.length;
    return (
      <section className={styles.pageSection}>
        <div className={styles.gameTop}>
          <div><span className={styles.kicker}>Flair Arcade · Club Mastery</span><h1>{perfect ? 'Club mastered.' : 'The record holds.'}</h1></div>
          <div className={styles.gameMeta}><ClubMark club={club} size={26} /><span>{club.name}</span></div>
        </div>
        <div className={styles.resultHero}>
          <div className={styles.resultScore}>{score}<span>/{questions.length}</span></div>
          <p>{LEVELS.find((item) => item.id === level)?.label} · {club.name}. Best for this level: {best}/{questions.length}.</p>
          <div className={styles.shareCard}>
            <span>Club Mastery · {LEVELS.find((item) => item.id === level)?.label}</span>
            <strong>{club.name}</strong>
            <p>{score}/{questions.length} · {questions.map((item, index) => (answers[index]?.correct ? '■' : '□')).join('')}</p>
            <div className={styles.resultActions}>
              <button type="button" onClick={share}>Share result</button>
              <ShareImageButton card={{ eyebrow: 'Club Mastery', title: club.name, subtitle: `${LEVELS.find((item) => item.id === level)?.label} · ${club.leagueName || club.country}`, big: `${score}/${questions.length}`, lines: [`${questions.map((item, index) => (answers[index]?.correct ? '■' : '□')).join('')}`, `${club.playerCount} documented careers`, `Best for this level: ${best}/${questions.length}`], filename: `footycompass-club-mastery-${club.id}.png` }} />
              <button type="button" onClick={() => startLevel(level)}>Replay level</button>
              <Link to={`/design-lab/flair/clubs?id=${club.id}`}>Open the club file</Link>
            </div>
            {shareStatus ? <small aria-live="polite">{shareStatus}</small> : null}
          </div>
          <div className={styles.resultActions}>
            <button type="button" onClick={() => { setFinished(false); setPlaying(false); }}>Choose another level</button>
            <button type="button" onClick={() => { setClubId(null); setPlaying(false); setFinished(false); }}>Choose another club</button>
            <Link to="/design-lab/flair/arcade">Back to arcade</Link>
          </div>
        </div>
        <div className={styles.dailyReview}>
          <span className={styles.kicker}>The answers</span>
          {questions.map((item, index) => (
            <div key={item.id} className={styles.dailyReviewRow}>
              <span className={answers[index]?.correct ? styles.reviewGood : styles.reviewBad}>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{item.prompt}</strong>
                <p>{item.explanation}</p>
                {item.entity?.type === 'player' ? <Link to={`/design-lab/flair/player?id=${item.entity.id}`}>Open the player file →</Link> : null}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (playing && question) {
    return (
      <section className={styles.pageSection}>
        <div className={styles.gameTop}>
          <div><span className={styles.kicker}>Flair Arcade · Club Mastery · {LEVELS.find((item) => item.id === level)?.label}</span><h1>{club.name}</h1></div>
          <div className={styles.gameMeta}><button type="button" onClick={audio.toggle}>{audio.enabled ? 'Sound on' : 'Sound off'}</button><span>{current + 1}/{questions.length}</span><span>{score} correct</span></div>
        </div>
        <div className={styles.runStrip} aria-label={`Question ${current + 1} of ${questions.length}`}>
          {questions.map((item, index) => <span key={item.id} className={`${answers[index]?.correct ? styles.runWon : answers[index] ? styles.runLost : ''} ${index === current ? styles.runLive : ''}`}>{String(index + 1).padStart(2, '0')}</span>)}
        </div>
        <div className={styles.dailyBoard}>
          <div className={styles.questionCardFlair}>
            <div className={styles.panelHead}><span className={styles.kicker}>{TYPE_LABEL[question.type] || 'Club question'}</span><span>{club.name}</span></div>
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
            {answer ? <div className={`${styles.feedback} ${answer.correct ? styles.feedbackGood : ''}`} aria-live="polite">{answer.correct ? <span className={styles.goalStamp} aria-hidden="true">GOAL</span> : null}<strong>{answer.correct ? 'Correct.' : 'Not quite.'}</strong><p>{question.explanation}</p><div className={styles.resultActions}><button type="button" onClick={advance}>{current + 1 >= questions.length ? 'See the result →' : 'Next question →'}</button></div></div> : <p className={styles.copy}>Pick one. The answer locks and the reason appears immediately.</p>}
          </div>
          <aside className={styles.gameSide}>
            <div className={styles.scoreCard}><span className={styles.kicker}>Score</span><strong>{score}<small>/{questions.length}</small></strong><p>{LEVELS.find((item) => item.id === level)?.label} · {club.leagueName}</p></div>
            <div className={styles.sideBlock}><span className={styles.kicker}>Club</span><div className={styles.masteryClub}><ClubMark club={club} size={34} /><div><strong>{club.name}</strong><small>{club.playerCount} documented careers</small></div></div><Link to={`/design-lab/flair/clubs?id=${club.id}`}>Open the club file →</Link></div>
            <div className={styles.sideBlock}><span className={styles.kicker}>Levels</span>{LEVELS.map((item) => <button key={item.id} type="button" className={styles.levelRow} onClick={() => startLevel(item.id)}><span>{item.label}<small>{item.length} questions</small></span><b>{progress?.[club.id]?.[item.id]?.best != null ? `${progress[club.id][item.id].best}/${item.length}` : '—'}</b></button>)}</div>
          </aside>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.pageSection}>
      <div className={styles.clubHero} style={{ '--club': getClubColors(club).primary }}>
        <div className={styles.clubGraphic} aria-hidden="true">{getClubCode(club)}</div>
        <div className={styles.clubHeroCopy}>
          <span className={styles.kicker}>Club Mastery · {club.leagueName}</span>
          <h1>{club.name}</h1>
          <p>{club.playerCount} documented careers · {levels.reduce((sum, item) => sum + (item.available || 0), 0)} possible questions</p>
          <button type="button" onClick={() => { setClubId(null); setPlaying(false); }}>Change club</button>
        </div>
      </div>
      <div className={styles.masteryIntro}>
        <div><span className={styles.kicker}>Three levels</span><h2>Know the badge. Then know the record.</h2><p className={styles.copy}>Each level draws on a different part of the club file. Answers are scored locally, and every question explains itself.</p></div>
        <div className={styles.masteryLevels}>
          {LEVELS.map((item) => {
            const record = progress?.[club.id]?.[item.id];
            const availability = levels.find((entry) => entry.id === item.id);
            return <button key={item.id} type="button" className={styles.masteryLevel} onClick={() => startLevel(item.id)}><span>{item.label}</span><strong>{item.length} questions</strong><p>{item.copy}</p><b>{record?.best != null ? `Best ${record.best}/${item.length} · ${record.attempts} attempt${record.attempts === 1 ? '' : 's'}` : availability?.available ? `${availability.available} matching records available` : 'Start the level'}</b></button>;
          })}
        </div>
      </div>
      <div className={styles.resultActions}><Link to={`/design-lab/flair/clubs?id=${club.id}`}>Open the club file →</Link><Link to="/design-lab/flair/arcade">Back to the arcade →</Link></div>
    </section>
  );
}
