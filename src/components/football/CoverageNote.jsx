import { Link } from 'react-router-dom';
import { META } from '../../lib/football.js';
import styles from '../../styles/football.module.css';

export function CoverageNote({ count, label = 'players', children }) {
  return (
    <div className={styles.coverageNote}>
      <span className={styles.coverageDot} aria-hidden="true" />
      <div>
        <strong>{count} {label} in FootyCompass coverage</strong>
        <span> Snapshot {META.retrievedAt}. This is the depth of our current dataset, not a full squad or a live registration list.</span>
        {children ? <div className={styles.coverageExtra}>{children}</div> : null}
      </div>
    </div>
  );
}

export function SourceNote({ entity, extra = null }) {
  if (!entity?.source) return null;
  return (
    <div className={styles.sourceNote}>
      <span className={styles.sourceNoteTitle}>Source & provenance</span>
      <p>
        <a href={entity.source.wikidata} target="_blank" rel="noreferrer">Wikidata {entity.qid}</a>
        {entity.source.wikipedia ? <> · <a href={entity.source.wikipedia} target="_blank" rel="noreferrer">Wikipedia</a></> : null}
        {' '}· retrieved {entity.source.retrievedAt || META.retrievedAt}
        {entity.source.revisionId ? ` · revision ${entity.source.revisionId}` : ''}
      </p>
      {extra}
      <p>
        Spotted an error? <Link to="/contact">Tell us</Link> and include the source you are using. Corrections are reviewed before publication.
      </p>
    </div>
  );
}
