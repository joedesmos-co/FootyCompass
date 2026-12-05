import fs from 'node:fs/promises';
import path from 'node:path';
import { playerSeeds, leagueSeeds, competitionSeeds, qidOverrides } from './data/seeds.mjs';
import { squadPlayerSeeds, squadPlayerQidOverrides } from './data/squad-player-seeds.mjs';
import { enrichedSquadPlayerSeeds, enrichedSquadPlayerQidOverrides } from './data/enriched-squad-seeds.mjs';

const ROOT = process.cwd();
const seenSeedSlugs = new Set();
const allPlayerSeeds = [...playerSeeds, ...squadPlayerSeeds, ...enrichedSquadPlayerSeeds].filter(([_name, slug]) => {
  if (seenSeedSlugs.has(slug)) return false;
  seenSeedSlugs.add(slug);
  return true;
});
const allQidOverrides = { ...qidOverrides, ...squadPlayerQidOverrides, ...enrichedSquadPlayerQidOverrides };

const CACHE_DIR = path.join(ROOT, '.cache', 'wikidata');
const OUT_FILE = path.join(ROOT, 'src', 'data', 'football.json');
const REPORT_FILE = path.join(ROOT, 'scripts', 'data', 'dataset-report.json');
const RETRIEVED_AT = '2026-11-29';
const RESOLVED_CACHE_FILE = path.join(ROOT, 'scripts', 'data', 'resolved-players.json');
let resolvedCache = {};
try {
  resolvedCache = JSON.parse(await fs.readFile(RESOLVED_CACHE_FILE, 'utf8'));
} catch {
  resolvedCache = {};
}
const USER_AGENT = 'FootyCompassRebirth/1.0 (https://footycompass.com; data build)';
const API = 'https://www.wikidata.org/w/api.php';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const uniq = (arr) => [...new Set(arr)];

function normSlug(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[øØ]/g, 'o')
    .replace(/[đĐ]/g, 'd')
    .replace(/&/g, ' and ')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-');
}

const CLUB_SLUG_OVERRIDES = {
  'FC Barcelona': 'barcelona',
  'Real Madrid Club de Fútbol': 'real-madrid',
  'Manchester United F.C.': 'manchester-united',
  'Manchester City F.C.': 'manchester-city',
  'Liverpool F.C.': 'liverpool',
  'Arsenal F.C.': 'arsenal',
  'Chelsea F.C.': 'chelsea',
  'Tottenham Hotspur F.C.': 'tottenham-hotspur',
  'Paris Saint-Germain FC': 'paris-saint-germain',
  'FC Bayern Munich': 'bayern-munich',
  'Borussia Dortmund': 'borussia-dortmund',
  'Juventus FC': 'juventus',
  'AC Milan': 'ac-milan',
  'Inter Milan': 'inter-milan',
  'SSC Napoli': 'napoli',
  'AS Roma': 'roma',
  'S.S. Lazio': 'lazio',
  'AFC Ajax': 'ajax',
  'PSV Eindhoven': 'psv',
  'Feyenoord': 'feyenoord',
  'S.L. Benfica': 'benfica',
  'FC Porto': 'porto',
  'Sporting CP': 'sporting-cp',
  'Inter Miami CF': 'inter-miami',
  'LA Galaxy': 'la-galaxy',
  'Los Angeles FC': 'los-angeles-fc',
  'Orlando Pride': 'orlando-pride',
  'Portland Thorns FC': 'portland-thorns',
  'Olympique Lyonnais': 'lyon',
  'Olympique Lyonnais Féminin': 'lyon-feminin',
  'FC Barcelona Femení': 'barcelona-femeni',
  'Chelsea Women': 'chelsea-women',
  'Manchester City Women': 'manchester-city-women',
  'Arsenal Women': 'arsenal-women',
  'Paris Saint-Germain Féminine': 'paris-saint-germain-feminine',
  'VfL Wolfsburg': 'wolfsburg',
  'Olympique de Marseille': 'marseille',
  'AS Monaco FC': 'monaco',
  'Lille OSC': 'lille',
  'Bayer 04 Leverkusen': 'bayer-leverkusen',
  'RB Leipzig': 'rb-leipzig',
  'Eintracht Frankfurt': 'eintracht-frankfurt',
  'Borussia Mönchengladbach': 'borussia-monchengladbach',
  'VfB Stuttgart': 'vfb-stuttgart',
  'Atlético Madrid': 'atletico-madrid',
  'Sevilla FC': 'sevilla',
  'Real Betis': 'real-betis',
  'Valencia CF': 'valencia',
  'Villarreal CF': 'villarreal',
  'Athletic Bilbao': 'athletic-bilbao',
  'Real Sociedad': 'real-sociedad',
  'Newcastle United F.C.': 'newcastle-united',
  'Aston Villa F.C.': 'aston-villa',
  'Everton F.C.': 'everton',
  'West Ham United F.C.': 'west-ham-united',
  'Leeds United F.C.': 'leeds-united',
  'Leicester City F.C.': 'leicester-city',
  'Nottingham Forest F.C.': 'nottingham-forest',
  'Brighton & Hove Albion F.C.': 'brighton',
  'Crystal Palace F.C.': 'crystal-palace',
  'Fulham F.C.': 'fulham',
  'Wolverhampton Wanderers F.C.': 'wolves',
  'AFC Bournemouth': 'bournemouth',
  'Brentford F.C.': 'brentford',
  'Burnley F.C.': 'burnley',
  'Sunderland A.F.C.': 'sunderland',
  'Celtic F.C.': 'celtic',
  'Rangers F.C.': 'rangers',
  'Galatasaray S.K.': 'galatasaray',
  'Fenerbahçe S.K.': 'fenerbahce',
  'Beşiktaş J.K.': 'besiktas',
  'Boca Juniors': 'boca-juniors',
  'River Plate': 'river-plate',
  'Santos FC': 'santos',
  'Clube de Regatas do Flamengo': 'flamengo',
  'Sociedade Esportiva Palmeiras': 'palmeiras',
  'Sport Club Corinthians Paulista': 'corinthians',
  'São Paulo FC': 'sao-paulo',
  'Grêmio FBPA': 'gremio',
  'Sport Club Internacional': 'internacional',
  'Clube Atlético Mineiro': 'atletico-mineiro',
  'Cruzeiro Esporte Clube': 'cruzeiro',
  'Club de Regatas Vasco da Gama': 'vasco-da-gama',
  'Botafogo de Futebol e Regatas': 'botafogo',
  'Fluminense FC': 'fluminense',
  'Esporte Clube Bahia': 'bahia',
  'Sporting Kansas City': 'sporting-kansas-city',
  'Seattle Sounders FC': 'seattle-sounders',
  'Atlanta United FC': 'atlanta-united',
  'Toronto FC': 'toronto-fc',
  'New York City FC': 'new-york-city-fc',
  'New York Red Bulls': 'new-york-red-bulls',
  'Chicago Fire FC': 'chicago-fire',
  'Columbus Crew': 'columbus-crew',
  'Philadelphia Union': 'philadelphia-union',
  'New England Revolution': 'new-england-revolution',
  'D.C. United': 'dc-united',
  'FC Cincinnati': 'fc-cincinnati',
  'Nashville SC': 'nashville-sc',
  'Austin FC': 'austin-fc',
  'Charlotte FC': 'charlotte-fc',
  'Minnesota United FC': 'minnesota-united',
  'Houston Dynamo FC': 'houston-dynamo',
  'FC Dallas': 'fc-dallas',
  'Colorado Rapids': 'colorado-rapids',
  'Real Salt Lake': 'real-salt-lake',
  'San Jose Earthquakes': 'san-jose-earthquakes',
  'Vancouver Whitecaps FC': 'vancouver-whitecaps',
  'CF Montréal': 'cf-montreal',
  'St. Louis City SC': 'st-louis-city',
  'San Diego FC': 'san-diego-fc',
  'Portland Timbers': 'portland-timbers',
  'VfL Bochum': 'vfl-bochum',
  '1. FC Union Berlin': 'union-berlin',
  'SC Freiburg': 'freiburg',
  'TSG 1899 Hoffenheim': 'hoffenheim',
  'FC Augsburg': 'augsburg',
  '1. FSV Mainz 05': 'mainz',
  'SV Werder Bremen': 'werder-bremen',
  'FC St. Pauli': 'st-pauli',
  '1. FC Heidenheim': 'heidenheim',
  'Holstein Kiel': 'holstein-kiel',
  'FC Internazionale Milano': 'inter-milan',
  'ACF Fiorentina': 'fiorentina',
  'Atalanta BC': 'atalanta',
  'Bologna FC 1909': 'bologna',
  'Torino FC': 'torino',
  'US Lecce': 'lecce',
  'Parma Calcio 1913': 'parma',
  'Cagliari Calcio': 'cagliari',
  'Genoa CFC': 'genoa',
  'Hellas Verona FC': 'verona',
  'Udinese Calcio': 'udinese',
  'US Sassuolo Calcio': 'sassuolo',
  'Como 1907': 'como',
  'AC Monza': 'monza',
  'Empoli FC': 'empoli',
  'Frosinone Calcio': 'frosinone',
  'US Salernitana 1919': 'salernitana',
  'Real Oviedo': 'real-oviedo',
  'Girona FC': 'girona',
  'RCD Mallorca': 'mallorca',
  'CA Osasuna': 'osasuna',
  'Getafe CF': 'getafe',
  'Rayo Vallecano': 'rayo-vallecano',
  'RC Celta de Vigo': 'celta-vigo',
  'RCD Espanyol': 'espanyol',
  'Deportivo Alavés': 'alaves',
  'UD Las Palmas': 'las-palmas',
  'CD Leganés': 'leganes',
  'Levante UD': 'levante',
  'Elche CF': 'elche',
  'Real Valladolid': 'real-valladolid',
  'FC Nantes': 'nantes',
  'Stade Rennais F.C.': 'rennes',
  'OGC Nice': 'nice',
  'RC Lens': 'lens',
  'Stade de Reims': 'reims',
  'Montpellier HSC': 'montpellier',
  'RC Strasbourg Alsace': 'strasbourg',
  'Stade Brestois 29': 'brest',
  'Toulouse FC': 'toulouse',
  'AJ Auxerre': 'auxerre',
  'Angers SCO': 'angers',
  'Le Havre AC': 'le-havre',
  'AS Saint-Étienne': 'saint-etienne',
  'FC Metz': 'metz',
  'FC Lorient': 'lorient',
  'Paris FC': 'paris-fc',
  'AZ Alkmaar': 'az-alkmaar',
  'FC Twente': 'twente',
  'FC Utrecht': 'utrecht',
  'SC Heerenveen': 'heerenveen',
  'NEC Nijmegen': 'nec-nijmegen',
  'Go Ahead Eagles': 'go-ahead-eagles',
  'Sparta Rotterdam': 'sparta-rotterdam',
  'FC Groningen': 'groningen',
  'Vitesse Arnhem': 'vitesse',
  'SC Braga': 'braga',
  'Vitória S.C.': 'vitoria-guimaraes',
  'Rio Ave F.C.': 'rio-ave',
  'FC Famalicão': 'famalicao',
  'Boavista F.C.': 'boavista',
  'Gil Vicente F.C.': 'gil-vicente',
  'Casa Pia AC': 'casa-pia',
  'Estoril Praia': 'estoril',
  'Moreirense F.C.': 'moreirense',
  'Arouca': 'arouca',
  'Portimonense S.C.': 'portimonense',
  'Santa Clara': 'santa-clara',
  'Farense': 'farense',
  'Nacional': 'nacional-madeira',
  'S.C. Corinthians Paulista': 'corinthians',
  'U.C. Sampdoria': 'sampdoria',
  'OL Lyonnes': 'lyon-feminin',
  'Hamburger SV': 'hamburger-sv',
  'Feyenoord Rotterdam': 'feyenoord',
  'SS Lazio': 'lazio',
  'Al Sadd Sports Club': 'al-sadd',
  'Santos F.C.': 'santos',
  'Club de Fútbol Monterrey': 'monterrey',
};


