import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Badge from '../components/ui/Badge.jsx';
import { ButtonLink } from '../components/ui/Button.jsx';
import CompassMark from '../components/brand/CompassMark.jsx';
import { readJson, STORAGE_KEYS } from '../lib/storage.js';
import { getClubMasteryClubs, getUtcDateKey } from '../lib/games.js';
import playStyles from '../styles/play.module.css';

const GAMES = [
  {
    number: '01',
    title: 'Daily Challenge',
    copy: 'Five questions, one shared puzzle per UTC day. Keep a local streak and share a spoiler-free grid.',
    meta: '5 questions · UTC daily',
    to: '/play/daily',
    label: 'Play today',
  },
  {
    number: '02',
    title: 'Career Guess',
    copy: 'Take a five-round career challenge or switch to the original single-round game. Progressive clubs, fair scoring and a shareable final result.',
    meta: '5 rounds · 3 attempts · early bonus',
    to: '/play/career-guess/challenge',
    label: 'Start the challenge',
  },
  {
    number: '03',
    title: 'Mystery Player',
    copy: 'A real footballer, revealed through progressive clues. Every extra clue costs points; every answer is explained.',
    meta: '6 clues · optional hints',
    to: '/play/mystery-player',
    label: 'Open the case',
  },
  {
    number: '04',
    title: 'Club Mastery',
    copy: 'Choose a supported club and answer sourced questions about its players, positions, nationalities and history.',
    meta: `${getClubMasteryClubs().length} clubs · 5 or 10 questions`,
    to: '/play/club-mastery',
    label: 'Choose a club',
  },
];

export default function PlayPage() {
  const today = getUtcDateKey();
  const dateLabel = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${today}T12:00:00Z`));
  const streak = readJson(STORAGE_KEYS.dailyStreak, { current: 0, best: 0, lastDate: null });
  const daily = readJson(STORAGE_KEYS.daily, null);
  const xi = readJson(STORAGE_KEYS.xi, null);
  const completedToday = daily?.dateKey === today;

  return (
    <>
      <Seo
        title="Football games — Daily Challenge, Career Challenge, Mystery Player and Club Mastery"
        description="Four football games built from sourced data: a shared daily challenge, a five-round career challenge, progressive mystery clues and club-specific mastery. No fake questions or placeholder modes."
        path="/play"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Football games — FootyCompass',
          description: 'Four sourced football games with fair grading and immediate feedback.',
          url: 'https://footycompass.com/play',
        }}
      />
      <section className={playStyles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Play' }]} />
          <div className={playStyles.heroGrid}>
            <div>
              <span className="eyebrow">Play / four games</span>
              <h1 className={playStyles.heroTitle}>Football knowledge, without the trick questions.</h1>
              <p className={playStyles.heroLede}>
                Every question is generated from the same sourced dataset as the profiles. No invented players, no ambiguous answers, no placeholder modes. Choose a game and start playing immediately.
              </p>
              <div className={playStyles.heroActions}>
                <ButtonLink to="/play/daily" size="lg">Play today’s challenge</ButtonLink>
                <Link to="/play/club-mastery" className={playStyles.heroSecondary}>Choose a club →</Link>
              </div>
            </div>
            <div className={playStyles.heroMark} aria-hidden="true">
              <CompassMark size={170} title={null} />
              <span>04 games · one dataset</span>
            </div>
          </div>
        </div>
      </section>

      <section className={playStyles.dailyBand}>
        <div className={`container ${playStyles.dailyGrid}`}>
          <div>
            <span className="eyebrow">Today / daily</span>
            <h2>{completedToday ? 'Today’s puzzle is complete.' : 'One puzzle. Everyone gets the same date.'}</h2>
            <p>{completedToday ? 'Your result is saved on this device. Share the spoiler-free grid, or play another mode.' : `A deterministic five-question challenge for ${dateLabel} (UTC). Resets at 00:00 UTC.`}</p>
          </div>
          <div className={playStyles.dailyPanel}>
            <div className={playStyles.dailyPanelTop}>
              <span>{dateLabel}</span>
              <Badge tone={completedToday ? 'lime' : 'outline'}>{completedToday ? 'Completed' : 'Available'}</Badge>
            </div>
            <div className={playStyles.dailyStats}>
              <div><strong>{streak.current || 0}</strong><span>current streak</span></div>
              <div><strong>{streak.best || 0}</strong><span>best streak</span></div>
            </div>
            <ButtonLink to="/play/daily" variant={completedToday ? 'ghost' : 'primary'}>{completedToday ? 'View result' : 'Start the daily'}</ButtonLink>
          </div>
        </div>
      </section>

      <section className={playStyles.gamesSection}>
        <div className="container">
          <div className={playStyles.gameGrid}>
            {GAMES.map((game) => (
              <Link key={game.number} to={game.to} className={playStyles.gameCard}>
                <div className={playStyles.gameTop}>
                  <span className={playStyles.gameNumber}>{game.number}</span>
                  <span className={playStyles.gameMeta}>{game.meta}</span>
                </div>
                <h2>{game.title}</h2>
                <p>{game.copy}</p>
                <span className={playStyles.gameCta}>{game.label} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={playStyles.fairSection}>
        <div className={`container ${playStyles.fairGrid}`}>
          <div>
            <span className="eyebrow">Fair play</span>
            <h2>How we keep a quiz honest.</h2>
            <p>Games are only as good as their questions. These are the rules behind ours.</p>
          </div>
          <div className={playStyles.fairItems}>
            <div>
              <span>01</span>
              <h3>Sourced questions</h3>
              <p>Every clue comes from a player identity, dated career spell, club record or league record. If the source is missing, the question type is skipped.</p>
            </div>
            <div>
              <span>02</span>
              <h3>Fair matching</h3>
              <p>Typed answers ignore accents and punctuation. A unique surname is accepted; a shared surname is flagged instead of costing an attempt.</p>
            </div>
            <div>
              <span>03</span>
              <h3>Useful feedback</h3>
              <p>Correct and incorrect answers both get an explanation and a route to the underlying profile. Results are shareable without spoiling the answer.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={playStyles.recordSection}>
        <div className={`container ${playStyles.recordGrid}`}>
          <div>
            <span className="eyebrow">Your local record</span>
            <h2>Stored in your browser. Not on a server.</h2>
            <p>Daily streaks, completed puzzles and saved lineups use local storage. There is no account, no leaderboard and no server-side game profile.</p>
          </div>
          <div className={playStyles.recordPanel}>
            <div><span>Daily streak</span><strong>{streak.current || 0} days</strong></div>
            <div><span>Best streak</span><strong>{streak.best || 0} days</strong></div>
            <div><span>Today</span><strong>{completedToday ? 'Completed' : 'Not played'}</strong></div>
            <div><span>Saved XI</span><strong>{xi?.title || (xi ? 'Saved lineup' : 'None yet')}</strong></div>
          </div>
        </div>
      </section>
    </>
  );
}
