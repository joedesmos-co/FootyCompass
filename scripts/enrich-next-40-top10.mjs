/**
 * Enrich the top ten next-40 clubs with heritage and knowledge fields.
 * Run: node scripts/enrich-next-40-top10.mjs
 */
import fs from 'node:fs';

const HERITAGE = JSON.parse(fs.readFileSync('src/data/clubHeritage.json', 'utf8'));
const KNOWLEDGE = JSON.parse(fs.readFileSync('src/data/clubKnowledge.json', 'utf8'));
const W = (title) => `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;
const clubs = {
  'manchester-city': {
    source: W('Manchester City F.C.'),
    formerNames: ['St. Mark’s (West Gorton) (1880–1887)', 'Ardwick Association (1887–1894)'],
    honours: [['Premier League / First Division', 'league', 10], ['FA Cup', 'domestic-cup', 7], ['EFL Cup', 'domestic-cup', 8], ['FA Community Shield', 'super-cup', 7], ['UEFA Champions League', 'continental', 1], ['FIFA Club World Cup', 'continental', 1], ['European Cup Winners’ Cup', 'continental', 1]],
    notableSeasons: [{ season: '2011–12', note: 'First Premier League title, decided by Agüero’s final-day goal.' }, { season: '2017–18', note: 'Centurions: 100 points and a record title margin.' }, { season: '2022–23', note: 'Premier League, FA Cup and Champions League treble.' }],
    rivalries: [{ name: 'Manchester derby', opponentId: 'manchester-united', description: 'The city rivalry that has framed the modern title era.' }, { name: 'Liverpool rivalry', opponentId: 'liverpool', description: 'The title-race rivalry of the Guardiola–Klopp years.' }],
  },
  'hull-city-a': {
    source: W('Hull City A.F.C.'),
    formerNames: [],
    honours: [['Third Division North', 'league', 2], ['Fourth Division', 'league', 1]],
    notableSeasons: [{ season: '2007–08', note: 'Promotion to the top flight through the Championship play-offs.' }, { season: '2013–14', note: 'FA Cup final and Europa League qualification.' }],
    rivalries: [{ name: 'Humber derby', opponentId: null, description: 'Local rivalry with Grimsby Town and Scunthorpe United.' }],
  },
  'vfb-stuttgart': {
    source: W('VfB Stuttgart'),
    formerNames: [],
    honours: [['Bundesliga', 'league', 5], ['DFB-Pokal', 'domestic-cup', 3], ['DFL-Supercup', 'super-cup', 1]],
    notableSeasons: [{ season: '2006–07', note: 'Bundesliga title under Armin Veh.' }, { season: '2023–24', note: 'Bundesliga runners-up and Champions League return.' }],
    rivalries: [{ name: 'Baden derby', opponentId: null, description: 'Stuttgart against Karlsruher SC, the Baden regional derby.' }],
  },
  bournemouth: {
    source: W('AFC Bournemouth'),
    formerNames: ['Boscombe F.C. (1899–1923)', 'Boscombe & Boscombe Athletic (1923–1972)'],
    honours: [['EFL Championship', 'league', 1], ['EFL League One', 'league', 1]],
    notableSeasons: [{ season: '2014–15', note: 'Promotion to the Premier League for the first time.' }, { season: '2022–23', note: 'Survival and a settled Premier League identity under Gary O’Neil and Andoni Iraola.' }],
    rivalries: [{ name: 'South Coast derby', opponentId: 'southampton', description: 'Bournemouth against Southampton.' }],
  },
  brentford: {
    source: W('Brentford F.C.'),
    formerNames: [],
    honours: [['EFL Championship play-offs', 'other', 1], ['EFL League One', 'league', 1], ['EFL League Two', 'league', 2]],
    notableSeasons: [{ season: '2020–21', note: 'Championship play-off promotion to the Premier League.' }, { season: '2021–22', note: 'First Premier League season and a top-half finish.' }],
    rivalries: [{ name: 'West London rivalry', opponentId: 'fulham', description: 'Brentford against Fulham, a longstanding West London rivalry.' }],
  },
  'crystal-palace': {
    source: W('Crystal Palace F.C.'),
    formerNames: [],
    honours: [['FA Cup', 'domestic-cup', 1]],
    notableSeasons: [{ season: '2024–25', note: 'FA Cup winners for the first time.' }, { season: '1990–91', note: 'FA Cup final and a third-place top-flight finish.' }],
    rivalries: [{ name: 'M23 derby', opponentId: 'brighton', description: 'Crystal Palace against Brighton & Hove Albion.' }],
  },
  girona: {
    source: W('Girona FC'),
    formerNames: [],
    honours: [['Segunda División', 'league', 2]],
    notableSeasons: [{ season: '2023–24', note: 'La Liga third place and Champions League qualification.' }, { season: '2017–18', note: 'First La Liga promotion under Pablo Machín.' }],
    rivalries: [{ name: 'Catalan rivalry', opponentId: 'barcelona', description: 'A regional rivalry with Barcelona, sharpened by Girona’s recent rise.' }],
  },
  hoffenheim: {
    source: W('TSG 1899 Hoffenheim'),
    formerNames: [],
    honours: [['2. Bundesliga', 'league', 1]],
    notableSeasons: [{ season: '2007–08', note: 'Promotion to the Bundesliga from the second tier.' }, { season: '2017–18', note: 'Champions League qualification under Julian Nagelsmann.' }],
    rivalries: [{ name: 'Baden rivalry', opponentId: null, description: 'Regional rivalry with Karlsruher SC and other Baden clubs.' }],
  },
  rennes: {
    source: W('Stade Rennais F.C.'),
    formerNames: ['Stade Rennais Université Club (1901–1972)'],
    honours: [['Coupe de France', 'domestic-cup', 3], ['Trophée des Champions', 'super-cup', 1]],
    notableSeasons: [{ season: '2018–19', note: 'Coupe de France winners and Europa League qualification.' }, { season: '2022–23', note: 'A top-four Ligue 1 season and European campaign.' }],
    rivalries: [{ name: 'Breton derby', opponentId: 'nantes', description: 'Rennes against Nantes, the Breton derby.' }],
  },
  sunderland: {
    source: W('Sunderland A.F.C.'),
    formerNames: ['Sunderland A.F.C. (1879–1880s)', 'Sunderland AFC (professional)'],
    honours: [['First Division', 'league', 6], ['FA Cup', 'domestic-cup', 2], ['FA Charity Shield', 'super-cup', 1]],
    notableSeasons: [{ season: '1972–73', note: 'FA Cup winners against Leeds United.' }, { season: '1998–99', note: 'First Division title and promotion to the Premier League.' }],
    rivalries: [{ name: 'Tyne–Wear derby', opponentId: 'newcastle-united', description: 'Sunderland against Newcastle United, the north-east’s defining derby.' }],
  },
};
const knowledge = {
  'manchester-city': [{ name: 'Pep Guardiola', era: '2016–', note: 'Built the possession-and-pressing era and the 2022–23 treble.' }, { name: 'Roberto Mancini', era: '2009–2013', note: 'Delivered the 2011–12 title.' }, { name: 'Manuel Pellegrini', era: '2013–2016', note: 'Won the 2013–14 league and League Cup double.' }],
  'hull-city-a': [{ name: 'Steve Bruce', era: '2012–2016', note: 'Managed promotion and the 2014 FA Cup final.' }, { name: 'Liam Rosenior', era: '2022–2024', note: 'Rebuilt the side and returned it to the Championship play-off race.' }, { name: 'Grant McCann', era: '2019–2022', note: 'Managed the League One title and the return to the Championship.' }],
  'vfb-stuttgart': [{ name: 'Felix Magath', era: '2001–2004', note: 'Built a disciplined side that returned Stuttgart to the top.' }, { name: 'Armin Veh', era: '2006–2010', note: 'Managed the 2006–07 Bundesliga title.' }, { name: 'Sebastian Hoeneß', era: '2023–', note: 'Returned Stuttgart to the Champions League.' }],
  bournemouth: [{ name: 'Eddie Howe', era: '2008–2011, 2012–2020', note: 'Led the rise from League Two to the Premier League.' }, { name: 'Scott Parker', era: '2021–2022', note: 'Managed promotion back to the Premier League.' }, { name: 'Andoni Iraola', era: '2023–', note: 'Established an aggressive, high-pressing Premier League side.' }],
  brentford: [{ name: 'Mark Warburton', era: '2013–2015', note: 'Built the promotion side from League One.' }, { name: 'Dean Smith', era: '2015–2018', note: 'Consolidated the club in the Championship.' }, { name: 'Thomas Frank', era: '2018–', note: 'Won the 2020–21 play-off final and established Brentford in the Premier League.' }],
  'crystal-palace': [{ name: 'Steve Coppell', era: '1984–1993', note: 'Managed the 1990 FA Cup final side.' }, { name: 'Alan Pardew', era: '2015–2016', note: 'Returned the club to Wembley for the 2016 FA Cup final.' }, { name: 'Oliver Glasner', era: '2024–', note: 'Managed the 2024–25 FA Cup win.' }],
  girona: [{ name: 'Pablo Machín', era: '2014–2018', note: 'Led the first promotion to La Liga.' }, { name: 'Eusebio Sacristán', era: '2018–2019', note: 'Managed the club’s first top-flight survival campaign.' }, { name: 'Míchel', era: '2021–', note: 'Built the 2023–24 Champions League side.' }],
  hoffenheim: [{ name: 'Ralf Rangnick', era: '2006–2011', note: 'Built the promotion and early Bundesliga side.' }, { name: 'Julian Nagelsmann', era: '2013–2019', note: 'Developed the academy and managed Champions League qualification.' }, { name: 'Sebastian Hoeneß', era: '2020–2022', note: 'Took Hoffenheim back into European competition.' }],
  rennes: [{ name: 'Philippe Montanier', era: '2013–2016', note: 'Built a possession side that challenged for European places.' }, { name: 'Julien Stéphan', era: '2018–2021', note: 'Won the 2018–19 Coupe de France.' }, { name: 'Bruno Génésio', era: '2021–', note: 'Returned Rennes to European competition.' }],
  sunderland: [{ name: 'Bob Stokoe', era: '1972–1976', note: 'Managed the 1973 FA Cup win.' }, { name: 'Peter Reid', era: '1995–2002', note: 'Built the side that returned to the Premier League and finished seventh twice.' }, { name: 'Alex Neil', era: '2022–2023', note: 'Managed the 2022 League One play-off promotion.' }],
};
const culture = {
  'manchester-city': { prompt: 'Which song is Manchester City’s best-known anthem?', answer: 'Blue Moon', options: ['Blue Moon', 'You’ll Never Walk Alone', 'Glory Glory Man United', 'Marching On Together'], explanation: '“Blue Moon” has been sung at City since the 1980s.' },
  'hull-city-a': { prompt: 'What is Hull City’s nickname?', answer: 'The Tigers', options: ['The Tigers', 'The Foxes', 'The Seagulls', 'The Blades'], explanation: 'Hull City are nicknamed the Tigers.' },
  'vfb-stuttgart': { prompt: 'What is VfB Stuttgart’s nickname?', answer: 'Die Roten', options: ['Die Roten', 'Die Blauen', 'Die Adler', 'Die Werkself'], explanation: 'Die Roten refers to Stuttgart’s red shirt.' },
  bournemouth: { prompt: 'What is AFC Bournemouth’s nickname?', answer: 'The Cherries', options: ['The Cherries', 'The Tigers', 'The Saints', 'The Seagulls'], explanation: 'Bournemouth are nicknamed the Cherries.' },
  brentford: { prompt: 'What is Brentford’s nickname?', answer: 'The Bees', options: ['The Bees', 'The Wasps', 'The Hornets', 'The Cottagers'], explanation: 'Brentford are nicknamed the Bees.' },
  'crystal-palace': { prompt: 'What is Crystal Palace’s nickname?', answer: 'The Eagles', options: ['The Eagles', 'The Seagulls', 'The Lions', 'The Hammers'], explanation: 'Crystal Palace are nicknamed the Eagles.' },
  girona: { prompt: 'What are Girona’s red-and-white colours called?', answer: 'Blanquivermells', options: ['Blanquivermells', 'Blaugrana', 'Merengues', 'Txuri-urdin'], explanation: 'Blanquivermells means white-and-red.' },
  hoffenheim: { prompt: 'What is Hoffenheim’s nickname?', answer: 'Die Kraichgauer', options: ['Die Kraichgauer', 'Die Adler', 'Die Knappen', 'Die Werkself'], explanation: 'Die Kraichgauer refers to the Kraichgau region.' },
  rennes: { prompt: 'What are Rennes’ colours?', answer: 'Red and black', options: ['Red and black', 'Blue and white', 'Green and white', 'Yellow and blue'], explanation: 'Rennes are known as Les Rouge et Noir.' },
  sunderland: { prompt: 'What is Sunderland’s nickname?', answer: 'The Black Cats', options: ['The Black Cats', 'The Magpies', 'The Tigers', 'The Foxes'], explanation: 'Sunderland are nicknamed the Black Cats.' },
};
for (const [id, data] of Object.entries(clubs)) {
  HERITAGE.clubs[id] = { ...data, coverage: 'major-honours-attributed', note: 'Attributed club-history records, not a complete official cabinet.' };
  KNOWLEDGE.clubs[id] = { managers: knowledge[id], culture: culture[id] };
}
HERITAGE.generatedAt = new Date().toISOString();
fs.writeFileSync('src/data/clubHeritage.json', JSON.stringify(HERITAGE));
fs.writeFileSync('src/data/clubKnowledge.json', JSON.stringify(KNOWLEDGE));
console.log({ clubs: Object.keys(clubs).length });
