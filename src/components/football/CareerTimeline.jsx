import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDate, formatSpellRange, getClub, hasClubProfile } from '../../lib/football.js';
import ClubMark from '../ui/ClubMark.jsx';
import Badge from '../ui/Badge.jsx';
import styles from '../../styles/football.module.css';

const DEVELOPMENT_LABEL = {
  youth: 'Youth',
  reserve: 'Reserve',
  college: 'College',
};

export default function CareerTimeline({ player }) {
  const [active, setActive] = useState(0);
  if (!player?.spells?.length) return null;
  const spell = player.spells[Math.min(active, player.spells.length - 1)];
  const club = getClub(spell.clubId);
  const linked = club && hasClubProfile(club);
  const startYear = spell.start ? spell.start.slice(0, 4) : '—';
  const endYear = spell.ongoing ? 'now' : spell.end ? spell.end.slice(0, 4) : '—';

  return (
    <section className={styles.timeline} aria-labelledby="career-timeline-title">
      <div className={styles.timelineHead}>
        <div>
          <span className="eyebrow">Career timeline</span>
          <h2 id="career-timeline-title" className={styles.timelineTitle}>
            The path through the game
          </h2>
        </div>
        <span className={styles.timelineCount}>{player.spells.length} documented {player.spells.length === 1 ? 'spell' : 'spells'}</span>
      </div>

      <div className={styles.timelineRail} role="tablist" aria-label="Career spells">
        {player.spells.map((item, index) => (
          <button
            key={`${item.clubId}-${item.start}-${index}`}
            type="button"
            role="tab"
            id={`timeline-tab-${index}`}
            aria-controls="career-timeline-panel"
            aria-selected={index === active}
            className={`${styles.timelineStop} ${index === active ? styles.timelineStopActive : ''}`}
            onClick={() => setActive(index)}
          >
            <span className={styles.timelineYear}>{item.start ? item.start.slice(0, 4) : '—'}</span>
            <span className={styles.timelineDot} aria-hidden="true" />
            <span className={styles.timelineStopName}>{item.clubName}</span>
          </button>
        ))}
      </div>

      <div className={styles.timelineDetail} role="tabpanel" id="career-timeline-panel" aria-labelledby={`timeline-tab-${active}`}>
        <div className={styles.timelineDetailMark}>
          <ClubMark club={club || { name: spell.clubName }} size={76} />
        </div>
        <div className={styles.timelineDetailBody}>
          <div className={styles.timelineDetailTop}>
            <div>
              <span className={styles.timelineDetailLabel}>Selected spell</span>
              <h3 className={styles.timelineClubName}>
                {linked ? <Link to={`/clubs/${club.id}`}>{spell.clubName}</Link> : spell.clubName}
              </h3>
            </div>
            <span className={styles.timelineRange}>{formatSpellRange(spell)}</span>
          </div>
          <div className={styles.timelineTags}>
            <Badge tone="outline">{formatDate(spell.start, spell.startPrecision) || 'Start not recorded'} → {spell.ongoing ? 'present' : formatDate(spell.end, spell.endPrecision) || 'end not recorded'}</Badge>
            {spell.likelyYouth ? <Badge tone="warm">Includes youth years</Badge> : null}
            {spell.endInferred ? <Badge tone="ghost">End inferred from next documented move</Badge> : null}
            {spell.ongoing ? <Badge tone="lime">Open-ended in source</Badge> : null}
            {spell.overlapsOtherSpell ? <Badge tone="warm">Overlaps another spell</Badge> : null}
            {!spell.start ? <Badge tone="ghost">Dates not recorded</Badge> : null}
          </div>
          <p className={styles.timelineNote}>
            Documented association with {spell.clubName} from {startYear} to {endYear}. A spell is not the same as a transfer fee or a guarantee of appearances; it is the period recorded in the source. {spell.overlapsOtherSpell ? `The source also records ${spell.overlapClubs.join(', ')} in this period, which may indicate a loan or dual registration.` : ''}
          </p>
          <div className={styles.timelineActions}>
            {linked ? <Link to={`/clubs/${club.id}`} className={styles.textLink}>Open club profile →</Link> : <span className={styles.timelineMuted}>Club profile not yet supported</span>}
            <Link to={`/connections?player=${player.id}`} className={styles.textLink}>Explore connections →</Link>
          </div>
        </div>
      </div>

      {player.development?.length ? (
        <div className={styles.development}>
          <span className={styles.developmentTitle}>Youth, reserve and college football</span>
          <ul className={styles.developmentList}>
            {player.development.map((item, index) => (
              <li key={`${item.clubName}-${index}`}>
                <span>{item.clubName}</span>
                <span className={styles.developmentMeta}>
                  {DEVELOPMENT_LABEL[item.type] || 'Development'}
                  {item.start ? ` · ${item.start.slice(0, 4)}${item.end ? `–${item.end.slice(0, 4)}` : ''}` : ''}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