const SPELL_EXCLUSIONS = {
  'alfredo-di-stefano': [
    { qid: 'Q170703', reason: 'Wikidata places Di Stéfano at Boca Juniors in the same years as his documented River Plate career. The conflicting statement is excluded pending source review.' },
  ],
  'mia-hamm': [
    { qid: 'Q312181', reason: 'The magicJack statement appears to conflate the later franchise with Washington Freedom. No magicJack spell is included for Mia Hamm.' },
  ],
  'abby-wambach': [
    { qid: 'Q312181', before: '2005-01-01', reason: 'The early magicJack statement appears to be a franchise-history conflation. The 2011 spell is kept; the 2002–04 record is excluded.' },
  ],
};

const CLUB_META_OVERRIDES = {
  'real-madrid': { city: "Madrid", country: "Spain", stadium: "Santiago Bernabéu" },
  'barcelona': { city: "Barcelona", country: "Spain", stadium: "Camp Nou" },
  'ac-milan': { city: "Milan", country: "Italy", stadium: "San Siro" },
  'inter-milan': { city: "Milan", country: "Italy", stadium: "San Siro" },
  'paris-saint-germain': { city: "Paris", country: "France", stadium: "Parc des Princes" },
  'manchester-united': { city: "Manchester", country: "England", stadium: "Old Trafford" },
  'manchester-city': { city: "Manchester", country: "England", stadium: "Etihad Stadium" },
  'chelsea': { city: "London", country: "England", stadium: "Stamford Bridge" },
  'tottenham-hotspur': { city: "London", country: "England", stadium: "Tottenham Hotspur Stadium" },
  'arsenal': { city: "London", country: "England", stadium: "Emirates Stadium" },
  'liverpool': { city: "Liverpool", country: "England", stadium: "Anfield" },
  'bayern-munich': { city: "Munich", country: "Germany", stadium: "Allianz Arena" },
  'borussia-dortmund': { city: "Dortmund", country: "Germany", stadium: "Signal Iduna Park" },
  'juventus': { city: "Turin", country: "Italy", stadium: "Allianz Stadium" },
  'napoli': { city: "Naples", country: "Italy", stadium: "Stadio Diego Armando Maradona" },
  'roma': { city: "Rome", country: "Italy", stadium: "Stadio Olimpico" },
  'lazio': { city: "Rome", country: "Italy", stadium: "Stadio Olimpico" },
  'fiorentina': { city: "Florence", country: "Italy", stadium: "Stadio Artemio Franchi" },
  'sampdoria': { city: "Genoa", country: "Italy", stadium: "Stadio Luigi Ferraris" },
  'ajax': { city: "Amsterdam", country: "Netherlands", stadium: "Johan Cruyff Arena" },
  'psv': { city: "Eindhoven", country: "Netherlands", stadium: "Philips Stadion" },
  'feyenoord': { city: "Rotterdam", country: "Netherlands", stadium: "De Kuip" },
  'groningen': { city: "Groningen", country: "Netherlands", stadium: "Euroborg" },
  'benfica': { city: "Lisbon", country: "Portugal", stadium: "Estádio da Luz" },
  'sporting-cp': { city: "Lisbon", country: "Portugal", stadium: "Estádio José Alvalade" },
  'flamengo': { city: "Rio de Janeiro", country: "Brazil", stadium: "Maracanã" },
  'corinthians': { city: "São Paulo", country: "Brazil", stadium: "Neo Química Arena" },
  'sao-paulo': { city: "São Paulo", country: "Brazil", stadium: "MorumBIS" },
  'palmeiras': { city: "São Paulo", country: "Brazil", stadium: "Allianz Parque" },
  'fluminense': { city: "Rio de Janeiro", country: "Brazil", stadium: "Maracanã" },
  'vasco-da-gama': { city: "Rio de Janeiro", country: "Brazil", stadium: "São Januário" },
  'santos': { city: "Santos", country: "Brazil", stadium: "Vila Belmiro" },
  'gremio': { city: "Porto Alegre", country: "Brazil", stadium: "Arena do Grêmio" },
  'internacional': { city: "Porto Alegre", country: "Brazil", stadium: "Beira-Rio" },
  'cruzeiro': { city: "Belo Horizonte", country: "Brazil", stadium: "Mineirão" },
  'atletico-mineiro': { city: "Belo Horizonte", country: "Brazil", stadium: "Arena MRV" },
  'bahia': { city: "Salvador", country: "Brazil", stadium: "Arena Fonte Nova" },
  'boca-juniors': { city: "Buenos Aires", country: "Argentina", stadium: "La Bombonera" },
  'inter-miami': { city: "Fort Lauderdale", country: "United States", stadium: "Chase Stadium" },
  'la-galaxy': { city: "Carson", country: "United States", stadium: "Dignity Health Sports Park" },
  'new-york-city-fc': { city: "New York", country: "United States", stadium: "Yankee Stadium" },
  'new-york-cosmos': { city: "New York", country: "United States", stadium: null },
  'lyon-feminin': { city: "Lyon", country: "France", stadium: "Groupama Stadium" },
  'seattle-reign': { city: "Seattle", country: "United States", stadium: "Lumen Field" },
  'western-new-york-flash': { city: "Rochester, New York", country: "United States", stadium: null },
  'magicjack': { city: "Boca Raton, Florida", country: "United States", stadium: null },
  'bayer-leverkusen': { city: "Leverkusen", country: "Germany", stadium: "BayArena" },
  'sevilla': { city: "Seville", country: "Spain", stadium: "Ramón Sánchez-Pizjuán" },
  'real-sociedad': { city: "San Sebastián", country: "Spain", stadium: "Reale Arena" },
  'atletico-madrid': { city: "Madrid", country: "Spain", stadium: "Riyadh Air Metropolitano" },
  'real-zaragoza': { city: "Zaragoza", country: "Spain", stadium: "La Romareda" },
  'vissel-kobe': { city: "Kobe", country: "Japan", stadium: "Noevir Stadium Kobe" },
  'al-sadd': { city: "Doha", country: "Qatar", stadium: "Jassim bin Hamad Stadium" },
  'galatasaray': { city: "Istanbul", country: "Turkey", stadium: "Rams Park" },
  'hamburger-sv': { city: "Hamburg", country: "Germany", stadium: "Volksparkstadion" },
  'lille': { city: "Lille", country: "France", stadium: "Stade Pierre-Mauroy" },
  'marseille': { city: "Marseille", country: "France", stadium: "Orange Vélodrome" },
  'monaco': { city: "Monaco", country: "Monaco", stadium: "Stade Louis II" },
  'southampton': { city: "Southampton", country: "England", stadium: "St Mary's Stadium" },
};

