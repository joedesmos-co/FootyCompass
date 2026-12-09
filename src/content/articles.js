import { expansionClubGuides } from './expansionGuides.js';
import { betaClubGuides } from './betaGuides.js';
import { touchlineClubGuides } from './touchlineGuides.js';
import { invinciblesClubGuides } from './invinciblesGuides.js';
import { infinityClubGuides } from './infinityGuides.js';
import { legendsClubGuides } from './legendsGuides.js';
import { goldenClubGuides } from './goldenGuides.js';
import { alNassrGuide } from './alNassrGuide.js';

// Editorial content for FootyCompass.
// All articles are original copy. Factual claims are checked against the
// sources listed on each article; club and player links point into the
// shared football dataset.

export const clubGuides = [
  {
    kind: 'club-guide',
    slug: 'arsenal',
    clubId: 'arsenal',
    title: 'Arsenal: north London, nerve and reinvention',
    dek: 'A club built by factory workers, defined by a back four, and still arguing about how football should feel.',
    readingTime: 6,
    category: 'Club guide',
    href: '/learn/club-guides/arsenal',
    keywords: 'arsenal gunners north london emirates highbury wenger invincibles',
    tone: 'red',
    sections: [
      {
        heading: 'The club in one paragraph',
        paragraphs: [
          'Arsenal are the red-and-white club from north London, known to their own supporters simply as The Arsenal. The nickname Gunners comes from the club’s origins among workers at the Dial Square armaments factory in Woolwich, south-east London, in 1886. They moved north to Highbury in 1913 and have been part of the city’s northern identity ever since.',
          'The modern Arsenal is a club of sharp passing, young players and a certain amount of self-examination. It is also a club with a deeply English footballing memory: Herbert Chapman’s 1930s side, Bertie Mee’s double winners, George Graham’s back four and Arsène Wenger’s Invincibles all belong to the same story.',
        ],
      },
      {
        heading: 'How the club was made',
        paragraphs: [
          'Arsenal’s early history is inseparable from the munitions works that gave the club its name. After moving to Highbury, the club built one of England’s most recognisable grounds and, under Chapman, helped popularise the WM formation and the idea of a manager as a modern sporting director. Chapman’s statue still stands outside the Emirates Stadium.',
          'The post-war decades brought more distinct eras: the 1970–71 double, the 1989 league title decided in the final seconds at Anfield, and the mean defensive side that won at Old Trafford and Anfield in the same season. Wenger arrived in 1996 and changed the club’s methods, diet and scouting, then built the 2003–04 team that went unbeaten in the league.',
        ],
      },
      {
        heading: 'The ground and the colours',
        paragraphs: [
          'Arsenal played at Highbury from 1913 to 2006, a ground of marble halls, tight corners and famous north-bank noise. The Emirates Stadium opened in 2006 and seats more than 60,000, but the club has kept Highbury’s art-deco spirit in its branding and in the East Stand facade of the old ground.',
          'The red shirt with white sleeves is one of football’s most imitated designs. The cannon on the crest is a direct reference to the club’s Woolwich roots. The old Latin motto, Victoria Concordia Crescit — victory through harmony — is less visible now, but it still captures the club’s self-image.',
        ],
      },
      {
        heading: 'Trophies and the moments that matter',
        paragraphs: [
          'Arsenal have won the English league title in every major era of the club’s life and hold a record number of FA Cup wins. The 2003–04 Invincibles are the defining modern achievement: 38 league games, no defeats, and a style of play that made the result feel like an argument for how the game should be played.',
          'European football has been the great unfinished project. The club reached the Champions League final in 2006 and lost to Barcelona in Paris; the Europa League final in 2019 ended in defeat to Chelsea. Those near-misses are part of why a European night at the Emirates still carries a particular charge.',
        ],
      },
      {
        heading: 'Legends and rivalries',
        paragraphs: [
          'Thierry Henry is the club’s record goalscorer and the player most associated with Wenger’s best teams. Dennis Bergkamp supplied the imagination, Patrick Vieira the physical authority, and Tony Adams the captaincy that held the 1990s side together. In the current era, Bukayo Saka and Martin Ødegaard carry the creative burden.',
          'The North London derby against Tottenham Hotspur is the fixture that structures the season for many supporters. Chelsea and Manchester United have been the other great modern rivalries, each with its own recent history of title races, cup finals and touchline arguments.',
        ],
      },
      {
        heading: 'Matchday culture',
        paragraphs: [
          'Arsenal fans have a strong song culture, from “One Nil to the Arsenal” to the modern “North London Forever”, a Louis Dunford song that has become an anthem at the Emirates. The club’s support is global, but the matchday identity remains local: Islington pubs, the walk from Finsbury Park, and the old Highbury streets.',
          'If you are new to the club, start with a north London derby and a European night. Then read about Chapman and Wenger: the two managers explain almost everything about how Arsenal see themselves.',
        ],
      },
    ],
    sources: [
      { label: 'Arsenal F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Arsenal_F.C.' },
      { label: 'Arsenal Stadium (Highbury) — Wikipedia', url: 'https://en.wikipedia.org/wiki/Arsenal_Stadium' },
      { label: '2003–04 Arsenal F.C. season — Wikipedia', url: 'https://en.wikipedia.org/wiki/2003%E2%80%9304_Arsenal_F.C._season' },
    ],
    relatedPlayerIds: ['thierry-henry', 'dennis-bergkamp', 'patrick-vieira', 'bukayo-saka', 'martin-odegaard', 'declan-rice'],
    relatedClubIds: ['tottenham-hotspur', 'chelsea', 'manchester-united'],
  },
  {
    kind: 'club-guide',
    slug: 'barcelona',
    clubId: 'barcelona',
    title: 'Barcelona: more than a club, and more than a style',
    dek: 'Catalan identity, La Masia and a possession game that changed how the world watches football.',
    readingTime: 7,
    category: 'Club guide',
    href: '/learn/club-guides/barcelona',
    keywords: 'barcelona barca catalonia la masia cruyff messi tiki taka',
    tone: 'blue',
    sections: [
      {
        heading: 'The club in one paragraph',
        paragraphs: [
          'FC Barcelona are the blue-and-garnet club from Catalonia, founded in 1899 by a group that included Joan Gamper. The motto “Més que un club” — more than a club — is often reduced to a marketing line, but it reflects a real history: Barcelona became a place where Catalan language and identity could be expressed when other institutions could not.',
          'On the pitch, Barcelona are associated with a specific idea: keep the ball, create superior numbers, and trust players formed in the same academy. The idea has changed with managers, but it remains the reference point for every new coach.',
        ],
      },
      {
        heading: 'Cruyff and the idea',
        paragraphs: [
          'Johan Cruyff arrived as a player in 1973 and returned as coach in 1988. His Dream Team won four consecutive La Liga titles and the club’s first European Cup at Wembley in 1992. Cruyff’s influence went beyond results: he made the academy part of the first-team philosophy and gave Barcelona a way of describing themselves.',
          'Pep Guardiola, a Cruyff player, coached the 2008–09 team to a treble and then produced one of the most admired sides in the modern game. Xavi, Iniesta and Busquets formed a midfield that could control a match without running faster than the opposition. Lionel Messi became the system’s most devastating exception.',
        ],
      },
      {
        heading: 'The ground and the identity',
        paragraphs: [
          'Camp Nou opened in 1957 and became the largest stadium in Europe. The club’s rebuild has turned it into a modern venue, but the name and the bowl remain part of the identity. The academy, La Masia, is a farmhouse-turned-residence that has produced players from Messi to Pedri and Lamine Yamal.',
          'Barcelona’s support is organised through thousands of pena groups around the world. The club is owned by its members, not a single investor, which makes presidential elections part of the football conversation. The Catalan flag and the club’s colors are inseparable on matchdays.',
        ],
      },
      {
        heading: 'Trophies and defining nights',
        paragraphs: [
          'Barcelona have won La Liga more than two dozen times and lifted the European Cup in 1992, 2006, 2009, 2011 and 2015. The 2009 and 2011 Champions League finals against Manchester United are the clearest expressions of the Guardiola era; the 2015 treble added Luis Suárez and Neymar to Messi in one of football’s great front lines.',
          'The club’s history also includes painful nights: the 2005 Champions League defeat to Chelsea, the 2012 semi-final loss to Chelsea, the 2018 collapse in Rome and the 2019 collapse at Anfield. Barcelona’s story is not a smooth march; it is a series of arguments about how to be Barcelona.',
        ],
      },
      {
        heading: 'Legends and rivalries',
        paragraphs: [
          'Messi is the club’s record scorer and the most decorated player in its history. Xavi and Iniesta define the midfield, Puyol and Piqué the defensive spine, Ronaldinho the joy, and Cruyff the idea. Marta and Aitana Bonmatí represent the women’s team’s own tradition of technical excellence.',
          'El Clásico against Real Madrid is the fixture that draws the world. The Derbi Barceloní against Espanyol is the local rivalry, and the Champions League nights at Camp Nou have their own mythology. The political and cultural layers around the Clásico are real, but the football is the reason it travels.',
        ],
      },
      {
        heading: 'Matchday culture',
        paragraphs: [
          'The Cant del Barça is sung before kickoff, and the stadium’s clock and colors are part of the ritual. Barcelona fans expect a performance, not just a result; the phrase “jugar bien” — play well — is both a demand and a warning.',
          'Start with a Clásico, then watch a game from the Guardiola era. If you want the deeper story, read about Cruyff’s 1992 team and the academy that made the modern club possible.',
        ],
      },
    ],
    sources: [
      { label: 'FC Barcelona — Wikipedia', url: 'https://en.wikipedia.org/wiki/FC_Barcelona' },
      { label: 'La Masia — Wikipedia', url: 'https://en.wikipedia.org/wiki/La_Masia' },
      { label: '1992 European Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1992_European_Cup_final' },
      { label: 'El Clásico — Wikipedia', url: 'https://en.wikipedia.org/wiki/El_Cl%C3%A1sico' },
    ],
    relatedPlayerIds: ['lionel-messi', 'xavi', 'andres-iniesta', 'sergio-busquets', 'ronaldinho', 'johan-cruyff', 'pedri', 'lamine-yamal', 'aitana-bonmati'],
    relatedClubIds: ['real-madrid', 'espanyol'],
  },
  {
    kind: 'club-guide',
    slug: 'real-madrid',
    clubId: 'real-madrid',
    title: 'Real Madrid: the theatre of the impossible',
    dek: 'White shirts, European nights and an institution built on the belief that the next comeback is always possible.',
    readingTime: 7,
    category: 'Club guide',
    href: '/learn/club-guides/real-madrid',
    keywords: 'real madrid blancos bernabeu champions league galácticos di stefano',
    tone: 'gold',
    sections: [
      {
        heading: 'The club in one paragraph',
        paragraphs: [
          'Real Madrid are the white-shirted club from the Spanish capital, founded in 1902 and granted the title “Real” by King Alfonso XIII in 1920. The Santiago Bernabéu is their home, and the European Cup is their signature competition: no club has won it more often.',
          'Madrid’s identity is built on scale and expectation. The club has always been comfortable with star players, big fees and the idea that a season without a major trophy is a crisis. That pressure is part of the product.',
        ],
      },
      {
        heading: 'The Di Stéfano era',
        paragraphs: [
          'Alfredo Di Stéfano arrived in 1953 and changed the club’s trajectory. With Ferenc Puskás, Francisco Gento and a team built by Santiago Bernabéu, Madrid won the first five European Cups from 1956 to 1960. The 1960 final against Eintracht Frankfurt, a 7–3 win at Hampden Park, remains one of the most famous club matches ever played.',
          'That era established the club’s European self-image. Later generations — the Quinta del Buitre in the 1980s, the Galácticos in the 2000s, the three-peat under Zinedine Zidane — have all been measured against it.',
        ],
      },
      {
        heading: 'The ground and the brand',
        paragraphs: [
          'The Bernabéu has been rebuilt into a modern stadium with a retractable roof and a new skin, but the name and the address remain the same. The club is owned by its members, the socios, and its presidential elections are political events in their own right.',
          'Madrid’s white kit is one of the simplest and most recognisable in sport. The crown on the crest reflects the royal title. The club’s global following is enormous, but the local identity is still grounded in the Chamartín district and the commute to the stadium.',
        ],
      },
      {
        heading: 'Trophies and the comeback myth',
        paragraphs: [
          'Real Madrid have won more European Cups than any other club and more La Liga titles than any other Spanish club. The modern era has been defined by Champions League runs that seemed dead before they weren’t: the 2014 La Décima, the 2016–18 three-peat, and the 2022 run past Paris Saint-Germain, Chelsea and Manchester City.',
          'The club’s honours list is long enough to be abstract. The moments are more useful: Zidane’s volley in 2002, Ramos’s header in 2014, Bale’s bicycle kick in 2018, and the late goals that turned the Bernabéu into a place opponents fear.',
        ],
      },
      {
        heading: 'Legends and rivalries',
        paragraphs: [
          'Di Stéfano, Puskás and Gento built the European legend. Raúl, Casillas, Ramos, Cristiano Ronaldo, Modrić, Kroos and Benzema carried it into the modern era. Vinícius Júnior and Jude Bellingham are the current faces of the next chapter.',
          'El Clásico against Barcelona is the defining rivalry, a fixture that carries sporting, cultural and political weight. The Madrid derby against Atlético is the local argument, and the Champions League anthem has become part of the club’s atmosphere.',
        ],
      },
      {
        heading: 'Matchday culture',
        paragraphs: [
          'A European night at the Bernabéu is the club’s purest theatre: white flags, the anthem, and a crowd that expects the impossible. The phrase “Hala Madrid y nada más” is both a song and a statement of intent.',
          'If you are new, watch the 2014 final and the 2022 semi-final against Manchester City. Then read about Di Stéfano. The two eras explain why Madrid fans treat a 90th-minute deficit as a temporary condition.',
        ],
      },
    ],
    sources: [
      { label: 'Real Madrid CF — Wikipedia', url: 'https://en.wikipedia.org/wiki/Real_Madrid_CF' },
      { label: 'Santiago Bernabéu Stadium — Wikipedia', url: 'https://en.wikipedia.org/wiki/Santiago_Bernab%C3%A9u_Stadium' },
      { label: '1960 European Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1960_European_Cup_final' },
      { label: 'El Clásico — Wikipedia', url: 'https://en.wikipedia.org/wiki/El_Cl%C3%A1sico' },
    ],
    relatedPlayerIds: ['alfredo-di-stefano', 'ferenc-puskas', 'zinedine-zidane', 'cristiano-ronaldo', 'sergio-ramos', 'iker-casillas', 'luka-modric', 'vinicius-junior', 'jude-bellingham'],
    relatedClubIds: ['barcelona', 'atletico-madrid'],
  },
  {
    kind: 'club-guide',
    slug: 'manchester-united',
    clubId: 'manchester-united',
    title: 'Manchester United: memory, scale and the Busby way',
    dek: 'From the Munich disaster to the Class of 92, United’s story is about rebuilding as much as winning.',
    readingTime: 7,
    category: 'Club guide',
    href: '/learn/club-guides/manchester-united',
    keywords: 'manchester united old trafford busby ferguson class of 92 munich',
    tone: 'red',
    sections: [
      {
        heading: 'The club in one paragraph',
        paragraphs: [
          'Manchester United are the red club from Old Trafford, founded in 1878 as Newton Heath LYR Football Club and renamed in 1902. The stadium’s nickname, the Theatre of Dreams, was coined by Bobby Charlton and has stuck because United’s history is full of dramatic endings.',
          'United’s identity is built on youth, attacking football and a sense of national scale. The club is followed across the world, but its stories are local: the ship canal, the railway workers, the Munich memorial and the Stretford End.',
        ],
      },
      {
        heading: 'Busby, Munich and rebuild',
        paragraphs: [
          'Matt Busby took over in 1945 and built a team of academy graduates known as the Busby Babes. The 1958 Munich air disaster killed eight players and several staff members; Busby survived and rebuilt the club, winning the European Cup in 1968 with Charlton, George Best and Denis Law.',
          'That rebuilding instinct is central to United’s self-image. The club has twice recovered from periods of decline to become dominant again, first under Busby and then under Alex Ferguson.',
        ],
      },
      {
        heading: 'The Ferguson years',
        paragraphs: [
          'Ferguson arrived in 1986 and won 13 Premier League titles, five FA Cups and two Champions Leagues. The 1998–99 treble — Premier League, FA Cup and Champions League — was sealed by stoppage-time goals from Teddy Sheringham and Ole Gunnar Solskjær in Barcelona.',
          'The Class of 92 — Ryan Giggs, Paul Scholes, David Beckham, Gary Neville and Nicky Butt — gave the team its local core. Cristiano Ronaldo, Wayne Rooney and Rio Ferdinand carried the next great side to the 2008 Champions League title in Moscow.',
        ],
      },
      {
        heading: 'The ground and the colours',
        paragraphs: [
          'Old Trafford opened in 1910 and has been expanded repeatedly; it is one of the largest club stadiums in England. The red shirt, white shorts and the devil on the crest are globally recognised, and the Stretford End remains the club’s vocal heart.',
          'The Munich clock and memorial are part of the stadium’s fabric. They make the ground a place of remembrance as well as spectacle, which is unusual in elite football.',
        ],
      },
      {
        heading: 'Legends and rivalries',
        paragraphs: [
          'George Best, Bobby Charlton, Denis Law, Eric Cantona, Roy Keane, Ryan Giggs, Paul Scholes, Wayne Rooney and Cristiano Ronaldo form a chain of great players across eras. Peter Schmeichel and Rio Ferdinand anchor the defensive end of that list.',
          'Liverpool is the biggest rivalry, rooted in two industrial cities and decades of title races. The Manchester derby against City has become the defining local fixture of the modern era, while Leeds and Arsenal have provided their own flashpoints.',
        ],
      },
      {
        heading: 'Matchday culture',
        paragraphs: [
          'United fans sing about “Glory Glory Man United” and “United Road”, and the Stretford End has a long tradition of gallows humour. The club’s global support means Old Trafford is a tourist destination as well as a home ground, which is part of the ongoing tension around atmosphere.',
          'Start with the 1999 final and the 1968 European Cup. If you want to understand the club’s emotional core, read about Munich and the Busby Babes before you read about the trophies.',
        ],
      },
    ],
    sources: [
      { label: 'Manchester United F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Manchester_United_F.C.' },
      { label: 'Munich air disaster — Wikipedia', url: 'https://en.wikipedia.org/wiki/Munich_air_disaster' },
      { label: '1999 UEFA Champions League final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1999_UEFA_Champions_League_final' },
      { label: 'Old Trafford — Wikipedia', url: 'https://en.wikipedia.org/wiki/Old_Trafford' },
    ],
    relatedPlayerIds: ['george-best', 'eric-cantona', 'ryan-giggs', 'paul-scholes', 'wayne-rooney', 'cristiano-ronaldo', 'david-beckham', 'rio-ferdinand', 'nemanja-vidic', 'peter-schmeichel'],
    relatedClubIds: ['liverpool', 'manchester-city', 'leeds-united'],
  },
  {
    kind: 'club-guide',
    slug: 'liverpool',
    clubId: 'liverpool',
    title: 'Liverpool: the Kop, the Boot Room and the European night',
    dek: 'A port-city club that turned collective belief into a football method — and a song the world knows.',
    readingTime: 7,
    category: 'Club guide',
    href: '/learn/club-guides/liverpool',
    keywords: 'liverpool anfield kop youll never walk alone shankly klopp',
    tone: 'red',
    sections: [
      {
        heading: 'The club in one paragraph',
        paragraphs: [
          'Liverpool are the red club from Anfield, founded in 1892 after a dispute with the owners of Everton. The city’s identity as a port, its Irish and Welsh roots, and its working-class culture are part of the club’s story, but the football is what made the name global.',
          'Three things explain Liverpool to a newcomer: the Kop, the Boot Room and “You’ll Never Walk Alone”. Everything else — the European nights, the pressing, the great forwards — grows from those three.',
        ],
      },
      {
        heading: 'Shankly and the Boot Room',
        paragraphs: [
          'Bill Shankly took over in 1959 and turned a second-division club into a European power. He built the Boot Room, a small room where coaches talked about football and passed on the club’s methods. Bob Paisley, Joe Fagan and Kenny Dalglish extended the dynasty into the 1980s.',
          'The method was collective: win the ball, move it quickly, use the width of Anfield, and trust the crowd. Liverpool won four European Cups between 1977 and 1984, a run that established the club’s continental identity.',
        ],
      },
      {
        heading: 'Modern Liverpool',
        paragraphs: [
          'Rafael Benítez won the 2005 Champions League after a 3–0 half-time deficit against Milan in Istanbul. Jürgen Klopp arrived in 2015 and built a side around pressing, full-backs and a front three of Mohamed Salah, Sadio Mané and Roberto Firmino. Liverpool won the 2019 Champions League and the 2020 Premier League, ending a 30-year wait for the English title.',
          'The club’s modern story is also about data, recruitment and patience. The signings of Salah, Mané and Van Dijk were not obvious at the time; they became the spine of a team that could compete with anyone.',
        ],
      },
      {
        heading: 'The ground and the song',
        paragraphs: [
          'Anfield’s Kop is the most famous stand in English football. “You’ll Never Walk Alone” was adopted from Gerry and the Pacemakers in the 1960s and is sung before kickoff, after wins and in memory of the 96 supporters who died at Hillsborough in 1989.',
          'The club’s anthem and its memorial culture are inseparable. Liverpool fans have a strong tradition of organising around justice for Hillsborough, and the city’s political identity is part of how the club sees itself.',
        ],
      },
      {
        heading: 'Trophies and legends',
        paragraphs: [
          'Liverpool have won six European Cups and a long list of English league titles. The 2005 Istanbul final and the 2019 4–0 comeback against Barcelona are the modern reference points; the 1977, 1978 and 1981 European Cup wins are the historical ones.',
          'Steven Gerrard, Kenny Dalglish, Ian Rush, John Barnes, Luis Suárez, Mohamed Salah and Virgil van Dijk are among the players who define the club’s eras. Alisson Becker and Trent Alexander-Arnold represent the modern spine.',
        ],
      },
      {
        heading: 'Rivalries and matchday culture',
        paragraphs: [
          'The Merseyside derby against Everton is the local fixture, played with family divisions and a shared city identity. Manchester United is the national rivalry, and the two clubs’ title races have defined English football for decades.',
          'Matchday in Liverpool means pubs around Anfield, the walk up Walton Breck Road, and the smell of the food stalls. Start with a European night and the 2005 final. Then learn about Shankly and the Boot Room; the modern club still talks about them.',
        ],
      },
    ],
    sources: [
      { label: 'Liverpool F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Liverpool_F.C.' },
      { label: 'Anfield — Wikipedia', url: 'https://en.wikipedia.org/wiki/Anfield' },
      { label: '2005 UEFA Champions League final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2005_UEFA_Champions_League_final' },
      { label: 'Hillsborough disaster — Wikipedia', url: 'https://en.wikipedia.org/wiki/Hillsborough_disaster' },
    ],
    relatedPlayerIds: ['steven-gerrard', 'mohamed-salah', 'virgil-van-dijk', 'sadio-mane', 'alisson-becker', 'trent-alexander-arnold', 'luis-suarez', 'kenny-dalglish'],
    relatedClubIds: ['everton', 'manchester-united'],
  },
  {
    kind: 'club-guide',
    slug: 'bayern-munich',
    clubId: 'bayern-munich',
    title: 'Bayern Munich: Mia san mia, and the machine behind it',
    dek: 'Bavarian self-belief, member ownership and a football operation built to win the Bundesliga almost every year.',
    readingTime: 6,
    category: 'Club guide',
    href: '/learn/club-guides/bayern-munich',
    keywords: 'bayern munich bundesliga allianz arena mia san mia beckenbauer',
    tone: 'red',
    sections: [
      {
        heading: 'The club in one paragraph',
        paragraphs: [
          'FC Bayern Munich are the red club from Bavaria, founded in 1900 and based at the Allianz Arena since 2005. The phrase “Mia san mia” — Bavarian for “we are who we are” — is the club’s self-description: confident, local and unapologetically ambitious.',
          'Bayern are the most successful club in German football and one of the most consistent in Europe. Their dominance is often treated as inevitable, but it is built on deliberate choices: member ownership, long-term planning and a strong academy.',
        ],
      },
      {
        heading: 'The 1970s dynasty',
        paragraphs: [
          'Franz Beckenbauer, Gerd Müller and Sepp Maier formed the core of the team that won three consecutive European Cups from 1974 to 1976. Beckenbauer’s sweeper role changed how defenders could play; Müller’s finishing made him one of the most prolific strikers in the game’s history.',
          'That team also provided the spine of West Germany’s 1974 World Cup win. Bayern’s identity as a national powerhouse was forged in that decade, and the club has never really left the top table since.',
        ],
      },
      {
        heading: 'The modern machine',
        paragraphs: [
          'Bayern won the treble in 2013 under Jupp Heynckes and again in 2020 under Hansi Flick. The 2020 team pressed high, used wide overloads and won every match in the Champions League knockout stage. Robert Lewandowski’s goals and Manuel Neuer’s sweeping were the defining individual contributions.',
          'The club’s structure is unusual among European giants: members own the majority of the professional football company, and the 50+1 rule limits outside control. That model protects the club’s identity but also creates pressure to keep winning.',
        ],
      },
      {
        heading: 'The ground and the culture',
        paragraphs: [
          'The Allianz Arena is a luminous, colour-changing stadium north of Munich. The Südkurve is the vocal heart, and the club’s matchday culture mixes Bavarian traditions with a modern, global fanbase. Oktoberfest and football overlap in Munich in a way that is hard to imagine elsewhere.',
          'Bayern’s red shirts and the “FC Bayern” name are simple, but the club’s brand is built on competitive certainty. The expectation is not just to win the Bundesliga; it is to be relevant in Europe every season.',
        ],
      },
      {
        heading: 'Legends and rivalries',
        paragraphs: [
          'Beckenbauer, Müller, Maier, Lothar Matthäus, Oliver Kahn, Manuel Neuer, Thomas Müller, Lewandowski and Harry Kane span the club’s eras. Jamal Musiala and Joshua Kimmich represent the current generation.',
          'Der Klassiker against Borussia Dortmund became the Bundesliga’s global showcase in the 2010s, especially the 2013 Champions League final at Wembley. The Munich derby against 1860 is the local rivalry, and the Revierderby between Dortmund and Schalke is the Ruhr’s own argument.',
        ],
      },
      {
        heading: 'Matchday culture',
        paragraphs: [
          'Bayern fans are known for choreography, flags and a confident, sometimes demanding atmosphere. The club’s away support travels well, and the Allianz Arena’s colour scheme turns from red to blue depending on the team.',
          'Start with the 2013 or 2020 treble teams, then watch a Klassiker. If you want the deeper history, read about the 1970s side and the 50+1 model that still shapes German football.',
        ],
      },
    ],
    sources: [
      { label: 'FC Bayern Munich — Wikipedia', url: 'https://en.wikipedia.org/wiki/FC_Bayern_Munich' },
      { label: 'Allianz Arena — Wikipedia', url: 'https://en.wikipedia.org/wiki/Allianz_Arena' },
      { label: '2013 UEFA Champions League final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2013_UEFA_Champions_League_final' },
      { label: '50+1 rule — Wikipedia', url: 'https://en.wikipedia.org/wiki/50%2B1_rule' },
    ],
    relatedPlayerIds: ['franz-beckenbauer', 'gerd-muller', 'lothar-matthaus', 'manuel-neuer', 'thomas-muller', 'robert-lewandowski', 'harry-kane', 'jamal-musiala', 'joshua-kimmich'],
    relatedClubIds: ['borussia-dortmund', '1860-munich'],
  },
  {
    kind: 'club-guide',
    slug: 'ac-milan',
    clubId: 'ac-milan',
    title: 'AC Milan: Italian elegance and European steel',
    dek: 'The Rossoneri turned defending into an art and made the European Cup a family inheritance.',
    readingTime: 6,
    category: 'Club guide',
    href: '/learn/club-guides/ac-milan',
    keywords: 'ac milan rossoneri san siro maldini baresi sacchi ancelotti',
    tone: 'red',
    sections: [
      {
        heading: 'The club in one paragraph',
        paragraphs: [
          'AC Milan are the red-and-black club from Milan, founded in 1899 by Herbert Kilpin and a group of English and Italian founders. The Rossoneri share San Siro with Inter, but their identity is distinct: European sophistication, defensive intelligence and a preference for technical football.',
          'Milan’s history is a series of great teams rather than one continuous dynasty. The 1960s, the late 1980s, the 1990s and the 2000s each produced a side that could be called the best in Europe.',
        ],
      },
      {
        heading: 'The European tradition',
        paragraphs: [
          'Milan won their first European Cup in 1963 under Nereo Rocco, then added another in 1969. The 1980s team under Arrigo Sacchi is the one that changed perceptions: a high defensive line, pressing zones and a back four of Maldini, Baresi, Costacurta and Tassotti that became a template for modern defending.',
          'Sacchi’s Milan won the European Cup in 1989 and 1990. The 1994 final against Barcelona, a 4–0 win, is often cited as the clearest demonstration of the team’s tactical control. Carlo Ancelotti’s 2000s side added another two European Cups, in 2003 and 2007.',
        ],
      },
      {
        heading: 'The ground and the derby',
        paragraphs: [
          'San Siro opened in 1926 and is officially named Stadio Giuseppe Meazza, after the Inter and Milan forward. The two clubs share the ground, which makes the Derby della Madonnina one of the most atmospheric fixtures in Europe.',
          'The Curva Sud is Milan’s vocal end. The stadium’s concrete tiers and the sight of red and black against blue and black are part of the fixture’s appeal. The derby is not just a local game; it is a meeting of two distinct football cultures in the same building.',
        ],
      },
      {
        heading: 'Trophies and legends',
        paragraphs: [
          'Milan have won seven European Cups and 19 Serie A titles, according to the records used by FootyCompass. The club’s honours also include the Club World Cup and a long list of domestic cups.',
          'Paolo Maldini and Franco Baresi are the defensive icons. Marco van Basten and Ruud Gullit gave the late-1980s side its attacking dimension. Kaká, Andriy Shevchenko, Andrea Pirlo, Clarence Seedorf and Rui Costa carried the 2000s team. Zlatan Ibrahimović and Rafael Leão represent more recent eras.',
        ],
      },
      {
        heading: 'Rivalries and matchday culture',
        paragraphs: [
          'Inter is the defining rival, and the derby is played for city pride as much as points. Juventus is the other great rivalry, built on title races and the contrast between Milan’s European style and Turin’s domestic machine.',
          'Milan’s matchday culture mixes the city’s fashion and design identity with a hard-edged curva culture. The anthem “Milan Milan” is sung before kickoff, and the sight of the San Siro floodlights on a European night is one of the game’s great images.',
        ],
      },
      {
        heading: 'Start here',
        paragraphs: [
          'Watch the 1989 European Cup final and the 1994 final against Barcelona. Then read about Sacchi’s defensive line and Ancelotti’s midfield. Those two teams explain why Milan are treated as European royalty even in leaner years.',
        ],
      },
    ],
    sources: [
      { label: 'AC Milan — Wikipedia', url: 'https://en.wikipedia.org/wiki/AC_Milan' },
      { label: 'San Siro — Wikipedia', url: 'https://en.wikipedia.org/wiki/San_Siro' },
      { label: '1989 European Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1989_European_Cup_final' },
      { label: '1994 UEFA Champions League final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1994_UEFA_Champions_League_final' },
    ],
    relatedPlayerIds: ['paolo-maldini', 'franco-baresi', 'marco-van-basten', 'ruud-gullit', 'kaka', 'andriy-shevchenko', 'andrea-pirlo', 'clarence-seedorf', 'rui-costa', 'zlatan-ibrahimovic', 'rafael-leao'],
    relatedClubIds: ['inter-milan', 'juventus'],
  },
  {
    kind: 'club-guide',
    slug: 'ajax',
    clubId: 'ajax',
    title: 'Ajax: the academy, the idea and the courage to play',
    dek: 'How a small country’s club produced Total Football, four European Cups and a blueprint the world copied.',
    readingTime: 7,
    category: 'Club guide',
    href: '/learn/club-guides/ajax',
    keywords: 'ajax total football cruyff amsterdam academy eredivisie',
    tone: 'red',
    sections: [
      {
        heading: 'The club in one paragraph',
        paragraphs: [
          'Ajax are the white-shirted club from Amsterdam with a single red stripe down the middle. Founded in 1900, they are the most successful club in Dutch football and one of the most influential in the sport’s history.',
          'Ajax’s importance is not only a matter of trophies. The club’s academy, its 4-3-3 tradition and the Total Football idea developed by Rinus Michels and Johan Cruyff changed how coaches around the world think about space, positions and youth development.',
        ],
      },
      {
        heading: 'Total Football',
        paragraphs: [
          'In the late 1960s and early 1970s, Michels and Cruyff built a team in which players exchanged positions constantly. A defender could become a midfielder; a winger could move inside; the team pressed as a unit and treated space as the most important resource on the pitch.',
          'Ajax won three consecutive European Cups from 1971 to 1973. The Dutch national team reached the 1974 World Cup final with the same idea, and although they lost to West Germany, the style became a global reference. Cruyff later carried it to Barcelona, where it became the basis of La Masia and tiki-taka.',
        ],
      },
      {
        heading: 'The academy',
        paragraphs: [
          'De Toekomst — “the future” — is Ajax’s training complex and academy. The club has produced a remarkable line of players: Cruyff, Marco van Basten, Frank Rijkaard, Dennis Bergkamp, Edwin van der Sar, Clarence Seedorf, Zlatan Ibrahimović, Luis Suárez, Matthijs de Ligt and Frenkie de Jong.',
          'Ajax’s model is to develop young players, give them first-team responsibility and sell them to richer leagues. That model creates a constant cycle of rebuilding, and it makes the club’s best teams feel like a group of talented kids who grew up together.',
        ],
      },
      {
        heading: 'The modern Ajax',
        paragraphs: [
          'Ajax won the Champions League in 1995 under Louis van Gaal, with a young team that beat AC Milan in the final. In 2018–19, Erik ten Hag’s side reached the semi-final and beat Real Madrid and Juventus before a heartbreaking loss to Tottenham.',
          'The club’s domestic dominance is vast — more than 30 Eredivisie titles — but the European runs are what keep the Ajax idea alive. The Johan Cruyff Arena, opened in 1996, is the modern home; the old De Meer ground is part of the club’s memory.',
        ],
      },
      {
        heading: 'Rivalries and culture',
        paragraphs: [
          'De Klassieker against Feyenoord is the biggest fixture, a meeting of Amsterdam and Rotterdam with social and cultural layers. PSV is the other major rival, especially in title races.',
          'Ajax fans are known for their flags, their travelling support and a strong sense of Amsterdam identity. The club’s style is part of the city’s self-image: direct, creative and a little stubborn.',
        ],
      },
      {
        heading: 'Start here',
        paragraphs: [
          'Watch the 1971–73 European Cup run, then the 1995 final. If you want to understand the idea, read about Michels and Cruyff, and then watch a modern Ajax academy game. The score matters less than the way the players move.',
        ],
      },
    ],
    sources: [
      { label: 'AFC Ajax — Wikipedia', url: 'https://en.wikipedia.org/wiki/AFC_Ajax' },
      { label: 'Total Football — Wikipedia', url: 'https://en.wikipedia.org/wiki/Total_Football' },
      { label: '1995 UEFA Champions League final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1995_UEFA_Champions_League_final' },
      { label: 'Johan Cruyff — Wikipedia', url: 'https://en.wikipedia.org/wiki/Johan_Cruyff' },
    ],
    relatedPlayerIds: ['johan-cruyff', 'marco-van-basten', 'ruud-gullit', 'dennis-bergkamp', 'edwin-van-der-sar', 'zlatan-ibrahimovic', 'luis-suarez', 'clarence-seedorf'],
    relatedClubIds: ['feyenoord', 'psv'],
  },
  {
    kind: 'club-guide',
    slug: 'boca-juniors',
    clubId: 'boca-juniors',
    title: 'Boca Juniors: La Bombonera and the half plus one',
    dek: 'Blue and gold, a stadium that shakes, and a working-class Buenos Aires identity that travels.',
    readingTime: 6,
    category: 'Club guide',
    href: '/learn/club-guides/boca-juniors',
    keywords: 'boca juniors bombonera superclasico riquelme tevez argentina',
    tone: 'blue',
    sections: [
      {
        heading: 'The club in one paragraph',
        paragraphs: [
          'Boca Juniors are the blue-and-gold club from the La Boca neighbourhood of Buenos Aires, founded in 1905. The name and colours come from the area’s port and its Genoese immigrant community; the club’s self-description, “la mitad más uno” — half plus one — is a claim about having more fans than everyone else combined.',
          'Boca are not just a football club in Argentina. They are a national symbol, a political football and a cultural institution, with a stadium that is unlike any other in the world.',
        ],
      },
      {
        heading: 'La Bombonera',
        paragraphs: [
          'La Bombonera — the chocolate box — opened in 1940 and is famous for its steep, vertical stands and the way the structure moves when the crowd jumps. The ground holds around 54,000 people, but the atmosphere makes it feel larger.',
          'The stadium’s shape creates a wall of noise behind the goals, and the blue-and-gold confetti and flags are part of the ritual. Visiting teams often describe it as the most intimidating ground in South America.',
        ],
      },
      {
        heading: 'The football story',
        paragraphs: [
          'Boca’s golden eras include the 1970s team of Juan Carlos Lorenzo, the 1998–2004 cycle under Carlos Bianchi that produced three Copa Libertadores titles and an Intercontinental Cup win against Real Madrid in 2000, and the 2007 Libertadores team built around Juan Román Riquelme.',
          'The club has won six Copa Libertadores titles and three Intercontinental Cups. Its domestic record is one of the strongest in Argentine football. The Superclásico against River Plate is the fixture that defines the season, a game played with an intensity that often spills beyond the pitch.',
        ],
      },
      {
        heading: 'Legends',
        paragraphs: [
          'Diego Maradona, Juan Román Riquelme, Carlos Tevez, Gabriel Batistuta and Martín Palermo are the names that carry the club’s attacking tradition. Maradona’s brief but formative spell at Boca in 1981 is part of the club’s mythology; Riquelme’s return in 2007 is the modern fairytale.',
          'The Boca shirt is a symbol of barrio identity: blue and gold, worn with pride across Argentina and Latin America. The club’s fans, known as Xeneizes, are among the most visible travelling supports in world football.',
        ],
      },
      {
        heading: 'Culture and matchday',
        paragraphs: [
          'Boca’s matchday is a full sensory experience: the walk through La Boca, the murals, the food, the drums and the confetti. The club’s barra brava, La 12, is one of the most famous supporter groups in South America, and the atmosphere is inseparable from the club’s identity.',
          'If you are new, watch a Superclásico and the 2000 Intercontinental Cup final. Then read about Riquelme and Bianchi. Boca’s story is about talent, theatre and the feeling of belonging to a neighbourhood that became a global name.',
        ],
      },
    ],
    sources: [
      { label: 'Boca Juniors — Wikipedia', url: 'https://en.wikipedia.org/wiki/Boca_Juniors' },
      { label: 'La Bombonera — Wikipedia', url: 'https://en.wikipedia.org/wiki/La_Bombonera' },
      { label: 'Superclásico — Wikipedia', url: 'https://en.wikipedia.org/wiki/Supercl%C3%A1sico' },
      { label: '2000 Intercontinental Cup — Wikipedia', url: 'https://en.wikipedia.org/wiki/2000_Intercontinental_Cup' },
    ],
    relatedPlayerIds: ['diego-maradona', 'juan-roman-riquelme', 'carlos-tevez', 'gabriel-batistuta'],
    relatedClubIds: ['river-plate'],
  },
  {
    kind: 'club-guide',
    slug: 'flamengo',
    clubId: 'flamengo',
    title: 'Flamengo: the nation in red and black',
    dek: 'Rio’s biggest club, a rowing origin, Zico’s 1981 and a fanbase that behaves like a country.',
    readingTime: 6,
    category: 'Club guide',
    href: '/learn/club-guides/flamengo',
    keywords: 'flamengo rio maracana zico brasileirao libertadores',
    tone: 'red',
    sections: [
      {
        heading: 'The club in one paragraph',
        paragraphs: [
          'Clube de Regatas do Flamengo are the red-and-black club from Rio de Janeiro, founded in 1895 as a rowing club. Football arrived in 1911, and the club grew into the most supported in Brazil, with a fanbase that calls itself the Nação Rubro-Negra — the red-and-black nation.',
          'Flamengo’s identity is carioca: samba, beach culture, Maracanã and a sense of popular belonging. The club is a cultural force as much as a football team.',
        ],
      },
      {
        heading: 'Zico and 1981',
        paragraphs: [
          'Zico is Flamengo’s greatest player and the symbol of the club’s golden era. Between 1978 and 1989, he scored goals that became part of Brazilian football’s visual memory: free kicks, volleys, and a directness that made him one of the best players never to win a World Cup.',
          'In 1981, Flamengo won the Copa Libertadores and then beat Liverpool 3–0 in the Intercontinental Cup in Tokyo. That team is still the reference point for the club’s global ambition. The 2019 Libertadores win against River Plate and the 2022 win against Athletico Paranaense added new chapters.',
        ],
      },
      {
        heading: 'Maracanã and the nation',
        paragraphs: [
          'Flamengo’s home is the Maracanã, the stadium that hosted the 1950 World Cup final and the 2014 final. The club shares it with other Rio teams, but the red-and-black crowd is the one that most often turns it into a carnival.',
          'Flamengo’s fanbase is estimated to be the largest in Brazil, and its reach extends across the country. The club’s matches are national events, and its shirt is worn from Rio’s beaches to the Amazon.',
        ],
      },
      {
        heading: 'Trophies and legends',
        paragraphs: [
          'Flamengo have won the Campeonato Brasileiro Série A seven times and the Copa Libertadores four times, according to the records used by FootyCompass. The 1981 Intercontinental Cup remains the club’s most famous international trophy.',
          'Zico, Romário, Rivaldo and Vinícius Júnior are among the great names associated with the club. Vinícius came through Flamengo’s academy before joining Real Madrid; his development is part of the club’s modern reputation for producing attacking talent.',
        ],
      },
      {
        heading: 'Rivalries and matchday culture',
        paragraphs: [
          'Fla-Flu against Fluminense is the classic Rio derby, a fixture with a long history and a special place in Brazilian football culture. Vasco da Gama and Botafogo are the other local rivalries, and Corinthians is a national rivalry.',
          'Flamengo fans sing, dance and turn the Maracanã into a wall of red and black. The club’s anthem, “Uma vez Flamengo, sempre Flamengo”, is a statement of permanence. Start with the 1981 Intercontinental Cup and the 2019 Libertadores final, then watch a Fla-Flu.',
        ],
      },
    ],
    sources: [
      { label: 'CR Flamengo — Wikipedia', url: 'https://en.wikipedia.org/wiki/CR_Flamengo' },
      { label: 'Maracanã Stadium — Wikipedia', url: 'https://en.wikipedia.org/wiki/Maracan%C3%A3_Stadium' },
      { label: '1981 Intercontinental Cup — Wikipedia', url: 'https://en.wikipedia.org/wiki/1981_Intercontinental_Cup' },
      { label: 'Zico — Wikipedia', url: 'https://en.wikipedia.org/wiki/Zico' },
    ],
    relatedPlayerIds: ['zico', 'romario', 'rivaldo', 'vinicius-junior'],
    relatedClubIds: ['fluminense', 'vasco-da-gama', 'botafogo'],
  },
];

