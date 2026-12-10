import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import PlayerPortrait from '../components/ui/PlayerPortrait.jsx';
import useDesignLabReady from '../design-lab/useDesignLabReady.js';
import playerIndex from '../data/experience/playerIndex.json';
import clubIndex from '../data/experience/clubIndex.json';

const getPlayer = (id) => playerIndex.players?.[id] || null;
const getClub = (id) => clubIndex.clubs?.[id] || null;
const players = Object.values(playerIndex.players || {});
import { loadComparisonPlayer } from '../lib/experienceData.js';
import styles from '../styles/headToHead.module.css';

const COMPARABLE = players.filter((player) => player.careerApps != null).sort((a, b) => a.name.localeCompare(b.name));
const METRICS = ['apps', 'goals', 'assists', 'minutes', 'cleanSheets', 'saves'];
const METRIC_LABEL = { apps: 'Appearances', goals: 'Goals', assists: 'Assists', minutes: 'Minutes', cleanSheets: 'Clean sheets', saves: 'Saves' };

function stat(data, scope, metric, season = null) {
  if (!data) return null;
  if (scope === 'career') return metric === 'apps' || metric === 'goals' ? data.career?.[metric] ?? null : null;
  if (scope === 'international') return metric === 'apps' || metric === 'goals' ? data.international?.[metric] ?? null : null;
  if (scope === 'latest') {
    const row = (data.seasons || []).find((item) => item.season === season) || data.latestSeason;
    if (metric === 'apps' || metric === 'goals') return row?.total?.[metric] ?? null;
    return data.overlay?.season === (season || data.latestSeason?.season) ? data.overlay?.[metric] ?? null : null;
  }
  return null;
}
function formatValue(value) {
  if (value == null) return 'Not recorded';
  return Number(value).toLocaleString('en-GB');
}
function honoursTotal(player) {
  return player?.teamTitles ?? player?.honoursCount ?? 0;
}
function countries(player) {
  return player?.countriesCount || 0;
}

function PlayerSide({ player, side, onOpen }) {
  const club = getClub(player?.lastClubId);
  return (
    <article className={`${styles.playerSide} ${side === 'b' ? styles.playerSideB : ''}`}>
      <div className={styles.sideLabel}>{side === 'a' ? 'Player A' : 'Player B'}</div>
      <div className={styles.portraitWrap}><PlayerPortrait player={player} size="profile" /><span className={styles.portraitCode}>{player?.role}</span></div>
      <h2>{player?.name}</h2>
      <p>{player?.nationality} · {player?.role} · {player?.birthDate?.slice(0, 4) || player?.birthYear || 'birth not recorded'}</p>
      <div className={styles.clubLine}>{club ? <><ClubMark club={club} size={28} /><span>{club.name}</span></> : <span>Club not recorded</span>}</div>
      <div className={styles.sideStats}><div><strong>{player?.careerApps ?? '—'}</strong><span>career apps</span></div><div><strong>{player?.careerGoals ?? '—'}</strong><span>career goals</span></div><div><strong>{honoursTotal(player)}</strong><span>team titles</span></div><div><strong>{countries(player)}</strong><span>countries</span></div></div>
      <button type="button" className={styles.changeButton} onClick={onOpen}>Change player</button>
    </article>
  );
}