function applyClubMeta(club) {
  const meta = CLUB_META_OVERRIDES[club.id];
  if (!meta) {
    // Keep the Wikidata values for clubs without a curated override. They are
    // labelled as source values in the UI and are better than a blank profile.
    club.metaSource = club.stadium || club.city ? 'wikidata' : null;
    return;
  }
  club.city = meta.city;
  club.country = meta.country;
  club.stadium = meta.stadium;
  club.metaSource = 'curated';
}

const CLUB_NAME_OVERRIDES = {
  'FC Barcelona': 'Barcelona',
  'Real Madrid Club de Fútbol': 'Real Madrid',
  'Manchester United F.C.': 'Manchester United',
  'Manchester City F.C.': 'Manchester City',
  'Liverpool F.C.': 'Liverpool',
  'Arsenal F.C.': 'Arsenal',
  'Chelsea F.C.': 'Chelsea',
  'Tottenham Hotspur F.C.': 'Tottenham Hotspur',
  'Paris Saint-Germain FC': 'Paris Saint-Germain',
  'FC Bayern Munich': 'Bayern Munich',
  'Borussia Dortmund': 'Borussia Dortmund',
  'Juventus FC': 'Juventus',
  'AC Milan': 'AC Milan',
  'Inter Milan': 'Inter Milan',
  'FC Internazionale Milano': 'Inter Milan',
  'SSC Napoli': 'Napoli',
  'AS Roma': 'Roma',
  'S.S. Lazio': 'Lazio',
  'AFC Ajax': 'Ajax',
  'PSV Eindhoven': 'PSV',
  'Feyenoord': 'Feyenoord',
  'S.L. Benfica': 'Benfica',
  'FC Porto': 'Porto',
  'Sporting CP': 'Sporting CP',
  'Inter Miami CF': 'Inter Miami',
  'LA Galaxy': 'LA Galaxy',
  'Los Angeles FC': 'LAFC',
  'Orlando Pride': 'Orlando Pride',
  'Portland Thorns FC': 'Portland Thorns',
  'Olympique Lyonnais': 'Lyon',
  'Olympique Lyonnais Féminin': 'Lyon Féminin',
  'FC Barcelona Femení': 'Barcelona Femení',
  'Chelsea Women': 'Chelsea Women',
  'Manchester City Women': 'Manchester City Women',
  'Arsenal Women': 'Arsenal Women',
  'Paris Saint-Germain Féminine': 'Paris Saint-Germain Féminine',
  'VfL Wolfsburg': 'Wolfsburg',
  'Olympique de Marseille': 'Marseille',
  'AS Monaco FC': 'Monaco',
  'Lille OSC': 'Lille',
  'Bayer 04 Leverkusen': 'Bayer Leverkusen',
  'RB Leipzig': 'RB Leipzig',
  'Eintracht Frankfurt': 'Eintracht Frankfurt',
  'Borussia Mönchengladbach': 'Borussia Mönchengladbach',
  'VfB Stuttgart': 'VfB Stuttgart',
  'Atlético Madrid': 'Atlético Madrid',
  'Sevilla FC': 'Sevilla',
  'Real Betis': 'Real Betis',
  'Valencia CF': 'Valencia',
  'Villarreal CF': 'Villarreal',
  'Athletic Bilbao': 'Athletic Club',
  'Real Sociedad': 'Real Sociedad',
  'Newcastle United F.C.': 'Newcastle United',
  'Aston Villa F.C.': 'Aston Villa',
  'Everton F.C.': 'Everton',
  'West Ham United F.C.': 'West Ham United',
  'Leeds United F.C.': 'Leeds United',
  'Leicester City F.C.': 'Leicester City',
  'Nottingham Forest F.C.': 'Nottingham Forest',
  'Brighton & Hove Albion F.C.': 'Brighton & Hove Albion',
  'Crystal Palace F.C.': 'Crystal Palace',
  'Fulham F.C.': 'Fulham',
  'Wolverhampton Wanderers F.C.': 'Wolves',
  'AFC Bournemouth': 'Bournemouth',
  'Brentford F.C.': 'Brentford',
  'Burnley F.C.': 'Burnley',
  'Sunderland A.F.C.': 'Sunderland',
  'Celtic F.C.': 'Celtic',
  'Rangers F.C.': 'Rangers',
  'Galatasaray S.K.': 'Galatasaray',
  'Fenerbahçe S.K.': 'Fenerbahçe',
  'Beşiktaş J.K.': 'Beşiktaş',
  'Boca Juniors': 'Boca Juniors',
  'River Plate': 'River Plate',
  'Santos FC': 'Santos',
  'Clube de Regatas do Flamengo': 'Flamengo',
  'Sociedade Esportiva Palmeiras': 'Palmeiras',
  'Sport Club Corinthians Paulista': 'Corinthians',
  'São Paulo FC': 'São Paulo',
  'Grêmio FBPA': 'Grêmio',
  'Sport Club Internacional': 'Internacional',
  'Clube Atlético Mineiro': 'Atlético Mineiro',
  'Cruzeiro Esporte Clube': 'Cruzeiro',
  'Club de Regatas Vasco da Gama': 'Vasco da Gama',
  'Botafogo de Futebol e Regatas': 'Botafogo',
  'Fluminense FC': 'Fluminense',
  'Esporte Clube Bahia': 'Bahia',
  'Sporting Kansas City': 'Sporting Kansas City',
  'Seattle Sounders FC': 'Seattle Sounders',
  'Atlanta United FC': 'Atlanta United',
  'Toronto FC': 'Toronto FC',
  'New York City FC': 'New York City',
  'New York Red Bulls': 'New York Red Bulls',
  'Chicago Fire FC': 'Chicago Fire',
  'Columbus Crew': 'Columbus Crew',
  'Philadelphia Union': 'Philadelphia Union',
  'New England Revolution': 'New England Revolution',
  'D.C. United': 'D.C. United',
  'FC Cincinnati': 'FC Cincinnati',
  'Nashville SC': 'Nashville SC',
  'Austin FC': 'Austin FC',
  'Charlotte FC': 'Charlotte FC',
  'Minnesota United FC': 'Minnesota United',
  'Houston Dynamo FC': 'Houston Dynamo',
  'FC Dallas': 'FC Dallas',
  'Colorado Rapids': 'Colorado Rapids',
  'Real Salt Lake': 'Real Salt Lake',
  'San Jose Earthquakes': 'San Jose Earthquakes',
  'Vancouver Whitecaps FC': 'Vancouver Whitecaps',
  'CF Montréal': 'CF Montréal',
  'St. Louis City SC': 'St. Louis City',
  'San Diego FC': 'San Diego FC',
  'Portland Timbers': 'Portland Timbers',
  'VfL Bochum': 'VfL Bochum',
  '1. FC Union Berlin': 'Union Berlin',
  'SC Freiburg': 'Freiburg',
  'TSG 1899 Hoffenheim': 'Hoffenheim',
  'FC Augsburg': 'Augsburg',
  '1. FSV Mainz 05': 'Mainz 05',
  'SV Werder Bremen': 'Werder Bremen',
  'FC St. Pauli': 'St. Pauli',
  '1. FC Heidenheim': 'Heidenheim',
  'Holstein Kiel': 'Holstein Kiel',
  'ACF Fiorentina': 'Fiorentina',
  'Atalanta BC': 'Atalanta',
  'Bologna FC 1909': 'Bologna',
  'Torino FC': 'Torino',
  'US Lecce': 'Lecce',
  'Parma Calcio 1913': 'Parma',
  'Cagliari Calcio': 'Cagliari',
  'Genoa CFC': 'Genoa',
  'Hellas Verona FC': 'Verona',
  'Udinese Calcio': 'Udinese',
  'US Sassuolo Calcio': 'Sassuolo',
  'Como 1907': 'Como',
  'AC Monza': 'Monza',
  'Empoli FC': 'Empoli',
  'Frosinone Calcio': 'Frosinone',
  'US Salernitana 1919': 'Salernitana',
  'Real Oviedo': 'Real Oviedo',
  'Girona FC': 'Girona',
  'RCD Mallorca': 'Mallorca',
  'CA Osasuna': 'Osasuna',
  'Getafe CF': 'Getafe',
  'Rayo Vallecano': 'Rayo Vallecano',
  'RC Celta de Vigo': 'Celta Vigo',
  'RCD Espanyol': 'Espanyol',
  'Deportivo Alavés': 'Alavés',
  'UD Las Palmas': 'Las Palmas',
  'CD Leganés': 'Leganés',
  'Levante UD': 'Levante',
  'Elche CF': 'Elche',
  'Real Valladolid': 'Real Valladolid',
  'FC Nantes': 'Nantes',
  'Stade Rennais F.C.': 'Rennes',
  'OGC Nice': 'Nice',
  'RC Lens': 'Lens',
  'Stade de Reims': 'Reims',
  'Montpellier HSC': 'Montpellier',
  'RC Strasbourg Alsace': 'Strasbourg',
  'Stade Brestois 29': 'Brest',
  'Toulouse FC': 'Toulouse',
  'AJ Auxerre': 'Auxerre',
  'Angers SCO': 'Angers',
  'Le Havre AC': 'Le Havre',
  'AS Saint-Étienne': 'Saint-Étienne',
  'FC Metz': 'Metz',
  'FC Lorient': 'Lorient',
  'Paris FC': 'Paris FC',
  'AZ Alkmaar': 'AZ Alkmaar',
  'FC Twente': 'Twente',
  'FC Utrecht': 'Utrecht',
  'SC Heerenveen': 'Heerenveen',
  'NEC Nijmegen': 'NEC Nijmegen',
  'Go Ahead Eagles': 'Go Ahead Eagles',
  'Sparta Rotterdam': 'Sparta Rotterdam',
  'FC Groningen': 'Groningen',
  'Vitesse Arnhem': 'Vitesse',
  'SC Braga': 'Braga',
  'Vitória S.C.': 'Vitória de Guimarães',
  'Rio Ave F.C.': 'Rio Ave',
  'FC Famalicão': 'Famalicão',
  'Boavista F.C.': 'Boavista',
  'Gil Vicente F.C.': 'Gil Vicente',
  'Casa Pia AC': 'Casa Pia',
  'Estoril Praia': 'Estoril',
  'Moreirense F.C.': 'Moreirense',
  'Arouca': 'Arouca',
  'Portimonense S.C.': 'Portimonense',
  'Santa Clara': 'Santa Clara',
  'Farense': 'Farense',
  'Nacional': 'Nacional da Madeira',
  'Club Nacional de Football': 'Nacional',
  'GNK Dinamo Zagreb': 'Dinamo Zagreb',
  'HŠK Zrinjski Mostar': 'Zrinjski Mostar',
  'S.C. Internacional': 'Internacional',
  'S.C. Corinthians Paulista': 'Corinthians',
  'U.C. Sampdoria': 'Sampdoria',
  'OL Lyonnes': 'Lyon Féminin',
  'Feyenoord Rotterdam': 'Feyenoord',
  'SS Lazio': 'Lazio',
  'Al Sadd Sports Club': 'Al Sadd',
  'Santos F.C.': 'Santos',
  'Club de Fútbol Monterrey': 'Monterrey',
  'Al Ittihad': 'Al-Ittihad',
  'Al Hilal SFC': 'Al Hilal',
  'Al-Nassr': 'Al-Nassr',
  'FC Red Bull Salzburg': 'RB Salzburg',
  'Red Bull Salzburg': 'RB Salzburg',
};