export const historyFeatures = [
  {
    kind: 'history-feature',
    slug: 'total-football',
    title: 'Total Football: the idea that moved everyone',
    dek: 'Ajax and the Netherlands made positional interchange a philosophy. The consequences are still on every pitch.',
    readingTime: 7,
    category: 'History',
    href: '/learn/history/total-football',
    keywords: 'total football ajax cruyff michels netherlands 1974',
    tone: 'orange',
    sections: [
      {
        heading: 'A response to space',
        paragraphs: [
          'Total Football is usually described as players swapping positions, but the deeper idea is about space. If a defender steps into midfield, someone must cover the space he leaves. If a winger moves inside, the full-back can overlap. The system works only when every player understands the whole shape, not just his own job.',
          'Rinus Michels developed the approach at Ajax in the late 1960s. Johan Cruyff became its most famous interpreter: a forward who dropped deep, a playmaker who started on the wing, a leader who could reorganise the team by moving himself.',
        ],
      },
      {
        heading: 'The Ajax years',
        paragraphs: [
          'Ajax won the European Cup in 1971, 1972 and 1973. The team pressed aggressively, circulated the ball with purpose and attacked with numbers. The 1972 final against Inter, a 2–0 win, was a symbolic victory for the new idea over Italian catenaccio.',
          'The Dutch national team reached the 1974 World Cup final playing the same way. They lost to West Germany, but the tournament made Total Football a global reference. Coaches from Barcelona to Bavaria began to study the movement patterns.',
        ],
      },
      {
        heading: 'The Barcelona branch',
        paragraphs: [
          'Cruyff joined Barcelona as a player in 1973 and returned as coach in 1988. He built the Dream Team, won four consecutive La Liga titles and the 1992 European Cup, and made the academy part of the first-team idea. Pep Guardiola, a player in that team, later coached Barcelona to two Champions League titles with a refined version of the same principles.',
          'The line from Michels to Cruyff to Guardiola is one of the clearest intellectual lineages in football. It is also a reminder that style is not decoration: it is a set of decisions about where players stand and who takes responsibility for which space.',
        ],
      },
      {
        heading: 'What it means for a viewer',
        paragraphs: [
          'When you watch a team play Total Football, look away from the ball. Watch the defender stepping into midfield, the winger clearing space for the full-back, the striker dropping to receive. The point is not constant motion; it is constant occupation of the right spaces.',
          'The idea has limits. It demands intelligent, technically comfortable players and a coach who can teach the whole model. It can be exposed by direct, physical teams. But its influence is everywhere, from the modern pressing game to the way academies teach children to play in more than one position.',
        ],
      },
    ],
    sources: [
      { label: 'Total Football — Wikipedia', url: 'https://en.wikipedia.org/wiki/Total_Football' },
      { label: 'Rinus Michels — Wikipedia', url: 'https://en.wikipedia.org/wiki/Rinus_Michels' },
      { label: '1972 European Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1972_European_Cup_final' },
    ],
    relatedPlayerIds: ['johan-cruyff', 'marco-van-basten', 'ruud-gullit', 'dennis-bergkamp', 'xavi', 'andres-iniesta'],
    relatedClubIds: ['ajax', 'barcelona'],
  },
  {
    kind: 'history-feature',
    slug: 'el-clasico',
    title: 'El Clásico: the rivalry that framed Spanish football',
    dek: 'Real Madrid and Barcelona are more than two clubs. Their meetings carry the weight of two cities and two identities.',
    readingTime: 7,
    category: 'History',
    href: '/learn/history/el-clasico',
    keywords: 'el clasico real madrid barcelona rivalry spain',
    tone: 'gold',
    sections: [
      {
        heading: 'More than a fixture',
        paragraphs: [
          'El Clásico is the name given to matches between Real Madrid and Barcelona. It is the most watched club fixture in the world, but its importance comes from more than football. Madrid is the Spanish capital; Barcelona is the capital of Catalonia. The clubs have represented different ideas about the country, especially under the Franco dictatorship, when Barcelona’s Catalan identity was suppressed.',
          'That political layer is real, but it is not the whole story. The rivalry is also a football argument: Madrid’s tradition of star signings and European dominance against Barcelona’s academy, possession game and Catalan self-belief.',
        ],
      },
      {
        heading: 'The Di Stéfano turn',
        paragraphs: [
          'Alfredo Di Stéfano’s transfer in 1953 is the rivalry’s founding controversy. Both clubs claimed him; Madrid won the dispute, and Di Stéfano became the centre of the club’s five consecutive European Cups. Barcelona fans still talk about the episode as a turning point.',
          'The 1943 Copa del Generalísimo semi-final, which Madrid won 11–1 after a 3–0 first-leg defeat, is another historical wound. The scoreline and the political context have made it part of the rivalry’s folklore, even though the match itself is remembered differently by different generations.',
        ],
      },
      {
        heading: 'The modern era',
        paragraphs: [
          'The 2009–10 and 2010–11 seasons produced a remarkable sequence: Barcelona’s 6–2 win at the Bernabéu, the 5–0 at Camp Nou, and a Champions League semi-final between the two clubs. Pep Guardiola’s Barcelona and José Mourinho’s Madrid turned the fixture into a tactical debate as well as a cultural one.',
          'Lionel Messi and Cristiano Ronaldo made the 2010s the rivalry’s commercial peak. Their individual competition produced records that may never be repeated, and the fixture became a global television event.',
        ],
      },
      {
        heading: 'How to watch it',
        paragraphs: [
          'Watch the first 15 minutes for the tone: who presses, who holds the ball, who is willing to play through pressure. Then watch the spaces around the full-backs, because both clubs have historically attacked there. The game is often decided by which team can impose its rhythm before the other settles.',
          'The rivalry has produced more than 250 competitive meetings. The numbers matter less than the pattern: two institutions, two ideas of football, and a fixture that keeps finding new arguments.',
        ],
      },
    ],
    sources: [
      { label: 'El Clásico — Wikipedia', url: 'https://en.wikipedia.org/wiki/El_Cl%C3%A1sico' },
      { label: 'Alfredo Di Stéfano — Wikipedia', url: 'https://en.wikipedia.org/wiki/Alfredo_Di_St%C3%A9fano' },
      { label: '2009–10 La Liga — Wikipedia', url: 'https://en.wikipedia.org/wiki/2009%E2%80%9310_La_Liga' },
    ],
    relatedPlayerIds: ['alfredo-di-stefano', 'johan-cruyff', 'lionel-messi', 'cristiano-ronaldo', 'xavi', 'sergio-ramos'],
    relatedClubIds: ['real-madrid', 'barcelona'],
  },
  {
    kind: 'history-feature',
    slug: 'european-cup-to-champions-league',
    title: 'From the European Cup to the Champions League',
    dek: 'A knockout competition for champions became the most valuable club tournament in the world. The format changed; the anthem stayed.',
    readingTime: 7,
    category: 'History',
    href: '/learn/history/european-cup-to-champions-league',
    keywords: 'european cup champions league uefa format history',
    tone: 'blue',
    sections: [
      {
        heading: 'The original idea',
        paragraphs: [
          'The European Cup began in 1955 as a knockout tournament for the champions of Europe’s domestic leagues. Real Madrid won the first five editions, setting a standard that still defines the competition. The early rounds were brutal: one bad night and the season was over.',
          'The competition’s name and trophy — the Henri Delaunay Trophy — became synonymous with elite club football. Clubs like Benfica, Inter, Ajax, Bayern and Liverpool built European identities through it.',
        ],
      },
      {
        heading: 'The Champions League rebrand',
        paragraphs: [
          'In 1992, the competition was rebranded as the UEFA Champions League and expanded to include a group stage. The change allowed more matches, more television revenue and more clubs from the biggest leagues. The anthem, composed by Tony Britten, became instantly recognisable.',
          'The format kept changing: a second group stage, then a 16-team knockout, then a 32-team group stage, then a 36-team league phase in 2024–25. Each change tried to balance sporting merit with the commercial demands of the biggest clubs.',
        ],
      },
      {
        heading: 'The modern competition',
        paragraphs: [
          'The 2024–25 reform replaced the group stage with a single league phase. Each team plays eight matches against different opponents, and the top eight go directly to the round of 16; the next 16 enter a play-off. The change was designed to create more meaningful matches and more varied fixtures.',
          'The competition’s winners list is a map of European football’s power: Real Madrid, Milan, Bayern, Liverpool, Barcelona, Ajax, Inter, Manchester United, Juventus, Benfica, Porto, Chelsea, Manchester City and others. The final is now a global event, but the trophy still carries the old knockout romance.',
        ],
      },
      {
        heading: 'Why it matters',
        paragraphs: [
          'The Champions League is the stage where domestic styles meet. A team that dominates its league can be exposed by a different tempo, a different referee culture or a single defensive mistake. That is why the competition produces so many tactical stories.',
          'For a new viewer, the league phase is the best place to start: you can follow a club across eight different opponents and see how its style travels. The knockout rounds are the drama; the league phase is the education.',
        ],
      },
    ],
    sources: [
      { label: 'UEFA Champions League — Wikipedia', url: 'https://en.wikipedia.org/wiki/UEFA_Champions_League' },
      { label: 'European Cup and UEFA Champions League history — Wikipedia', url: 'https://en.wikipedia.org/wiki/European_Cup_and_UEFA_Champions_League_history' },
      { label: '2024–25 UEFA Champions League — Wikipedia', url: 'https://en.wikipedia.org/wiki/2024%E2%80%9325_UEFA_Champions_League' },
    ],
    relatedPlayerIds: ['alfredo-di-stefano', 'ferenc-puskas', 'paolo-maldini', 'steven-gerrard', 'lionel-messi', 'cristiano-ronaldo'],
    relatedClubIds: ['real-madrid', 'ac-milan', 'liverpool', 'bayern-munich'],
  },
  {
    kind: 'history-feature',
    slug: 'number-ten',
    title: 'The number 10: football’s most romantic job',
    dek: 'Between the lines, behind the striker, the playmaker made football feel like a conversation.',
    readingTime: 6,
    category: 'History',
    href: '/learn/history/number-ten',
    keywords: 'number 10 playmaker trequartista enganche tactics',
    tone: 'clay',
    sections: [
      {
        heading: 'A role without a fixed address',
        paragraphs: [
          'The number 10 began as a shirt number and became a job description. In the traditional 2-3-5 formation, the inside-left or inside-right played between midfield and attack. In later systems, the role moved into the hole behind a striker: the trequartista in Italy, the enganche in Argentina, the meneur de jeu in France.',
          'The common thread is not position but responsibility. The number 10 is the player who receives between the lines, turns under pressure and makes the pass that changes the speed of the attack.',
        ],
      },
      {
        heading: 'The artists',
        paragraphs: [
          'Diego Maradona is the archetype: a player who could take the ball in crowded spaces and make the pitch look smaller for everyone else. Zinedine Zidane added physical strength and elegance; Juan Román Riquelme slowed the game down; Zico and Rivaldo combined playmaking with goalscoring.',
          'The role has not disappeared in the modern game, but it has been redistributed. Kevin De Bruyne plays as a number 10 from a wide or central starting position; Lionel Messi became a playmaker after moving inside; attacking midfielders now press as well as create.',
        ],
      },
      {
        heading: 'The tactical argument',
        paragraphs: [
          'Modern pressing made the classic number 10 harder to protect. If a team defends with a compact block, the space between the lines shrinks. Coaches responded by using half-spaces, inverted wingers and false nines to create the same conditions in different areas.',
          'The result is a hybrid role: the playmaker must now run, press and defend, or the team must build a structure that hides his defensive limitations. The romantic version of the number 10 survives in moments, not in every match.',
        ],
      },
      {
        heading: 'How to spot one',
        paragraphs: [
          'Watch the player who receives with his back to goal and still finds the next pass. Watch who slows the game down when the team needs control, and who takes the risk when the team needs a goal. The number on the shirt is a clue, not a definition.',
          'The best number 10s make the players around them better. That is why the role remains so admired: it is the closest football comes to a novelist’s point of view.',
        ],
      },
    ],
    sources: [
      { label: 'Playmaker — Wikipedia', url: 'https://en.wikipedia.org/wiki/Playmaker' },
      { label: 'Diego Maradona — Wikipedia', url: 'https://en.wikipedia.org/wiki/Diego_Maradona' },
      { label: 'Zinedine Zidane — Wikipedia', url: 'https://en.wikipedia.org/wiki/Zinedine_Zidane' },
    ],
    relatedPlayerIds: ['diego-maradona', 'zinedine-zidane', 'juan-roman-riquelme', 'ronaldinho', 'zico', 'kevin-de-bruyne'],
    relatedClubIds: ['barcelona', 'real-madrid', 'boca-juniors'],
  },
  {
    kind: 'history-feature',
    slug: 'womens-football',
    title: 'The women’s game: from the margins to the main stage',
    dek: 'A century of organised football, banned, rebuilt and now drawing record crowds.',
    readingTime: 7,
    category: 'History',
    href: '/learn/history/womens-football',
    keywords: 'women football history marta hegerberg putellas bonmati',
    tone: 'lime',
    sections: [
      {
        heading: 'Early crowds',
        paragraphs: [
          'Women’s football was popular long before the modern professional era. During and after the First World War, factory teams such as Dick, Kerr Ladies drew tens of thousands of spectators in England. The 1920 Boxing Day match at Goodison Park attracted a crowd estimated at 53,000.',
          'In 1921, the English Football Association banned women’s teams from playing on grounds affiliated with the FA, arguing that football was unsuitable for women. The ban lasted until 1971. Similar restrictions existed in other countries, and the organised game lost decades of momentum.',
        ],
      },
      {
        heading: 'Rebuilding',
        paragraphs: [
          'The first official Women’s World Cup was held in 1991 in China, and the United States won it. The 1999 tournament in the United States drew a generation of new fans and made players like Mia Hamm, Michelle Akers and Brandi Chastain household names.',
          'European leagues professionalised at different speeds. The Women’s Super League in England, Division 1 Féminine in France, Liga F in Spain and the Frauen-Bundesliga in Germany became the backbone of the club game. The UEFA Women’s Champions League gave clubs a continental stage.',
        ],
      },
      {
        heading: 'The modern stars',
        paragraphs: [
          'Marta became Brazil’s all-time leading scorer and a global symbol of the game’s artistry. Ada Hegerberg won the first Ballon d’Or Féminin in 2018 and built a career at Lyon. Alexia Putellas and Aitana Bonmatí led Barcelona and Spain to a new level of dominance; Spain won the 2023 World Cup.',
          'The 2022 European Championship in England drew record crowds and a television audience that changed the commercial outlook for the Women’s Super League. The 2023 World Cup in Australia and New Zealand was the most attended Women’s World Cup in history.',
        ],
      },
      {
        heading: 'What still needs work',
        paragraphs: [
          'The professional game is growing, but it is not equal. Pay, facilities, medical support and media coverage still vary enormously between countries and clubs. Many players have fought public battles over contracts, working conditions and investment.',
          'The history of women’s football is a reminder that popularity is not the same as power. The game has always had an audience; what it has lacked, for long periods, is institutional support. That is changing, but not everywhere at the same speed.',
        ],
      },
    ],
    sources: [
      { label: 'Women’s association football — Wikipedia', url: 'https://en.wikipedia.org/wiki/Women%27s_association_football' },
      { label: 'Dick, Kerr Ladies F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Dick,_Kerr_Ladies_F.C.' },
      { label: '2023 FIFA Women’s World Cup — Wikipedia', url: 'https://en.wikipedia.org/wiki/2023_FIFA_Women%27s_World_Cup' },
      { label: 'UEFA Women’s Champions League — Wikipedia', url: 'https://en.wikipedia.org/wiki/UEFA_Women%27s_Champions_League' },
    ],
    relatedPlayerIds: ['marta', 'mia-hamm', 'abby-wambach', 'megan-rapinoe', 'ada-hegerberg', 'aitana-bonmati', 'alexia-putellas', 'wendie-renard'],
    relatedClubIds: ['lyon-feminin', 'barcelona', 'orlando-pride'],
  },
  {
    kind: 'history-feature',
    slug: 'world-cup-heroes',
    title: 'The World Cup: a tournament that makes heroes',
    dek: 'Every four years, a month of football rewrites reputations and creates images that outlive the score.',
    readingTime: 7,
    category: 'History',
    href: '/learn/history/world-cup-heroes',
    keywords: 'world cup fifa pele maradona zidane messi mbappe',
    tone: 'blue',
    sections: [
      {
        heading: 'A global stage',
        paragraphs: [
          'The first FIFA World Cup was held in Uruguay in 1930. Uruguay won it at home, and the tournament began a tradition of national teams meeting under a single spotlight. The competition has since expanded from 13 teams to 48 from 2026, changing the logistics and the sporting balance.',
          'The World Cup is the only football event that reliably reaches beyond club loyalties. Players who are booed by club rivals become national heroes for a month; players who are unknown at home can become global names in a single match.',
        ],
      },
      {
        heading: 'Images that last',
        paragraphs: [
          'Pelé’s 1958 final as a 17-year-old, the 1970 Brazil team, Diego Maradona’s 1986 quarter-final against England and his run through the Belgian defence, Zinedine Zidane’s two headers in the 1998 final, Andrés Iniesta’s goal in 2010: these are the tournament’s visual vocabulary.',
          'The 2022 final between Argentina and France added another: Lionel Messi finally lifting the trophy after a match that swung repeatedly, with Kylian Mbappé scoring a hat-trick in defeat. It was the kind of game that makes the World Cup feel scripted by someone with a taste for drama.',
        ],
      },
      {
        heading: 'Tactical shifts',
        paragraphs: [
          'The World Cup has often previewed tactical shifts: the 1954 West German side’s adaptability, the 1974 Dutch pressing, the 1982 Italian counter-attack, the 2010 Spanish possession game and the 2014 German collective. National teams have less time together than clubs, so tournaments reward clear ideas and adaptable players.',
          'The expanded 2026 format will test that principle. More teams, more matches and longer travel will put a premium on squad depth and recovery. The football may be less coherent, but the scale will be greater.',
        ],
      },
      {
        heading: 'Why it still matters',
        paragraphs: [
          'Club football is now the everyday product, but the World Cup remains the emotional peak for many players and supporters. It is the tournament where national identity, migration, politics and sport collide, often uncomfortably.',
          'If you are new to football, the World Cup is a good entry point because the teams are easy to follow and the narratives are clear. Then follow the players back to their clubs, and the rest of the football world opens up.',
        ],
      },
    ],
    sources: [
      { label: 'FIFA World Cup — Wikipedia', url: 'https://en.wikipedia.org/wiki/FIFA_World_Cup' },
      { label: '1986 FIFA World Cup — Wikipedia', url: 'https://en.wikipedia.org/wiki/1986_FIFA_World_Cup' },
      { label: '2022 FIFA World Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2022_FIFA_World_Cup_final' },
    ],
    relatedPlayerIds: ['pele', 'diego-maradona', 'zinedine-zidane', 'andres-iniesta', 'lionel-messi', 'kylian-mbappe'],
    relatedClubIds: ['barcelona', 'real-madrid', 'santos'],
  },
];

