import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import PlayerSelect from '../components/ui/PlayerSelect.jsx';
import PlayerMark from '../components/ui/PlayerMark.jsx';
import ClubMark from '../components/ui/ClubMark.jsx';
import Badge from '../components/ui/Badge.jsx';
import { Button } from '../components/ui/Button.jsx';
import ConnectionBoard from '../components/football/ConnectionBoard.jsx';
import {
  findConnection,
  getPlayer,
  getPlayerClubs,
  getSharedClubPlayers,
  getTeammateOverlaps,
  players,
} from '../lib/football.js';
import styles from '../styles/connections.module.css';

function ResultCard({ result }) {
  if (!result) return null;
  if (result.type === 'teammates') {
    const first = result.sharedClubs.find((item) => item.overlap) || result.sharedClubs[0];
    return (
      <div className={styles.resultCard}>
        <div className={styles.resultHead}>
          <Badge tone="lime">Direct connection</Badge>
          <span>Documented overlap</span>
        </div>
        <h3>{result.a.name} & {result.b.name}</h3>
        <p>Their careers overlap at {first.clubName}{first.overlap ? ` from ${first.overlap.start.getUTCFullYear()} to ${first.overlap.end.getUTCFullYear()}` : ''}.</p>
        <div className={styles.resultMarks}>
          <PlayerMark player={result.a} club={first.club} size="md" />
          <span className={styles.resultLine} aria-hidden="true" />
          <ClubMark club={first.club || { name: first.clubName }} size={56} />
          <span className={styles.resultLine} aria-hidden="true" />
          <PlayerMark player={result.b} club={first.club} size="md" />
        </div>
        <div className={styles.resultActions}>
          <Link to={`/players/${result.a.id}`}>{result.a.name} →</Link>
          <Link to={`/players/${result.b.id}`}>{result.b.name} →</Link>
        </div>
      </div>
    );
  }
  if (result.type === 'shared-club') {
    return (
      <div className={styles.resultCard}>
        <div className={styles.resultHead}>
          <Badge tone="warm">Shared club</Badge>
          <span>No dated overlap</span>
        </div>
        <h3>Same badge, different era.</h3>
        <p>{result.a.name} and {result.b.name} share a club in our data, but their documented spells do not overlap. We do not call that a dressing-room connection.</p>
        <ul className={styles.resultList}>
          {result.sharedClubs.map((item) => (
            <li key={item.clubName}>
              <span>{item.clubName}</span>
              <span>{item.mine.start?.slice(0, 4)}–{item.mine.end?.slice(0, 4) || 'present'} vs {item.theirs.start?.slice(0, 4)}–{item.theirs.end?.slice(0, 4) || 'present'}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (result.type === 'two-step') {
    return (
      <div className={styles.resultCard}>
        <div className={styles.resultHead}>
          <Badge tone="outline">Two steps</Badge>
          <span>Linked through a teammate</span>
        </div>
        <h3>{result.a.name} → {result.via.name} → {result.b.name}</h3>
        <p>{result.via.name} has a documented overlap with both players ({result.aClub} and {result.bClub}). That is a real path, but it is not a direct dressing-room connection.</p>
        <div className={styles.resultActions}>
          <Link to={`/players/${result.via.id}`}>{result.via.name} →</Link>
          <Link to={`/connections?player=${result.via.id}`}>Explore that network →</Link>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.resultCard}>
      <div className={styles.resultHead}>
        <Badge tone="ghost">No path</Badge>
        <span>In the current data</span>
      </div>
      <h3>No link found between {result.a.name} and {result.b.name}.</h3>
      <p>They may still be connected through a player or club outside the archive. We do not invent a path to fill the gap.</p>
    </div>
  );
}

export default function ConnectionsPage() {
  const [params, setParams] = useSearchParams();
  const selectedId = params.get('player') || 'lionel-messi';
  const selected = getPlayer(selectedId) || getPlayer('lionel-messi') || players[0];
  const [fromId, setFromId] = useState('lionel-messi');
  const [toId, setToId] = useState('cristiano-ronaldo');
  const [result, setResult] = useState(null);

  const teammates = useMemo(() => getTeammateOverlaps(selected.id), [selected.id]);
  const shared = useMemo(() => getSharedClubPlayers(selected.id), [selected.id]);
  const clubs = useMemo(() => [...new Map(getPlayerClubs(selected).filter((entry) => entry.club).map((entry) => [entry.club.id, entry.club])).values()], [selected]);

  function selectPlayer(id) {
    const next = new URLSearchParams(params);
    if (id) next.set('player', id);
    else next.delete('player');
    setParams(next, { replace: true });
  }

  function runFind(event) {
    event.preventDefault();
    if (!fromId || !toId || fromId === toId) {
      setResult(null);
      return;
    }
    setResult(findConnection(fromId, toId));
  }

  return (
    <>
      <Seo
        title="Football connections — documented teammate overlaps"
        description="Explore football connections computed from dated career spells. See documented teammate overlaps, shared clubs in different eras and a transparent link finder."
        path="/connections"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Football connections — FootyCompass',
          description: 'A connection explorer built from documented career spells.',
          url: 'https://footycompass.com/connections',
        }}
      />

      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Explore', href: '/explore' }, { label: 'Connections' }]} />
          <div className={styles.heroGrid}>
            <div>
              <span className="eyebrow">Explore / connections</span>
              <h1 className={styles.heroTitle}>Football is a web. Pull a thread.</h1>
              <p className={styles.heroLede}>
                A connection is only a teammate overlap when two dated spells at the same club intersect. A shared badge in different eras is shown as exactly that — not as a friendship, a partnership or a claim we cannot support.
              </p>
            </div>
            <div className={styles.selectorCard}>
              <PlayerSelect value={selected.id} onChange={selectPlayer} label="Choose a player" id="connection-player" />
              <div className={styles.selectorSummary}>
                <PlayerMark player={selected} club={clubs[0] || null} size="md" />
                <div>
                  <strong>{selected.name}</strong>
                  <span>{teammates.length} documented overlaps · {clubs.length} clubs</span>
                </div>
              </div>
              <div className={styles.selectorLinks}>
                <Link to={`/players/${selected.id}`}>Open profile →</Link>
                <Link to={`/explore/players`}>All players →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.boardSection}>
        <div className="container">
          <div className={styles.sectionHead}>
            <div>
              <span className="eyebrow">The network</span>
              <h2>{selected.name}’s documented football world.</h2>
            </div>
            <span>{teammates.length} overlap connections</span>
          </div>
          <ConnectionBoard player={selected} teammates={teammates} shared={shared} clubs={clubs} />
          <p className={styles.boardNote}>
            Senior overlap is calculated from the later of the two players’ 18th birthdays, so youth-team spells do not produce false “teammate” claims. Overlap length is measured from the dated spells in Wikidata.
          </p>
        </div>
      </section>

      <section className={styles.findSection}>
        <div className="container">
          <div className={styles.findGrid}>
            <div>
              <span className="eyebrow">Find the link</span>
              <h2 className={styles.findTitle}>Are they connected?</h2>
              <p className={styles.findCopy}>
                Choose two players. The finder checks for a direct overlap, a shared club in different eras, and a two-step path through a documented teammate. It shows the working instead of a yes/no badge.
              </p>
              <form className={styles.findForm} onSubmit={runFind}>
                <PlayerSelect value={fromId} onChange={setFromId} label="First player" id="find-from" />
                <PlayerSelect value={toId} onChange={setToId} label="Second player" id="find-to" />
                <Button type="submit" variant="primary">Find the link</Button>
              </form>
              {fromId === toId ? <p className={styles.findError}>Choose two different players.</p> : null}
            </div>
            <div className={styles.findResult}>
              {result ? <ResultCard result={result} /> : (
                <div className={styles.resultPlaceholder}>
                  <span className={styles.placeholderMark} aria-hidden="true" />
                  <h3>Your result will appear here.</h3>
                  <p>Direct overlaps, shared clubs and two-step paths are all labelled differently. A missing link stays missing.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.explainSection}>
        <div className="container">
          <div className={styles.explainGrid}>
            <div>
              <span className="eyebrow">How it works</span>
              <h2>Three labels, three different claims.</h2>
            </div>
            <div className={styles.explainItems}>
              <div>
                <span>01</span>
                <h3>Documented overlap</h3>
                <p>Both players have a dated spell at the same club that intersects after their 18th birthdays. This is the only label we use for a teammate connection.</p>
              </div>
              <div>
                <span>02</span>
                <h3>Same club, different era</h3>
                <p>The club is shared, but the dates do not overlap. It is a shared history, not a dressing-room relationship.</p>
              </div>
              <div>
                <span>03</span>
                <h3>Two-step path</h3>
                <p>A third player overlaps with both. It is a real path through the data, but it is not a direct connection.</p>
              </div>
            </div>
          </div>
          <div className={styles.explainFoot}>
            <Link to="/sources">Read the data policy and sources →</Link>
            <Link to="/explore/players">Browse the player directory →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
