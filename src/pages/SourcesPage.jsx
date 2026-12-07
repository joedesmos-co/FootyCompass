import Seo from '../components/layout/Seo.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import { getDatasetStats, META } from '../lib/football.js';
import coverage from '../data/coverageSummary.json';
import styles from '../styles/static.module.css';

const SOURCES = [
  {
    name: 'Wikidata',
    url: 'https://www.wikidata.org/',
    licence: 'CC0 1.0',
    use: 'Player identity, nationality, positions, dated club and national-team spells, club and league metadata, award records and competition winners.',
  },
  {
    name: 'Wikipedia (English)',
    url: 'https://en.wikipedia.org/',
    licence: 'CC BY-SA 4.0',
    use: 'Career-statistics tables for 1,388 players, used for appearances and goals with the source revision recorded. A further 229 players have no usable standard table; their missing values are not treated as zero.',
  },
  {
    name: 'Premier League official statistics and squads',
    url: 'https://www.premierleague.com/',
    licence: 'Official league source; factual attribution. Commercial redistribution permission not confirmed.',
    use: 'Private-beta official Premier League statistics and squads. Commercial redistribution permission is not confirmed; this source is withheld from commercial-safe builds.',
  },
  {
    name: 'La Liga official squad service',
    url: 'https://www.laliga.com/',
    licence: 'Official league source; factual attribution. Commercial redistribution permission not confirmed.',
    use: 'Private-beta La Liga squads and season statistics. Commercial redistribution permission is not confirmed; this source is withheld from commercial-safe builds.',
  },
  {
    name: 'Bundesliga, Ligue 1 and Serie A official pages',
    url: 'https://www.bundesliga.com/',
    licence: 'Official league/club sources; factual attribution.',
    use: 'Dated current squads for 9 Bundesliga, 9 Ligue 1 and 3 Serie A clubs, plus Inter Miami from the club itself.',
  },
  {
    name: 'OpenFootball club-season files',
    url: 'https://github.com/openfootball/football.json',
    licence: 'CC0 1.0',
    use: 'League match records for 423 clubs across 2010–11 to 2025–26 and 32 competition codes. Positions are calculated from those files and labelled where a source season is partial.',
  },
  {
    name: 'OpenFootball World Cup files',
    url: 'https://github.com/openfootball/worldcup',
    licence: 'CC0 1.0',
    use: 'Historical World Cup hosts, final results and match records. The History hub shows the 22 finals from 1930–2022; no player-stat claim is derived from this dataset.',
  },
  {
    name: 'Wikimedia Commons photography',
    url: 'https://commons.wikimedia.org/',
    licence: 'CC0 / CC BY / CC BY-SA',
    use: `${coverage.portraits} licence-checked player portraits and 80 stadium/venue photographs, with author, source and licence recorded in the asset manifest. No official club crests are used.`,
  },
  {
    name: 'Archivo, Instrument Sans, Newsreader, Barlow Condensed',
    url: 'https://fonts.google.com/',
    licence: 'SIL Open Font License 1.1',
    use: 'Self-hosted typefaces. Licence files are included with the font files in /fonts/.',
  },
  {
    name: 'Original FootyCompass graphics',
    url: '/',
    licence: '© FootyCompass',
    use: 'Typographic player marks, club colour monograms, compass identity, layout and editorial illustrations. Official club crests are not used.',
  },
];

