import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import PlayerPortrait from '../components/ui/PlayerPortrait.jsx';
import useDesignLabReady from '../design-lab/useDesignLabReady.js';
import { COUNTRY_CENTROIDS } from '../design-lab/journey/countryCentroids.js';
import { experienceClub, experiencePlayer, experiencePlayers, hasExperienceClubProfile, loadExperiencePlayer } from '../lib/experienceData.js';
import styles from '../styles/journey.module.css';

function stageLevel(spell) {
  if (spell.likelyYouth) return 'Youth';
  if (spell.overlapsOtherSpell) return 'Overlap flagged';
  return 'Senior';
}
function yearRange(spell) {
  const start = spell.start?.slice(0, 4) || '—';
  const end = spell.end?.slice(0, 4) || (spell.ongoing ? 'now' : '—');
  return start === '—' && end === '—' ? 'Dates not recorded' : `${start}–${end}`;
}
function project(lat, lon) {
  return { x: ((lon + 180) / 360) * 100, y: ((90 - lat) / 180) * 100 };
}

export default function JourneyPrototypePage() {
  useDesignLabReady();
  const [params, setParams] = useSearchParams();
  const requested = params.get('player');
  const eligible = useMemo(() => experiencePlayers.filter((item) => item.spellsCount >= 2), []);
  const player = experiencePlayer(requested) || experiencePlayer('lionel-messi') || eligible[0];
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [playerData, setPlayerData] = useState(null);

  useEffect(() => {
    let alive = true;
    setPlayerData(null);
    if (player) loadExperiencePlayer(player.id).then((value) => { if (alive) setPlayerData(value); });
    return () => { alive = false; };
  }, [player?.id]);
  const stages = useMemo(() => {
    if (!player) return [];
    return (playerData?.spells || []).map((spell, index) => {
      const club = experienceClub(spell.clubId);
      const country = club?.country || spell.clubCountry || null;
      const coords = club?.coordinates?.lat != null ? { lat: club.coordinates.lat, lon: club.coordinates.lon } : COUNTRY_CENTROIDS[country] ? { lat: COUNTRY_CENTROIDS[country][0], lon: COUNTRY_CENTROIDS[country][1] } : null;
      return { ...spell, index, club, country, coords, level: stageLevel(spell), years: yearRange(spell), totals: playerData?.clubTotals?.[spell.clubName] || { apps: 0, goals: 0, seasons: 0 } };
    });
  }, [player, playerData]);
  const development = (playerData?.development || []).map((spell) => ({ ...spell, level: 'Youth/development' }));
  const filtered = eligible.filter((item) => !query.trim() || item.name.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 12);
  const active = selected != null ? stages[selected] : null;
  const mapped = stages.filter((stage) => stage.coords);

  function choosePlayer(id) {
    const next = new URLSearchParams(params);
    next.set('player', id);
    setParams(next, { replace: true });
    setSelected(null);
    setQuery('');
  }

  return (
    <div className={styles.page}>
      <Seo title="Football Journey — interactive career map prototype" description="An isolated, accessible football career map: clubs, countries, chronology and club-level statistics from the FootyCompass snapshot." noindex />
      <header className={styles.header}>
        <Link to="/design-lab" className={styles.brand}><span className={styles.mark}>FC</span><span>FootyCompass<small>Football Journey · prototype</small></span></Link>
        <div className={styles.headerMeta}><span>Design lab · not in main navigation</span><Link to="/design-lab">Back to experiments ↗</Link></div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <div>
            <span className={styles.kicker}>Football Journey · career atlas</span>
            <h1>One career.<br /><em>Every place it happened.</em></h1>
            <p>Follow a sourced career across countries and clubs. The map is a schematic career atlas: club coordinates where recorded, country-level placement otherwise. The table below is the accessible equivalent.</p>
          </div>
          <div className={styles.playerPicker}>
            <label htmlFor="journey-search">Choose a player</label>
            <input id="journey-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the player register" />
            <div className={styles.playerOptions}>{filtered.map((item) => <button key={item.id} type="button" className={player?.id === item.id ? styles.playerOptionActive : styles.playerOption} onClick={() => choosePlayer(item.id)}><PlayerPortrait player={item} size="xs" /><span>{item.name}<small>{item.nationality} · {item.spellsCount} clubs</small></span></button>)}</div>
          </div>
        </section>

        {player ? (
          <>
            <section className={styles.playerBar}>
              <div className={styles.playerIdentity}><PlayerPortrait player={player} size="profile" /><div><span>{player.nationality} · {player.role}</span><h2>{player.name}</h2><p>{player.birthDate || player.birthYear || 'Birth date not recorded'} · {player.spellsCount} senior spells · {development.length} development records</p><Link to={`/players/${player.id}`}>Open the full profile →</Link></div></div>
              <div className={styles.careerStats}><div><strong>{stages.length}</strong><span>clubs</span></div><div><strong>{new Set(stages.map((stage) => stage.country).filter(Boolean)).size}</strong><span>countries</span></div><div><strong>{player.careerApps ?? '—'}</strong><span>career apps</span></div><div><strong>{player.careerGoals ?? '—'}</strong><span>career goals</span></div></div>
            </section>

            <section className={styles.mapSection}>
              <div className={styles.mapHead}><div><span className={styles.kicker}>Career atlas</span><h2>{mapped.length} mapped stages</h2></div><p>Club coordinates from Wikidata where available; otherwise country-level placement. No external map service or API key.</p></div>
              <div className={styles.mapFrame}>
                <img src="/design-lab/world-map.png" alt="Schematic world map used for country-level career placement" />
                {mapped.map((stage) => <button key={`${stage.clubId}-${stage.start}-${stage.index}`} type="button" className={`${styles.mapDot} ${stage.level === 'Youth' ? styles.mapDotYouth : ''} ${selected === stage.index ? styles.mapDotActive : ''}`} style={{ left: `${project(stage.coords.lat, stage.coords.lon).x}%`, top: `${project(stage.coords.lat, stage.coords.lon).y}%` }} aria-label={`Stage ${String(stage.index + 1).padStart(2, '0')}: ${stage.clubName}, ${stage.country || 'country not recorded'}, ${stage.years}`} onClick={() => setSelected(stage.index)}><span>{String(stage.index + 1).padStart(2, '0')}</span></button>)}
              </div>
              <p className={styles.mapNote}>Map: BlankMap-World, public domain (Canuckguy and contributors, Wikimedia Commons). Dots are approximate; the table is the authoritative career list.</p>
            </section>

            <section className={styles.timelineSection}>
              <div className={styles.timelineHead}><div><span className={styles.kicker}>Chronology</span><h2>The path in order.</h2></div><p>Select a stage to inspect the club, years and recorded club totals.</p></div>
              <div className={styles.timelineLayout}>
                <div className={styles.timelineList}>{stages.map((stage) => <button key={`${stage.clubId}-${stage.start}-${stage.index}`} type="button" className={`${styles.stage} ${selected === stage.index ? styles.stageActive : ''}`} onClick={() => setSelected(stage.index)}><span className={styles.stageNumber}>{String(stage.index + 1).padStart(2, '0')}</span>{stage.club ? <ClubMark club={stage.club} size={34} /> : <span className={styles.stageMark}>•</span>}<span className={styles.stageName}><strong>{stage.clubName}</strong><small>{stage.years} · {stage.country || 'Country not recorded'} · {stage.level}</small></span><span className={styles.stageArrow}>→</span></button>)}</div>
                <aside className={styles.stageDetail}>{active ? <><span className={styles.kicker}>Stage {String(active.index + 1).padStart(2, '0')}</span><h3>{active.clubName}</h3><p>{active.years} · {active.country || 'Country not recorded'} · {active.level}</p><div className={styles.stageStats}><div><strong>{active.totals.apps || '—'}</strong><span>club apps</span></div><div><strong>{active.totals.goals || '—'}</strong><span>club goals</span></div><div><strong>{active.totals.seasons || '—'}</strong><span>stat seasons</span></div></div>{active.club && hasExperienceClubProfile(active.club) ? <Link to={`/clubs/${active.club.id}`}>Open the club profile →</Link> : <span className={styles.noLink}>Club profile not available</span>}{active.overlapsOtherSpell ? <p className={styles.note}>This spell overlaps another club spell. We flag the overlap; we do not assert a loan or dual registration.</p> : null}</> : <p>Select a stage on the map or in the chronology.</p>}</aside>
              </div>
            </section>

            {development.length ? <section className={styles.developmentSection}><span className={styles.kicker}>Development</span><h2>Before the senior path.</h2><div className={styles.developmentGrid}>{development.map((item) => <div key={`${item.clubName}-${item.start}`}><strong>{item.clubName}</strong><span>{item.start?.slice(0, 4) || '—'}–{item.end?.slice(0, 4) || '—'} · {item.type}</span></div>)}</div></section> : null}

            <section className={styles.tableSection}><div className={styles.tableHead}><div><span className={styles.kicker}>Accessible alternative</span><h2>Career stages as a table.</h2></div><p>The same data as the map and chronology, available to screen readers, keyboard users and narrow screens.</p></div><div className={styles.tableWrap}><table><caption>Football Journey stages for {player.name}</caption><thead><tr><th>#</th><th>Club</th><th>Country</th><th>Years</th><th>Level</th><th>Apps</th><th>Goals</th><th>Profile</th></tr></thead><tbody>{stages.map((stage) => <tr key={`${stage.clubId}-${stage.start}-${stage.index}`}><td>{String(stage.index + 1).padStart(2, '0')}</td><td>{stage.clubName}</td><td>{stage.country || 'Not recorded'}</td><td>{stage.years}</td><td>{stage.level}</td><td>{stage.totals.apps || '—'}</td><td>{stage.totals.goals || '—'}</td><td>{stage.club && hasExperienceClubProfile(stage.club) ? <Link to={`/clubs/${stage.club.id}`}>Club</Link> : '—'}</td></tr>)}</tbody></table></div></section>
          </>
        ) : null}
      </main>
      <footer className={styles.footer}><span>FootyCompass · Football Journey prototype</span><span>Wikidata clubs and coordinates · Wikipedia career tables · OpenFootball records</span><Link to="/design-lab">Design lab ↗</Link></footer>
    </div>
  );
}
