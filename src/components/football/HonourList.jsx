import styles from '../../styles/football.module.css';

const MAJOR_AWARDS = [
  "Ballon d'Or",
  'FIFA World Cup',
  'UEFA Champions League',
  'European Championship',
  'Copa América',
  'FIFA World Player of the Year',
  'European Golden Shoe',
  'FIFA Ballon d\'Or',
];

function awardPriority(name) {
  const index = MAJOR_AWARDS.findIndex((award) => name.toLowerCase().includes(award.toLowerCase()));
  return index === -1 ? 99 : index;
}

export default function HonourList({ honours = [], kind = 'club', limit = 8 }) {
  const ordered = kind === 'player'
    ? [...honours].sort((a, b) => awardPriority(a.name) - awardPriority(b.name) || a.name.localeCompare(b.name))
    : honours;
  const list = ordered.slice(0, limit);
  if (!list.length) {
    return (
      <div className={styles.honourEmpty}>
        <p>No {kind === 'club' ? 'titles' : 'awards'} recorded for this entity in our source.</p>
        <p>We leave the gap visible rather than filling it with estimates.</p>
      </div>
    );
  }
  return (
    <div className={styles.honourList}>
      {list.map((honour) => (
        <div key={honour.name || honour.competition} className={styles.honourRow}>
          <div className={styles.honourName}>
            <span>{honour.competition || honour.name}</span>
            {honour.seasons?.length ? (
              <span className={styles.honourSeasons}>
                {honour.seasons.map((season) => season.label).join(' · ')}
              </span>
            ) : null}
          </div>
          {kind === 'club' ? (
            <span className={styles.honourCount}>{honour.count}</span>
          ) : (
            <span className={styles.honourRecorded}>recorded</span>
          )}
        </div>
      ))}
      <p className={styles.honourNote}>
        {kind === 'club'
          ? 'Titles are counted from season winners recorded in Wikidata. Non-league tournaments are excluded; the source may still have gaps.'
          : 'Awards are individual honour records in Wikidata. We show that a record exists, not a definitive count of wins; team trophies may be incomplete.'}
      </p>
    </div>
  );
}