export default function SourcesPage() {
  const stats = getDatasetStats();
  return (
    <>
      <Seo
        title="Data sources, licences and corrections"
        description="The FootyCompass data provenance inventory: Wikidata career data, Wikipedia statistics, official league squad sources, OpenFootball records, licensed photography, fonts and known limitations."
        path="/sources"
      />
      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Data sources' }]} />
          <span className="eyebrow">Data provenance</span>
          <h1>Show the source. Show the gaps.</h1>
          <p className={styles.lede}>
            FootyCompass is built from open data and original editorial. This page is the inventory: what we use, how it is licensed, when it was retrieved and what it cannot tell you.
          </p>
        </div>
      </section>

      <section className={styles.body}>
        <div className="container">
          <div className={styles.sourceStats}>
            <div><strong>{stats.players}</strong><span>players</span></div>
            <div><strong>{stats.clubs}</strong><span>club profiles</span></div>
            <div><strong>{stats.leagues}</strong><span>leagues</span></div>
            <div><strong>{stats.spells}</strong><span>dated spells</span></div>
            <div><strong>{META.retrievedAt}</strong><span>retrieval date</span></div>
          </div>

          <div className={styles.contentBlock}>
            <div className={styles.blockHeading}>
              <span className="eyebrow">Source inventory</span>
              <h2>What is in the build.</h2>
            </div>
            <div className={styles.sourceTable}>
              <div className={`${styles.sourceRow} ${styles.sourceHead}`}>
                <span>Source</span><span>Licence</span><span>What it supports</span>
              </div>
              {SOURCES.map((source) => (
                <div key={source.name} className={styles.sourceRow}>
                  <a href={source.url} target={source.url.startsWith('http') ? '_blank' : undefined} rel={source.url.startsWith('http') ? 'noreferrer' : undefined}>{source.name}{source.url.startsWith('http') ? ' ↗' : ''}</a>
                  <span>{source.licence}</span>
                  <span>{source.use}</span>
                </div>
              ))}
            </div>
            <p className={styles.smallNote}>Dataset snapshot: <a href="/data/football.json" download>download football.json</a> (the exact JSON used by the current build, including source QIDs and revision IDs).</p>
          </div>

          <div className={styles.contentBlock}>
            <div className={styles.blockHeading}>
              <span className="eyebrow">How the data is built</span>
              <h2>From a curated seed to a profile.</h2>
            </div>
            <div className={styles.steps}>
              {[
                ['01', 'Curate', 'A hand-written seed list identifies the players, clubs and leagues we intend to cover. We do not auto-generate profiles from search results.'],
                ['02', 'Resolve', 'Names are resolved to Wikidata QIDs. Ambiguous names are checked against the entity description, birth year and career record.'],
                ['03', 'Extract', 'Dated club and national-team spells, positions, nationality, awards and club metadata are extracted. Youth, reserve and college spells are separated from senior careers.'],
                ['04', 'Compute', 'Teammate overlaps are calculated from intersecting spells after both players turn 18. A shared club without an overlap is never labelled a teammate connection.'],
                ['05', 'Publish', 'Profiles and games read the same snapshot. The source QID, revision ID and retrieval date travel with the record.'],
              ].map(([number, title, copy]) => (
                <div key={number} className={styles.step}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={`${styles.contentBlock} ${styles.twoColumnBlock}`}>
            <div>
              <div className={styles.blockHeading}>
                <span className="eyebrow">Known limitations</span>
                <h2>What this dataset is not.</h2>
              </div>
              <ul className={styles.limitationList}>
                <li><strong>Not live.</strong> 60 clubs have a dated official squad snapshot, but there is no live registration feed, fixture feed or transfer news. “Latest season club” is not a current-employment claim.</li>
                <li><strong>Not complete.</strong> Wikidata coverage varies by era, country and gender. If a fact is missing, we leave it missing.</li>
                <li><strong>Current squads are partial.</strong> {coverage.clubsWithSquads} of {coverage.routableClubs || coverage.clubProfiles} club profiles have a dated official squad. A club without one is labelled unverified, not empty.</li>
                <li><strong>No transfer fees.</strong> A spell is a documented association, not a fee. Season appearances and goals come from Wikipedia tables; official Premier League overlays add assists, minutes, starts and cards for 120 players. Other leagues still show unavailable fields as a dash.</li>
                <li><strong>Honours can lag.</strong> Club title counts are based on season winners recorded in Wikidata; player awards are individual records and may be incomplete.</li>
                <li><strong>Limited league scope.</strong> Twelve leagues are profiled. Other competitions appear through clubs and player careers.</li>
                <li><strong>Women’s coverage is smaller.</strong> We include women players and clubs, but the current dataset is not a complete women’s football database. We say so rather than padding it.</li>
                <li><strong>Overlaps are flagged, not guessed.</strong> {META.coverage?.overlappingSpells || 0} spells overlap another club spell in the source. These may be loans, dual registrations or source precision; the timeline labels them rather than asserting a transfer type.</li>
                <li><strong>Conflicts are excluded and listed.</strong> {META.exclusions?.conflictingSpells?.length || 0} conflicting source statements are excluded from the public profiles (including Di Stéfano’s Boca Juniors record and two early magicJack records). The full list is in the dataset report.</li>
                <li><strong>Grounds are curated for profile clubs.</strong> Wikidata’s first stadium or city value can be historical. For the {stats.clubs} profile clubs, the displayed ground and city are curated; the source still provides the club identity and honours.</li>
                <li><strong>Photography is broad but not complete.</strong> {coverage.portraits} of {coverage.players} core players have a licence-checked portrait; {coverage.players - coverage.portraits} use an original type fallback. Stadium photography covers 55 club profiles.</li>
                <li><strong>Official crests are excluded.</strong> Club identity is represented with original colour monograms. The approved visual reference used official crests; commercial crest permissions are not currently recorded.</li>
              </ul>
            </div>
            <div>
              <div className={styles.blockHeading}>
                <span className="eyebrow">Corrections and freshness</span>
                <h2>How to challenge a record.</h2>
              </div>
              <div className={styles.proseSmall}>
                <p>
                  Every entity links to its Wikidata QID and the revision used at retrieval. If a statement is wrong, the most useful correction includes the entity URL, the statement, and a reliable source. We review the source before changing the public record.
                </p>
                <p>
                  The dataset is a static snapshot, not a live feed. Rebuilding is a deliberate act: we retrieve a new snapshot, check coverage and thin entities, and update the visible retrieval date. We do not silently overwrite a record without changing its provenance.
                </p>
                <p>
                  Advertising is not currently enabled. If it is introduced, consent and privacy requirements will be addressed before any non-essential tracking is added.
                </p>
                <a href="https://github.com/joedesmos-co/FootyCompass/issues" target="_blank" rel="noreferrer" className={styles.sourceLink}>Report a data issue ↗</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
