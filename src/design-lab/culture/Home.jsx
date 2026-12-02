import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../../components/layout/Seo.jsx';
import { getInitials } from '../../data/brand.js';
import { getFormation } from '../../lib/formations.js';
import { getUtcDateKey } from '../../lib/games.js';
import { readJson } from '../../lib/storage.js';
import {
  archiveFeature,
  archiveStories,
  barcelonaGuide,
  cardPlayers,
  homeLedger,
  leagueLeadersDetailed,
  profileClubIds,
  messiStats,
  terraceFeature,
} from './cultureData.js';
import Frame from './Frame.jsx';
import styles from './styles.module.css';

const DAILY_STORAGE_KEY = 'design-lab.culture.daily.v1';

function todayLabel() {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date());
}

function PlayerCard({ item }) {
  return (
    <Link
      to={item.href}
      className={styles.playerCard}
      style={{
        '--card-primary': item.colors.primary,
        '--card-secondary': item.colors.secondary,
      }}
    >
      <div className={styles.cardLabel}>
        <span>Player card</span>
        <span>{item.code}</span>
      </div>
      <div className={`${styles.cardFace} ${item.portrait ? styles.cardFacePhoto : styles.cardFaceType}`}>
        {item.portrait ? (
          <img src={item.portrait} alt={`${item.name} in Argentina kit`} />
        ) : (
          <div className={styles.typeFace} aria-hidden="true">
            <span>{getInitials(item.name)}</span>
            <small>{item.nationCode}</small>
          </div>
        )}
        <span className={styles.cardRole}>{item.roleName}</span>
        <span className={styles.cardNation}>{item.nationCode}</span>
      </div>
      <div className={styles.cardName}>
        <h3>{item.name}</h3>
        <span>{item.nationality} · b. {item.birthYear}</span>
      </div>
      <div className={styles.cardFoot}>
        <span>{item.lastClubName || 'Club not recorded'}</span>
        <span>{item.careerStartYear || '—'}–</span>
      </div>
      <span className={styles.cardLink}>Open player file →</span>
    </Link>
  );
}

function MiniPitch() {
  const slots = getFormation('4-3-3').slots;
  return (
    <div className={styles.miniPitch}>
      <div className={styles.pitchMarks} aria-hidden="true">
        <span className={styles.pitchHalfway} />
        <span className={styles.pitchCircle} />
        <span className={`${styles.pitchBox} ${styles.pitchBoxTop}`} />
        <span className={`${styles.pitchBox} ${styles.pitchBoxBottom}`} />
        {slots.map((slot) => (
          <span
            key={slot.id}
            className={styles.pitchSlot}
            style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
          >
            {slot.label}
          </span>
        ))}
        <span className={styles.pitchFormation}>4–3–3</span>
      </div>
      <div className={styles.pitchCaption}>
        <span>Formation board</span>
        <span>142 players available</span>
        <span className={styles.srOnly}>Open the Starting XI tactics board</span>
      </div>
    </div>
  );
}

