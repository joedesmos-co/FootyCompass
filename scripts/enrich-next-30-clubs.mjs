/**
 * Enrich the next 30 clubs with a shared heritage and knowledge layer.
 * Counts are attributed major-honour records, not complete cabinets.
 *
 * Run: node scripts/enrich-next-30-clubs.mjs
 */
import fs from 'node:fs';

const HERITAGE = JSON.parse(fs.readFileSync('src/data/clubHeritage.json', 'utf8'));
const KNOWLEDGE = JSON.parse(fs.readFileSync('src/data/clubKnowledge.json', 'utf8'));
const LEGENDS = JSON.parse(fs.readFileSync('src/data/clubLegends.json', 'utf8'));
const DATA = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));

const WIKI = (title) => `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;

const CLUBS = {
  everton: {
    source: WIKI('Everton F.C.'),
    formerNames: ["St Domingo's FC (1878–1879)"],
    honours: [['First Division / Premier League', 'league', 9], ['FA Cup', 'domestic-cup', 5], ['FA Charity Shield', 'super-cup', 9], ['UEFA Cup Winners’ Cup', 'continental', 1]],
    notableSeasons: [{ season: '1984–85', note: 'League champions, FA Cup finalists and European Cup Winners’ Cup winners.' }, { season: '1994–95', note: 'FA Cup winners under Joe Royle.' }, { season: '2004–05', note: 'Fourth-place finish and Champions League qualification.' }],
    managers: [{ name: 'Howard Kendall', era: '1981–1987, 1990–1993', note: 'Built the most successful Everton side of the 1980s.' }, { name: 'David Moyes', era: '2002–2013', note: 'Made Everton a consistent top-half side on a tight budget.' }, { name: 'Carlo Ancelotti', era: '2019–2021', note: 'Raised the club’s ambition before returning to Real Madrid.' }],
    rivalries: [{ name: 'Merseyside derby', opponentId: 'liverpool', description: 'The city derby against Liverpool, played continuously in the top flight for decades.' }],
    culture: { prompt: 'What is Everton’s long-standing nickname?', answer: 'The Toffees', options: ['The Toffees', 'The Hammers', 'The Baggies', 'The Blades'], explanation: 'Everton are nicknamed the Toffees, a name linked to a local sweet shop.' },
  },
  'newcastle-united': {
    source: WIKI('Newcastle United F.C.'),
    formerNames: ['Newcastle East End (1881–1892)', 'Newcastle West End (1882–1892)'],
    honours: [['First Division / Premier League', 'league', 4], ['FA Cup', 'domestic-cup', 6], ['EFL Cup', 'domestic-cup', 1], ['FA Charity Shield', 'super-cup', 1], ['Inter-Cities Fairs Cup', 'continental', 1], ['UEFA Intertoto Cup', 'continental', 1]],
    notableSeasons: [{ season: '1995–96', note: 'The Entertainers led the Premier League before Manchester United overtook them.' }, { season: '2002–03', note: 'Champions League football under Sir Bobby Robson.' }, { season: '2022–23', note: 'Champions League qualification and a first major cup final in decades.' }],
    managers: [{ name: 'Kevin Keegan', era: '1992–1997', note: 'Created the Entertainers and took Newcastle into the Premier League title race.' }, { name: 'Sir Bobby Robson', era: '1999–2004', note: 'Combined academy graduates and proven internationals to return the club to Europe.' }, { name: 'Eddie Howe', era: '2021–', note: 'Rebuilt the side after the takeover and ended the long wait for a domestic trophy.' }],
    rivalries: [{ name: 'Tyne–Wear derby', opponentId: null, description: 'Newcastle against Sunderland, the defining rivalry of north-east England.' }],
    culture: { prompt: 'What is Newcastle United’s home ground?', answer: 'St James’ Park', options: ['St James’ Park', 'Roker Park', 'Villa Park', 'Elland Road'], explanation: 'St James’ Park has been Newcastle’s home since the 1890s.' },
  },
  'west-ham-united': {
    source: WIKI('West Ham United F.C.'),
    formerNames: ['Thames Ironworks (1895–1900)'],
    honours: [['FA Cup', 'domestic-cup', 3], ['FA Charity Shield', 'super-cup', 1], ['European Cup Winners’ Cup', 'continental', 1], ['UEFA Conference League', 'continental', 1], ['UEFA Intertoto Cup', 'continental', 1]],
    notableSeasons: [{ season: '1964–65', note: 'European Cup Winners’ Cup winners with Bobby Moore and Geoff Hurst.' }, { season: '1980–81', note: 'League Cup finalists and promotion back to the First Division.' }, { season: '2022–23', note: 'Conference League winners, the club’s first major European trophy since 1965.' }],
    managers: [{ name: 'Ron Greenwood', era: '1961–1974', note: 'Built the academy and cup-winning side that supplied England’s 1966 core.' }, { name: 'John Lyall', era: '1974–1989', note: 'Won the FA Cup twice and oversaw the club’s most consistent cup era.' }, { name: 'David Moyes', era: '2017–2018, 2019–2024', note: 'Led the Conference League win and a sustained Premier League recovery.' }],
    rivalries: [{ name: 'Millwall rivalry', opponentId: null, description: 'A fierce London rivalry rooted in the docks and the Thames Ironworks heritage.' }, { name: 'West London derby', opponentId: 'chelsea', description: 'Local rivalry with Chelsea, sharpened by cup ties and relegation battles.' }],
    culture: { prompt: 'Which song is West Ham’s matchday anthem?', answer: 'I’m Forever Blowing Bubbles', options: ['I’m Forever Blowing Bubbles', 'Blue Moon', 'Marching On Together', 'The Liquidator'], explanation: '“I’m Forever Blowing Bubbles” has been sung at West Ham since the 1920s.' },
  },
  'leeds-united': {
    source: WIKI('Leeds United F.C.'),
    formerNames: [],
    honours: [['First Division', 'league', 3], ['FA Cup', 'domestic-cup', 1], ['EFL Cup', 'domestic-cup', 1], ['FA Charity Shield', 'super-cup', 2], ['Inter-Cities Fairs Cup', 'continental', 2]],
    notableSeasons: [{ season: '1973–74', note: 'League champions under Don Revie.' }, { season: '1974–75', note: 'European Cup finalists against Bayern Munich.' }, { season: '1991–92', note: 'Last champions of the old First Division.' }],
    managers: [{ name: 'Don Revie', era: '1961–1974', note: 'Turned Leeds into a dominant, abrasive and trophy-winning side.' }, { name: 'Howard Wilkinson', era: '1988–1996', note: 'Won the 1991–92 title and built the club’s modern training structure.' }, { name: 'Marcelo Bielsa', era: '2018–2022', note: 'Restored promotion and a distinctive high-intensity identity.' }],
    rivalries: [{ name: 'Roses rivalry', opponentId: 'manchester-united', description: 'Leeds against Manchester United, shaped by county rivalry and the 1960s–70s title battles.' }, { name: 'Chelsea rivalry', opponentId: 'chelsea', description: 'A modern rivalry intensified by title races and cup ties.' }],
    culture: { prompt: 'Which song is associated with Leeds United’s matchday?', answer: 'Marching On Together', options: ['Marching On Together', 'You’ll Never Walk Alone', 'I’m Forever Blowing Bubbles', 'Glory Glory Man United'], explanation: '“Marching On Together” is Leeds United’s best-known club song.' },
  },
  'nottingham-forest': {
    source: WIKI('Nottingham Forest F.C.'),
    formerNames: [],
    honours: [['First Division', 'league', 1], ['FA Cup', 'domestic-cup', 2], ['EFL Cup', 'domestic-cup', 4], ['FA Charity Shield', 'super-cup', 1], ['European Cup', 'continental', 2], ['European Super Cup', 'continental', 1]],
    notableSeasons: [{ season: '1977–78', note: 'League champions in the first season after promotion.' }, { season: '1978–79', note: 'First of two consecutive European Cup wins.' }, { season: '1979–80', note: 'Retained the European Cup and won the European Super Cup.' }],
    managers: [{ name: 'Brian Clough', era: '1975–1993', note: 'The defining manager of Forest’s league and European triumphs.' }, { name: 'Frank Clark', era: '1993–1996', note: 'Returned the club to European competition in the mid-1990s.' }, { name: 'Nuno Espírito Santo', era: '2023–', note: 'Rebuilt a promotion side into a Premier League team with a distinct counter-attacking style.' }],
    rivalries: [{ name: 'East Midlands derby', opponentId: 'derby-county', description: 'Forest against Derby County, the region’s defining rivalry.' }, { name: 'Notts County rivalry', opponentId: null, description: 'A city rivalry with Notts County, the world’s oldest professional club.' }],
    culture: { prompt: 'Which manager led Nottingham Forest to two European Cups?', answer: 'Brian Clough', options: ['Brian Clough', 'Don Revie', 'Bill Shankly', 'Arsène Wenger'], explanation: 'Brian Clough managed Forest from 1975 to 1993 and won the European Cup in 1979 and 1980.' },
  },
  'leicester-city': {
    source: WIKI('Leicester City F.C.'),
    formerNames: ['Leicester Fosse (1884–1919)'],
    honours: [['Premier League', 'league', 1], ['FA Cup', 'domestic-cup', 1], ['EFL Cup', 'domestic-cup', 3], ['FA Community Shield', 'super-cup', 1]],
    notableSeasons: [{ season: '2015–16', note: 'The 5,000–1 Premier League title, led by Claudio Ranieri and Jamie Vardy.' }, { season: '2020–21', note: 'FA Cup winners for the first time.' }, { season: '2019–20', note: 'Champions League qualification before the pandemic interrupted the season.' }],
    managers: [{ name: 'Martin O’Neill', era: '1995–2000', note: 'Built the side that won the League Cup and became a Premier League regular.' }, { name: 'Claudio Ranieri', era: '2015–2017', note: 'Managed the most improbable title win in Premier League history.' }, { name: 'Brendan Rodgers', era: '2019–2023', note: 'Won the FA Cup and twice challenged for Champions League places.' }],
    rivalries: [{ name: 'East Midlands derby', opponentId: 'nottingham-forest', description: 'Leicester against Nottingham Forest, a long-running regional rivalry.' }, { name: 'Derby rivalry', opponentId: 'derby-county', description: 'Another East Midlands rivalry with Derby County.' }],
    culture: { prompt: 'What is Leicester City’s nickname?', answer: 'The Foxes', options: ['The Foxes', 'The Tigers', 'The Canaries', 'The Seagulls'], explanation: 'Leicester are nicknamed the Foxes, a symbol used on the club crest.' },
  },
  brighton: {
    source: WIKI('Brighton & Hove Albion F.C.'),
    formerNames: [],
    honours: [['FA Charity Shield', 'super-cup', 1]],
    notableSeasons: [{ season: '1978–79', note: 'Promotion to the First Division for the first time.' }, { season: '2022–23', note: 'Qualified for the Europa League with a possession-heavy side.' }, { season: '2024–25', note: 'Established in the Premier League and reached a first major cup final.' }],
    managers: [{ name: 'Alan Mullery', era: '1974–1981', note: 'Led Brighton from the Third Division to the First Division.' }, { name: 'Graham Potter', era: '2019–2022', note: 'Built the modern possession-and-recruitment model.' }, { name: 'Roberto De Zerbi', era: '2022–2024', note: 'Took Brighton into Europe and developed a distinct build-up style.' }],
    rivalries: [{ name: 'M23 derby', opponentId: 'crystal-palace', description: 'Brighton against Crystal Palace, a rivalry named after the motorway linking the towns.' }],
    culture: { prompt: 'What is Brighton & Hove Albion’s nickname?', answer: 'The Seagulls', options: ['The Seagulls', 'The Foxes', 'The Cottagers', 'The Hatters'], explanation: 'Brighton are nicknamed the Seagulls, reflected in the club crest.' },
  },
  fulham: {
    source: WIKI('Fulham F.C.'),
    formerNames: ['Fulham St Andrew’s (1879–1888)', 'Fulham FC (1888–1905)'],
    honours: [['UEFA Intertoto Cup', 'continental', 1]],
    notableSeasons: [{ season: '2009–10', note: 'Europa League finalists under Roy Hodgson.' }, { season: '2017–18', note: 'Promotion through the Championship play-offs.' }, { season: '2022–23', note: 'A settled Premier League season under Marco Silva.' }],
    managers: [{ name: 'Alec Stock', era: '1972–1976', note: 'Took Fulham to the FA Cup final in 1975.' }, { name: 'Roy Hodgson', era: '2007–2010', note: 'Saved the club from relegation and led the Europa League run.' }, { name: 'Marco Silva', era: '2021–', note: 'Returned Fulham to the Premier League and established a structured attacking side.' }],
    rivalries: [{ name: 'West London derby', opponentId: 'chelsea', description: 'Fulham against Chelsea, the oldest west London rivalry.' }, { name: 'West London derby', opponentId: null, description: 'Local rivalry with Queens Park Rangers.' }],
    culture: { prompt: 'What is Fulham’s home ground?', answer: 'Craven Cottage', options: ['Craven Cottage', 'Loftus Road', 'The Den', 'Griffin Park'], explanation: 'Craven Cottage has been Fulham’s home since 1896.' },
  },
  'real-sociedad': {
    source: WIKI('Real Sociedad'),
    formerNames: ['Club Ciclista de San Sebastián (1909–1910)'],
    honours: [['La Liga', 'league', 2], ['Copa del Rey', 'domestic-cup', 3], ['Supercopa de España', 'super-cup', 1]],
    notableSeasons: [{ season: '1980–81', note: 'First La Liga title in the club’s history.' }, { season: '1981–82', note: 'Retained the league title.' }, { season: '2019–20', note: 'Copa del Rey winners in the delayed final.' }],
    managers: [{ name: 'Alberto Ormaetxea', era: '1978–1985', note: 'Managed the back-to-back league titles.' }, { name: 'John Toshack', era: '1985–1989', note: 'Won the Copa del Rey and built a more direct side.' }, { name: 'Imanol Alguacil', era: '2018–', note: 'Restored Real Sociedad to European football and won the 2020 Copa.' }],
    rivalries: [{ name: 'Basque derby', opponentId: 'athletic-club', description: 'Real Sociedad against Athletic Club, the two historic giants of the Basque Country.' }],
    culture: { prompt: 'What does the Basque nickname “Txuri-urdin” mean?', answer: 'White-blue', options: ['White-blue', 'Red-white', 'Blue-red', 'Green-white'], explanation: 'Txuri-urdin means white-blue, the club’s shirt colours.' },
  },
  'athletic-club': {
    source: WIKI('Athletic Bilbao'),
    formerNames: [],
    honours: [['La Liga', 'league', 8], ['Copa del Rey', 'domestic-cup', 24], ['Supercopa de España', 'super-cup', 3], ['Copa Eva Duarte', 'super-cup', 1]],
    notableSeasons: [{ season: '1983–84', note: 'League and Copa del Rey double.' }, { season: '2014–15', note: 'Supercopa de España winners against Barcelona.' }, { season: '2023–24', note: 'Copa del Rey winners after a 40-year wait.' }],
    managers: [{ name: 'Javier Clemente', era: '1981–1986', note: 'Managed the 1983–84 double and the club’s Basque-only policy.' }, { name: 'Luis Fernández', era: '1996–2000', note: 'Took Athletic back into the Champions League.' }, { name: 'Ernesto Valverde', era: '2013–2017, 2022–', note: 'Won the 2024 Copa del Rey and restored a top-four side.' }],
    rivalries: [{ name: 'Basque derby', opponentId: 'real-sociedad', description: 'Athletic against Real Sociedad, the Basque Country’s defining fixture.' }],
    culture: { prompt: 'What is Athletic Club’s player-recruitment policy?', answer: 'Basque players only', options: ['Basque players only', 'Academy players only', 'Spanish players only', 'No foreign players over 30'], explanation: 'Athletic have a long-standing policy of fielding players from the Basque Country or formed in Basque academies.' },
  },
  valencia: {
    source: WIKI('Valencia CF'),
    formerNames: [],
    honours: [['La Liga', 'league', 6], ['Copa del Rey', 'domestic-cup', 8], ['Supercopa de España', 'super-cup', 1], ['European Cup Winners’ Cup', 'continental', 1], ['UEFA Cup', 'continental', 1], ['UEFA Intertoto Cup', 'continental', 1]],
    notableSeasons: [{ season: '2001–02', note: 'La Liga title under Rafa Benítez.' }, { season: '2003–04', note: 'League and UEFA Cup double.' }, { season: '2018–19', note: 'Copa del Rey winners on the club’s centenary.' }],
    managers: [{ name: 'Alfredo Di Stéfano', era: '1970–1974', note: 'Led Valencia to the 1970–71 league title.' }, { name: 'Rafa Benítez', era: '2001–2004', note: 'Won two league titles and the UEFA Cup.' }, { name: 'Unai Emery', era: '2008–2012', note: 'Built a Europa League-contending side around David Villa and David Silva.' }],
    rivalries: [{ name: 'Valencia derby', opponentId: null, description: 'Valencia against Levante, the city’s local rivalry.' }, { name: 'Villarreal rivalry', opponentId: 'villarreal', description: 'A regional rivalry with Villarreal in the Valencian Community.' }],
    culture: { prompt: 'What is Valencia’s nickname?', answer: 'Los Che', options: ['Los Che', 'Los Blancos', 'Los Rojiblancos', 'Los Leones'], explanation: 'Valencia are commonly called Los Che, a Valencian-language nickname.' },
  },
  villarreal: {
    source: WIKI('Villarreal CF'),
    formerNames: [],
    honours: [['UEFA Europa League', 'continental', 1], ['UEFA Intertoto Cup', 'continental', 2]],
    notableSeasons: [{ season: '2005–06', note: 'Champions League semi-finalists.' }, { season: '2020–21', note: 'Europa League winners against Manchester United.' }, { season: '2021–22', note: 'Champions League semi-finalists under Unai Emery.' }],
    managers: [{ name: 'Manuel Pellegrini', era: '2004–2009', note: 'Took Villarreal to the Champions League semi-finals.' }, { name: 'Marcelino', era: '2013–2016', note: 'Built the side that returned to Europe and challenged the top four.' }, { name: 'Unai Emery', era: '2020–2022', note: 'Won the Europa League and reached another Champions League semi-final.' }],
    rivalries: [{ name: 'Valencian Community rivalry', opponentId: 'valencia', description: 'A regional rivalry with Valencia.' }],
    culture: { prompt: 'What is Villarreal’s nickname?', answer: 'The Yellow Submarine', options: ['The Yellow Submarine', 'The White Wall', 'The Blue Tide', 'The Green Machine'], explanation: 'Villarreal are nicknamed the Yellow Submarine after their yellow kit and the Beatles song.' },
  },
  lazio: {
    source: WIKI('S.S. Lazio'),
    formerNames: [],
    honours: [['Serie A', 'league', 2], ['Coppa Italia', 'domestic-cup', 7], ['Supercoppa Italiana', 'super-cup', 5], ['UEFA Cup Winners’ Cup', 'continental', 1], ['UEFA Super Cup', 'continental', 1]],
    notableSeasons: [{ season: '1973–74', note: 'First Serie A title.' }, { season: '1998–99', note: 'European Cup Winners’ Cup winners.' }, { season: '1999–2000', note: 'Serie A and Coppa Italia double.' }],
    managers: [{ name: 'Tommaso Maestrelli', era: '1971–1976', note: 'Managed the 1973–74 Scudetto side.' }, { name: 'Sven-Göran Eriksson', era: '1997–2001', note: 'Won the Cup Winners’ Cup, UEFA Super Cup and the 1999–2000 double.' }, { name: 'Simone Inzaghi', era: '2016–2021', note: 'Won the Coppa Italia and took Lazio back into the Champions League.' }],
    rivalries: [{ name: 'Derby della Capitale', opponentId: 'roma', description: 'Lazio against Roma, the fierce capital derby.' }],
    culture: { prompt: 'What is Lazio’s nickname?', answer: 'Biancocelesti', options: ['Biancocelesti', 'Nerazzurri', 'Rossoneri', 'Bianconeri'], explanation: 'Biancocelesti means white-sky-blue, Lazio’s colours.' },
  },
  fiorentina: {
    source: WIKI('ACF Fiorentina'),
    formerNames: ['ACF Fiorentina (1926–2002)', 'Florentia Viola (2002–2003)'],
    honours: [['Serie A', 'league', 2], ['Coppa Italia', 'domestic-cup', 6], ['Supercoppa Italiana', 'super-cup', 1], ['UEFA Cup Winners’ Cup', 'continental', 1]],
    notableSeasons: [{ season: '1955–56', note: 'First Serie A title.' }, { season: '1960–61', note: 'European Cup Winners’ Cup winners.' }, { season: '2022–23', note: 'Conference League finalists under Vincenzo Italiano.' }],
    managers: [{ name: 'Fulvio Bernardini', era: '1954–1957', note: 'Managed the 1955–56 Scudetto.' }, { name: 'Cesare Prandelli', era: '2005–2010', note: 'Built the side that reached the Champions League and challenged for the title.' }, { name: 'Vincenzo Italiano', era: '2021–2024', note: 'Took Fiorentina to consecutive European finals.' }],
    rivalries: [{ name: 'Fiorentina–Juventus rivalry', opponentId: 'juventus', description: 'A bitter rivalry rooted in the 1981–82 title race and regional tension.' }],
    culture: { prompt: 'What is Fiorentina’s nickname?', answer: 'La Viola', options: ['La Viola', 'La Dea', 'I Giallorossi', 'I Bianconeri'], explanation: 'La Viola refers to the club’s purple kit.' },
  },
  atalanta: {
    source: WIKI('Atalanta BC'),
    formerNames: ['Atalanta Bergamasca Calcio (1907–present)'],
    honours: [['Coppa Italia', 'domestic-cup', 1], ['UEFA Europa League', 'continental', 1]],
    notableSeasons: [{ season: '2019–20', note: 'Champions League quarter-finalists in the club’s first European campaign.' }, { season: '2023–24', note: 'Europa League winners against Bayer Leverkusen.' }, { season: '2024–25', note: 'Serie A title race and a settled top-four side.' }],
    managers: [{ name: 'Emiliano Mondonico', era: '1987–1990', note: 'Took Atalanta into Europe and the UEFA Cup.' }, { name: 'Gian Piero Gasperini', era: '2016–', note: 'Built the most distinctive Atalanta side in modern history and won the 2024 Europa League.' }],
    rivalries: [{ name: 'Lombardy rivalry', opponentId: 'brescia', description: 'Atalanta against Brescia, a regional rivalry in Lombardy.' }],
    culture: { prompt: 'What is Atalanta’s nickname?', answer: 'La Dea', options: ['La Dea', 'La Viola', 'I Leoni', 'I Lupi'], explanation: 'La Dea means the goddess, taken from the club’s crest.' },
  },
  'bayer-leverkusen': {
    source: WIKI('Bayer 04 Leverkusen'),
    formerNames: [],
    honours: [['Bundesliga', 'league', 1], ['DFB-Pokal', 'domestic-cup', 2], ['UEFA Cup', 'continental', 1]],
    notableSeasons: [{ season: '1987–88', note: 'UEFA Cup winners.' }, { season: '2001–02', note: 'Champions League finalists and Bundesliga runners-up.' }, { season: '2023–24', note: 'Unbeaten Bundesliga and DFB-Pokal double under Xabi Alonso.' }],
    managers: [{ name: 'Christoph Daum', era: '1996–2000', note: 'Built the side that challenged Bayern and reached the Champions League.' }, { name: 'Klaus Toppmöller', era: '2001–2003', note: 'Managed the 2002 Champions League final run.' }, { name: 'Xabi Alonso', era: '2022–2025', note: 'Delivered the club’s first Bundesliga title in an unbeaten season.' }],
    rivalries: [{ name: 'Rhine derby', opponentId: null, description: 'Leverkusen against 1. FC Köln, the local Rhine rivalry.' }],
    culture: { prompt: 'What is Bayer Leverkusen’s nickname?', answer: 'Die Werkself', options: ['Die Werkself', 'Die Adler', 'Die Knappen', 'Die Grün-Weißen'], explanation: 'Die Werkself means the works team, reflecting the club’s Bayer factory origins.' },
  },
  'eintracht-frankfurt': {
    source: WIKI('Eintracht Frankfurt'),
    formerNames: [],
    honours: [['Bundesliga', 'league', 1], ['DFB-Pokal', 'domestic-cup', 5], ['UEFA Cup', 'continental', 2], ['UEFA Europa League', 'continental', 1]],
    notableSeasons: [{ season: '1958–59', note: 'German championship winners.' }, { season: '2017–18', note: 'DFB-Pokal winners against Bayern Munich.' }, { season: '2021–22', note: 'Europa League winners after a run through the knockout rounds.' }],
    managers: [{ name: 'Paul Oßwald', era: '1958–1964', note: 'Managed the 1959 German championship side.' }, { name: 'Niko Kovač', era: '2016–2018', note: 'Won the 2018 DFB-Pokal and built a disciplined cup side.' }, { name: 'Oliver Glasner', era: '2021–2023', note: 'Won the 2022 Europa League and reached the Champions League.' }],
    rivalries: [{ name: 'Rhine-Main derby', opponentId: null, description: 'Eintracht against Mainz 05, the Rhine-Main regional rivalry.' }],
    culture: { prompt: 'What is Eintracht Frankfurt’s nickname?', answer: 'Die Adler', options: ['Die Adler', 'Die Werkself', 'Die Knappen', 'Die Roten'], explanation: 'Die Adler means the Eagles, the club’s crest and nickname.' },
  },
  'schalke-04': {
    source: WIKI('FC Schalke 04'),
    formerNames: [],
    honours: [['Bundesliga', 'league', 7], ['DFB-Pokal', 'domestic-cup', 5], ['DFB-Supercup', 'super-cup', 1], ['UEFA Cup', 'continental', 1], ['UEFA Intertoto Cup', 'continental', 2]],
    notableSeasons: [{ season: '1996–97', note: 'UEFA Cup winners on penalties against Inter.' }, { season: '2000–01', note: 'Bundesliga runners-up on the final day.' }, { season: '2010–11', note: 'Champions League semi-finalists under Felix Magath and Ralf Rangnick.' }],
    managers: [{ name: 'Huub Stevens', era: '1996–2002', note: 'Won the 1997 UEFA Cup and built a powerful, direct side.' }, { name: 'Felix Magath', era: '2009–2011', note: 'Took Schalke to the Champions League semi-finals.' }, { name: 'Domenico Tedesco', era: '2017–2019', note: 'Led a young side to a second-place Bundesliga finish.' }],
    rivalries: [{ name: 'Revierderby', opponentId: 'borussia-dortmund', description: 'Schalke against Borussia Dortmund, the Ruhr’s defining derby.' }],
    culture: { prompt: 'What is Schalke 04’s traditional miners’ greeting?', answer: 'Glück auf', options: ['Glück auf', 'Servus', 'Moin', 'Tschüss'], explanation: 'Glück auf is the traditional miners’ greeting associated with Schalke’s Ruhr heritage.' },
  },
  'werder-bremen': {
    source: WIKI('SV Werder Bremen'),
    formerNames: [],
    honours: [['Bundesliga', 'league', 4], ['DFB-Pokal', 'domestic-cup', 6], ['DFB-Supercup', 'super-cup', 3], ['UEFA Cup Winners’ Cup', 'continental', 1], ['UEFA Intertoto Cup', 'continental', 1]],
    notableSeasons: [{ season: '1964–65', note: 'First Bundesliga title.' }, { season: '1991–92', note: 'European Cup Winners’ Cup winners.' }, { season: '2003–04', note: 'Bundesliga and DFB-Pokal double.' }],
    managers: [{ name: 'Otto Rehhagel', era: '1981–1995', note: 'Won two Bundesliga titles and the 1992 Cup Winners’ Cup.' }, { name: 'Thomas Schaaf', era: '1999–2013', note: 'Managed the 2004 double and a long European run.' }, { name: 'Florian Kohfeldt', era: '2017–2021', note: 'Built an entertaining side before the club’s relegation battle.' }],
    rivalries: [{ name: 'Nordderby', opponentId: null, description: 'Werder Bremen against Hamburger SV, the north German derby.' }],
    culture: { prompt: 'What is Werder Bremen’s nickname?', answer: 'Die Grün-Weißen', options: ['Die Grün-Weißen', 'Die Roten', 'Die Adler', 'Die Werkself'], explanation: 'Die Grün-Weißen means the green-whites, the club’s colours.' },
  },
  lyon: {
    source: WIKI('Olympique Lyonnais'),
    formerNames: [],
    honours: [['Ligue 1', 'league', 7], ['Coupe de France', 'domestic-cup', 5], ['Coupe de la Ligue', 'domestic-cup', 1], ['Trophée des Champions', 'super-cup', 8], ['UEFA Intertoto Cup', 'continental', 1]],
    notableSeasons: [{ season: '2001–02', note: 'First Ligue 1 title, the start of seven consecutive championships.' }, { season: '2009–10', note: 'Champions League semi-finalists.' }, { season: '2019–20', note: 'Champions League semi-finalists under Rudi Garcia.' }],
    managers: [{ name: 'Gérard Houllier', era: '2005–2007', note: 'Continued the title run and strengthened the club’s European profile.' }, { name: 'Rémi Garde', era: '2011–2014', note: 'Won the Coupe de France and brought through academy players.' }, { name: 'Bruno Génésio', era: '2015–2019', note: 'Reached the Europa League semi-final and rebuilt the side.' }],
    rivalries: [{ name: 'Rhône derby', opponentId: null, description: 'Lyon against Saint-Étienne, the Rhône-Alpes rivalry.' }],
    culture: { prompt: 'What is Lyon’s nickname?', answer: 'Les Gones', options: ['Les Gones', 'Les Dogues', 'Les Aiglons', 'Les Verts'], explanation: 'Les Gones is a Lyonnais term for the city’s children and the club’s nickname.' },
  },
  monaco: {
    source: WIKI('AS Monaco FC'),
    formerNames: [],
    honours: [['Ligue 1', 'league', 8], ['Coupe de France', 'domestic-cup', 5], ['Coupe de la Ligue', 'domestic-cup', 1], ['Trophée des Champions', 'super-cup', 4]],
    notableSeasons: [{ season: '1996–97', note: 'Ligue 1 title under Jean Tigana.' }, { season: '2003–04', note: 'Champions League finalists under Didier Deschamps.' }, { season: '2016–17', note: 'Ligue 1 title and Champions League semi-final with Kylian Mbappé.' }],
    managers: [{ name: 'Arsène Wenger', era: '1987–1994', note: 'Won the 1987–88 title and built the club’s modern reputation.' }, { name: 'Didier Deschamps', era: '2001–2005', note: 'Took Monaco to the 2004 Champions League final.' }, { name: 'Leonardo Jardim', era: '2014–2018', note: 'Won the 2016–17 Ligue 1 title and developed a young attacking side.' }],
    rivalries: [{ name: 'Côte d’Azur derby', opponentId: null, description: 'Monaco against Nice, the French Riviera derby.' }],
    culture: { prompt: 'Where does AS Monaco play its home matches?', answer: 'Stade Louis II', options: ['Stade Louis II', 'Stade Vélodrome', 'Parc des Princes', 'Stade Geoffroy-Guichard'], explanation: 'Monaco play at the Stade Louis II in the Fontvieille district.' },
  },
  lille: {
    source: WIKI('Lille OSC'),
    formerNames: ['Olympique Lillois (1902–1944)', 'SC Fives (1901–1944)'],
    honours: [['Ligue 1', 'league', 5], ['Coupe de France', 'domestic-cup', 6], ['Trophée des Champions', 'super-cup', 1]],
    notableSeasons: [{ season: '2010–11', note: 'Ligue 1 and Coupe de France double.' }, { season: '2020–21', note: 'Ligue 1 title under Christophe Galtier.' }, { season: '2022–23', note: 'A top-five finish and a return to European competition.' }],
    managers: [{ name: 'Claude Puel', era: '2002–2008', note: 'Built the side that challenged for the title and developed Eden Hazard.' }, { name: 'Rudi Garcia', era: '2013–2016', note: 'Restored Lille to the Champions League.' }, { name: 'Christophe Galtier', era: '2017–2021', note: 'Managed the 2020–21 Ligue 1 title.' }],
    rivalries: [{ name: 'Nord derby', opponentId: null, description: 'Lille against Lens, the Nord-Pas-de-Calais derby.' }],
    culture: { prompt: 'What is Lille’s nickname?', answer: 'Les Dogues', options: ['Les Dogues', 'Les Gones', 'Les Verts', 'Les Aiglons'], explanation: 'Les Dogues means the mastiffs, the club’s nickname.' },
  },
  feyenoord: {
    source: WIKI('Feyenoord'),
    formerNames: ['Wilhelmina (1908–1912)', 'Hillese Football Club (1912–1917)'],
    honours: [['Eredivisie', 'league', 16], ['KNVB Cup', 'domestic-cup', 14], ['Johan Cruyff Shield', 'super-cup', 4], ['European Cup', 'continental', 1], ['UEFA Cup', 'continental', 2]],
    notableSeasons: [{ season: '1969–70', note: 'European Cup winners against Celtic.' }, { season: '1973–74', note: 'UEFA Cup winners.' }, { season: '2001–02', note: 'UEFA Cup winners under Bert van Marwijk.' }],
    managers: [{ name: 'Ernst Happel', era: '1969–1973', note: 'Managed the 1970 European Cup win.' }, { name: 'Bert van Marwijk', era: '2000–2004', note: 'Won the 2002 UEFA Cup.' }, { name: 'Arne Slot', era: '2021–2024', note: 'Won the 2022–23 Eredivisie and reached the Europa Conference League final.' }],
    rivalries: [{ name: 'De Klassieker', opponentId: 'ajax', description: 'Feyenoord against Ajax, the Netherlands’ defining rivalry.' }],
    culture: { prompt: 'What is Feyenoord’s stadium called?', answer: 'De Kuip', options: ['De Kuip', 'Johan Cruyff Arena', 'Philips Stadion', 'GelreDome'], explanation: 'De Kuip means the tub, the nickname of Feyenoord’s stadium.' },
  },
  psv: {
    source: WIKI('PSV Eindhoven'),
    formerNames: [],
    honours: [['Eredivisie', 'league', 25], ['KNVB Cup', 'domestic-cup', 11], ['Johan Cruyff Shield', 'super-cup', 11], ['European Cup', 'continental', 1], ['UEFA Cup', 'continental', 1]],
    notableSeasons: [{ season: '1987–88', note: 'European Cup winners with Guus Hiddink and a young Romário.' }, { season: '2004–05', note: 'Champions League semi-finalists.' }, { season: '2017–18', note: 'Eredivisie title under Phillip Cocu.' }],
    managers: [{ name: 'Guus Hiddink', era: '1983–1987, 2002–2006', note: 'Won the 1988 European Cup and multiple league titles.' }, { name: 'Bobby Robson', era: '1990–1992', note: 'Won two Eredivisie titles with an attacking side.' }, { name: 'Peter Bosz', era: '2023–', note: 'Restored PSV as the dominant domestic side and a Champions League knockout team.' }],
    rivalries: [{ name: 'De Topper', opponentId: 'ajax', description: 'PSV against Ajax, the rivalry between the Netherlands’ two biggest clubs.' }],
    culture: { prompt: 'What is PSV’s nickname?', answer: 'Boeren', options: ['Boeren', 'Godenzonen', 'Friezen', 'Kakkerlakken'], explanation: 'Boeren means farmers, PSV’s long-standing nickname.' },
  },
  'sporting-cp': {
    source: WIKI('Sporting CP'),
    formerNames: ['Sport Club de Belas (1906)', 'Campo Grande Football Club (1906–1908)'],
    honours: [['Primeira Liga', 'league', 21], ['Taça de Portugal', 'domestic-cup', 17], ['Taça da Liga', 'domestic-cup', 4], ['Supertaça Cândido de Oliveira', 'super-cup', 9], ['UEFA Cup Winners’ Cup', 'continental', 1]],
    notableSeasons: [{ season: '1963–64', note: 'European Cup Winners’ Cup winners.' }, { season: '2020–21', note: 'Primeira Liga title under Rúben Amorim.' }, { season: '2023–24', note: 'Primeira Liga title with a young, high-pressing side.' }],
    managers: [{ name: 'Jorge Jesus', era: '2015–2018, 2020–2021', note: 'Won the 2020–21 Primeira Liga and built a title-winning side.' }, { name: 'Rúben Amorim', era: '2020–2024', note: 'Won two Primeira Liga titles and developed a distinctive back-three system.' }, { name: 'Robert Kelly', era: '1948–1954', note: 'Managed one of Sporting’s strongest early sides.' }],
    rivalries: [{ name: 'Derby de Lisboa', opponentId: 'benfica', description: 'Sporting against Benfica, Lisbon’s defining derby.' }, { name: 'Sporting–Porto rivalry', opponentId: 'porto', description: 'A long-running rivalry with Porto for Portuguese dominance.' }],
    culture: { prompt: 'What is Sporting CP’s nickname?', answer: 'Os Leões', options: ['Os Leões', 'As Águias', 'Os Dragões', 'Os Tripeiros'], explanation: 'Os Leões means the lions, the symbol on Sporting’s crest.' },
  },
  galatasaray: {
    source: WIKI('Galatasaray S.K. (football)'),
    formerNames: [],
    honours: [['Süper Lig', 'league', 24], ['Turkish Cup', 'domestic-cup', 18], ['Turkish Super Cup', 'super-cup', 16], ['UEFA Cup', 'continental', 1], ['UEFA Super Cup', 'continental', 1]],
    notableSeasons: [{ season: '1999–2000', note: 'UEFA Cup and UEFA Super Cup winners.' }, { season: '2011–12', note: 'Süper Lig title in the club’s first season at Rams Park.' }, { season: '2022–23', note: 'Süper Lig title under Okan Buruk.' }],
    managers: [{ name: 'Fatih Terim', era: '1996–2000, 2011–2013, 2017–2022', note: 'The defining manager of modern Galatasaray and the 2000 UEFA Cup win.' }, { name: 'Mircea Lucescu', era: '2000–2002', note: 'Won the UEFA Super Cup and another league title.' }, { name: 'Okan Buruk', era: '2022–', note: 'Won back-to-back Süper Lig titles with an aggressive attacking side.' }],
    rivalries: [{ name: 'Kıtalar Arası Derbi', opponentId: null, description: 'Galatasaray against Fenerbahçe, the intercontinental Istanbul derby.' }],
    culture: { prompt: 'What is Galatasaray’s nickname?', answer: 'Cimbom', options: ['Cimbom', 'Kara Kartallar', 'Sarı Kanaryalar', 'Bordo-Mavililer'], explanation: 'Cimbom is the club’s best-known nickname.' },
  },
  corinthians: {
    source: WIKI('Sport Club Corinthians Paulista'),
    formerNames: [],
    honours: [['Campeonato Brasileiro Série A', 'league', 7], ['Copa do Brasil', 'domestic-cup', 4], ['Campeonato Paulista', 'league', 30], ['Copa Libertadores', 'continental', 1], ['FIFA Club World Cup', 'continental', 2], ['Recopa Sudamericana', 'super-cup', 1]],
    notableSeasons: [{ season: '1999', note: 'Campeonato Brasileiro title.' }, { season: '2012', note: 'Copa Libertadores and FIFA Club World Cup winners.' }, { season: '2015', note: 'Campeonato Brasileiro title under Tite.' }],
    managers: [{ name: 'Tite', era: '2010–2013, 2015–2016', note: 'Won the 2012 Libertadores and Club World Cup and the 2015 Brasileirão.' }, { name: 'Fábio Carille', era: '2017–2018', note: 'Won the 2017 Brasileirão with a compact, counter-attacking side.' }, { name: 'Vítor Pereira', era: '2022–2023', note: 'Reached the Copa Libertadores semi-finals and rebuilt the squad.' }],
    rivalries: [{ name: 'Derby Paulista', opponentId: 'palmeiras', description: 'Corinthians against Palmeiras, São Paulo’s biggest derby.' }, { name: 'Majestoso', opponentId: 'sao-paulo', description: 'Corinthians against São Paulo, a major São Paulo rivalry.' }],
    culture: { prompt: 'What is Corinthians’ nickname?', answer: 'Timão', options: ['Timão', 'Tricolor', 'Peixe', 'Galo'], explanation: 'Timão means the big team, Corinthians’ best-known nickname.' },
  },
  fluminense: {
    source: WIKI('Fluminense FC'),
    formerNames: [],
    honours: [['Campeonato Brasileiro Série A', 'league', 4], ['Copa do Brasil', 'domestic-cup', 1], ['Campeonato Carioca', 'league', 33], ['Copa Libertadores', 'continental', 1], ['Recopa Sudamericana', 'super-cup', 1]],
    notableSeasons: [{ season: '2010', note: 'Campeonato Brasileiro title.' }, { season: '2012', note: 'Campeonato Brasileiro title with Fred and Deco.' }, { season: '2023', note: 'Copa Libertadores winners for the first time.' }],
    managers: [{ name: 'Abel Braga', era: '2005–2008, 2017–2018', note: 'Won the 2012 Brasileirão and built the 2023 Libertadores core.' }, { name: 'Fernando Diniz', era: '2021–2024', note: 'Won the 2023 Copa Libertadores with a fluid attacking style.' }, { name: 'Roger Machado', era: '2024–', note: 'Took over a Libertadores-winning squad and refreshed the side.' }],
    rivalries: [{ name: 'Fla-Flu', opponentId: 'flamengo', description: 'Fluminense against Flamengo, Rio de Janeiro’s classic derby.' }, { name: 'Clássico dos Gigantes', opponentId: null, description: 'Fluminense against Vasco da Gama.' }],
    culture: { prompt: 'What is Fluminense’s nickname?', answer: 'Tricolor', options: ['Tricolor', 'Timão', 'Peixe', 'Galo'], explanation: 'Tricolor refers to the club’s three colours: green, white and red.' },
  },
  'sao-paulo': {
    source: WIKI('São Paulo FC'),
    formerNames: [],
    honours: [['Campeonato Brasileiro Série A', 'league', 6], ['Copa do Brasil', 'domestic-cup', 1], ['Campeonato Paulista', 'league', 22], ['Copa Libertadores', 'continental', 3], ['FIFA Club World Cup', 'continental', 1], ['Recopa Sudamericana', 'super-cup', 2]],
    notableSeasons: [{ season: '1992', note: 'Copa Libertadores and Intercontinental Cup winners under Telê Santana.' }, { season: '2005', note: 'FIFA Club World Cup winners.' }, { season: '2006–08', note: 'Three consecutive Campeonato Brasileiro titles.' }],
    managers: [{ name: 'Telê Santana', era: '1990–1996', note: 'Won two Libertadores titles and the 1992 Intercontinental Cup.' }, { name: 'Muricy Ramalho', era: '2006–2009, 2013–2015', note: 'Managed three consecutive Brasileirão titles.' }, { name: 'Rogério Ceni', era: '2022–2023', note: 'Returned the club to the Libertadores and built a younger side.' }],
    rivalries: [{ name: 'Majestoso', opponentId: 'corinthians', description: 'São Paulo against Corinthians, the state’s biggest rivalry.' }, { name: 'Choque-Rei', opponentId: 'palmeiras', description: 'São Paulo against Palmeiras, a fierce São Paulo derby.' }],
    culture: { prompt: 'What is São Paulo’s nickname?', answer: 'Tricolor Paulista', options: ['Tricolor Paulista', 'Timão', 'Peixe', 'Galo'], explanation: 'Tricolor Paulista reflects the club’s white, red and black colours.' },
  },
  'al-nassr': {
    source: WIKI('Al-Nassr FC'),
    formerNames: [],
    honours: [['Saudi Pro League', 'league', 9], ["King's Cup", 'domestic-cup', 6], ['Saudi Super Cup', 'super-cup', 2], ['Asian Cup Winners’ Cup', 'continental', 1], ['Asian Super Cup', 'continental', 1]],
    notableSeasons: [{ season: '1997–98', note: 'Asian Cup Winners’ Cup and Asian Super Cup winners.' }, { season: '2018–19', note: 'Saudi Pro League title.' }, { season: '2022–23', note: 'Cristiano Ronaldo’s arrival transformed the club’s global profile.' }],
    managers: [{ name: 'Luís Castro', era: '2022–2023', note: 'Managed the side before Ronaldo’s arrival and the title push.' }, { name: 'Stefano Pioli', era: '2024–2025', note: 'Took over a star-heavy squad and rebuilt the structure.' }, { name: 'Jorge Jesus', era: '2023–2024', note: 'Managed the club during a major transition and cup run.' }],
    rivalries: [{ name: 'Riyadh derby', opponentId: 'al-hilal-sfc', description: 'Al Nassr against Al Hilal, the Saudi capital’s defining rivalry.' }],
    culture: { prompt: 'What is Al Nassr’s nickname?', answer: 'Al Alami', options: ['Al Alami', 'Al Hilal', 'Al Ittihad', 'Al Ahli'], explanation: 'Al Alami means the global one, Al Nassr’s nickname.' },
  },
};

const MISSING_CLUBS = Object.keys(CLUBS).filter((id) => !DATA.clubs.some((club) => club.id === id));
if (MISSING_CLUBS.length) {
  console.log('Missing club ids:', MISSING_CLUBS.join(', '));
}

for (const [id, config] of Object.entries(CLUBS)) {
  HERITAGE.clubs[id] = {
    source: config.source,
    formerNames: config.formerNames,
    honours: config.honours,
    notableSeasons: config.notableSeasons,
    rivalries: config.rivalries,
    coverage: 'major-honours-attributed',
    note: 'Major honour counts are attributed club-history records, not a complete official cabinet.',
  };
  KNOWLEDGE.clubs[id] = {
    managers: config.managers,
    culture: config.culture,
  };
}

// Pick legends from documented player spells, not from reputation alone.
for (const id of Object.keys(CLUBS)) {
  const club = DATA.clubs.find((item) => item.id === id);
  if (!club) continue;
  const candidates = DATA.players
    .filter((player) => (player.spells || []).some((spell) => spell.clubId === id))
    .map((player) => {
      const spells = player.spells.filter((spell) => spell.clubId === id);
      const years = spells.reduce((sum, spell) => {
        const start = Number(spell.start?.slice(0, 4));
        const end = Number(spell.end?.slice(0, 4)) || (spell.ongoing ? 2026 : start);
        return start ? sum + Math.max(1, end - start + 1) : sum;
      }, 0);
      return { player, years, honours: (player.honours || []).length };
    })
    .sort((a, b) => b.years - a.years || b.honours - a.honours || a.player.name.localeCompare(b.player.name))
    .slice(0, 3);
  LEGENDS.clubs[id] = candidates.map(({ player, years }) => ({
    playerId: player.id,
    reason: `${years} documented season${years === 1 ? '' : 's'} at ${club.name} in the FootyCompass player graph.`,
  }));
}

HERITAGE.generatedAt = new Date().toISOString();
KNOWLEDGE.schemaVersion = KNOWLEDGE.schemaVersion || 1;
LEGENDS.generatedAt = new Date().toISOString();
fs.writeFileSync('src/data/clubHeritage.json', JSON.stringify(HERITAGE));
fs.writeFileSync('src/data/clubKnowledge.json', JSON.stringify(KNOWLEDGE));
fs.writeFileSync('src/data/clubLegends.json', JSON.stringify(LEGENDS));

const report = Object.entries(CLUBS).map(([id, config]) => ({
  id,
  name: DATA.clubs.find((club) => club.id === id)?.name || id,
  honours: config.honours.length,
  honourTitles: config.honours.reduce((sum, row) => sum + row[2], 0),
  managers: config.managers.length,
  rivalries: config.rivalries.length,
  notableSeasons: config.notableSeasons.length,
  culture: Boolean(config.culture),
  legends: LEGENDS.clubs[id]?.length || 0,
}));
fs.writeFileSync('qa/next-30-clubs.json', JSON.stringify({ generatedAt: new Date().toISOString(), clubs: report, policy: 'Attributed major honours, broad manager eras, editorial rivalries, defining seasons and existing player-graph legends. Not a claim of complete coverage.' }, null, 2));
console.log(report);
