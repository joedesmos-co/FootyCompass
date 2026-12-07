import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import { getClub, getClubProfileClubs } from '../lib/football.js';
import { normalizeSearch } from '../lib/search.js';
import { getVerifiedSquad, getLegendsForClub, getFormerPlayers } from '../lib/squads.js';
import { getMyClubId, setMyClubId } from '../lib/myClub.js';
import { readJson, STORAGE_KEYS } from '../lib/storage.js';
import { getClubGuide, rivalries } from '../content/articles.js';
import clubKnowledge from '../data/clubKnowledge.json';
import clubSeasons from '../data/clubSeasons.json';
import featuredSeasons from '../data/featuredSeasons.json';
import { getAccessibleInk, getClubColors } from '../data/brand.js';
import styles from '../styles/myClubPage.module.css';

const MASTERY_KEY = 'club-mastery-progress.v1';
const LEVELS = [
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'expert', label: 'Expert' },
];

function ProgressBar({ value, max }) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return <span className={styles.progressTrack} aria-hidden="true"><span style={{ width: `${Math.min(100, pct)}%` }} /></span>;
}

export default function MyClubPage() {
  const [clubId, setClubId] = useState(() => getMyClubId());
  const [query, setQuery] = useState('');
  const [progress, setProgress] = useState(() => readJson(MASTERY_KEY, {}));
  const [xi, setXi] = useState(() => readJson(STORAGE_KEYS.xi, null));
  const [daily, setDaily] = useState(() => readJson(STORAGE_KEYS.dailyStreak, null));
  const [career, setCareer] = useState(() => readJson(STORAGE_KEYS.careerStreak, null));
  const [mystery, setMystery] = useState(() => readJson(STORAGE_KEYS.mysteryStreak, null));
  const [shareStatus, setShareStatus] = useState('');
  const clubs = useMemo(() => getClubProfileClubs().sort((a, b) => (b.playerCount || 0) - (a.playerCount || 0) || a.name.localeCompare(b.name)), []);

  useEffect(() => {
    setClubId(getMyClubId());
    setProgress(readJson(MASTERY_KEY, {}));
    setXi(readJson(STORAGE_KEYS.xi, null));
    setDaily(readJson(STORAGE_KEYS.dailyStreak, null));
    setCareer(readJson(STORAGE_KEYS.careerStreak, null));
    setMystery(readJson(STORAGE_KEYS.mysteryStreak, null));
  }, []);

  const club = clubId ? getClub(clubId) : null;
  const squad = club ? getVerifiedSquad(club.id) : null;
  const legends = club ? getLegendsForClub(club.id) : [];
  const formerCount = club ? getFormerPlayers(club).length : 0;
  const guide = club ? getClubGuide(club.id) : null;
  const mastery = club ? progress?.[club.id] || {} : {};
  const xiCount = (xi?.slots || []).filter(Boolean).length;
  const clubColors = club ? getClubColors(club) : null;
  const clubInk = clubColors ? getAccessibleInk(clubColors.primary) : '#ffffff';
  const dossier = club ? clubKnowledge.clubs?.[club.id] || null : null;
  const seasonRows = club ? (clubSeasons.clubs[club.id]?.seasons || []).slice(0, 3) : [];
  const timeMachineSeason = club ? featuredSeasons.seasons.find((season) => season.clubId === club.id) : null;
  const honours = club ? [...(club.honours || [])].sort((a, b) => (b.count || 0) - (a.count || 0)).slice(0, 4) : [];
  const clubRivalries = club ? (rivalries[club.id] || []).slice(0, 2) : [];
  const nextMastery = (() => {
    if (mastery.expert?.best) return null;
    if ((mastery.intermediate?.best || 0) >= 4) return { id: 'expert', label: 'Expert' };
    if ((mastery.beginner?.best || 0) >= 3) return { id: 'intermediate', label: 'Intermediate' };
    return { id: 'beginner', label: 'Beginner' };
  })();

  const filtered = useMemo(() => {
    const q = normalizeSearch(query);
    return clubs.filter((item) => !q || normalizeSearch(`${item.name} ${item.leagueName || ''} ${item.country || ''}`).includes(q)).slice(0, 16);
  }, [clubs, query]);

  function choose(nextId) {
    setClubId(nextId);
    setMyClubId(nextId);
    setProgress(readJson(MASTERY_KEY, {}));
    setXi(readJson(STORAGE_KEYS.xi, null));
    setDaily(readJson(STORAGE_KEYS.dailyStreak, null));
    setCareer(readJson(STORAGE_KEYS.careerStreak, null));
    setMystery(readJson(STORAGE_KEYS.mysteryStreak, null));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function remove() {
    setMyClubId(null);
    setClubId(null);
    setQuery('');
  }

  async function shareClubhouse() {
    const text = `My FootyCompass clubhouse — ${club.name}\n${squad ? `${squad.players.length} verified squad players` : 'Squad not verified'} · ${legends.length} legends · ${guide ? 'guide ready' : 'guide pending'}\nClub Mastery: ${LEVELS.map((level) => `${level.label} ${mastery[level.id]?.best || 0}`).join(' · ')}\nfootycompass.com/my-club`;
    try {
      if (navigator.share) await navigator.share({ title: `${club.name} — My Club`, text });
      else await navigator.clipboard.writeText(text);
      setShareStatus(navigator.share ? 'Shared.' : 'Copied to clipboard.');
    } catch {
      setShareStatus('Sharing was cancelled.');
    }
  }

  return (
    <>
      <Seo
        title={club ? `${club.name} · My Club — FootyCompass` : 'My Club — FootyCompass'}
        description={club ? `Your local FootyCompass home end for ${club.name}: verified squad, legends, guide, Club Mastery progress and saved XI.` : 'Choose a favourite club for a personal, local-first FootyCompass home end. No account required.'}
        path="/my-club"
      />
      <div className={styles.page}>
        <div className="container">
          {!club ? (
            <>
              <section className={styles.pickerHero}>
                <div>
                  <span className="eyebrow">My Club</span>
                  <h1>Give the site a home end.</h1>
                  <p>Pick one club. FootyCompass keeps its current squad, former players, legends, guide, history, Club Mastery and a saved XI together. Stored only in this browser — no account, no email.</p>
                </div>
                <div className={styles.pickerMark} aria-hidden="true"><ClubMark club={{ name: 'FootyCompass', id: 'neutral' }} size={92} /></div>
              </section>
              <section className={styles.pickerPanel} aria-labelledby="pick-club">
                <div className={styles.pickerHead}>
                  <div><span className="eyebrow">Choose</span><h2 id="pick-club">Find your club</h2></div>
                  <label className={styles.searchLabel}>
                    <span className="sr-only">Search clubs</span>
                    <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a club or league" autoFocus />
                  </label>
                </div>
                <div className={styles.clubGrid}>
                  {filtered.map((item) => (
                    <button key={item.id} type="button" className={styles.clubChoice} onClick={() => choose(item.id)}>
                      <ClubMark club={item} size={38} />
                      <span><strong>{item.name}</strong><small>{[item.leagueName, item.country].filter(Boolean).join(' · ')}</small></span>
                      <span className={styles.chooseArrow} aria-hidden="true">→</span>
                    </button>
                  ))}
                </div>
                {!filtered.length ? <p className={styles.empty}>No club matches that search. Try a shorter name.</p> : null}
                <p className={styles.pickerNote}>Only clubs with a FootyCompass profile are listed. You can change or remove your club at any time.</p>
              </section>
              <section className={styles.steps} aria-label="What My Club gives you">
                <div><span>01</span><strong>Squad and legends</strong><p>See the verified current squad, former players and curated legends in one place.</p></div>
                <div><span>02</span><strong>Guide and history</strong><p>Read the club guide and the historical record without searching for them again.</p></div>
                <div><span>03</span><strong>Play and build</strong><p>Start Club Mastery, check your best scores and open your saved XI.</p></div>
              </section>
            </>
          ) : (
            <>
              <section className={styles.hero} style={{ '--club-primary': clubColors?.primary || 'var(--ink)', '--club-secondary': clubColors?.secondary || 'var(--accent)', '--club-ink': clubInk }}>
                <div className={styles.heroIdentity}>
                  <ClubMark club={club} size={78} />
                  <div>
                    <span className="eyebrow">My club</span>
                    <h1>{club.name}</h1>
                    <p>{[club.leagueName, club.stadium, club.country].filter(Boolean).join(' · ')}</p>
                  </div>
                </div>
                <div className={styles.heroActions}>
                  <Link to={`/clubs/${club.id}`} className={styles.primaryAction}>Open club profile →</Link>
                  <Link to="/design-lab/passport" className={styles.quietAction}>Football passport</Link>
                  <button type="button" className={styles.quietAction} onClick={shareClubhouse}>Share clubhouse</button>
                  <button type="button" className={styles.quietAction} onClick={remove}>Remove</button>
                </div>
              </section>

              <section className={styles.statusRow} aria-label="My Club summary">
                <div><strong>{squad ? squad.players.length : '—'}</strong><span>verified squad players</span></div>
                <div><strong>{legends.length}</strong><span>curated legends</span></div>
                <div><strong>{formerCount}</strong><span>former players in coverage</span></div>
                <div><strong>{guide ? 'Ready' : '—'}</strong><span>fan guide</span></div>
                <div><strong>{xiCount ? `${xiCount}/11` : '—'}</strong><span>saved XI</span></div>
              </section>

              {shareStatus ? <p className={styles.sourceNote}>{shareStatus}</p> : null}
              {squad ? (
                <p className={styles.sourceNote}>Current squad from the official {squad.asOf} roster. Coverage is partial and can lag transfers. {formerCount ? 'Historical players are listed separately.' : ''}</p>
              ) : (
                <p className={styles.sourceNote}>A current squad has not been independently verified for this club yet. The historical and legends records are still available below.</p>
              )}

              <div className={styles.columns}>
                <section className={styles.panel} aria-labelledby="squad-heading">
                  <div className={styles.panelHead}>
                    <div><span className="eyebrow">Current</span><h2 id="squad-heading">Squad snapshot</h2></div>
                    <Link to={`/clubs/${club.id}?tab=players`}>Full squad →</Link>
                  </div>
                  {squad ? (
                    <>
                      <ul className={styles.playerList}>
                        {squad.players.slice(0, 8).map((player) => (
                          <li key={`${player.name}-${player.number || 0}`}>
                            {player.playerId ? <Link to={`/players/${player.playerId}`}><strong>{player.name}</strong><span>{[player.position, player.nationality].filter(Boolean).join(' · ')}</span></Link> : <span><strong>{player.name}</strong><span>{[player.position, player.nationality].filter(Boolean).join(' · ')}</span></span>}
                            {player.number ? <b>{player.number}</b> : null}
                          </li>
                        ))}
                      </ul>
                      <p className={styles.panelNote}>Roster-only players are included even where FootyCompass has no full profile. A missing profile is not a missing player.</p>
                    </>
                  ) : <p className={styles.empty}>No dated official squad has been imported for this club yet.</p>}
                </section>

                <section className={styles.panel} aria-labelledby="legends-heading">
                  <div className={styles.panelHead}>
                    <div><span className="eyebrow">Legends</span><h2 id="legends-heading">The names that built it</h2></div>
                    <Link to={`/clubs/${club.id}?tab=players`}>See all →</Link>
                  </div>
                  {legends.length ? (
                    <ul className={styles.legendList}>
                      {legends.slice(0, 5).map((entry) => (
                        <li key={entry.playerId}>
                          <Link to={`/players/${entry.playerId}`}><strong>{entry.player.name}</strong><span>{entry.reason}</span></Link>
                        </li>
                      ))}
                    </ul>
                  ) : <p className={styles.empty}>This club has no curated legends list yet. We do not invent one to fill the space.</p>}
                </section>
              </div>

              {(dossier?.culture || clubRivalries.length) ? (
                <section className={styles.panel + ' ' + styles.widePanel} aria-labelledby="dossier-heading">
                  <div className={styles.panelHead}><div><span className="eyebrow">Club dossier</span><h2 id="dossier-heading">Traditions and rivalries</h2></div>{guide ? <Link to={guide.href}>Full guide →</Link> : null}</div>
                  {dossier?.culture ? <div className={styles.cultureBlock}><span>Supporter culture</span><strong>{dossier.culture.answer}</strong><p>{dossier.culture.explanation}</p></div> : null}
                  {clubRivalries.length ? <div className={styles.rivalryGrid}>{clubRivalries.map((rival) => <div key={rival.name}><strong>{rival.name}</strong><p>{rival.description}</p></div>)}</div> : null}
                  <div className={styles.xiActions}><Link to={`/tools/xi-builder?club=${club.id}`} className={styles.panelAction}>Build a current XI →</Link><Link to={`/tools/dream-team?club=${club.id}`} className={styles.panelAction}>Build a legends XI →</Link></div>
                </section>
              ) : null}

              {(seasonRows.length || honours.length) ? (
                <section className={styles.panel + ' ' + styles.widePanel} aria-labelledby="history-heading">
                  <div className={styles.panelHead}><div><span className="eyebrow">Club history</span><h2 id="history-heading">Recent seasons and the trophy cabinet</h2></div>{guide ? <Link to={guide.href}>Full guide →</Link> : null}</div>
                  {timeMachineSeason ? <div className={styles.nextChallenge}><span>Time Machine</span><strong>{timeMachineSeason.season} · {timeMachineSeason.title}</strong><Link to={`/design-lab/time-machine?club=${club.id}&season=${timeMachineSeason.season}`}>Open the historical deep dive →</Link></div> : null}
                  <div className={styles.historyGrid}>
                    <div className={styles.historyBlock}>
                      <span>Recent league record</span>
                      {seasonRows.length ? seasonRows.map((season) => <div key={season.season} className={styles.seasonRow}><strong>{season.season}</strong><span>{season.position ? `${season.position}${season.position === 1 ? 'st' : season.position === 2 ? 'nd' : season.position === 3 ? 'rd' : 'th'}` : '—'}</span><span>{season.points ?? '—'} pts</span><span>{season.wins ?? '—'}–{season.draws ?? '—'}–{season.losses ?? '—'}</span><small>{season.seasonComplete ? 'Final' : 'Partial source'}</small></div>) : <p className={styles.panelNote}>No mapped league season is recorded for this club yet.</p>}
                    </div>
                    <div className={styles.historyBlock}>
                      <span>Recorded honours</span>
                      {honours.length ? honours.map((honour) => <div key={honour.competition} className={styles.honourRow}><strong>{honour.count}×</strong><span>{honour.competition}</span><small>{honour.type || 'recorded'}</small></div>) : <p className={styles.panelNote}>No club honours are recorded in the current source.</p>}
                    </div>
                  </div>
                  <p className={styles.panelNote}>League records from OpenFootball (CC0); incomplete seasons are labelled. Honours are source rows, not a definitive medal count.</p>
                </section>
              ) : null}

              <section className={styles.panel + ' ' + styles.widePanel} aria-labelledby="progress-heading">
                <div className={styles.panelHead}>
                  <div><span className="eyebrow">Your progress</span><h2 id="progress-heading">Pick up where you left off</h2></div>
                  <span className={styles.privacyTag}>Saved in this browser</span>
                </div>
                <div className={styles.progressGrid}>
                  <div className={styles.masteryBlock}>
                    <strong>Club Mastery</strong>
                    <p>Three levels about {club.name}. Best scores update locally after each completed round.</p>
                    <div className={styles.levelRows}>
                      {LEVELS.map((level) => {
                        const item = mastery[level.id] || { best: 0, attempts: 0 };
                        return (
                          <Link key={level.id} to={`/play/club-mastery?club=${club.id}`} className={styles.levelRow}>
                            <span><strong>{level.label}</strong><small>{item.attempts ? `${item.attempts} attempt${item.attempts === 1 ? '' : 's'}` : 'Not played yet'}</small></span>
                            <ProgressBar value={item.best || 0} max={level.id === 'beginner' ? 5 : level.id === 'intermediate' ? 7 : 10} />
                            <b>{item.best ? `${item.best}` : '—'}</b>
                          </Link>
                        );
                      })}
                    </div>
                    {nextMastery ? <div className={styles.nextChallenge}><span>Next challenge</span><strong>{nextMastery.label}</strong><Link to={`/play/club-mastery?club=${club.id}`}>Continue the ladder →</Link></div> : <p className={styles.panelNote}>All three levels have a recorded best score. Replay to protect them.</p>}
                  </div>
                  <div className={styles.sideProgress}>
                    <div>
                      <span>Saved XI</span>
                      {xiCount ? <><strong>{xi?.title || 'My FootyCompass XI'}</strong><p>{xiCount} selected · {xi?.formation || '4-3-3'} · saved {xi?.savedAt ? new Date(xi.savedAt).toLocaleDateString('en-GB') : 'locally'}</p></> : <><strong>No saved XI yet</strong><p>Build eleven players and save the lineup in this browser.</p></>}
                      <Link to={xiCount ? '/tools/xi-builder' : `/tools/xi-builder?club=${club.id}`}>{xiCount ? 'Open saved XI →' : 'Build a club XI →'}</Link>
                    </div>
                    <div>
                      <span>Game streaks</span>
                      <p>Daily best <b>{daily?.bestScore ?? '—'}</b> · streak <b>{daily?.best ?? 0}</b></p>
                      <p>Career Guess best <b>{career?.bestScore ?? 0}/100</b> · Mystery Player best <b>{mystery?.bestScore ?? 0}/100</b></p>
                      <Link to="/play">Play all games →</Link>
                    </div>
                  </div>
                </div>
              </section>

              <div className={styles.columns}>
                <section className={styles.panel} aria-labelledby="explore-heading">
                  <div className={styles.panelHead}><div><span className="eyebrow">Next</span><h2 id="explore-heading">Keep exploring</h2></div></div>
                  <div className={styles.linkGrid}>
                    {guide ? <Link to={guide.href}>Fan guide<span>Supporters, songs and matchday culture →</span></Link> : null}
                    <Link to={`/clubs/${club.id}?tab=statistics`}>Club record<span>Honours, seasons and historical coverage →</span></Link>
                    <Link to={`/clubs/${club.id}?tab=players`}>Current, former and legends<span>All three groups with filters →</span></Link>
                    <Link to={`/tools/xi-builder?club=${club.id}`}>Build a club XI<span>Start from this club&apos;s players →</span></Link>
                  </div>
                </section>
                <section className={styles.panel} aria-labelledby="change-heading">
                  <div className={styles.panelHead}><div><span className="eyebrow">Local</span><h2 id="change-heading">Change club</h2></div></div>
                  <p className={styles.changeCopy}>Search another club. Your Club Mastery and XI records stay on this device, attached to the club you played with.</p>
                  <label className={styles.searchLabel}>
                    <span className="sr-only">Search clubs</span>
                    <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a club" />
                  </label>
                  <div className={styles.changeList}>
                    {filtered.slice(0, 6).map((item) => (
                      <button key={item.id} type="button" className={styles.changeChoice} onClick={() => choose(item.id)} disabled={item.id === club.id}>
                        <ClubMark club={item} size={24} />
                        <span>{item.name}</span>
                        <small>{item.id === club.id ? 'Current' : 'Choose'}</small>
                      </button>
                    ))}
                  </div>
                  <button type="button" className={styles.removeButton} onClick={remove}>Remove My Club from this browser</button>
                </section>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