export default function CultureHome() {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const saved = readJson(DAILY_STORAGE_KEY, null);
    setCompleted(saved?.dateKey === getUtcDateKey());
  }, []);

  return (
    <Frame active="home">
      <Seo
        title="Football Culture — a FootyCompass design direction"
        description="A programme-inspired football culture direction: cover stories, player cards, club files, a daily game and a working tactics board. Design reference only."
        noindex
      />

      <section className={styles.front}>
        <div className={styles.frontRule}>
          <div className={`${styles.container} ${styles.frontRuleRow}`}>
            <span>Issue 01 / The football culture archive</span>
            <span>Front page · {todayLabel()}</span>
            <span>Design validation · not production</span>
          </div>
        </div>

        <div className={`${styles.container} ${styles.frontGrid}`}>
          <article className={styles.leadStory}>
            <Link to="/design-lab/culture/club" className={`${styles.leadImage} ${styles.photoFrame} ${styles.halftone}`}>
              <img src="/design-lab/camp-nou-interior.jpg" alt="Camp Nou before a Barcelona match" />
              <span className={styles.coverFlag}>Club file · 001</span>
              <span className={styles.photoCredit}>Paolo Costa Baldi · CC BY-SA 3.0</span>
            </Link>
            <div className={styles.leadBody}>
              <div className={styles.leadMeta}>
                <span className={styles.eyebrow}>The cover story</span>
                <span>Barcelona · 7 min read</span>
              </div>
              <h1 className={styles.leadTitle}>
                <span>More than a club.</span>
                <em>And more than a style.</em>
              </h1>
              <p>{barcelonaGuide?.dek || 'Catalan identity, La Masia and a possession game that changed how the world watches football.'}</p>
              <div className={styles.leadFooter}>
                <Link to="/design-lab/culture/club" className={styles.textLink}>Read the Barcelona file <span aria-hidden="true">→</span></Link>
                <span>Words: FootyCompass editorial</span>
              </div>
            </div>
          </article>

          <aside className={styles.frontRail}>
            <article className={styles.featureCard}>
              <div className={styles.cardLabel}>
                <span>Player card · No. 010</span>
                <span>ARG</span>
              </div>
              <div className={styles.featureCardBody}>
                <div className={`${styles.featurePortrait} ${styles.photoFrame} ${styles.halftone}`}>
                  <img src="/design-lab/messi-wc2022.jpg" alt="Lionel Messi in Argentina kit" />
                </div>
                <div className={styles.featureInfo}>
                  <span className={styles.featureKicker}>Argentina · Forward</span>
                  <h2>Lionel <em>Messi</em></h2>
                  <p>Inter Miami · b. 1987</p>
                  <div className={styles.featureStats}>
                    <div><strong>{messiStats.totals.career.apps.toLocaleString('en-GB')}</strong><span>apps</span></div>
                    <div><strong>{messiStats.totals.career.goals.toLocaleString('en-GB')}</strong><span>goals</span></div>
                  </div>
                  <Link to="/design-lab/culture/player" className={styles.featureLink}>Open player file →</Link>
                </div>
              </div>
              <div className={styles.cardFooter}>Photo: Hossein Zohrevand / CC BY 4.0 · Stats: Wikipedia CC BY-SA 4.0</div>
            </article>

            <aside className={styles.dailyPanel}>
              <div className={styles.dailyTop}>
                <span>Today’s game</span>
                <span>Daily No. 001</span>
              </div>
              <h2>Five questions. One shared game.</h2>
              <div className={styles.scoreboard}>
                <div className={styles.scoreDigits}><strong>05</strong><span>questions</span></div>
                <div className={styles.lamps} aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((item) => <span key={item} />)}
                </div>
              </div>
              <p>Career paths, club years and nationalities. Built from the same sourced records as the archive.</p>
              <Link to="/design-lab/culture/game" className={styles.button}>
                {completed ? 'View today’s result' : 'Play the daily'}
              </Link>
              <small>Resets 00:00 UTC · no account</small>
            </aside>
          </aside>
        </div>

        <div className={`${styles.container} ${styles.ledger}`}>
          {homeLedger.map((item) => (
            <div key={item.label} className={styles.ledgerItem}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
          <div className={styles.ledgerNote}>
            <strong>Snapshot</strong>
            <span>29 Nov 2026 · identity & career records</span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.container} ${styles.sectionHead}`}>
          <div>
            <span className={styles.eyebrow}>The register</span>
            <h2>Pick a card. Follow the career.</h2>
          </div>
          <p>Three ways into 142 documented careers. Portraits are licensed editorial images; the type cards are original FootyCompass designs.</p>
        </div>
        <div className={`${styles.container} ${styles.cardGrid}`}>
          {cardPlayers.map((item) => <PlayerCard key={item.id} item={item} />)}
        </div>
      </section>

      <section className={styles.tacticsBand}>
        <div className={`${styles.container} ${styles.tacticsGrid}`}>
          <div className={styles.tacticsCopy}>
            <span className={styles.eyebrow}>Tools / tactics board</span>
            <h2>Pick the XI.<br /><em>Make the argument.</em></h2>
            <p>Seven formations, the full player register and a pitch that behaves like a real tactics board. Choose a position, search the pool and build the team you would actually pick.</p>
            <div className={styles.tacticsSteps}>
              <div><strong>01</strong><span>Pick a formation</span></div>
              <div><strong>02</strong><span>Fill all eleven</span></div>
              <div><strong>03</strong><span>Save or export the XI</span></div>
            </div>
            <Link to="/design-lab/culture/xi" className={styles.button}>Open the tactics board</Link>
          </div>
          <Link to="/design-lab/culture/xi" className={styles.tacticsPreview}>
            <MiniPitch />
            <span className={styles.previewArrow} aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className={styles.archiveSection}>
        <div className={`${styles.container} ${styles.sectionHead}`}>
          <div>
            <span className={styles.eyebrow}>From the archive</span>
            <h2>The game has always left a paper trail.</h2>
          </div>
          <p>Programmes, terraces and old European nights. Real artifacts, sourced and licensed, used as context rather than decoration.</p>
        </div>

        <div className={`${styles.container} ${styles.archiveGrid}`}>
          <article className={styles.programmeFeature}>
            <div className={`${styles.programmeCover} ${styles.photoFrame}`}>
              <img src={archiveFeature.image} alt="Cover of a 1948 Yiewsley versus Berkhamsted football programme" />
              <span className={styles.stamp}>Ephemera</span>
            </div>
            <div className={styles.programmeCopy}>
              <span className={styles.eyebrow}>Archive note · 1948</span>
              <h3>{archiveFeature.title}</h3>
              <p>{archiveFeature.dek}</p>
              <p className={styles.smallCopy}>{archiveFeature.body}</p>
              <Link to={archiveFeature.href} className={styles.textLink}>{archiveFeature.linkLabel} <span aria-hidden="true">→</span></Link>
              <p className={styles.mediaCaption}>{archiveFeature.caption}</p>
            </div>
          </article>

          <div className={styles.archiveRail}>
            <article className={styles.terraceFeature}>
              <div className={`${styles.terraceImage} ${styles.photoFrame} ${styles.halftone}`}>
                <img src={terraceFeature.image} alt="A packed terrace crowd at Helsinki Olympic Stadium in the 1950s" />
              </div>
              <div className={styles.terraceCopy}>
                <span className={styles.eyebrow}>Terrace archive</span>
                <h3>{terraceFeature.title}</h3>
                <p>{terraceFeature.dek}</p>
                <p className={styles.mediaCaption}>{terraceFeature.caption}</p>
              </div>
            </article>

            <div className={styles.archiveLinks}>
              {archiveStories.map((story) => {
                const image = story.slug === 'european-cup-to-champions-league'
                  ? '/design-lab/culture/wembley-1956.jpg'
                  : null;
                return (
                  <Link key={story.slug} to={story.href} className={styles.archiveRow}>
                    {image ? (
                      <span className={styles.archiveThumb}><img src={image} alt="Wembley Stadium interior in 1956" /></span>
                    ) : (
                      <span className={`${styles.archiveThumb} ${styles.archiveThumbType}`} aria-hidden="true">FC</span>
                    )}
                    <span className={styles.archiveRowBody}>
                      <small>{story.category} · {story.readingTime} min</small>
                      <strong>{story.title}</strong>
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.recordSection}`}>
        <div className={`${styles.container} ${styles.sectionHead}`}>
          <div>
            <span className={styles.eyebrow}>The record book</span>
            <h2>La Liga, in titles.</h2>
          </div>
          <p>Title counts from the recorded Wikidata snapshot. Seasons outside our coverage are not shown.</p>
        </div>
        <div className={`${styles.container} ${styles.recordGrid}`}>
          <div className={styles.recordTableWrap}>
            <table className={`${styles.dataTable} ${styles.recordTable}`}>
              <thead>
                <tr><th>Rank</th><th>Club</th><th>Titles</th><th>Most recent recorded</th></tr>
              </thead>
              <tbody>
                {leagueLeadersDetailed.map((leader, index) => (
                  <tr key={leader.clubId}>
                    <td>{String(index + 1).padStart(2, '0')}</td>
                    <td>{leader.clubId === 'barcelona' ? <Link to="/design-lab/culture/club" className={styles.tableLink}>{leader.name}</Link> : profileClubIds.has(leader.clubId) ? <Link to={`/clubs/${leader.clubId}`} className={styles.tableLink}>{leader.name}</Link> : leader.name}</td>
                    <td>{leader.count}</td>
                    <td className={styles.recordSeason}>{leader.latest}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={styles.sourceNote}>Coverage note: Barcelona and Real Madrid title seasons come from the club records; other rows show the recorded honour count. This is not a complete historical league table.</p>
          </div>

          <aside className={styles.clubIndex}>
            <div className={styles.clubIndexHead}>
              <span className={styles.eyebrow}>Club files</span>
              <span>3 of 41</span>
            </div>
            {[
              { id: 'barcelona', club: 'Barcelona', meta: 'La Liga · Camp Nou', code: 'FCB', accent: '#a50044' },
              { id: 'liverpool', club: 'Liverpool', meta: 'Premier League · Anfield', code: 'LIV', accent: '#c8102e' },
              { id: 'boca-juniors', club: 'Boca Juniors', meta: 'La Bombonera · Buenos Aires', code: 'BOC', accent: '#003399' },
            ].map((item) => (
              <Link key={item.id} to={`/design-lab/culture/club?club=${item.id}`} className={styles.clubIndexRow}>
                <span className={styles.clubMonogram} style={{ background: item.accent }}>{item.code}</span>
                <span><strong>{item.club}</strong><small>{item.meta}</small></span>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
            <p className={styles.clubIndexNote}>Each club file takes its colour and voice from the club, within one shared programme system.</p>
            <Link to="/explore/clubs" className={styles.textLink}>All 41 club profiles <span aria-hidden="true">→</span></Link>
          </aside>
        </div>
      </section>
    </Frame>
  );
}
