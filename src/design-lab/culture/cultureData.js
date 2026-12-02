import {
  formatSpellRange,
  getClub,
  getClubPlayers,
  getClubProfileClubs,
  getPlayer,
  roleLabel,
} from '../../lib/football.js';
import { getClubGuide, historyFeatures } from '../../content/articles.js';
import { getClubCode, getClubColors } from '../../data/brand.js';
import { laLigaLeaders, messiStats } from '../demoData.js';

export { messiStats };

export const messi = getPlayer('lionel-messi');
export const barcelona = getClub('barcelona');
export const barcelonaGuide = getClubGuide('barcelona');
export const barcelonaRecord = messiStats.clubTotals.find((club) => club.clubId === 'barcelona');

const FOUNDING = {
  barcelona: 1899,
  liverpool: 1892,
  'boca-juniors': 1905,
};

const CLUB_FILE_IDS = ['barcelona', 'liverpool', 'boca-juniors'];

export const clubFileIds = CLUB_FILE_IDS;
export const profileClubIds = new Set(getClubProfileClubs().map((club) => club.id));

export const cardPlayers = ['lionel-messi', 'marta', 'erling-haaland']
  .map((id) => {
    const player = getPlayer(id);
    if (!player) return null;
    const lastClub = player.lastClubId ? getClub(player.lastClubId) : null;
    return {
      id: player.id,
      player,
      name: player.name,
      nationality: player.nationality,
      nationCode: (player.nationality || 'FC').slice(0, 3).toUpperCase(),
      role: player.role,
      roleName: roleLabel(player.role),
      birthYear: player.birthYear,
      careerStartYear: player.careerStartYear,
      lastClub,
      lastClubName: player.lastClubName,
      colors: getClubColors(lastClub || player.id),
      code: lastClub ? getClubCode(lastClub) : 'FC',
      portrait: player.id === 'lionel-messi' ? '/design-lab/messi-wc2022.jpg' : null,
      href: player.id === 'lionel-messi' ? '/design-lab/culture/player' : `/players/${player.id}`,
    };
  })
  .filter(Boolean);

function squadFor(club) {
  return getClubPlayers(club)
    .map((player) => {
      const spell = player.spells.find((item) => item.clubId === club.id);
      return {
        id: player.id,
        player,
        name: player.name,
        role: player.role,
        roleName: roleLabel(player.role),
        nationality: player.nationality,
        birthYear: player.birthYear,
        birthLabel: player.birthYear ? `b. ${player.birthYear}` : '—',
        spell,
        spellLabel: spell ? formatSpellRange(spell) : 'Spell not dated',
        href: player.id === 'lionel-messi' ? '/design-lab/culture/player' : `/players/${player.id}`,
      };
    })
    .sort((a, b) => {
      const aStart = a.spell?.start || '';
      const bStart = b.spell?.start || '';
      if (aStart !== bStart) return bStart.localeCompare(aStart);
      return a.name.localeCompare(b.name);
    });
}

function titlesFor(club) {
  return (club.honours || [])
    .map((honour) => {
      const seasons = [...(honour.seasons || [])].sort((a, b) => (b.year || 0) - (a.year || 0));
      return {
        competition: honour.competition,
        type: honour.type,
        count: honour.count,
        seasons,
        latest: seasons[0]?.label || null,
      };
    })
    .sort((a, b) => b.count - a.count);
}

export function getClubFile(id) {
  const club = getClub(id) || barcelona;
  const squad = squadFor(club);
  const honours = titlesFor(club);
  const roleCounts = squad.reduce((counts, player) => {
    counts[player.role] = (counts[player.role] || 0) + 1;
    return counts;
  }, {});
  return {
    id: club.id,
    club,
    name: club.name,
    shortName: club.shortName || club.name,
    guide: getClubGuide(club.id),
    colors: getClubColors(club),
    code: getClubCode(club),
    country: club.country,
    city: club.city,
    stadium: club.stadium,
    league: club.leagueName,
    founded: FOUNDING[club.id] || null,
    squad,
    squadPreview: squad.slice(0, 8),
    roleCounts,
    honours,
    titleCount: honours.reduce((total, honour) => total + (honour.count || 0), 0),
    recordPlayer: club.id === 'barcelona' ? barcelonaRecord : null,
    stadiumPhoto: club.id === 'barcelona' ? '/design-lab/camp-nou-aerial.jpg' : null,
  };
}