export const beginnerGuides = [
  {
    kind: 'beginner-guide',
    slug: 'positions',
    title: 'Football positions, explained without the jargon',
    dek: 'Goalkeeper, defender, midfielder, forward — and the modern roles that sit between them.',
    readingTime: 6,
    category: 'Beginner',
    href: '/learn/beginners/positions',
    keywords: 'positions goalkeeper defender midfielder forward tactics',
    tone: 'lime',
    sections: [
      {
        heading: 'The four families',
        paragraphs: [
          'Every formation starts with four families of players. The goalkeeper is the last line and the only player allowed to handle the ball in the penalty area. Defenders protect the goal and start attacks. Midfielders link defence and attack, and forwards try to score or create goals.',
          'Those four labels are useful, but they are not precise. A modern full-back may spend most of the match in midfield; a winger may be the team’s main scorer; a defensive midfielder may be the best passer in the team.',
        ],
      },
      {
        heading: 'The numbers you will hear',
        paragraphs: [
          'The number 6 is usually the deepest midfielder, the screen in front of the defence. The number 8 is a box-to-box midfielder who carries the ball and arrives in the penalty area. The number 10 is the creative player between the lines. A false 9 is a striker who drops into midfield to pull a centre-back out of position.',
          'An inverted full-back moves into central midfield when his team has the ball, creating extra passing options and protecting against counter-attacks. A wing-back is a wide defender in a back five who is expected to attack like a winger.',
        ],
      },
      {
        heading: 'Why positions are fluid',
        paragraphs: [
          'Modern football is less about fixed positions and more about zones and responsibilities. A team might defend in a 4-4-2 and attack in a 3-2-5, with the same players. The formation you see on television is often just the starting shape.',
          'When you watch a match, pick one player and follow him for five minutes. You will learn more about his role from his movements than from the position listed on the team sheet.',
        ],
      },
    ],
    sources: [
      { label: 'Association football positions — Wikipedia', url: 'https://en.wikipedia.org/wiki/Association_football_positions' },
      { label: 'Formation (association football) — Wikipedia', url: 'https://en.wikipedia.org/wiki/Formation_(association_football)' },
    ],
    relatedPlayerIds: ['rodri', 'kevin-de-bruyne', 'trent-alexander-arnold', 'manuel-neuer'],
    relatedClubIds: ['manchester-city', 'liverpool', 'barcelona'],
  },
  {
    kind: 'beginner-guide',
    slug: 'formations',
    title: 'How to read a formation',
    dek: 'The numbers tell you the shape, not the story. Here is what to look for instead.',
    readingTime: 6,
    category: 'Beginner',
    href: '/learn/beginners/formations',
    keywords: 'formations 4-3-3 4-2-3-1 3-5-2 tactics',
    tone: 'blue',
    sections: [
      {
        heading: 'The basic notation',
        paragraphs: [
          'A formation is written from the goalkeeper outward, but the goalkeeper is usually omitted. A 4-3-3 means four defenders, three midfielders and three forwards. A 4-2-3-1 means four defenders, two deep midfielders, three attacking midfielders and one striker.',
          'The numbers describe the starting shape. They do not tell you how the team presses, how wide it plays or which player is allowed to leave the structure. Two teams can line up in the same formation and play completely differently.',
        ],
      },
      {
        heading: 'Common shapes',
        paragraphs: [
          'The 4-3-3 is built for width and pressing; it usually needs a holding midfielder and two forwards who can defend the wide areas. The 4-2-3-1 creates a central attacking midfielder behind a striker and two deep midfielders to protect the defence. The 3-5-2 uses wing-backs for width and two strikers; the 4-4-2 is compact and direct, with two banks of four.',
          'Modern teams often change shape depending on the phase. A 4-3-3 can become a 3-2-5 in possession, with the full-backs moving inside and the wingers staying high. The formation on the team sheet is a starting point, not a cage.',
        ],
      },
      {
        heading: 'What to watch',
        paragraphs: [
          'Look at the distance between the lines. If the midfield and defence are too far apart, the opposition can play between them. Look at the width: who provides it, and who covers the space behind the attacking full-back? Look at the striker: is he staying central or dropping deep?',
          'The best way to learn formations is to watch one team repeatedly. You will start to recognise its patterns, and the numbers will become a shortcut rather than a mystery.',
        ],
      },
    ],
    sources: [
      { label: 'Formation (association football) — Wikipedia', url: 'https://en.wikipedia.org/wiki/Formation_(association_football)' },
      { label: 'Association football tactics and skills — Wikipedia', url: 'https://en.wikipedia.org/wiki/Association_football_tactics_and_skills' },
    ],
    relatedPlayerIds: ['pep-guardiola', 'johan-cruyff', 'antonio-conte'],
    relatedClubIds: ['barcelona', 'manchester-city', 'inter-milan'],
  },
  {
    kind: 'beginner-guide',
    slug: 'offside',
    title: 'Offside, explained fairly',
    dek: 'The rule is simple in principle and maddening in practice. Here is the version you need.',
    readingTime: 5,
    category: 'Beginner',
    href: '/learn/beginners/offside',
    keywords: 'offside rule var linesman',
    tone: 'clay',
    sections: [
      {
        heading: 'The principle',
        paragraphs: [
          'A player is offside if he is nearer to the opposition goal line than both the ball and the second-last opponent when the ball is played to him. The second-last opponent is usually the last defender, with the goalkeeper being the last. Being level with the second-last opponent is not offside.',
          'Offside is judged at the moment the ball is played, not when it is received. A player can be in an offside position and still be onside if he does not become involved in play.',
        ],
      },
      {
        heading: 'When it is not offside',
        paragraphs: [
          'You cannot be offside from a throw-in, a goal kick or a corner. You also cannot be offside if you receive the ball in your own half. A player who is in an offside position but does not challenge for the ball, block an opponent or gain an advantage is not penalised.',
          'The rule is designed to prevent attackers from waiting near the goal for a long pass. It is not designed to punish every player who is ahead of the ball; it is about gaining an unfair advantage.',
        ],
      },
      {
        heading: 'VAR and the margin',
        paragraphs: [
          'Video assistant referees use calibrated cameras and software to draw lines on the pitch. The process can produce decisions that look absurdly tight, because the rule is binary: offside or not. There is no “too close to call” in the laws.',
          'The technology has improved accuracy, but it has also changed the experience of watching a goal. The best way to follow it is to accept the rule’s precision and enjoy the fact that a toe can change a match. Football has always been a game of margins.',
        ],
      },
    ],
    sources: [
      { label: 'Offside (association football) — Wikipedia', url: 'https://en.wikipedia.org/wiki/Offside_(association_football)' },
      { label: 'Video assistant referee — Wikipedia', url: 'https://en.wikipedia.org/wiki/Video_assistant_referee' },
    ],
    relatedPlayerIds: ['kylian-mbappe', 'erling-haaland', 'filipa-patão'],
    relatedClubIds: ['paris-saint-germain', 'manchester-city'],
  },
  {
    kind: 'beginner-guide',
    slug: 'transfer-windows',
    title: 'Transfer windows: fees, loans and why deals fail',
    dek: 'The calendar, the paperwork and the difference between a rumour and a registration.',
    readingTime: 6,
    category: 'Beginner',
    href: '/learn/beginners/transfer-windows',
    keywords: 'transfer window loan fee registration contract',
    tone: 'gold',
    sections: [
      {
        heading: 'What a transfer actually is',
        paragraphs: [
          'A transfer is a change of registration. The player signs a contract with a new club, and the clubs agree a fee if the player is still under contract. A free transfer means the player’s contract has expired, not that the move costs nothing in wages or agent fees.',
          'A loan is a temporary registration. The parent club keeps the player’s contract, and the borrowing club pays part or all of the wages. Loans can include an option or obligation to buy at the end of the season.',
        ],
      },
      {
        heading: 'The window',
        paragraphs: [
          'Most leagues have two registration periods: a long summer window and a shorter winter window. The dates vary by country, but FIFA sets the framework. A club cannot register a new player outside the window except in limited circumstances, such as an emergency goalkeeper or a free agent.',
          'The window is a deadline for paperwork, not a guarantee of quality. Many deals are agreed weeks earlier and announced on the final day; others collapse because of medicals, work permits or the selling club’s failure to find a replacement.',
        ],
      },
      {
        heading: 'Why fees are complicated',
        paragraphs: [
          'Transfer fees are only part of the cost. Wages, signing-on fees, agent commissions and bonuses can make a “free” transfer expensive. Financial fair play rules and squad registration limits also shape what clubs can do.',
          'When you see a transfer rumour, look for the source: is it a club announcement, a reliable journalist, or an aggregator repeating a claim? FootyCompass only records moves that are documented in its sources, and it does not treat rumours as facts.',
        ],
      },
    ],
    sources: [
      { label: 'Transfer window — Wikipedia', url: 'https://en.wikipedia.org/wiki/Transfer_window' },
      { label: 'Transfer (association football) — Wikipedia', url: 'https://en.wikipedia.org/wiki/Transfer_(association_football)' },
    ],
    relatedPlayerIds: ['cristiano-ronaldo', 'neymar', 'kylian-mbappe'],
    relatedClubIds: ['real-madrid', 'paris-saint-germain', 'manchester-united'],
  },
  {
    kind: 'beginner-guide',
    slug: 'champions-league-format',
    title: 'How the Champions League works now',
    dek: 'The league phase, the play-offs and the road to the final, without the spreadsheet.',
    readingTime: 6,
    category: 'Beginner',
    href: '/learn/beginners/champions-league-format',
    keywords: 'champions league format league phase playoff final',
    tone: 'blue',
    sections: [
      {
        heading: 'The new league phase',
        paragraphs: [
          'From 2024–25, the Champions League group stage was replaced by a single league phase. Thirty-six teams play eight matches each, four at home and four away, against different opponents. The results feed one table.',
          'The top eight teams go directly to the round of 16. Teams ranked 9th to 24th enter a two-legged play-off, with the winners joining the last 16. Teams ranked 25th or lower are eliminated. There is no Europa League drop-in for the league-phase teams.',
        ],
      },
      {
        heading: 'How teams qualify',
        paragraphs: [
          'Most places go to domestic league champions and top finishers, with the number of places depending on each country’s UEFA coefficient. The coefficient is calculated from recent results in European competition. There are also places for the winners of the Europa League and the Conference League, and a qualifying path for smaller leagues.',
          'The system rewards both domestic performance and European history. It is controversial because it concentrates places in the biggest leagues, but it also gives smaller clubs a route through qualifying rounds.',
        ],
      },
      {
        heading: 'The knockout stage',
        paragraphs: [
          'The play-off and knockout rounds are two-legged, except for the final. The away goals rule was abolished in 2021, so ties level after 180 minutes go to extra time and then penalties. The final is a single match at a neutral venue.',
          'The league phase is designed to make more matches meaningful. The trade-off is complexity: the table is harder to follow, and teams can finish in very different positions with similar records. The best way to follow it is to pick a team and track its eight opponents.',
        ],
      },
    ],
    sources: [
      { label: 'UEFA Champions League — Wikipedia', url: 'https://en.wikipedia.org/wiki/UEFA_Champions_League' },
      { label: '2024–25 UEFA Champions League — Wikipedia', url: 'https://en.wikipedia.org/wiki/2024%E2%80%9325_UEFA_Champions_League' },
    ],
    relatedPlayerIds: ['cristiano-ronaldo', 'lionel-messi', 'steven-gerrard'],
    relatedClubIds: ['real-madrid', 'manchester-city', 'bayern-munich'],
  },
  {
    kind: 'beginner-guide',
    slug: 'xg-and-stats',
    title: 'xG, possession and the limits of football stats',
    dek: 'Numbers can explain a match. They cannot watch it for you.',
    readingTime: 6,
    category: 'Beginner',
    href: '/learn/beginners/xg-and-stats',
    keywords: 'xg expected goals stats possession pressing',
    tone: 'lime',
    sections: [
      {
        heading: 'What xG measures',
        paragraphs: [
          'Expected goals, or xG, estimates the probability that a shot becomes a goal based on factors such as distance, angle, the type of assist and the number of defenders between the shooter and the goal. A penalty has a high xG; a shot from 35 yards has a low one.',
          'xG is a model, not a measurement of truth. Different providers use different data and different assumptions, so two models can produce different numbers for the same shot. It is most useful over a run of matches, not a single game.',
        ],
      },
      {
        heading: 'What possession does not tell you',
        paragraphs: [
          'Possession is the share of time a team has the ball, but it says nothing about what the team does with it. A team can have 70% possession and create nothing; another can have 30% and win 3–0. The location and purpose of possession matter more than the percentage.',
          'Pressing stats, field tilt and progressive passes are more useful than raw possession because they describe where and how a team plays. But they still need context: game state, opponent quality and the tactical plan.',
        ],
      },
      {
        heading: 'The eye test',
        paragraphs: [
          'The best analysis combines numbers with observation. Watch the chances a team creates, the spaces it leaves and the decisions its players make. Then use the stats to check whether your impression is supported or biased.',
          'A useful rule: use stats to ask better questions, not to win arguments. “Why did this team create so little from 60% possession?” is a better question than “Who won the xG battle?”',
        ],
      },
    ],
    sources: [
      { label: 'Expected goals — Wikipedia', url: 'https://en.wikipedia.org/wiki/Expected_goals' },
      { label: 'Sports analytics — Wikipedia', url: 'https://en.wikipedia.org/wiki/Sports_analytics' },
    ],
    relatedPlayerIds: ['erling-haaland', 'mohamed-salah', 'kevin-de-bruyne'],
    relatedClubIds: ['manchester-city', 'liverpool', 'arsenal'],
  },
  {
    kind: 'beginner-guide',
    slug: 'choose-a-club',
    title: 'How to choose a club to support',
    dek: 'You do not have to inherit your team. But you should choose for reasons you can live with.',
    readingTime: 5,
    category: 'Beginner',
    href: '/learn/beginners/choose-a-club',
    keywords: 'choose club support fan beginning',
    tone: 'clay',
    sections: [
      {
        heading: 'Start with proximity',
        paragraphs: [
          'The easiest way to build a connection is to go to a match. Choose a club you can actually watch: a local team, a club with a supporters’ group near you, or a women’s team in your city. The atmosphere and the routine matter more than the badge.',
          'If you have no local club, pick one with a story that interests you: a style of play, a history, a community project or a player you admire. You do not need a genealogical reason to support a team, but you do need a reason that will survive a bad season.',
        ],
      },
      {
        heading: 'Watch before you commit',
        paragraphs: [
          'Follow a club for a month before buying a shirt. Watch a full match, not just highlights. Read about its ownership, its stadium and its supporters. Every club looks exciting in a highlight reel; the everyday experience is what you are choosing.',
          'Be honest about what you want. If you want trophies, choose a club that wins. If you want community, choose a club that is embedded in its area. If you want a project, choose a club with a clear idea. None of these is more authentic than the others.',
        ],
      },
      {
        heading: 'A note on loyalty',
        paragraphs: [
          'Supporting a club is not a moral test. You can change your mind, follow more than one team, or enjoy a league without adopting a club. The important thing is to respect the people for whom the club is part of their family and neighbourhood.',
          'FootyCompass is designed to help you explore without pressure. Start with a player, a club or a competition, and follow the connections. The best football relationships are discovered, not assigned.',
        ],
      },
    ],
    sources: [
      { label: 'Football culture — Wikipedia', url: 'https://en.wikipedia.org/wiki/Football_culture' },
      { label: 'Association football — Wikipedia', url: 'https://en.wikipedia.org/wiki/Association_football' },
    ],
    relatedPlayerIds: ['lionel-messi', 'marta', 'bukayo-saka'],
    relatedClubIds: ['arsenal', 'barcelona', 'boca-juniors'],
  },
  {
    kind: 'beginner-guide',
    slug: 'football-vocabulary',
    title: 'Football vocabulary: the words that unlock a match',
    dek: 'Clean sheets, aggregate, derby, cap and the rest of the language you will hear on a broadcast.',
    readingTime: 5,
    category: 'Beginner',
    href: '/learn/beginners/football-vocabulary',
    keywords: 'football vocabulary glossary terms',
    tone: 'gold',
    sections: [
      {
        heading: 'Match words',
        paragraphs: [
          'A clean sheet is a match in which a team concedes no goals. A brace is two goals by one player; a hat-trick is three. An aggregate score is the combined result of a two-legged tie. A derby is a match between local rivals, though the term is sometimes used for any big rivalry.',
          'A cap is an appearance for a national team. A loan is a temporary move. A free transfer is a move at the end of a contract. A treble is winning three major trophies in one season; a double is two.',
        ],
      },
      {
        heading: 'Tactical words',
        paragraphs: [
          'Pressing is the coordinated attempt to win the ball back quickly. A low block is a deep, compact defensive shape. A high line is a defensive line pushed up the pitch. The half-space is the area between the centre and the wing, a favourite zone for modern playmakers.',
          'A false nine is a striker who drops into midfield. An inverted winger is a wide player who moves inside onto his stronger foot. A box-to-box midfielder covers both penalty areas. A sweeper-keeper plays far off his line and acts as an extra defender.',
        ],
      },
      {
        heading: 'Competition words',
        paragraphs: [
          'The league phase is the new Champions League group stage. A play-off is a two-legged qualifier or knockout round. The round of 16 is the first knockout round with 16 teams. A coefficient is a ranking score used to allocate places and seedings.',
          'You do not need all of these words to enjoy a match. Pick one or two per game and listen for them. Language is a way into the game, not a barrier.',
        ],
      },
    ],
    sources: [
      { label: 'Glossary of association football terms — Wikipedia', url: 'https://en.wikipedia.org/wiki/Glossary_of_association_football_terms' },
      { label: 'Association football tactics and skills — Wikipedia', url: 'https://en.wikipedia.org/wiki/Association_football_tactics_and_skills' },
    ],
    relatedPlayerIds: ['rodri', 'virgil-van-dijk', 'manuel-neuer'],
    relatedClubIds: ['manchester-city', 'liverpool', 'bayern-munich'],
  },
];

