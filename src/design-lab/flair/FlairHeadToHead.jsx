import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import players from '../../data/flairPlayerIndex.json';
import { loadComparisonPlayer } from '../../lib/experienceData.js';
import { absoluteUrl, copyOrShare, shareNote } from '../../lib/shareResults.js';
import styles from './flair.module.css';

const format = (value) => (value == null ? 'Not recorded' : Number(value).toLocaleString('en-GB'));
const comparable = players.filter((player) => player.careerApps != null);

export default function FlairHeadToHead() {
  const [params, setParams] = useSearchParams();
  const [aId, setAId] = useState(() => (comparable.some((player) => player.id === params.get('a')) ? params.get('a') : 'lionel-messi'));
  const [bId, setBId] = useState(() => (comparable.some((player) => player.id === params.get('b')) ? params.get('b') : 'cristiano-ronaldo'));
  const [a, setA] = useState(null);
  const [b, setB] = useState(null);
  const [status, setStatus] = useState('');
  useEffect(() => { let alive = true; loadComparisonPlayer(aId).then((value) => { if (alive) setA(value); }); return () => { alive = false; }; }, [aId]);
  useEffect(() => { let alive = true; loadComparisonPlayer(bId).then((value) => { if (alive) setB(value); }); return () => { alive = false; }; }, [bId]);
  useEffect(() => {
    const next = new URLSearchParams(window.location.search);
    next.set('a', aId);
    next.set('b', bId);
    setParams(next, { replace: true });
  }, [aId, bId, setParams]);
  const rows = useMemo(() => [
    { label: 'Career appearances', a: a?.careerApps, b: b?.careerApps },
    { label: 'Career goals', a: a?.careerGoals, b: b?.careerGoals },
    { label: 'International caps', a: a?.internationalApps, b: b?.internationalApps },
    { label: 'International goals', a: a?.internationalGoals, b: b?.internationalGoals },
    { label: 'Team titles', a: a?.teamTitles, b: b?.teamTitles },
    { label: 'Individual awards', a: a?.individualAwards, b: b?.individualAwards },
  ], [a, b]);
  const portraitA = players.find((player) => player.id === aId)?.portrait;
  const portraitB = players.find((player) => player.id === bId)?.portrait;

  async function share() {
    const text = `FootyCompass Flair · Head to Head\n${a?.name} vs ${b?.name}\n${rows.map((row) => `${row.label}: ${format(row.a)} vs ${format(row.b)}`).join('\n')}`;
    const result = await copyOrShare({ title: `FootyCompass Flair — ${a?.name} vs ${b?.name}`, text, url: absoluteUrl('/design-lab/flair/head-to-head', { a: aId, b: bId }) });
    setStatus(shareNote(result));
  }

  function swap() {
    setAId(bId);
    setBId(aId);
  }

  return (
    <section className={styles.pageSection}>
      <div className={styles.sectionHead}>
        <div><span className={styles.kicker}>Head to Head · compatible scopes only</span><h1>Two careers. One honest table.</h1></div>
        <p>No overall rating. Missing values stay missing; career and international totals are kept separate.</p>
      </div>
      <div className={styles.filters}>
        <select aria-label="First player" value={aId} onChange={(event) => setAId(event.target.value)}>{comparable.map((player) => <option key={player.id} value={player.id}>{player.name}</option>)}</select>
        <span aria-hidden="true">vs</span>
        <select aria-label="Second player" value={bId} onChange={(event) => setBId(event.target.value)}>{comparable.map((player) => <option key={player.id} value={player.id}>{player.name}</option>)}</select>
        <button type="button" className={styles.loadButton} onClick={swap}>Swap</button>
      </div>
      <div className={styles.h2hPoster}>
        <span className={styles.kicker}>FootyCompass Flair · Head to Head</span>
        <div className={styles.h2hFaces}>
          <div className={styles.h2hFace}>{portraitA ? <img src={portraitA} alt={`${a?.name || 'First player'} portrait`} /> : <i>{a?.name?.slice(0, 2) || 'A'}</i>}<strong>{a?.name || 'Loading…'}</strong><small>{a?.nationality} · {a?.role}</small></div>
          <b className={styles.h2hVersus}>vs</b>
          <div className={styles.h2hFace}>{portraitB ? <img src={portraitB} alt={`${b?.name || 'Second player'} portrait`} /> : <i>{b?.name?.slice(0, 2) || 'B'}</i>}<strong>{b?.name || 'Loading…'}</strong><small>{b?.nationality} · {b?.role}</small></div>
        </div>
        <div className={styles.h2hStats}>{rows.map((row) => <div key={row.label}><span>{row.label}</span><strong>{format(row.a)}<i>·</i>{format(row.b)}</strong></div>)}</div>
        <div className={styles.resultActions}><button type="button" onClick={share}>Share comparison</button><Link to={`/design-lab/flair/player/${aId}`}>Player A file</Link><Link to={`/design-lab/flair/player/${bId}`}>Player B file</Link></div>
        {status ? <small aria-live="polite">{status}</small> : null}
      </div>
      <div className={styles.h2hTable}>
        <div className={styles.h2hHead}><span>Metric</span><strong>{a?.name || 'Player A'}</strong><strong>{b?.name || 'Player B'}</strong><small>Scope</small></div>
        {rows.map((row) => <div key={row.label} className={styles.h2hRow}><span>{row.label}</span><strong>{format(row.a)}</strong><strong>{format(row.b)}</strong><small>{row.a != null && row.b != null ? 'Comparable' : 'Missing'}</small></div>)}
      </div>
      <p className={styles.copy}>Career totals come from the source career table. International totals are separate. A dash is not zero. The shared link reopens this exact comparison.</p>
    </section>
  );
}