export const clubFiles = CLUB_FILE_IDS.map(getClubFile);

export const archiveFeature = {
  title: 'The programme was the internet.',
  dek: 'A teamsheet, a ground guide, a few adverts and a captain’s notes, folded into a coat pocket. Before the feed, this was how football told you what was happening.',
  image: '/design-lab/culture/programme-1948.jpg',
  caption: 'Yiewsley v Berkhamsted, Spartan League, 3 April 1948. Official programme, price 2d. Public domain.',
  body: 'The 1948 cover is ordinary, which is what makes it useful. It lists the clubs, the league, the kick-off time, the officials and the people who ran the gate. It is a matchday record and a piece of local advertising at the same time. Football culture has always been both.',
  href: '/learn',
  linkLabel: 'Browse the Learn archive',
};

export const terraceFeature = {
  title: 'The stands are part of the record.',
  dek: 'A crowd is not background. It is the reason the fixture exists, the atmosphere the archive is trying to explain, and the part of football that no dataset can fully hold.',
  image: '/design-lab/culture/terrace-crowd.jpg',
  caption: 'Terrace crowd at Helsinki Olympic Stadium, 1950s. Väinö Kannisto / Helsinki City Museum / CC BY 4.0.',
};

export const europeanFeature = historyFeatures.find((item) => item.slug === 'european-cup-to-champions-league') || null;
export const numberTenFeature = historyFeatures.find((item) => item.slug === 'number-ten') || null;
export const womensFeature = historyFeatures.find((item) => item.slug === 'womens-football') || null;

export const archiveStories = [europeanFeature, numberTenFeature, womensFeature].filter(Boolean);

export const homeLedger = [
  { value: '142', label: 'Players in the register' },
  { value: '41', label: 'Club files' },
  { value: '9', label: 'Competitions' },
  { value: '715', label: 'Dated career spells' },
];

export const leagueLeaders = laLigaLeaders;

export const leagueLeadersDetailed = laLigaLeaders.map((leader) => {
  const club = getClub(leader.clubId);
  const honour = club?.honours?.find((item) => item.competition === 'La Liga');
  const latest = [...(honour?.seasons || [])].sort((a, b) => (b.year || 0) - (a.year || 0))[0]?.label || 'Recorded';
  return { ...leader, latest };
});

export const playerSeasonOptions = messiStats.seasons;
export const latestSeason = messiStats.seasons[0];

export const playerHonours = messiStats.honours;

export const playerCareerPath = [
  ...(messi?.development || []).map((item) => ({
    clubName: item.clubName,
    range: `${item.start?.slice(0, 4) || ''}–${item.end?.slice(0, 4) || ''}`,
    type: 'Development',
  })),
  ...(messi?.spells || []).map((spell) => ({
    clubId: spell.clubId,
    clubName: spell.clubName,
    range: formatSpellRange(spell),
    type: spell.ongoing ? 'Last recorded spell' : 'Senior spell',
    ongoing: Boolean(spell.ongoing),
  })),
];

export const dataNotes = {
  fixture: 'Season numbers are a design fixture from Wikipedia’s Lionel Messi career statistics table, retrieved 30 November 2026 and updated through the match played 27 November 2026. This is not the site-wide stats pipeline.',
  identity: 'Identity, club path and squad coverage come from the FootyCompass dataset, built from Wikidata CC0 records. A documented spell is not a current registration.',
  squads: 'Squad lists are coverage snapshots across recorded spells. They are not current squads, transfer lists or complete historical rosters.',
  honours: 'Honours and title seasons are the coverage recorded in the dataset. They are a snapshot, not an official complete honours history.',
  imagery: 'Photography is used under the licences recorded in the asset manifest. No club crests or league logos are used as assets.',
};