function isReserveName(label) {
  return /\b(?:II|III)\s*$/.test(label) || /\s(?:B|C)\s*$/.test(label) || /juvenil|castilla|next gen|reserve/i.test(label);
}

function displayClubName(label) {
  return CLUB_NAME_OVERRIDES[label] || shortClubName(label);
}

function clubSlug(label, qid) {
  if (CLUB_SLUG_OVERRIDES[label]) return CLUB_SLUG_OVERRIDES[label];
  let s = label
    .replace(/\b(F\.?C\.?|C\.?F\.?|S\.?C\.?|A\.?C\.?|S\.?S\.?C\.?|A\.?S\.?|S\.?S\.?|S\.?V\.?|VfB|VfL|RC|RCD|CD|UD|CA|SE|AFC|CF|FK|SK|BK|IF)\b/gi, ' ')
    .replace(/\b(Football Club|Fussball|Fotball|Calcio|Soccer Club|Club de Fútbol|Club de Football)\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!s) s = label;
  let slug = normSlug(s);
  if (!slug) slug = `club-${qid.toLowerCase()}`;
  return slug;
}

function isFootballer(entity) {
  const occupations = claimIds(entity, 'P106');
  if (occupations.includes('Q937857') || occupations.includes('Q10833314')) return true;
  if (claimIds(entity, 'P641').includes('Q2736')) return true;
  const desc = (entity.descriptions?.en?.value || '').toLowerCase();
  return desc.includes('footballer') || desc.includes('football player') || desc.includes('soccer player') || desc.includes('association football');
}

function claimStatements(entity, prop) {
  return entity?.claims?.[prop] || [];
}

function claimValues(entity, prop) {
  return claimStatements(entity, prop)
    .map((c) => c?.mainsnak?.datavalue?.value)
    .filter(Boolean);
}

function claimIds(entity, prop) {
  return claimValues(entity, prop).map((v) => v.id).filter(Boolean);
}

function firstClaimId(entity, prop) {
  return claimIds(entity, prop)[0] || null;
}

