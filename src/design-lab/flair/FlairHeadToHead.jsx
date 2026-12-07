import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import players from '../../data/flairPlayerIndex.json';
import { loadComparisonPlayer } from '../../lib/experienceData.js';
import styles from './flair.module.css';

const format = (value) => (value == null ? 'Not recorded' : Number(value).toLocaleString('en-GB'));

export default function FlairHeadToHead() {
  const [aId, setAId] = useState('lionel-messi');
  const [bId, setBId] = useState('cristiano-ronaldo');
  const [a, setA] = useState(null);
  const [b, setB] = useState(null);
  const [status, setStatus] = useState('');
  useEffect(() => { let alive = true; loadComparisonPlayer(aId).then((value) => { if (alive) setA(value); }); return () => { alive = false; }; }, [aId]);
  useEffect(() => { let alive = true; loadComparisonPlayer(bId).then((value) => { if (alive) setB(value); }); return () => { alive = false; }; }, [bId]);
  const rows = useMemo(() => [{ label: 'Career appearances', a: a?.careerApps, b: b?.careerApps }, { label: 'Career goals', a: a?.careerGoals, b: b?.careerGoals }, { label: 'International caps', a: a?.internationalApps, b: b?.internationalApps }, { label: 'International goals', a: a?.internationalGoals, b: b?.internationalGoals }, { label: 'Recorded honours', a: a?.honoursCount, b: b?.honoursCount }], [a, b]);
  async function share() { const text = `FootyCompass Flair · Head to Head\n${a?.name} vs ${b?.name}\n${rows.map((row) => `${row.label}: ${format(row.a)} vs ${format(row.b)}`).join('\n')}\nfootycompass.com/design-lab/flair/head-to-head?a=${aId}&b=${bId}`; try { await navigator.clipboard.writeText(text); setStatus('Comparison copied.'); } catch { setStatus('Could not copy the comparison.'); } }
  return <section className={styles.pageSection}><div className={styles.sectionHead}><div><span className={styles.kicker}>Head to Head · compatible scopes only</span><h1>Two careers. One honest table.</h1></div><p>No overall rating. Missing values stay missing; career and international totals are kept separate.</p></div><div className={styles.filters}><select aria-label="First player" value={aId} onChange={(event) => setAId(event.target.value)}>{players.filter((player) => player.careerApps != null).map((player) => <option key={player.id} value={player.id}>{player.name}</option>)}</select><select aria-label="Second player" value={bId} onChange={(event) => setBId(event.target.value)}>{players.filter((player) => player.careerApps != null).map((player) => <option key={player.id} value={player.id}>{player.name}</option>)}</select><button type="button" className={styles.loadButton} onClick={share}>Share comparison</button></div>{status ? <p className={styles.copy}>{status}</p> : null}<div className={styles.twoCol}><div><div className={styles.profileHero}><div><span className={styles.kicker}>Player A</span><h2>{a?.name || 'Loading…'}</h2><p>{a?.nationality} · {a?.role}</p></div><div><span className={styles.kicker}>Player B</span><h2>{b?.name || 'Loading…'}</h2><p>{b?.nationality} · {b?.role}</p></div></div><div className={styles.seasonTable}>{rows.map((row) => <div key={row.label}><strong>{row.label}</strong><span>{format(row.a)}</span><span>{format(row.b)}</span><span>{row.a != null && row.b != null ? 'Comparable' : 'Missing'}</span></div>)}</div></div><aside className={styles.aside}><span className={styles.kicker}>Scope note</span><p>Career totals come from the source career table. International totals are separate. A dash is not zero.</p><Link to={`/design-lab/flair/players?id=${aId}`}>Player A file →</Link><Link to={`/design-lab/flair/players?id=${bId}`}>Player B file →</Link></aside></div></section>;
}
