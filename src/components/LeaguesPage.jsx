import { Link } from 'react-router-dom';
import { DATASET_META } from '../data/datasetMeta';
import { getManifestLeagues } from '../data/contentManifest';
import Seo from './Seo';

export default function LeaguesPage() {
  const leagues = getManifestLeagues().filter((league) => league?.id && league.id !== 'external');

  return (
    <div className="page leagues-page">
      <Seo
        title="Explore leagues — FootyCompass"
        description="Browse football leagues and open verified club and player profiles."
        path="/leagues"
      />
      <header className="page-header">
        <p className="page-header__eyebrow">Explore</p>
        <h1>Leagues</h1>
        <p className="page-header__lead">
          Browse leagues covered in FootyCompass. Each league links to clubs and player profiles where
          data is available. Coverage is based on the current dataset snapshot ({DATASET_META.dataAsOf}
          ).
        </p>
      </header>

      <div className="card-grid">
        {leagues.map((league) => (
          <Link key={league.id} to={`/league/${league.id}`} className="entity-card">
            <h2 className="entity-card__title">{league.name}</h2>
            <p className="entity-card__meta">
              {league.country ? `${league.country} · ` : ''}
              {league.teamCount ?? 0} clubs
              {typeof league.playerCount === 'number' ? ` · ${league.playerCount} players` : ''}
            </p>
          </Link>
        ))}
      </div>

      <section className="profile__section" aria-labelledby="leagues-next">
        <h2 id="leagues-next">Keep exploring</h2>
        <div className="hero__actions">
          <Link to="/browse" className="btn btn--secondary">
            Explore players
          </Link>
          <Link to="/teams" className="btn btn--secondary">
            Explore clubs
          </Link>
          <Link to="/quiz" className="btn btn--primary">
            Take a quiz
          </Link>
        </div>
      </section>
    </div>
  );
}
