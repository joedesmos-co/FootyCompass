import { Link } from 'react-router-dom';
import Breadcrumbs from '../ui/Breadcrumbs.jsx';
import Badge from '../ui/Badge.jsx';
import CompassMark from '../brand/CompassMark.jsx';
import { getClub, getPlayer } from '../../lib/football.js';
import styles from '../../styles/games.module.css';

export default function GameShell({ eyebrow, title, intro, crumbs = [], meta = [], children, side, footer, audio = null }) {
  return (
    <div className={styles.page}>
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <div className={styles.hero}>
          <div className={styles.heroCopy}>
            <span className="eyebrow">{eyebrow}</span>
            <h1 className={styles.heroTitle}>{title}</h1>
            <p className={styles.heroLede}>{intro}</p>
            <div className={styles.heroMeta}>
              {meta.map((item) => <Badge key={item} tone="outline">{item}</Badge>)}
              {audio ? <button type="button" className={styles.soundToggle} onClick={audio.toggle} aria-pressed={audio.enabled}>{audio.enabled ? 'Sound on' : 'Sound off'}</button> : null}
            </div>
          </div>
          <div className={styles.heroMark} aria-hidden="true">
            <CompassMark size={150} title={null} />
            <span>Play / 04</span>
          </div>
        </div>
        <div className={styles.layout}>
          <div className={styles.main}>{children}</div>
          <aside className={styles.side}>{side}</aside>
        </div>
        {footer ? <div className={styles.footer}>{footer}</div> : null}
      </div>
    </div>
  );
}

export function SideCard({ eyebrow, title, children, action }) {
  return (
    <div className={styles.sideCard}>
      {eyebrow ? <span className={styles.sideEyebrow}>{eyebrow}</span> : null}
      {title ? <h2 className={styles.sideTitle}>{title}</h2> : null}
      <div className={styles.sideBody}>{children}</div>
      {action ? <div className={styles.sideAction}>{action}</div> : null}
    </div>
  );
}

export function GameProgress({ current, total, score, caption, label = 'Question' }) {
  const percent = total ? Math.round(((current + 1) / total) * 100) : 0;
  return (
    <div className={styles.progress}>
      <span>{label} {Math.min(current + 1, total)} of {total}</span>
      <div className={styles.progressTrack} aria-hidden="true">
        <span style={{ width: `${percent}%` }} />
      </div>
      <span>{caption || `${score} correct`}</span>
    </div>
  );
}

export function GameEntityLink({ entity }) {
  if (!entity) return null;
  const player = entity.type === 'player' ? getPlayer(entity.id) : null;
  const club = entity.type === 'club' ? getClub(entity.id) : null;
  if (!player && !club) return null;
  return (
    <Link className={styles.entityLink} to={player ? `/players/${player.id}` : `/clubs/${club.id}`}>
      {player ? `Open ${player.name}’s profile` : `Open the ${club.name} profile`} →
    </Link>
  );
}

export function GameFeedback({ correct, title, children, action }) {
  return (
    <div className={`${styles.feedback} ${correct ? styles.feedbackCorrect : styles.feedbackWrong}`} role="status">
      <span className={styles.feedbackTitle}>{title || (correct ? 'Correct' : 'Not quite')}</span>
      <div className={styles.feedbackBody}>{children}</div>
      {action ? <div className={styles.feedbackAction}>{action}</div> : null}
    </div>
  );
}

export function GameResult({ title = 'Round complete', score, total, message, children, actions, footer }) {
  const percent = total ? Math.round((score / total) * 100) : 0;
  return (
    <div className={styles.result}>
      <div className={styles.resultTop}>
        <span className={styles.resultEyebrow}>Result</span>
        <div className={styles.resultScore}>
          <strong>{score}</strong>
          <span>/ {total}</span>
        </div>
        <div className={styles.resultBar} aria-hidden="true"><span style={{ width: `${percent}%` }} /></div>
      </div>
      <h2 className={styles.resultTitle}>{title}</h2>
      {message ? <p className={styles.resultMessage}>{message}</p> : null}
      {children ? <div className={styles.resultBody}>{children}</div> : null}
      {actions ? <div className={styles.resultActions}>{actions}</div> : null}
      {footer ? <div className={styles.resultFooter}>{footer}</div> : null}
    </div>
  );
}

export function GameLinks({ links = [] }) {
  return (
    <div className={styles.gameLinks}>
      {links.map((link) => <Link key={link.to} to={link.to}>{link.label} →</Link>)}
    </div>
  );
}