export const leagueEditorial = {
  'premier-league': {
    dek: 'England’s top flight: global reach, fast football and a title race that rarely stays quiet.',
    intro: [
      'The Premier League began in 1992 when the top English clubs broke away from the Football League. It quickly became the most commercially successful league in the world, with broadcast deals that changed the economics of the English game.',
      'The football is often described as faster and more physical than other major leagues, but the label hides a wide range of styles. Pep Guardiola’s Manchester City, Jürgen Klopp’s Liverpool and Mikel Arteta’s Arsenal have made pressing and positional play part of the league’s modern identity.',
    ],
    watchFor: [
      'The title race usually turns on squad depth in December and January.',
      'The bottom three are relegated; the top four normally qualify for the Champions League, though the exact allocation depends on UEFA coefficients.',
      'Derby days: North London, Merseyside, Manchester and the northeast.',
    ],
    source: 'https://en.wikipedia.org/wiki/Premier_League',
  },
  'la-liga': {
    dek: 'Spain’s top division: technical midfielders, regional identities and the long shadow of El Clásico.',
    intro: [
      'La Liga has been dominated by Real Madrid and Barcelona for much of its history, but the league’s identity is broader than the big two. Athletic Club, Real Sociedad, Sevilla, Valencia and Atlético Madrid have all produced distinctive teams and strong local cultures.',
      'Spanish football is associated with technical midfield play, but the league has also been a laboratory for pressing, counter-attacking and defensive organisation. The best La Liga teams tend to control the ball without rushing; the best defensive teams make the middle of the pitch feel crowded.',
    ],
    watchFor: [
      'El Clásico and the Madrid derby are the headline fixtures.',
      'The Basque derby between Athletic Club and Real Sociedad is one of the most intense local rivalries.',
      'Late kick-off times are common, especially in winter.',
    ],
    source: 'https://en.wikipedia.org/wiki/La_Liga',
  },
  bundesliga: {
    dek: 'Germany’s top flight: standing terraces, member ownership and a talent pipeline that keeps producing.',
    intro: [
      'The Bundesliga began in 1963 and has become known for affordable tickets, loud stadiums and a strong commitment to member ownership. The 50+1 rule gives supporters a majority voice in most clubs, which shapes the league’s culture.',
      'Bayern Munich’s dominance is the defining modern story, but the league has produced great teams at Borussia Dortmund, Bayer Leverkusen, Werder Bremen, Hamburg and others. The football is often direct and vertical, with a strong emphasis on transitions and young players.',
    ],
    watchFor: [
      'Der Klassiker between Bayern and Dortmund is the global showcase.',
      'The Revierderby between Dortmund and Schalke is the Ruhr’s fierce local rivalry.',
      'Promotion and relegation play-offs add late-season drama.',
    ],
    source: 'https://en.wikipedia.org/wiki/Bundesliga',
  },
  'serie-a': {
    dek: 'Italy’s top division: tactical coaching, historic clubs and a renewed appetite for young talent.',
    intro: [
      'Serie A was the richest and most glamorous league in the world in the 1980s and 1990s, when Milan, Inter, Juventus, Napoli and Roma attracted the best players from across Europe. The league’s reputation for defensive discipline is partly a stereotype, but it reflects a real emphasis on shape and game management.',
      'Modern Serie A is faster and more open than its reputation suggests. Atalanta, Napoli, Inter and Milan have produced ambitious, attacking teams, while Juventus remain the benchmark for sustained domestic success.',
    ],
    watchFor: [
      'The Derby della Madonnina between Milan and Inter shares San Siro.',
      'The Derby d’Italia between Juventus and Inter is the league’s establishment rivalry.',
      'The Rome derby between Roma and Lazio is one of Europe’s most intense fixtures.',
    ],
    source: 'https://en.wikipedia.org/wiki/Serie_A',
  },
  'ligue-1': {
    dek: 'France’s top flight: a talent factory, a Parisian power and a league that exports its best players.',
    intro: [
      'Ligue 1 has long been a development league for European football. French academies produce more elite players than the domestic clubs can afford to keep, and the league’s identity is shaped by that constant turnover.',
      'Paris Saint-Germain’s Qatari ownership transformed the league’s economics in 2011. PSG have dominated the title race, but Lille, Monaco, Lyon and Marseille have all produced memorable teams and European runs.',
    ],
    watchFor: [
      'Le Classique between PSG and Marseille is the headline rivalry.',
      'The Lyon–Saint-Étienne derby is one of France’s oldest local rivalries.',
      'The race for European places is often tight and unpredictable.',
    ],
    source: 'https://en.wikipedia.org/wiki/Ligue_1',
  },
  eredivisie: {
    dek: 'The Netherlands’ top flight: technical football, famous academies and a historic talent pipeline.',
    intro: [
      'The Eredivisie is one of Europe’s most influential smaller leagues. Ajax, PSV and Feyenoord have won most of the titles, but the league’s importance comes from its academies and its commitment to technical, attacking football.',
      'Dutch clubs develop young players and sell them to bigger leagues, which creates a cycle of rebuilding. The league’s best teams are often young, brave and tactically adventurous — and vulnerable in Europe when they lose their best players.',
    ],
    watchFor: [
      'De Klassieker between Ajax and Feyenoord is the biggest fixture.',
      'PSV–Ajax is the modern title rivalry.',
      'The league’s academy graduates are worth following beyond the Netherlands.',
    ],
    source: 'https://en.wikipedia.org/wiki/Eredivisie',
  },
  'primeira-liga': {
    dek: 'Portugal’s top flight: three giants, a scouting network and a pipeline of world-class talent.',
    intro: [
      'The Primeira Liga is dominated by Benfica, Porto and Sporting CP, three clubs with strong European histories and renowned scouting networks. Portuguese clubs have been exceptionally good at finding talent in South America and Africa and developing it for the European market.',
      'The league is a proven route for players from Brazil, Argentina, Africa and beyond. That makes it a fascinating place to watch emerging talent before it moves to a bigger league.',
    ],
    watchFor: [
      'O Clássico between Benfica and Porto is the biggest fixture.',
      'The Lisbon derby between Benfica and Sporting is the city’s own argument.',
      'The title race is usually a three-club contest, but Braga and others can break it.',
    ],
    source: 'https://en.wikipedia.org/wiki/Primeira_Liga',
  },
  mls: {
    dek: 'North America’s top league: a young competition, a growing audience and a different sporting model.',
    intro: [
      'Major League Soccer began in 1996 and has grown from a small, financially fragile league into a substantial part of the North American sports landscape. The league uses a conference system, a salary cap and designated players to balance competition and investment.',
      'MLS is younger than the European leagues and less deep, but it has become an important destination for young players from the Americas and for global stars at the end of their careers. The atmosphere in Seattle, Atlanta, Portland and other cities can be excellent.',
    ],
    watchFor: [
      'The Supporters’ Shield and MLS Cup are separate trophies; the league’s records often distinguish them.',
      'The playoffs decide the champion, not the regular-season table.',
      'Inter Miami’s signing of Lionel Messi in 2023 changed the league’s global visibility.',
    ],
    source: 'https://en.wikipedia.org/wiki/Major_League_Soccer',
  },
  brasileirao: {
    dek: 'Brazil’s top flight: samba, pressing, chaos and some of the most passionate crowds in the game.',
    intro: [
      'The Campeonato Brasileiro Série A is one of the most competitive leagues in the world. Flamengo, Palmeiras, Corinthians, São Paulo, Santos, Grêmio, Internacional, Cruzeiro and Atlético Mineiro have all won titles, and the league’s fixture list is notoriously demanding.',
      'Brazilian football is associated with individual brilliance, but the modern league is also a place of sophisticated pressing and tactical organisation. The best teams combine both: a strong structure and players who can improvise.',
    ],
    watchFor: [
      'Fla-Flu between Flamengo and Fluminense is the classic Rio derby.',
      'The Corinthians–Palmeiras derby is São Paulo’s biggest rivalry.',
      'The Libertadores places make the Brazilian season a long, punishing test of squad depth.',
    ],
    source: 'https://en.wikipedia.org/wiki/Campeonato_Brasileiro_S%C3%A9rie_A',
  },
};