export default function HeadToHeadPrototypePage() {
  useDesignLabReady();
  const [params, setParams] = useSearchParams();
  const [scope, setScope] = useState('career');
  const [season, setSeason] = useState('');
  const [choosing, setChoosing] = useState(null);
  const [shareStatus, setShareStatus] = useState('');
  const [comparisonA, setComparisonA] = useState(null);
  const [comparisonB, setComparisonB] = useState(null);
  const a = getPlayer(params.get('a')) || getPlayer('erling-haaland') || COMPARABLE[0];
  const b = getPlayer(params.get('b')) || getPlayer('kylian-mbappe') || COMPARABLE[1];
  useEffect(() => {
    let alive = true;
    setComparisonA(null);
    setComparisonB(null);
    if (a?.id) loadComparisonPlayer(a.id).then((value) => { if (alive) setComparisonA(value); });
    if (b?.id) loadComparisonPlayer(b.id).then((value) => { if (alive) setComparisonB(value); });
    return () => { alive = false; };
  }, [a?.id, b?.id]);
  const overlayA = comparisonA?.overlay || null;
  const overlayB = comparisonB?.overlay || null;
  const seasonOptions = useMemo(() => [...new Set([...(comparisonA?.seasons || []), ...(comparisonB?.seasons || [])].map((item) => item.season))].sort((x, y) => y.localeCompare(x)), [comparisonA, comparisonB]);
  const effectiveSeason = season || seasonOptions[0] || '';
  const rows = useMemo(() => METRICS.map((metric) => ({ metric, a: stat(comparisonA, scope, metric, effectiveSeason), b: stat(comparisonB, scope, metric, effectiveSeason) })).filter((row) => row.a != null || row.b != null), [comparisonA, comparisonB, scope, effectiveSeason]);
  const contextRows = [
    { label: 'Career clubs', a: a?.spellsCount ?? null, b: b?.spellsCount ?? null },
    { label: 'Countries played in', a: countries(a), b: countries(b) },
    { label: 'Team titles', a: honoursTotal(a), b: honoursTotal(b) },
    { label: 'Individual awards', a: a?.individualAwards ?? null, b: b?.individualAwards ?? null },
    { label: 'International apps', a: comparisonA?.international?.apps ?? null, b: comparisonB?.international?.apps ?? null },
    { label: 'International goals', a: comparisonA?.international?.goals ?? null, b: comparisonB?.international?.goals ?? null },
  ];
  const scopeLabel = scope === 'career' ? 'Career · Wikipedia all-competition totals' : scope === 'international' ? 'Senior international · Wikipedia totals' : `Latest season${effectiveSeason ? ` · ${effectiveSeason}` : ''} · all club competitions + official league overlay`;
  const scopeNote = scope === 'career' ? 'Assists and minutes are not available as comparable career totals in this dataset. They are shown as “Not recorded”, not zero.' : scope === 'international' ? 'Only appearances and goals are comparable at international level in this source.' : 'All-club totals and the official domestic-league overlay are kept separate. Assists and minutes come from the official league row where both players have it.';

  function choose(id) {
    if (id === a?.id) return;
    const next = new URLSearchParams(params);
    next.set(choosing === 'a' ? 'a' : 'b', id);
    setParams(next, { replace: true });
    setChoosing(null);
  }

  async function share() {
    const url = `${window.location.origin}/design-lab/head-to-head?a=${a?.id}&b=${b?.id}`;
    const lines = rows.slice(0, 4).map((row) => `${METRIC_LABEL[row.metric]}: ${formatValue(row.a)} vs ${formatValue(row.b)}`);
    const text = `FootyCompass · Head to Head\n${a?.name} vs ${b?.name}\n${scopeLabel}\n${lines.join('\n')}\n${url}`;
    try { await navigator.clipboard.writeText(text); setShareStatus('Comparison copied with the recorded table.'); } catch { setShareStatus('Could not copy the comparison.'); }
  }

  return (
    <div className={styles.page}>
      <Seo title="Head to Head — player comparison prototype" description="An isolated like-for-like football comparison: career, season and international scopes with explicit missing-value handling." noindex />
      <header className={styles.header}><Link to="/design-lab" className={styles.brand}><span className={styles.mark}>FC</span><span>FootyCompass<small>Head to Head · prototype</small></span></Link><div className={styles.headerMeta}><span>Design lab · not in main navigation</span><Link to="/design-lab">Back to experiments ↗</Link></div></header>

      <main className={styles.main}>
        <section className={styles.hero}><div><span className={styles.kicker}>Head to Head · like-for-like comparison</span><h1>Two careers.<br /><em>One honest table.</em></h1><p>Compare compatible records, not overall ratings. Missing values stay missing. Official league rows are never blended into all-competition totals.</p></div><div className={styles.scopeBox}><label htmlFor="h2h-scope">Comparison scope</label><select id="h2h-scope" value={scope} onChange={(event) => setScope(event.target.value)}><option value="career">Career</option><option value="latest">Latest season</option><option value="international">International</option></select>{scope === 'latest' && seasonOptions.length ? <><label htmlFor="h2h-season">Season</label><select id="h2h-season" value={effectiveSeason} onChange={(event) => setSeason(event.target.value)}>{seasonOptions.map((item) => <option key={item} value={item}>{item}</option>)}</select></> : null}<span>{scopeLabel}</span><small>{scopeNote}</small></div></section>

        <section className={styles.matchup}><PlayerSide player={a} side="a" onOpen={() => setChoosing('a')} /><div className={styles.versus}><span>VS</span><small>compatible<br />scopes only</small></div><PlayerSide player={b} side="b" onOpen={() => setChoosing('b')} /></section>

        <section className={styles.comparison}><div className={styles.comparisonHead}><div><span className={styles.kicker}>The comparison</span><h2>{scope === 'career' ? 'Career record' : scope === 'international' ? 'International record' : 'Latest season'}</h2></div><button type="button" className={styles.shareButton} onClick={share}>Share comparison</button></div>{shareStatus ? <p className={styles.shareStatus}>{shareStatus}</p> : null}<div className={styles.tableWrap}><table><caption>{a?.name} and {b?.name} — {scopeLabel}</caption><thead><tr><th>Metric</th><th>{a?.name}</th><th>{b?.name}</th></tr></thead><tbody>{rows.map((row) => <tr key={row.metric}><th>{METRIC_LABEL[row.metric]}</th><td>{formatValue(row.a)}</td><td>{formatValue(row.b)}</td></tr>)}</tbody></table></div>
          <div className={styles.visualBars} aria-label="Visual comparison">{rows.filter((row) => row.metric === 'apps' || row.metric === 'goals').map((row) => { const max = Math.max(row.a || 0, row.b || 0, 1); return <div key={row.metric} className={styles.barRow}><span>{METRIC_LABEL[row.metric]}</span><div className={styles.barTrack}><i style={{ width: `${((row.a || 0) / max) * 100}%` }} /><b style={{ width: `${((row.b || 0) / max) * 100}%` }} /></div><small>{formatValue(row.a)} · {formatValue(row.b)}</small></div>; })}</div>
          {a?.role !== b?.role ? <p className={styles.note}>Different positions: {a?.role} against {b?.role}. The table compares recorded output, not equal tactical roles.</p> : null}
          <p className={styles.note}>{scopeNote} A blank or “Not recorded” value is not zero. No overall score or superiority verdict is calculated.</p></section>

        <section className={styles.context}><div><span className={styles.kicker}>Career context</span><h2>Beyond the selected scope.</h2></div><div className={styles.contextGrid}>{contextRows.map((row) => <div key={row.label}><span>{row.label}</span><strong>{formatValue(row.a)}</strong><strong>{formatValue(row.b)}</strong></div>)}</div><p className={styles.note}>Context rows are not combined into a rating. Clubs are counted from documented spells, not current registrations.</p></section>

        {overlayA || overlayB ? <section className={styles.overlay}><div><span className={styles.kicker}>Official league rows</span><h2>What the official overlay adds.</h2><p>{overlayA ? `${a.name}: ${overlayA.season} Premier League row.` : `${a.name}: no official league row.`} {overlayB ? `${b.name}: ${overlayB.season} Premier League row.` : `${b.name}: no official league row.`}</p></div><div className={styles.overlayGrid}><div><span>{a?.name}</span><strong>{overlayA ? `${overlayA.apps ?? '—'} apps · ${overlayA.goals ?? '—'} goals · ${overlayA.assists ?? '—'} assists · ${overlayA.minutes ?? '—'} mins` : 'No official league row'}</strong></div><div><span>{b?.name}</span><strong>{overlayB ? `${overlayB.apps ?? '—'} apps · ${overlayB.goals ?? '—'} goals · ${overlayB.assists ?? '—'} assists · ${overlayB.minutes ?? '—'} mins` : 'No official league row'}</strong></div></div></section> : null}

        <section className={styles.picker}><div><span className={styles.kicker}>Change the matchup</span><h2>Pick the two players.</h2></div><div className={styles.pickerGrid}><label>Player A<select value={a?.id || ''} onChange={(event) => { const next = new URLSearchParams(params); next.set('a', event.target.value); setParams(next, { replace: true }); }}>{COMPARABLE.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label>Player B<select value={b?.id || ''} onChange={(event) => { const next = new URLSearchParams(params); next.set('b', event.target.value); setParams(next, { replace: true }); }}>{COMPARABLE.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label></div></section>
      </main>

      {choosing ? <div className={styles.modal} role="dialog" aria-modal="true" aria-label={`Choose player ${choosing}`}><div className={styles.modalCard}><div className={styles.modalHead}><h2>Choose player {choosing.toUpperCase()}</h2><button type="button" onClick={() => setChoosing(null)}>Close</button></div><div className={styles.modalList}>{COMPARABLE.map((item) => <button key={item.id} type="button" onClick={() => choose(item.id)}><PlayerPortrait player={item} size="xs" /><span>{item.name}<small>{item.nationality} · {item.spellsCount} clubs</small></span></button>)}</div></div></div> : null}
      <footer className={styles.footer}><span>FootyCompass · Head to Head prototype</span><span>Wikipedia career totals · official league overlays · no invented ratings</span><Link to="/design-lab">Design lab ↗</Link></footer>
    </div>
  );
}