function parseTime(value) {
  if (!value?.time) return null;
  const m = value.time.match(/^([+-])(\d{4,})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const year = Number(m[2]);
  if (year < 1900) return { date: null, year: null, precision: value.precision || 9 };
  const month = m[3] === '00' ? '01' : m[3];
  const day = m[4] === '00' ? '01' : m[4];
  const date = `${String(year).padStart(4, '0')}-${month}-${day}`;
  return { date, year, precision: value.precision || 9 };
}

function qualifierTime(statement, prop) {
  const q = statement?.qualifiers?.[prop]?.[0]?.datavalue?.value;
  return parseTime(q);
}

function firstClaimTime(entity, prop) {
  const st = claimStatements(entity, prop)[0];
  return parseTime(st?.mainsnak?.datavalue?.value);
}

function yearFromDate(date) {
  return date ? Number(date.slice(0, 4)) : null;
}

async function api(params) {
  const url = new URL(API);
  for (const [k, v] of Object.entries({ format: 'json', origin: '*', ...params })) {
    url.searchParams.set(k, v);
  }
  for (let attempt = 0; attempt < 7; attempt += 1) {
    const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' } });
    if (res.ok) return res.json();
    if (res.status === 429 || res.status >= 500) {
      await sleep(2500 * (attempt + 1));
      continue;
    }
    throw new Error(`Wikidata API ${res.status}: ${await res.text()}`);
  }
  throw new Error(`Wikidata API failed for ${url}`);
}

const entityCache = new Map();
const labelsCache = new Map();

async function loadCache() {
  await fs.mkdir(CACHE_DIR, { recursive: true });
  const files = await fs.readdir(CACHE_DIR).catch(() => []);
  for (const file of files) {
    if (!file.endsWith('.json')) continue;
    try {
      const raw = JSON.parse(await fs.readFile(path.join(CACHE_DIR, file), 'utf8'));
      if (raw?.id) entityCache.set(raw.id, raw);
    } catch {
      // ignore corrupt cache entries
    }
  }
}

async function saveEntity(entity) {
  await fs.writeFile(path.join(CACHE_DIR, `${entity.id}.json`), JSON.stringify(entity));
}

async function fetchEntities(ids) {
  const wanted = uniq(ids.filter(Boolean));
  const missing = wanted.filter((id) => !entityCache.has(id));
  for (let i = 0; i < missing.length; i += 50) {
    const batch = missing.slice(i, i + 50);
    if (i > 0) await sleep(120);
    const data = await api({
      action: 'wbgetentities',
      ids: batch.join('|'),
      props: 'labels|aliases|descriptions|claims|sitelinks|info',
      languages: 'en',
      sitefilter: 'enwiki',
    });
    for (const [id, entity] of Object.entries(data.entities || {})) {
      if (!entity || entity.missing !== undefined) continue;
      entityCache.set(id, entity);
      await saveEntity(entity);
    }
  }
  for (const id of wanted) {
    if (!entityCache.has(id)) throw new Error(`Missing entity ${id}`);
  }
  return wanted.map((id) => entityCache.get(id));
}

function labelOf(id) {
  if (!id) return null;
  return labelsCache.get(id) || entityCache.get(id)?.labels?.en?.value || null;
}

async function hydrateLabels(ids) {
  const wanted = uniq(ids.filter((id) => id && !labelsCache.has(id)));
  if (!wanted.length) return;
  const missing = wanted.filter((id) => !entityCache.has(id));
  if (missing.length) await fetchEntities(missing);
  const stillMissing = wanted.filter((id) => !entityCache.has(id));
  if (stillMissing.length) {
    for (let i = 0; i < stillMissing.length; i += 50) {
      const batch = stillMissing.slice(i, i + 50);
      const data = await api({
        action: 'wbgetentities',
        ids: batch.join('|'),
        props: 'labels',
        languages: 'en',
      });
      for (const [id, entity] of Object.entries(data.entities || {})) {
        if (entity?.labels?.en?.value) labelsCache.set(id, entity.labels.en.value);
      }
    }
  }
  for (const id of wanted) {
    const l = entityCache.get(id)?.labels?.en?.value;
    if (l) labelsCache.set(id, l);
  }
}

function collectReferencedIds(entities) {
  const props = ['P54', 'P413', 'P27', 'P19', 'P166', 'P31', 'P118', 'P17', 'P115', 'P131', 'P21', 'P106', 'P641'];
  const ids = [];
  for (const entity of entities) {
    for (const prop of props) {
      for (const id of claimIds(entity, prop)) ids.push(id);
    }
  }
  return uniq(ids);
}

function roleForPositions(positionLabels) {
  const labels = positionLabels.map((p) => p.toLowerCase());
  const first = labels[0] || '';
  const hasAny = (...terms) => labels.some((p) => terms.some((t) => p.includes(t)));
  const isKeeper = (p) => p.includes('goalkeeper') || p.includes('keeper');
  const isDefender = (p) => /defender|centre-back|center-back|full-back|sweeper/.test(p);
  const isForward = (p) => /forward|striker|winger|wing half/.test(p);
  const isMidfielder = (p) => /midfielder|playmaker|\b10\b/.test(p);
  if (isKeeper(first)) return 'GK';
  if (isDefender(first)) return 'DF';
  if (isForward(first)) return 'FW';
  if (isMidfielder(first)) return 'MF';
  if (hasAny('goalkeeper', 'keeper')) return 'GK';
  if (hasAny('defender', 'centre-back', 'center-back', 'full-back', 'sweeper')) return 'DF';
  if (hasAny('forward', 'striker', 'winger', 'wing half')) return 'FW';
  if (hasAny('midfielder', 'playmaker', '10')) return 'MF';
  return 'MF';
}

function shortClubName(label) {
  return label
    .replace(/\s+(F\.C\.|C\.F\.|A\.F\.C\.|S\.C\.|A\.C\.|S\.S\.C\.|A\.S\.|S\.S\.|S\.V\.|VfB|VfL|RC|RCD|CD|UD|CA|SE|CF|FC)$/i, '')
    .replace(/\s+(Football Club|Club de Fútbol|Calcio)$/i, '')
    .trim();
}

function personSlug(name, fallback) {
  return normSlug(name) || fallback;
}

function countryFromNationalTeam(label) {
  if (!label) return null;
  const cleaned = label
    .replace(/\s+(?:men's|women's)?\s*national\s+(?:association\s+)?(?:football|soccer)\s+team$/i, '')
    .replace(/\s+(?:national\s+)?(?:football|soccer)\s+team$/i, '')
    .trim();
  return NATIONAL_TEAM_COUNTRY_FIXES[cleaned] || cleaned;
}

// Non-FIFA representative teams and label variants that should not become the
// displayed nationality. The national team a player actually represents takes
// precedence over the first Wikidata citizenship statement.
const NATIONAL_TEAM_COUNTRY_FIXES = {
  'Canadian': 'Canada',
  'Catalonia': 'Spain',
  'Basque Country': 'Spain',
  'Asturias': 'Spain',
  'Andalusia': 'Spain',
  'Galicia': 'Spain',
  'France national amateur': 'France',
  'Spain national amateur': 'Spain',
  'Czechia': 'Czech Republic',
  'Ivory Coast': 'Côte d’Ivoire',
};

const NATIONALITY_FIXES = {
  'United Kingdom': null,
  'Kingdom of the Netherlands': 'Netherlands',
  'Kingdom of Denmark': 'Denmark',
  'West Germany': 'Germany',
  'Ivory Coast': 'Côte d’Ivoire',
  'Soviet Union': 'Soviet Union',
};

function normalizeNationalities(raw, nationalTeamCountry) {
  const homeNations = new Set(['England', 'Scotland', 'Wales', 'Northern Ireland']);
  const cleaned = raw
    .map((n) => (n === 'United Kingdom' && homeNations.has(nationalTeamCountry) ? nationalTeamCountry : NATIONALITY_FIXES[n] || n))
    .filter(Boolean);
  if (nationalTeamCountry) return uniq([nationalTeamCountry, ...cleaned]);
  if (!cleaned.length && nationalTeamCountry) return [nationalTeamCountry];
  return uniq(cleaned);
}

function teamType(entity) {
  const typeLabels = claimIds(entity, 'P31').map((id) => labelOf(id) || '').join(' ').toLowerCase();
  const name = (entity.labels?.en?.value || '').toLowerCase();
  const desc = (entity.descriptions?.en?.value || '').toLowerCase();
  const text = `${name} ${typeLabels} ${desc}`;
  const national =
    /national\s+.*(football|soccer)\s+team/.test(name) ||
    /national\s+(association\s+)?football\s+team/.test(typeLabels) ||
    /women's national (association )?football team/.test(typeLabels);
  const youth =
    /(under-?\d+|u-?\d+|youth|juvenil|cadete|infantil|castilla|atl[eè]tic|jong|next gen)/i.test(name) ||
    /(youth|reserve|academy) (association )?football team/.test(typeLabels);
  const reserve = isReserveName(entity.labels?.en?.value || '') || /reserve team/.test(typeLabels) || /reserve team/.test(desc);
  const women =
    /(women|women's|f[eé]minin|femminile|frauen|ladies)/i.test(`${name} ${typeLabels}`) ||
    /women's (association )?football club/.test(typeLabels);
  const college = /college/.test(text) && /(soccer|football)/.test(text);
  const club =
    !national &&
    (/(football|soccer) (club|team)/.test(text) ||
      /association football club/.test(text) ||
      /sports club/.test(text) ||
      /professional sports team/.test(text) ||
      college);
  return { national, youth, reserve, women, club, college };
}

async function resolvePlayers() {
  const resolved = [];
  const unresolved = [];
  for (const [seedName, seedSlug, displayName] of allPlayerSeeds) {
    if (allQidOverrides[seedName] || resolvedCache[seedSlug]) {
      const qid = allQidOverrides[seedName] || resolvedCache[seedSlug];
      await fetchEntities([qid]);
      const entity = entityCache.get(qid);
      if (!entity) {
        unresolved.push({ seedName, reason: `cached entity ${qid} not found` });
        continue;
      }
      resolved.push({
        seedName,
        seedSlug,
        displayName,
        qid,
        name: entity.labels?.en?.value || seedName,
        slug: seedSlug || personSlug(seedName, qid.toLowerCase()),
        description: entity.descriptions?.en?.value || '',
      });
      continue;
    }
    if (allQidOverrides[seedName]) {
      const qid = allQidOverrides[seedName];
      await fetchEntities([qid]);
      const entity = entityCache.get(qid);
      if (!entity) {
        unresolved.push({ seedName, reason: `override entity ${qid} not found` });
        continue;
      }
      resolved.push({
        seedName,
        seedSlug,
        displayName,
        qid,
        name: entity.labels?.en?.value || seedName,
        slug: seedSlug || personSlug(seedName, qid.toLowerCase()),
        description: entity.descriptions?.en?.value || '',
      });
      continue;
    }
    await sleep(350);
    const search = await api({
      action: 'wbsearchentities',
      search: seedName,
      language: 'en',
      uselang: 'en',
      type: 'item',
      limit: 12,
    });
    const candidates = (search.search || []).map((r) => r.id);
    if (!candidates.length) {
      unresolved.push({ seedName, reason: 'no search results' });
      continue;
    }
    await fetchEntities(candidates);
    const scored = candidates
      .map((id) => {
        const entity = entityCache.get(id);
        if (!entity) return null;
        const label = entity.labels?.en?.value || '';
        const desc = (entity.descriptions?.en?.value || '').toLowerCase();
        let score = 0;
        if (label.toLowerCase() === seedName.toLowerCase()) score += 60;
        if (isFootballer(entity)) score += 50;
        if (desc.includes('footballer') || desc.includes('soccer player')) score += 15;
        if (entity.sitelinks?.enwiki) score += 5;
        const gender = claimIds(entity, 'P21');
        if (gender.includes('Q6581072')) score += 2;
        return { id, score, label, desc };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score);
    const best = scored[0];
    if (!best || best.score < 50) {
      unresolved.push({ seedName, reason: 'no football entity', candidates: scored.slice(0, 3) });
      continue;
    }
    const entity = entityCache.get(best.id);
    const name = entity.labels?.en?.value || best.label || seedName;
    resolved.push({
      seedName,
      seedSlug,
      displayName,
      qid: best.id,
      name,
      slug: seedSlug || personSlug(name, best.id.toLowerCase()),
      description: entity.descriptions?.en?.value || '',
    });
  }
  const seenQids = new Set();
  const uniqueResolved = resolved.filter((player) => {
    if (seenQids.has(player.qid)) return false;
    seenQids.add(player.qid);
    return true;
  });
  return { resolved: uniqueResolved, unresolved };
}

async function main() {
  await loadCache();
  console.log('Resolving players...');
  const { resolved, unresolved } = await resolvePlayers();
  console.log(`Resolved ${resolved.length}/${allPlayerSeeds.length}; unresolved ${unresolved.length}`);
  if (unresolved.length) console.log(JSON.stringify(unresolved, null, 2));

  const playerEntities = await fetchEntities(resolved.map((p) => p.qid));
  const leagueEntities = await fetchEntities(leagueSeeds.map((l) => l.qid));
  const allReferenced = collectReferencedIds([...playerEntities, ...leagueEntities]);
  await fetchEntities(allReferenced);
  await hydrateLabels(allReferenced);
  await hydrateLabels(leagueSeeds.map((l) => l.qid));

  const clubQidToLeagueQid = new Map();
  const leagueQidToSeed = new Map(leagueSeeds.map((l) => [l.qid, l]));

  const players = [];
  const clubQids = new Set();
  const nationalTeamQids = new Set();
  const allClubSpellTeams = new Set();

  const droppedPlayers = [];
  const excludedSpells = [];
  for (const seed of resolved) {
    const entity = entityCache.get(seed.qid);
    const gender = claimIds(entity, 'P21');
    const isWoman = gender.includes('Q6581072') || /women's/.test(entity.descriptions?.en?.value || '');
    const positions = claimIds(entity, 'P413').map((id) => labelOf(id)).filter(Boolean);
    const rawNationalities = claimIds(entity, 'P27').map((id) => labelOf(id)).filter(Boolean);
    const birth = firstClaimTime(entity, 'P569');
    const death = firstClaimTime(entity, 'P570');
    const height = claimValues(entity, 'P2048')[0]?.amount;
    const birthPlace = firstClaimId(entity, 'P19') ? labelOf(firstClaimId(entity, 'P19')) : null;

    const clubSpells = [];
    const nationalSpells = [];
    const developmentSpells = [];
    for (const st of claimStatements(entity, 'P54')) {
      const teamQid = st?.mainsnak?.datavalue?.value?.id;
      if (!teamQid) continue;
      const team = entityCache.get(teamQid);
      if (!team) continue;
      const teamLabel = team.labels?.en?.value || teamQid;
      const type = teamType(team);
      if (type.national) {
        if (type.youth) continue;
        const start = qualifierTime(st, 'P580');
        const end = qualifierTime(st, 'P582');
        nationalSpells.push({
          teamQid,
          name: teamLabel,
          start: start?.date || null,
          end: end?.date || null,
          startPrecision: start?.precision || null,
          endPrecision: end?.precision || null,
        });
        nationalTeamQids.add(teamQid);
        continue;
      }
      if (type.youth) continue;
      if (!type.club) continue;
      if (!isWoman && type.women) continue;
      if (/olympic/i.test(teamLabel)) continue;
      const start = qualifierTime(st, 'P580');
      const end = qualifierTime(st, 'P582');
      const exclusion = (SPELL_EXCLUSIONS[seed.slug] || []).find((item) => item.qid === teamQid && (!item.before || (start?.date && start.date < item.before)));
      if (exclusion) {
        excludedSpells.push({ player: seed.name, club: teamLabel, qid: teamQid, reason: exclusion.reason });
        continue;
      }
      if (type.reserve || type.college) {
        developmentSpells.push({
          clubQid: teamQid,
          clubName: teamLabel,
          start: start?.date || null,
          end: end?.date || null,
          startPrecision: start?.precision || null,
          endPrecision: end?.precision || null,
          type: type.college ? 'college' : 'reserve',
        });
        continue;
      }
      const startYear = start?.year || null;
      const likelyYouth = Boolean(birth?.year && startYear && startYear < birth.year + 16);
      clubSpells.push({
        clubQid: teamQid,
        clubName: teamLabel,
        start: start?.date || null,
        end: end?.date || null,
        startPrecision: start?.precision || null,
        endPrecision: end?.precision || null,
        ongoing: !end,
        likelyYouth,
        college: type.college,
      });
      clubQids.add(teamQid);
      allClubSpellTeams.add(teamQid);
      const leagueQid = firstClaimId(team, 'P118');
      if (leagueQid && leagueQidToSeed.has(leagueQid) && !clubQidToLeagueQid.has(teamQid)) {
        clubQidToLeagueQid.set(teamQid, leagueQid);
      }
    }

    // Source-date corrections that cannot be inferred safely.
    if (seed.slug === 'marcel-desailly') {
      for (const spell of clubSpells) {
        if (spell.clubQid === 'Q192071' && spell.start === '1958-01-01') spell.start = '1986-01-01';
      }
    }

    // Merge repeated spells at the same club where intervals are adjacent or overlapping.
    const sorted = clubSpells
      .slice()
      .sort((a, b) => (a.start || '9999').localeCompare(b.start || '9999'));
    const merged = [];
    for (const spell of sorted) {
      const prev = merged[merged.length - 1];
      if (prev && prev.clubQid === spell.clubQid) {
        const prevEnd = prev.end || '9999';
        const nextStart = spell.start || '9999';
        if (prevEnd >= nextStart || !prev.end || !spell.start) {
          prev.end = spell.end || prev.end;
          prev.endPrecision = spell.endPrecision || prev.endPrecision;
          prev.ongoing = prev.ongoing && spell.ongoing;
          continue;
        }
      }
      merged.push({ ...spell });
    }

    // Remove undated duplicates when the same club already has a dated spell.
    const clubKey = (s) => clubSlug(s.clubName, s.clubQid);
    const datedClubs = new Set(merged.filter((s) => s.start).map(clubKey));
    const deduped = merged.filter((s) => s.start || !datedClubs.has(clubKey(s)));

    // If a spell has no end date but a later documented club follows, use the
    // later start as an inferred end for connection maths. The UI marks this.
    const chronological = deduped
      .slice()
      .sort((a, b) => (a.start || '9999').localeCompare(b.start || '9999'));
    for (let i = 0; i < chronological.length - 1; i += 1) {
      const spell = chronological[i];
      const next = chronological[i + 1];
      if (!spell.end && next.start && next.clubQid !== spell.clubQid) {
        spell.end = next.start;
        spell.endPrecision = next.startPrecision;
        spell.endInferred = true;
        spell.ongoing = false;
      }
    }

    // Separate careers that never reach senior level from the main timeline.
    const mainSpells = [];
    for (const spell of chronological) {
      const startYear = spell.start ? yearFromDate(spell.start) : null;
      const endYear = spell.end ? yearFromDate(spell.end) : null;
      const youthOnly = Boolean(
        birth?.year && startYear && endYear && startYear < birth.year + 17 && endYear <= birth.year + 18,
      );
      if (youthOnly) {
        developmentSpells.push({ ...spell, type: 'youth' });
      } else {
        mainSpells.push(spell);
      }
    }

    if (!mainSpells.length) {
      droppedPlayers.push({ id: seed.slug, name: seed.name, qid: seed.qid, reason: 'no senior club spells in source' });
      continue;
    }

    // Flag spells that the source records alongside another club in the same period.
    const asOf = new Date('2026-11-29T00:00:00Z');
    const interval = (spell) => {
      if (!spell.start) return null;
      const start = new Date(`${spell.start}T00:00:00Z`);
      const end = spell.end ? new Date(`${spell.end}T00:00:00Z`) : asOf;
      return start < end ? { start, end } : null;
    };
    for (const spell of mainSpells) {
      const mine = interval(spell);
      if (!mine) continue;
      const overlaps = mainSpells.filter((other) => {
        if (other === spell || other.clubQid === spell.clubQid) return false;
        const theirs = interval(other);
        return theirs && Math.max(mine.start, theirs.start) < Math.min(mine.end, theirs.end);
      });
      if (overlaps.length) {
        spell.overlapsOtherSpell = true;
        spell.overlapClubs = uniq(overlaps.map((other) => other.clubName));
      }
    }

    const honorCounts = new Map();
    for (const awardId of claimIds(entity, 'P166')) {
      const label = labelOf(awardId);
      if (!label) continue;
      honorCounts.set(label, (honorCounts.get(label) || 0) + 1);
    }
    const honours = [...honorCounts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
      .slice(0, 20);

    const lastClub = mainSpells[mainSpells.length - 1] || null;
    const firstClub = mainSpells[0] || null;
    const desc = (entity.descriptions?.en?.value || '').toLowerCase();
    const retired = Boolean(death) || desc.includes('retired') || desc.includes('former');
    const status = retired ? 'retired' : lastClub && lastClub.ongoing ? 'active' : 'unknown';

    const seniorNational = nationalSpells
      .filter((s) => s.name && !/under-|olympic|\bB team\b/i.test(s.name))
      .sort((a, b) => (a.start || '9999').localeCompare(b.start || '9999'));
    const nationalTeamCountry = [...seniorNational].reverse().map((s) => countryFromNationalTeam(s.name)).find(Boolean) || null;
    const nationalities = normalizeNationalities(rawNationalities, nationalTeamCountry);

    const aliases = uniq([
      ...(entity.aliases?.en || []).map((a) => a.value),
      entity.labels?.en?.value,
      ...(positions || []),
      ...(nationalities || []),
    ]).filter((a) => a && a !== seed.name);

    const wikipediaTitle = entity.sitelinks?.enwiki?.title || null;
    players.push({
      id: seed.slug,
      qid: seed.qid,
      name: seed.displayName || seed.seedName || seed.name,
      aliases,
      description: entity.descriptions?.en?.value || '',
      birthDate: birth?.date || null,
      birthYear: birth?.year || null,
      birthPlace,
      nationalities,
      nationality: nationalTeamCountry || nationalities[0] || null,
      nationalTeamCountry,
      positions,
      role: roleForPositions(positions),
      heightCm: height ? Math.round(Number(height)) : null,
      gender: isWoman ? 'women' : 'men',
      spells: mainSpells.map((s) => {
        const clubSlugValue = clubSlug(s.clubName, s.clubQid);
        return {
          clubQid: s.clubQid,
          clubId: clubSlugValue,
          clubName: displayClubName(s.clubName),
          clubFullName: s.clubName,
          start: s.start,
          end: s.end,
          startPrecision: s.startPrecision,
          endPrecision: s.endPrecision,
          ongoing: s.ongoing,
          endInferred: Boolean(s.endInferred),
          likelyYouth: Boolean(s.likelyYouth),
          college: Boolean(s.college),
          overlapsOtherSpell: Boolean(s.overlapsOtherSpell),
          overlapClubs: s.overlapClubs || [],
        };
      }),
      nationalTeamSpells: seniorNational,
      development: developmentSpells
        .filter((s) => s.clubName && !/^Q\d+$/.test(s.clubName))
        .map((s) => ({ clubName: displayClubName(s.clubName), start: s.start, end: s.end, type: s.type })),
      lastClubId: lastClub ? clubSlug(lastClub.clubName, lastClub.clubQid) : null,
      lastClubQid: lastClub?.clubQid || null,
      lastClubName: lastClub ? displayClubName(lastClub.clubName) : null,
      lastClubOngoing: lastClub?.ongoing || false,
      lastClubStart: lastClub?.start || null,
      lastClubEnd: lastClub?.end || null,
      careerStartYear: firstClub?.start ? yearFromDate(firstClub.start) : null,
      careerEndYear: lastClub?.end ? yearFromDate(lastClub.end) : null,
      status,
      honours,
      source: {
        wikidata: `https://www.wikidata.org/wiki/${seed.qid}`,
        wikipedia: wikipediaTitle ? `https://en.wikipedia.org/wiki/${encodeURIComponent(wikipediaTitle.replace(/ /g, '_'))}` : null,
        revisionId: entity.info?.lastrevid || null,
        retrievedAt: RETRIEVED_AT,
      },
    });
  }

  // Fetch club metadata.
  console.log(`Fetching ${clubQids.size} club entities...`);
  const clubEntities = await fetchEntities([...clubQids]);
  const clubReferenced = collectReferencedIds(clubEntities);
  await fetchEntities(clubReferenced);
  await hydrateLabels([...clubReferenced, ...clubQids]);

  const clubs = [];
  for (const qid of clubQids) {
    const entity = entityCache.get(qid);
    if (!entity) continue;
    const label = entity.labels?.en?.value || qid;
    const leagueQid = firstClaimId(entity, 'P118');
    const leagueSeed = leagueQid ? leagueQidToSeed.get(leagueQid) : null;
    const countryId = firstClaimId(entity, 'P17');
    const cityId = firstClaimId(entity, 'P131');
    const stadiumId = firstClaimId(entity, 'P115');
    const inception = firstClaimTime(entity, 'P571');
    const coords = claimValues(entity, 'P625')[0];
    const website = claimValues(entity, 'P856')[0]?.value || null;
    const playerCount = players.filter((p) => p.spells.some((s) => s.clubQid === qid)).length;
    clubs.push({
      id: clubSlug(label, qid),
      qid,
      name: displayClubName(label),
      fullName: label,
      shortName: displayClubName(label),
      leagueQid: leagueSeed?.qid || leagueQid || null,
      leagueId: leagueSeed?.id || null,
      leagueName: leagueSeed?.name || (leagueQid ? labelOf(leagueQid) : null),
      country: countryId ? labelOf(countryId) : null,
      city: cityId ? labelOf(cityId) : null,
      stadium: stadiumId ? labelOf(stadiumId) : null,
      foundedYear: inception?.year || null,
      website,
      coordinates: coords ? { lat: coords.latitude, lon: coords.longitude } : null,
      playerCount,
      source: {
        wikidata: `https://www.wikidata.org/wiki/${qid}`,
        revisionId: entity.info?.lastrevid || null,
        retrievedAt: RETRIEVED_AT,
      },
    });
  }

  // Deduplicate club slugs (some labels collapse to the same slug).
  const slugCounts = new Map();
  for (const club of clubs) {
    const count = slugCounts.get(club.id) || 0;
    slugCounts.set(club.id, count + 1);
    if (count > 0) club.id = `${club.id}-${club.qid.toLowerCase()}`;
  }
  const clubQidToId = new Map(clubs.map((c) => [c.qid, c.id]));
  for (const player of players) {
    for (const spell of player.spells) {
      spell.clubId = clubQidToId.get(spell.clubQid) || spell.clubId;
    }
    if (player.lastClubQid) player.lastClubId = clubQidToId.get(player.lastClubQid) || player.lastClubId;
  }

  // Apply curated ground/city metadata. Wikidata's first P115/P131 value can be historical.
  for (const club of clubs) applyClubMeta(club);

  // Attach player IDs to clubs.
  for (const club of clubs) {
    club.playerIds = players.filter((p) => p.spells.some((s) => s.clubQid === club.qid)).map((p) => p.id);
    club.playerCount = club.playerIds.length;
  }

  // League metadata and title histories.
  console.log('Fetching league winners...');
  const leagues = [];
  for (const seed of leagueSeeds) {
    const entity = entityCache.get(seed.qid);
    const inception = entity ? firstClaimTime(entity, 'P571') : null;
    const countryId = entity ? firstClaimId(entity, 'P17') : null;
    const clubIds = clubs.filter((c) => c.leagueId === seed.id).map((c) => c.id);
    const playerIds = players
      .filter((p) => p.spells.some((s) => clubs.some((c) => c.id === s.clubId && c.leagueId === seed.id)))
      .map((p) => p.id);
    leagues.push({
      id: seed.id,
      qid: seed.qid,
      name: seed.name,
      country: seed.country,
      countryCode: seed.countryCode,
      countryQid: countryId,
      foundedYear: inception?.year || null,
      clubIds,
      playerIds,
      source: {
        wikidata: `https://www.wikidata.org/wiki/${seed.qid}`,
        revisionId: entity?.info?.lastrevid || null,
        retrievedAt: RETRIEVED_AT,
      },
    });
  }

  const winnersQuery = `SELECT ?competition ?competitionLabel ?season ?seasonLabel ?winner ?winnerLabel ?start WHERE {
    VALUES ?competition { ${competitionSeeds.map((c) => `wd:${c.qid}`).join(' ')} }
    ?season wdt:P3450 ?competition; wdt:P1346 ?winner .
    OPTIONAL { ?season wdt:P580 ?start }
    SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
  }`;
  const winnersRes = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(winnersQuery), {
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/sparql-results+json' },
  });
  if (!winnersRes.ok) throw new Error(`SPARQL winners failed: ${winnersRes.status}`);
  const winnersJson = await winnersRes.json();
  const competitionById = new Map(competitionSeeds.map((c) => [c.qid, c]));
  const clubByQid = new Map(clubs.map((c) => [c.qid, c]));
  const honoursByClub = new Map();
  for (const row of winnersJson.results.bindings) {
    const compQid = row.competition.value.split('/').pop();
    const comp = competitionById.get(compQid);
    if (!comp || comp.type === 'international') continue;
    const winnerQid = row.winner.value.split('/').pop();
    const club = clubByQid.get(winnerQid);
    if (!club) continue;
    const seasonLabel = row.seasonLabel?.value || row.season.value;
    if (!/[12][0-9]{3}/.test(seasonLabel)) continue;
    if (comp.type === 'league') {
      const clubCountry = club.country === 'United Kingdom' && comp.country === 'England' ? 'England' : club.country;
      const sameCountry = comp.country && clubCountry && comp.country === clubCountry;
      const sameLeague = comp.leagueId && club.leagueId === comp.leagueId;
      if (comp.country && !sameCountry && !sameLeague) continue;
      if (/challenge|cup|trophy|playoff|play-off|supercup|super cup|tournament|friendly/i.test(seasonLabel)) continue;
    }
    if (!honoursByClub.has(club.id)) honoursByClub.set(club.id, new Map());
    const map = honoursByClub.get(club.id);
    if (!map.has(compQid)) map.set(compQid, { competition: comp.name, type: comp.type, seasons: [] });
    const startYear = row.start?.value ? Number(row.start.value.slice(0, 4)) : null;
    map.get(compQid).seasons.push({ label: seasonLabel, year: startYear });
  }
  for (const club of clubs) {
    const map = honoursByClub.get(club.id);
    club.honours = map
      ? [...map.values()]
          .map((h) => ({
            competition: h.competition,
            type: h.type,
            count: new Set(h.seasons.map((s) => s.label)).size,
            seasons: h.seasons
              .filter((s) => s.year)
              .sort((a, b) => a.year - b.year)
              .slice(-8),
          }))
          .sort((a, b) => b.count - a.count || a.competition.localeCompare(b.competition))
      : [];
  }

  // Curated league context copy lives in editorial content, not generated here.
  const stats = {
    players: players.length,
    clubs: clubs.length,
    leagues: leagues.length,
    supportedClubs: clubs.filter((c) => c.playerCount >= 3).length,
    playersWithDatedSpells: players.filter((p) => p.spells.some((s) => s.start)).length,
    playersWithFourPlusClubs: players.filter((p) => p.spells.length >= 4).length,
    totalClubSpells: players.reduce((n, p) => n + p.spells.length, 0),
    womenPlayers: players.filter((p) => p.gender === 'women').length,
    droppedPlayers: droppedPlayers.length,
    overlappingSpells: players.reduce((n, player) => n + player.spells.filter((spell) => spell.overlapsOtherSpell).length, 0),
    excludedSpells: excludedSpells.length,
    generatedAt: new Date().toISOString(),
    retrievedAt: RETRIEVED_AT,
  };

  const data = {
    schemaVersion: 1,
    meta: {
      name: 'FootyCompass football data',
      retrievedAt: RETRIEVED_AT,
      generatedAt: stats.generatedAt,
      sources: [
        {
          name: 'Wikidata',
          url: 'https://www.wikidata.org/',
          license: 'CC0 1.0',
          usage: 'Player identity, positions, nationality, dated club and national-team spells, club and league metadata, award records, competition winners.',
        },
        {
          name: 'Wikipedia (English)',
          url: 'https://en.wikipedia.org/',
          license: 'CC BY-SA 4.0',
          usage: 'Entity links for further reading. No Wikipedia article text is copied into FootyCompass.',
        },
      ],
      notes: [
        'Career spells are the statements recorded in Wikidata, not a live registration feed.',
        'Open-ended spells mean the source records no end date, not that the player is currently registered there.',
        'Honours are records present in Wikidata and may be incomplete.',
        'No player photographs or club crests are included. Visuals are original FootyCompass graphics.',
      ],
      coverage: stats,
      exclusions: {
        playersWithoutClubSpells: droppedPlayers,
        conflictingSpells: excludedSpells,
        note: 'Entities with no club career statements in Wikidata are excluded rather than shown as empty profiles.',
      },
    },
    leagues,
    clubs,
    players,
  };

  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  await fs.writeFile(OUT_FILE, JSON.stringify(data, null, 2));
  await fs.mkdir(path.dirname(REPORT_FILE), { recursive: true });
  await fs.writeFile(
    REPORT_FILE,
    JSON.stringify(
      {
        stats,
        unresolved,
        droppedPlayers,
        excludedSpells,
        overlappingSpellCount: players.reduce((n, p) => n + p.spells.filter((s) => s.overlapsOtherSpell).length, 0),
        thinPlayers: players.filter((p) => p.spells.length < 2).map((p) => ({ id: p.id, name: p.name, spells: p.spells.length })),
        clubsWithOnePlayer: clubs.filter((c) => c.playerCount === 1).map((c) => ({ id: c.id, name: c.name })),
        players: players.map((p) => ({ id: p.id, qid: p.qid, name: p.name, spells: p.spells.length, role: p.role })),
      },
      null,
      2,
    ),
  );
  console.log(JSON.stringify(stats, null, 2));
  console.log(`Wrote ${OUT_FILE} (${(JSON.stringify(data).length / 1024).toFixed(0)} KB)`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
