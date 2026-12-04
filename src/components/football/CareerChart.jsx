import styles from '../../styles/player.module.css';

export default function CareerChart({ seasons = [], scope = 'allClub', title = 'Career output by season' }) {
  const rows = seasons
    .map((season) => {
      const metrics = season.scopes?.[scope] || season.scopes?.allClub || season.scopes?.league;
      if (!metrics?.apps) return null;
      return { season: season.season, club: season.club, apps: metrics.apps, goals: metrics.goals || 0, assists: metrics.assists || 0 };
    })
    .filter(Boolean)
    .slice(0, 12)
    .reverse();

  if (!rows.length) return null;
  const max = Math.max(...rows.map((row) => row.apps), 1);
  const width = 760;
  const height = 230;
  const left = 36;
  const bottom = 36;
  const top = 18;
  const plotW = width - left - 12;
  const plotH = height - bottom - top;
  const slot = plotW / rows.length;
  const barW = Math.max(6, slot * 0.21);

  return (
    <figure className={styles.chart}>
      <div className={styles.chartHead}><figcaption>{title}</figcaption><span>Apps / goals / assists · selected scope</span></div>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={title} className={styles.chartSvg}>
        {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
          const y = top + plotH - plotH * tick;
          return <g key={tick}><line x1={left} y1={y} x2={width - 10} y2={y} className={styles.chartGrid} /><text x={left - 6} y={y + 3} textAnchor="end" className={styles.chartTick}>{Math.round(max * tick)}</text></g>;
        })}
        {rows.map((row, index) => {
          const x = left + index * slot + slot / 2;
          const appsH = (row.apps / max) * plotH;
          const goalsH = (row.goals / max) * plotH;
          const assistsH = (row.assists / max) * plotH;
          return (
            <g key={`${row.season}-${row.club}`}>
              <title>{`${row.season} ${row.club}: ${row.apps} apps, ${row.goals} goals, ${row.assists} assists`}</title>
              <rect x={x - barW - 2} y={top + plotH - appsH} width={barW} height={appsH} rx="1" className={styles.chartApps} />
              <rect x={x + 1} y={top + plotH - goalsH} width={barW} height={goalsH} rx="1" className={styles.chartGoals} />
              <rect x={x + barW + 4} y={top + plotH - assistsH} width={barW} height={assistsH} rx="1" className={styles.chartAssists} />
              {index % 2 === 0 || rows.length <= 8 ? <text x={x} y={height - 12} textAnchor="middle" className={styles.chartLabel}>{row.season.replace('–', '–')}</text> : null}
            </g>
          );
        })}
      </svg>
      <div className={styles.chartLegend}><span><i className={styles.chartAppsDot} /> Appearances</span><span><i className={styles.chartGoalsDot} /> Goals</span><span><i className={styles.chartAssistsDot} /> Assists</span></div>
    </figure>
  );
}