export const rivalries = {
  arsenal: [
    { name: 'North London derby', opponentId: 'tottenham-hotspur', description: 'Arsenal vs Tottenham, the fixture that divides north London and sets the tone of the season for both clubs.', source: 'https://en.wikipedia.org/wiki/North_London_derby' },
    { name: 'Chelsea rivalry', opponentId: 'chelsea', description: 'A modern London rivalry shaped by title races, cup finals and the two clubs’ competing visions of the city.', source: 'https://en.wikipedia.org/wiki/Arsenal_F.C.%E2%80%93Chelsea_F.C._rivalry' },
  ],
  'tottenham-hotspur': [
    { name: 'North London derby', opponentId: 'arsenal', description: 'The oldest and most important fixture in Tottenham’s calendar.', source: 'https://en.wikipedia.org/wiki/North_London_derby' },
  ],
  barcelona: [
    { name: 'El Clásico', opponentId: 'real-madrid', description: 'Barcelona vs Real Madrid, the most watched club fixture in the world.', source: 'https://en.wikipedia.org/wiki/El_Cl%C3%A1sico' },
    { name: 'Derbi Barceloní', opponentId: 'espanyol', description: 'The city derby against Espanyol, a fixture with a long history of local tension.', source: 'https://en.wikipedia.org/wiki/Derbi_Barcelon%C3%AD' },
  ],
  'real-madrid': [
    { name: 'El Clásico', opponentId: 'barcelona', description: 'The defining rivalry of Spanish football.', source: 'https://en.wikipedia.org/wiki/El_Cl%C3%A1sico' },
    { name: 'Madrid derby', opponentId: 'atletico-madrid', description: 'Real Madrid vs Atlético, the capital’s own argument.', source: 'https://en.wikipedia.org/wiki/Madrid_derby' },
  ],
  'atletico-madrid': [
    { name: 'Madrid derby', opponentId: 'real-madrid', description: 'Atlético’s rivalry with Real Madrid is built on city pride and a long history of resistance.', source: 'https://en.wikipedia.org/wiki/Madrid_derby' },
  ],
  'manchester-united': [
    { name: 'Liverpool rivalry', opponentId: 'liverpool', description: 'Two industrial cities, two global clubs and decades of title races.', source: 'https://en.wikipedia.org/wiki/Liverpool_F.C.%E2%80%93Manchester_United_F.C._rivalry' },
    { name: 'Manchester derby', opponentId: 'manchester-city', description: 'The local rivalry with Manchester City, transformed by City’s rise since 2008.', source: 'https://en.wikipedia.org/wiki/Manchester_derby' },
  ],
  'manchester-city': [
    { name: 'Manchester derby', opponentId: 'manchester-united', description: 'The city rivalry that became a title rivalry in the 2010s.', source: 'https://en.wikipedia.org/wiki/Manchester_derby' },
  ],
  liverpool: [
    { name: 'Merseyside derby', opponentId: 'everton', description: 'Liverpool vs Everton, a family and neighbourhood rivalry played across the city.', source: 'https://en.wikipedia.org/wiki/Merseyside_derby' },
    { name: 'Manchester United rivalry', opponentId: 'manchester-united', description: 'The fixture that has defined English football’s national argument.', source: 'https://en.wikipedia.org/wiki/Liverpool_F.C.%E2%80%93Manchester_United_F.C._rivalry' },
  ],
  'bayern-munich': [
    { name: 'Der Klassiker', opponentId: 'borussia-dortmund', description: 'Bayern vs Dortmund, the Bundesliga’s global showcase.', source: 'https://en.wikipedia.org/wiki/Der_Klassiker' },
    { name: 'Munich derby', opponentId: '1860-munich', description: 'The local rivalry with 1860 Munich, older than the Bundesliga itself.', source: 'https://en.wikipedia.org/wiki/Munich_derby' },
  ],
  'borussia-dortmund': [
    { name: 'Der Klassiker', opponentId: 'bayern-munich', description: 'Dortmund vs Bayern, the title rivalry that became a global brand.', source: 'https://en.wikipedia.org/wiki/Der_Klassiker' },
    { name: 'Revierderby', opponentId: 'schalke-04', description: 'Dortmund vs Schalke, the Ruhr’s fierce local derby.', source: 'https://en.wikipedia.org/wiki/Revierderby' },
  ],
  'ac-milan': [
    { name: 'Derby della Madonnina', opponentId: 'inter-milan', description: 'Milan vs Inter, two clubs sharing San Siro and a century of city rivalry.', source: 'https://en.wikipedia.org/wiki/Derby_della_Madonnina' },
    { name: 'Juventus rivalry', opponentId: 'juventus', description: 'A rivalry built on Serie A title races and European nights.', source: 'https://en.wikipedia.org/wiki/AC_Milan' },
  ],
  'inter-milan': [
    { name: 'Derby della Madonnina', opponentId: 'ac-milan', description: 'Inter vs Milan, the city derby inside the same stadium.', source: 'https://en.wikipedia.org/wiki/Derby_della_Madonnina' },
    { name: 'Derby d’Italia', opponentId: 'juventus', description: 'Inter vs Juventus, the rivalry between Italy’s two most consistently powerful clubs.', source: 'https://en.wikipedia.org/wiki/Derby_d%27Italia' },
  ],
  juventus: [
    { name: 'Derby d’Italia', opponentId: 'inter-milan', description: 'Juventus vs Inter, a rivalry of titles, arguments and national attention.', source: 'https://en.wikipedia.org/wiki/Derby_d%27Italia' },
    { name: 'Derby della Mole', opponentId: 'torino', description: 'Juventus vs Torino, the Turin derby.', source: 'https://en.wikipedia.org/wiki/Derby_della_Mole' },
  ],
  ajax: [
    { name: 'De Klassieker', opponentId: 'feyenoord', description: 'Ajax vs Feyenoord, Amsterdam against Rotterdam.', source: 'https://en.wikipedia.org/wiki/De_Klassieker' },
    { name: 'Ajax–PSV rivalry', opponentId: 'psv', description: 'The modern title rivalry of Dutch football.', source: 'https://en.wikipedia.org/wiki/AFC_Ajax' },
  ],
  feyenoord: [
    { name: 'De Klassieker', opponentId: 'ajax', description: 'Feyenoord vs Ajax, the Netherlands’ biggest fixture.', source: 'https://en.wikipedia.org/wiki/De_Klassieker' },
  ],
  psv: [
    { name: 'Ajax–PSV rivalry', opponentId: 'ajax', description: 'PSV vs Ajax, the title rivalry that has shaped the Eredivisie.', source: 'https://en.wikipedia.org/wiki/AFC_Ajax' },
  ],
  benfica: [
    { name: 'O Clássico', opponentId: 'porto', description: 'Benfica vs Porto, the biggest rivalry in Portuguese football.', source: 'https://en.wikipedia.org/wiki/O_Cl%C3%A1ssico' },
    { name: 'Lisbon derby', opponentId: 'sporting-cp', description: 'Benfica vs Sporting, the capital’s own rivalry.', source: 'https://en.wikipedia.org/wiki/Lisbon_derby' },
  ],
  porto: [
    { name: 'O Clássico', opponentId: 'benfica', description: 'Porto vs Benfica, a rivalry of titles, power and national attention.', source: 'https://en.wikipedia.org/wiki/O_Cl%C3%A1ssico' },
  ],
  'sporting-cp': [
    { name: 'Lisbon derby', opponentId: 'benfica', description: 'Sporting vs Benfica, the Lisbon rivalry.', source: 'https://en.wikipedia.org/wiki/Lisbon_derby' },
  ],
  'boca-juniors': [
    { name: 'Superclásico', opponentId: 'river-plate', description: 'Boca vs River, the most intense derby in Argentine football and one of the most famous in the world.', source: 'https://en.wikipedia.org/wiki/Supercl%C3%A1sico' },
  ],
  flamengo: [
    { name: 'Fla-Flu', opponentId: 'fluminense', description: 'Flamengo vs Fluminense, the classic Rio derby.', source: 'https://en.wikipedia.org/wiki/Fla-Flu' },
    { name: 'Clássico dos Milhões', opponentId: 'vasco-da-gama', description: 'Flamengo vs Vasco, a rivalry with deep roots in Rio’s football culture.', source: 'https://en.wikipedia.org/wiki/Cl%C3%A1ssico_dos_Milh%C3%B5es' },
  ],
  'inter-miami': [
    { name: 'Florida derby', opponentId: 'orlando-city', description: 'Inter Miami vs Orlando City, the state’s growing rivalry.', source: 'https://en.wikipedia.org/wiki/Inter_Miami_CF' },
  ],
};

clubGuides.push(...expansionClubGuides);
clubGuides.push(...betaClubGuides);
clubGuides.push(...touchlineClubGuides);
clubGuides.push(...invinciblesClubGuides);
clubGuides.push(...infinityClubGuides);
clubGuides.push(...legendsClubGuides);
clubGuides.push(...goldenClubGuides);
clubGuides.push(alNassrGuide);

export const allArticles = [...clubGuides, ...historyFeatures, ...beginnerGuides];

export function getArticleByHref(href) {
  return allArticles.find((article) => article.href === href) || null;
}

export function getClubGuide(clubId) {
  return clubGuides.find((guide) => guide.clubId === clubId) || null;
}
