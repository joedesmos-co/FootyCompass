import { useEffect, useMemo, useState } from 'react';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import { useSearchParams } from 'react-router-dom';
import LineupBuilder from '../components/tools/LineupBuilder.jsx';
import { getClub, getClubProfileClubs, getNationalityCounts, players } from '../lib/football.js';
import { allTimePreset, blankPreset, clubPreset, nationalityPreset } from '../lib/presets.js';
import { STORAGE_KEYS } from '../lib/storage.js';
import styles from '../styles/tools.module.css';

export default function DreamTeamPage() {
  const clubs = useMemo(() => getClubProfileClubs().filter((club) => club.playerCount >= 6), []);
  const nationalities = useMemo(() => getNationalityCounts().filter(([, count]) => count >= 4).slice(0, 14), []);
  const [mode, setMode] = useState('');
  const [clubId, setClubId] = useState(clubs[0]?.id || '');
  const [nationality, setNationality] = useState(nationalities[0]?.[0] || '');
  const [preset, setPreset] = useState(null);
  const [version, setVersion] = useState(0);
  const [label, setLabel] = useState('');
  const [params] = useSearchParams();

  useEffect(() => {
    const requested = params.get('club');
    if (!requested || !clubs.some((club) => club.id === requested)) return;
    const next = clubPreset(requested);
    if (!next) return;
    setMode('club');
    setClubId(requested);
    apply(next, `${getClub(requested)?.name || 'Club'} legends`);
  }, []);

  function apply(next, name) {
    setPreset(next);
    setVersion((v) => v + 1);
    setLabel(name);
  }

  function startClub() {
    const next = clubPreset(clubId);
    if (next) apply(next, `${getClub(clubId)?.name || 'Club'} legends`);
  }

  function startNation() {
    const next = nationalityPreset(nationality);
    if (next) apply(next, `${nationality} dream XI`);
  }

  return (
    <>
      <Seo
        title="Dream Team Builder — all-time, club legends and nationality XIs"
        description="Build a dream football XI from FootyCompass coverage: an all-time selection, club legends, nationality squads or a blank custom team, with the same save and PNG export tools."
        path="/tools/dream-team"
      />
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Dream Team Builder' }]} />
          <span className="eyebrow">Tools / dream team</span>
          <h1 className={styles.heroTitle}>Build the team you would pay to watch.</h1>
          <p className={styles.heroLede}>
            Start from an all-time FootyCompass XI, a club’s legends, a nationality squad or a blank canvas. It uses the same XI builder and the same local save/export system — no duplicated tool, no dead presets.
          </p>
        </div>
      </section>

      <div className="container">
        <div className={styles.presetPanel}>
          <div className={styles.presetHead}>
            <div>
              <span className="eyebrow">Starting point</span>
              <h2>Choose a direction.</h2>
            </div>
            <span className={styles.presetNote}>Presets fill a 4-3-3 from the current archive. Edit anything after loading.</span>
          </div>
          <div className={styles.presetGrid}>
            <div className={`${styles.presetCard} ${mode === 'alltime' ? styles.presetActive : ''}`}>
              <span className={styles.presetNumber}>01</span>
              <h3>All-time XI</h3>
              <p>A curated FootyCompass selection across eras: Neuer; Maldini, Ramos, Van Dijk, Cafu; Xavi, Zidane, De Bruyne; Messi, Ronaldo Nazário, Marta.</p>
              <button type="button" className={styles.presetButton} onClick={() => { setMode('alltime'); apply(allTimePreset(), 'FootyCompass all-time XI'); }}>Load all-time XI →</button>
            </div>
            <div className={`${styles.presetCard} ${mode === 'club' ? styles.presetActive : ''}`}>
              <span className={styles.presetNumber}>02</span>
              <h3>Club legends</h3>
              <p>Start with the players in a club’s FootyCompass coverage, sorted by honours and career depth. Then bring in anyone else.</p>
              <label className={styles.presetSelect}>
                <span>Club</span>
                <select value={clubId} onChange={(event) => setClubId(event.target.value)}>
                  {clubs.map((club) => <option key={club.id} value={club.id}>{club.name} · {club.playerCount} players</option>)}
                </select>
              </label>
              <button type="button" className={styles.presetButton} onClick={() => { setMode('club'); startClub(); }}>Load club legends →</button>
            </div>
            <div className={`${styles.presetCard} ${mode === 'nation' ? styles.presetActive : ''}`}>
              <span className={styles.presetNumber}>03</span>
              <h3>Nationality XI</h3>
              <p>Build around a football nation. Some nations have fewer than eleven players in coverage; the empty slots stay visible for you to fill.</p>
              <label className={styles.presetSelect}>
                <span>Nationality</span>
                <select value={nationality} onChange={(event) => setNationality(event.target.value)}>
                  {nationalities.map(([name, count]) => <option key={name} value={name}>{name} · {count} players</option>)}
                </select>
              </label>
              <button type="button" className={styles.presetButton} onClick={() => { setMode('nation'); startNation(); }}>Load nationality XI →</button>
            </div>
            <div className={`${styles.presetCard} ${mode === 'blank' ? styles.presetActive : ''}`}>
              <span className={styles.presetNumber}>04</span>
              <h3>Blank canvas</h3>
              <p>No preset, no filter, no assumptions. Pick a formation and build from all {players.length} players in coverage.</p>
              <button type="button" className={styles.presetButton} onClick={() => { setMode('blank'); apply(blankPreset(), 'Blank dream team'); }}>Start blank →</button>
            </div>
          </div>
          {label ? <div className={styles.presetLoaded} aria-live="polite">Loaded: <strong>{label}</strong>{preset?.clubId ? <span> · club filter active</span> : null}</div> : null}
        </div>

        <LineupBuilder
          key={`${version}-${preset ? 'preset' : 'saved'}`}
          mode="dream"
          initial={preset}
          storageKey={STORAGE_KEYS.dreamTeam}
          defaultTitle="My dream team"
        />

        <div className={styles.dreamFoot}>
          <div>
            <span className="eyebrow">Export</span>
            <h2>A shareable image without a licensing headache.</h2>
            <p>Export a 1200×1600 PNG with your title, formation, player names and subtle FootyCompass branding. The image uses original typographic marks, not official club crests or player photographs.</p>
          </div>
          <div className={styles.dreamFootStats}>
            <div><strong>{clubs.length}</strong><span>club presets</span></div>
            <div><strong>{nationalities.length}</strong><span>nationality presets</span></div>
            <div><strong>{players.length}</strong><span>players in pool</span></div>
          </div>
        </div>
      </div>
    </>
  );
}
