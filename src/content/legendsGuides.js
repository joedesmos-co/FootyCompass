// Original supporter guides researched for Project Club Legends.

export const legendsClubGuides = [
  {
    kind: 'club-guide', slug: 'getafe', clubId: 'getafe',
    title: 'Getafe: the suburb club that became a La Liga fixture',
    dek: 'A Madrid commuter town, a modest stadium and two decades of top-flight overachievement.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/getafe',
    keywords: 'getafe coliseum la liga bordalas uefa cup madrid',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Getafe CF were founded in 1946, re-formed in 1983 and play at the Coliseum, a compact ground in the southern suburbs of Madrid. The club spent most of its history in the lower divisions before reaching La Liga in 2004.',
        'The blue shirt and the local, working-class support define a club that has never had the resources of its city neighbours. Getafe’s identity is built on organisation, physical defending and an ability to make the most of limited space.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Getafe reached the Copa del Rey final in 2007 and 2008 under Bernd Schuster and then Michael Laudrup. The 2007–08 side also reached the UEFA Cup quarter-finals, beating Benfica and Tottenham along the way.',
        'José Bordalás took the club back to La Liga and then into the Europa League, combining a hard pressing game with set-piece strength. The 2018–19 team finished fifth, the club’s best top-flight placing.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'The main rivalries are with neighbouring Madrid clubs, especially Leganés and Rayo Vallecano. Real Madrid and Atlético are bigger occasions rather than peer rivalries.',
        'The Coliseum holds just over 17,000 and is known for a tight, noisy atmosphere. Getafe’s away support is small but travels with a distinctly local identity.',
      ] },
    ],
    sources: [{ label: 'Getafe CF — Wikipedia', url: 'https://en.wikipedia.org/wiki/Getafe_CF' }, { label: '2007–08 Getafe CF season — Wikipedia', url: 'https://en.wikipedia.org/wiki/2007%E2%80%9308_Getafe_CF_season' }],
    relatedPlayerIds: [], relatedClubIds: ['leganes', 'rayo-vallecano', 'real-madrid'],
  },
  {
    kind: 'club-guide', slug: 'espanyol', clubId: 'espanyol-de-barcelona',
    title: 'Espanyol: the other Barcelona, and a cup tradition',
    dek: 'A club of Catalan identity, four Spanish cups and a permanent second-city rivalry.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/espanyol',
    keywords: 'espanyol barcelona rcde stadium copa del rey derby catalan',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'RCD Espanyol were founded in 1900 by Catalan students, making them one of Spain’s oldest clubs. The blue-and-white stripes and the name “Spanish” reflect the club’s original identity as a rival to the more internationally minded FC Barcelona.',
        'Espanyol played at Sarrià for most of the twentieth century before moving to Montjuïc and then the RCDE Stadium in Cornellà-El Prat. The club’s support remains rooted in Catalonia but defines itself separately from Barça.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Espanyol won the Copa del Rey in 1929, 1940, 2000 and 2006. The 2000 final against Atlético Madrid and the 2006 win over Zaragoza are the modern reference points, while the 1988 UEFA Cup run ended in a final defeat to Bayer Leverkusen.',
        'The club reached the UEFA Cup final again in 2007 and finished fifth in La Liga under Ernesto Valverde. Relegation in 2020 and 2023 underlined the difficulty of competing in Barcelona’s shadow.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'The Derbi Barceloní against FC Barcelona is the defining fixture. The rivalry is about city identity as much as football, and Espanyol’s 2007 win at Camp Nou is one of the club’s most celebrated results.',
        'The RCDE Stadium is a modern, enclosed ground with a strong home atmosphere. The club’s ultras and the “Curva” give matchdays a distinct Catalan voice.',
      ] },
    ],
    sources: [{ label: 'RCD Espanyol — Wikipedia', url: 'https://en.wikipedia.org/wiki/RCD_Espanyol' }, { label: '2006 Copa del Rey final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2006_Copa_del_Rey_final' }],
    relatedPlayerIds: ['santi-cazorla'], relatedClubIds: ['barcelona', 'real-zaragoza', 'atletico-madrid'],
  },
  {
    kind: 'club-guide', slug: 'rb-leipzig', clubId: 'rb-leipzig',
    title: 'RB Leipzig: a young club built for the Bundesliga',
    dek: 'Red Bull’s project turned a fifth-tier side into a Champions League regular in a decade.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/rb-leipzig',
    keywords: 'rb leipzig red bull bundesliga dfb pokal nagelsmann champions league',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'RB Leipzig were founded in 2009 when Red Bull took over SSV Markranstädt and moved the licence to Leipzig. The club’s rapid rise through the German pyramid was controversial, challenging the Bundesliga’s 50+1 ownership culture.',
        'The red-and-white colours, the modern Red Bull Arena and a young, data-led recruitment model define the club. Leipzig sees itself as a challenger to the established German order rather than a traditional members’ club.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Leipzig reached the Bundesliga in 2016 and finished second in their first season under Ralph Hasenhüttl. Julian Nagelsmann took them to the Champions League semi-final in 2020, beating Tottenham and Atlético Madrid before losing to Paris Saint-Germain.',
        'The club won the DFB-Pokal in 2022 and 2023, the first major trophies in its short history. Timo Werner, Christopher Nkunku and Dani Olmo were central to the most successful sides.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'The main rivalry is with Borussia Dortmund, fuelled by the contrast between fan-owned tradition and corporate ownership. Dynamo Dresden and Hallescher FC provide regional edge.',
        'The Red Bull Arena is a modern, steep ground with a loud home end. Away fans often target the club’s ownership model, making Leipzig one of the Bundesliga’s most polarising matchday experiences.',
      ] },
    ],
    sources: [{ label: 'RB Leipzig — Wikipedia', url: 'https://en.wikipedia.org/wiki/RB_Leipzig' }, { label: '2019–20 UEFA Champions League — Wikipedia', url: 'https://en.wikipedia.org/wiki/2019%E2%80%9320_UEFA_Champions_League' }],
    relatedPlayerIds: ['erling-haaland'], relatedClubIds: ['borussia-dortmund', 'dynamo-dresden', 'bayern-munich'],
  },
  {
    kind: 'club-guide', slug: 'hoffenheim', clubId: 'hoffenheim',
    title: 'Hoffenheim: the village club that reached Europe',
    dek: 'A small Kraichgau town, a software fortune and a rapid rise from the lower leagues.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/hoffenheim',
    keywords: 'hoffenheim tsg bundesliga kraichgau dietmar hopp champions league',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'TSG 1899 Hoffenheim were founded in 1899 as a gymnastics club and only became a football force after Dietmar Hopp, a co-founder of SAP, began investing in the 1990s. The club comes from Sinsheim in the Kraichgau region.',
        'Hoffenheim’s rise from the fifth tier to the Bundesliga between 2000 and 2008 was one of the fastest in German football. The modern stadium, the PreZero Arena, opened in 2009.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Hoffenheim were promoted to the Bundesliga in 2008 and were autumn champions in their first season under Ralf Rangnick. The team of that era included Vedad Ibišević, Demba Ba and Carlos Eduardo.',
        'Julian Nagelsmann took Hoffenheim to the Champions League in 2017–18 after finishing fourth, and the club reached the Europa League knockout stages. The 2017–18 side’s pressing and young coaching staff became a model for other clubs.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'The closest rivalries are with VfB Stuttgart and SC Freiburg. Waldhof Mannheim and Kaiserslautern add regional history.',
        'The PreZero Arena is a modern, compact ground. The club’s support is small relative to the Bundesliga, and away followings often outnumber the home end in the early years.',
      ] },
    ],
    sources: [{ label: 'TSG 1899 Hoffenheim — Wikipedia', url: 'https://en.wikipedia.org/wiki/TSG_1899_Hoffenheim' }, { label: '2017–18 TSG 1899 Hoffenheim season — Wikipedia', url: 'https://en.wikipedia.org/wiki/2017%E2%80%9318_TSG_1899_Hoffenheim_season' }],
    relatedPlayerIds: [], relatedClubIds: ['vfb-stuttgart', 'freiburg', 'bayern-munich'],
  },
  {
    kind: 'club-guide', slug: 'borussia-monchengladbach', clubId: 'borussia-monchengladbach',
    title: 'Borussia Mönchengladbach: the Foals and the 1970s',
    dek: 'Five Bundesliga titles, a famous youth policy and one of Germany’s great football cities.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/borussia-monchengladbach',
    keywords: 'gladbach borussia monchengladbach foals bundesliga 1970s netzer heynckes',
    tone: 'white',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Borussia Mönchengladbach were founded in 1900 and play at the Borussia-Park, which replaced the Bökelberg in 2004. The white shirt with a black chest band and the “Foals” nickname are central to the club’s identity.',
        'The club built its reputation on youth development and attacking football. The 1970s side is still the reference point for everything the club aspires to be.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Gladbach won the Bundesliga in 1970, 1971, 1975, 1976 and 1977. Under Hennes Weisweiler and then Udo Lattek, the Foals combined Günter Netzer’s passing with Jupp Heynckes’ goals and reached the European Cup final in 1977.',
        'The club won the UEFA Cup in 1975 and 1979 and remained a European regular into the 1980s. Later highs include the 1995 DFB-Pokal and Champions League football in 2015–16 under André Schubert and then Dieter Hecking.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'The Rhine derby against 1. FC Köln is the main rivalry. Bayer Leverkusen and Fortuna Düsseldorf add regional edge.',
        'Borussia-Park is a modern ground with a strong home atmosphere. The Nordkurve is the club’s singing end, and the memory of the Bökelberg still shapes the club’s self-image.',
      ] },
    ],
    sources: [{ label: 'Borussia Mönchengladbach — Wikipedia', url: 'https://en.wikipedia.org/wiki/Borussia_M%C3%B6nchengladbach' }, { label: '1976–77 European Cup — Wikipedia', url: 'https://en.wikipedia.org/wiki/1976%E2%80%9377_European_Cup' }],
    relatedPlayerIds: [], relatedClubIds: ['1-koln', 'bayer-leverkusen', 'fortuna-dusseldorf'],
  },
  {
    kind: 'club-guide', slug: 'southampton', clubId: 'southampton',
    title: 'Southampton: the Saints, the academy and St Mary’s',
    dek: 'A south-coast club with a famous youth pipeline, an FA Cup and a habit of rebuilding.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/southampton',
    keywords: 'southampton saints st marys fa cup 1976 le tissier academy',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Southampton FC were founded in 1885 as St Mary’s YMA and play at St Mary’s Stadium, which opened in 2001. The red-and-white stripes and the “Saints” nickname are central to the club’s identity.',
        'The club’s academy is one of the most productive in England, producing Gareth Bale, Theo Walcott, Alex Oxlade-Chamberlain, Luke Shaw and James Ward-Prowse.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Southampton won the FA Cup in 1976, beating Manchester United at Wembley. The club spent much of the 1980s and 1990s in the top flight, with Matt Le Tissier as its defining player.',
        'After administration and relegation, Southampton returned to the Premier League in 2012 and finished eighth under Mauricio Pochettino. Ralph Hasenhüttl’s side reached the FA Cup semi-final in 2021, and the club won promotion back to the Premier League in 2024.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Portsmouth is the main rivalry, the south-coast derby. Bournemouth and Brighton add local edge.',
        'St Mary’s is a modern, enclosed ground with a strong home atmosphere. The club’s away following and the memory of the Dell remain part of the matchday identity.',
      ] },
    ],
    sources: [{ label: 'Southampton F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Southampton_F.C.' }, { label: '1976 FA Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1976_FA_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['portsmouth', 'bournemouth', 'brighton'],
  },
  {
    kind: 'club-guide', slug: 'burnley', clubId: 'burnley',
    title: 'Burnley: two league titles and a Turf Moor tradition',
    dek: 'One of the English league’s founding clubs, with a small-town identity and a long top-flight history.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/burnley',
    keywords: 'burnley turf moor 1960 league title dyche clarets',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Burnley FC were founded in 1882 and are one of the twelve founding members of the Football League. The claret-and-blue shirt and Turf Moor, the club’s home since 1883, define the club’s identity.',
        'Burnley is a small Lancashire town with a proud football culture. The club’s support is among the most traditional in England, and Turf Moor remains one of the oldest grounds in the country.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Burnley won the First Division in 1921 and 1960, and the FA Cup in 1914. The 1960 title, secured on the final day against Manchester City, remains the club’s greatest achievement.',
        'Sean Dyche managed Burnley from 2012 to 2022, winning two promotions and establishing the club in the Premier League. The 2017–18 side finished seventh and qualified for the Europa League.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Blackburn Rovers is the main rivalry, the East Lancashire derby. Preston North End, Bolton Wanderers and Blackpool add local history.',
        'Turf Moor is a traditional ground with a tight, atmospheric feel. The Longside and the Cricket Field Stand give the ground its character.',
      ] },
    ],
    sources: [{ label: 'Burnley F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Burnley_F.C.' }, { label: '1959–60 Football League — Wikipedia', url: 'https://en.wikipedia.org/wiki/1959%E2%80%9360_Football_League' }],
    relatedPlayerIds: [], relatedClubIds: ['blackburn-rovers', 'preston-north-end', 'bolton-wanderers'],
  },
  {
    kind: 'club-guide', slug: 'blackburn-rovers', clubId: 'blackburn-rovers',
    title: 'Blackburn Rovers: the Premier League title and the Victorian cups',
    dek: 'A founder member with five FA Cups, a 1995 title and a strong Ewood Park identity.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/blackburn-rovers',
    keywords: 'blackburn rovers ewood park 1995 premier league jack walker fa cup',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Blackburn Rovers were founded in 1875 and are one of the oldest clubs in English football. The blue-and-white halves and Ewood Park have been the club’s home since 1890.',
        'Blackburn was a cotton town, and the club’s identity is tied to the industrial history of Lancashire. The club’s motto, “Arte et Labore”, reflects that background.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Blackburn won the FA Cup in 1884, 1885, 1886, 1890 and 1928. The club was a founding member of the Football League and one of its dominant forces in the Victorian era.',
        'Jack Walker’s investment transformed Blackburn in the early 1990s. Kenny Dalglish’s side won the Premier League in 1994–95 with Alan Shearer and Chris Sutton, the club’s first league title since 1914.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Burnley is the main rivalry, the East Lancashire derby. Preston North End and Bolton Wanderers add local edge.',
        'Ewood Park is a traditional ground with a strong home atmosphere. The Blackburn End and the Darwen End give the stadium its character.',
      ] },
    ],
    sources: [{ label: 'Blackburn Rovers F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Blackburn_Rovers_F.C.' }, { label: '1994–95 FA Premier League — Wikipedia', url: 'https://en.wikipedia.org/wiki/1994%E2%80%9395_FA_Premier_League' }],
    relatedPlayerIds: ['alan-shearer'], relatedClubIds: ['burnley', 'preston-north-end', 'bolton-wanderers'],
  },
  {
    kind: 'club-guide', slug: 'strasbourg', clubId: 'strasbourg',
    title: 'Strasbourg: the Alsace club and the 1979 title',
    dek: 'A border-city club with a French title, a strong cup record and a distinct Alsatian identity.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/strasbourg',
    keywords: 'strasbourg racing alsace ligue 1 1979 coupe de france la meinau',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'RC Strasbourg Alsace were founded in 1906 and play at the Stade de la Meinau. The blue shirt and the Alsatian identity are central to the club’s support.',
        'Strasbourg’s history has been shaped by the border region’s changing nationality. The club has played under German and French jurisdictions and retains a distinct local culture.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Strasbourg won Ligue 1 in 1979 under Gilbert Gress, the club’s only French league title. The side included Dominique Dropsy, Léonard Specht and Bernard Genghini.',
        'The club won the Coupe de France in 1951, 1966 and 2001, and reached the UEFA Cup final in 2006 after a run that included a win over Roma. Strasbourg returned to Ligue 1 in 2017 and won the Coupe de la Ligue in 2019.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Metz is the main rivalry, the Lorraine-Alsace derby. Colmar and Mulhouse add regional history, while Lyon and Marseille are bigger national occasions.',
        'La Meinau is a traditional ground with a strong home atmosphere. The club’s supporters are known for their displays and their Alsatian identity.',
      ] },
    ],
    sources: [{ label: 'RC Strasbourg Alsace — Wikipedia', url: 'https://en.wikipedia.org/wiki/RC_Strasbourg_Alsace' }, { label: '1978–79 French Division 1 — Wikipedia', url: 'https://en.wikipedia.org/wiki/1978%E2%80%9379_French_Division_1' }],
    relatedPlayerIds: [], relatedClubIds: ['metz', 'lyon', 'marseille'],
  },
  {
    kind: 'club-guide', slug: 'rb-salzburg', clubId: 'red-bull-salzburg',
    title: 'RB Salzburg: the Austrian academy and the European runs',
    dek: 'A club rebuilt by Red Bull, dominant at home and a proving ground for European talent.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/rb-salzburg',
    keywords: 'rb salzburg red bull austrian bundesliga haaland europa league',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'FC Red Bull Salzburg were formed in 2005 when Red Bull took over Austria Salzburg, a club founded in 1933. The club plays at the Red Bull Arena in Wals-Siezenheim and has dominated Austrian football since the takeover.',
        'The club’s identity is built on a high-pressing style, a global scouting network and a willingness to sell young players to larger leagues. The original Austria Salzburg supporters formed a separate club after the takeover.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Salzburg won the Austrian Bundesliga for the first time in 2007 and have since won it repeatedly, including a run of consecutive titles in the 2010s and 2020s. The club reached the Europa League semi-final in 2017–18, beating Borussia Dortmund along the way.',
        'Erling Haaland scored 29 goals in 27 games for Salzburg in 2019 before moving to Dortmund. Sadio Mané, Naby Keïta and Dominik Szoboszlai also passed through the club.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'The main rivalry is with Austria Wien, the traditional Viennese power. Sturm Graz and Rapid Wien add competitive edge.',
        'The Red Bull Arena is a modern ground with a strong home record. The atmosphere is shaped by the club’s organised support and the resentment of traditionalists.',
      ] },
    ],
    sources: [{ label: 'FC Red Bull Salzburg — Wikipedia', url: 'https://en.wikipedia.org/wiki/FC_Red_Bull_Salzburg' }, { label: '2017–18 UEFA Europa League — Wikipedia', url: 'https://en.wikipedia.org/wiki/2017%E2%80%9318_UEFA_Europa_League' }],
    relatedPlayerIds: ['erling-haaland'], relatedClubIds: ['austria-wien', 'sturm-graz', 'rapid-wien'],
  },
  {
    kind: 'club-guide', slug: 'real-zaragoza', clubId: 'real-zaragoza',
    title: 'Real Zaragoza: the cup winners of Aragon',
    dek: 'Six Spanish cups, a Cup Winners’ Cup and a stadium that has seen some of Spain’s great nights.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/real-zaragoza',
    keywords: 'zaragoza la romareda copa del rey cup winners cup 1995',
    tone: 'white',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Real Zaragoza were founded in 1932 and play at La Romareda. The white shirt and the Aragonese identity are central to the club’s support.',
        'Zaragoza have spent most of their history in La Liga, with a reputation for cup football and attacking players. The club’s motto, “¡A por ellos!”, reflects a combative local identity.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Zaragoza won the Copa del Rey in 1964, 1966, 1986, 1994 and 2001, and the Cup Winners’ Cup in 1995. The 1995 final against Arsenal, won by Nayim’s last-minute lob, is the club’s most famous European night.',
        'The 1986 cup win and the 1994 final against Celta Vigo are also part of the club’s modern mythology. Zaragoza reached the UEFA Cup quarter-finals in 2005 and spent the 2010s moving between La Liga and the Segunda División.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Huesca and Real Madrid are the main rivalries, the former regional and the latter historical. Barcelona and Athletic Bilbao add bigger occasions.',
        'La Romareda is a traditional ground with a strong home atmosphere. The club’s supporters are known for their loyalty through relegations and financial difficulties.',
      ] },
    ],
    sources: [{ label: 'Real Zaragoza — Wikipedia', url: 'https://en.wikipedia.org/wiki/Real_Zaragoza' }, { label: '1995 UEFA Cup Winners\' Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1995_UEFA_Cup_Winners%27_Cup_final' }],
    relatedPlayerIds: ['santi-cazorla'], relatedClubIds: ['sociedad-deportiva-huesca', 'real-madrid', 'barcelona'],
  },
  {
    kind: 'club-guide', slug: 'norwich-city', clubId: 'norwich-city',
    title: 'Norwich City: the Canaries, Carrow Road and the cup years',
    dek: 'An East Anglian club with two League Cups and a habit of bouncing back.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/norwich-city',
    keywords: 'norwich city canaries carrow road league cup 1985 farke',
    tone: 'yellow',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Norwich City were founded in 1902 and play at Carrow Road, beside the River Wensum. The yellow-and-green shirt and the canary emblem are central to the club’s identity.',
        'Norwich is a small city with a strong football culture. The club’s support is known for its loyalty and its sense of humour, and Carrow Road is one of the most distinctive grounds in England.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Norwich won the League Cup in 1962 and 1985. The 1985 final against Sunderland was the club’s first major trophy in the modern era, and the side reached the UEFA Cup in 1993–94, beating Bayern Munich at the Olympiastadion.',
        'Daniel Farke managed Norwich to two Championship titles in 2019 and 2021, built around a possession-based style. The club also reached the FA Cup semi-final in 2022.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Ipswich Town is the main rivalry, the East Anglian derby. Norwich and Ipswich are the two dominant clubs of the region, and the fixture is one of the most fiercely contested in the lower leagues.',
        'Carrow Road is a traditional ground with a tight, atmospheric feel. The Barclay End is the club’s main singing stand.',
      ] },
    ],
    sources: [{ label: 'Norwich City F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Norwich_City_F.C.' }, { label: '1985 Football League Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1985_Football_League_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['ipswich-town', 'sunderland', 'bayern-munich'],
  },
  {
    kind: 'club-guide', slug: 'swansea-city', clubId: 'swansea-city-a',
    title: 'Swansea City: the Welsh club that changed English football',
    dek: 'A League Cup winner, a Europa League run and a passing identity that influenced a generation.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/swansea-city',
    keywords: 'swansea city liberty stadium league cup 2013 welsh europa league rodgers laudrup',
    tone: 'white',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Swansea City were founded in 1912 and play at the Swansea.com Stadium, formerly the Liberty Stadium. The white shirt and the Welsh identity are central to the club’s support.',
        'Swansea are one of the few Welsh clubs in the English pyramid. The club’s modern identity was shaped by a deliberate commitment to possession football after avoiding relegation from the Football League in 2003.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Swansea won the League Cup in 2013 under Michael Laudrup, beating Bradford City in the final. The club had been promoted to the Premier League in 2011 under Brendan Rodgers and stayed there for seven seasons.',
        'The 2012–13 side also reached the Europa League knockout stages, beating Valencia and drawing with Napoli. Later seasons were more difficult, but the club’s passing style and Welsh identity remained distinctive.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Cardiff City is the main rivalry, the South Wales derby. Newport County and Wrexham add regional history.',
        'The Swansea.com Stadium is a modern ground with a strong home atmosphere. The club’s supporters are known for their commitment to a progressive football identity.',
      ] },
    ],
    sources: [{ label: 'Swansea City A.F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Swansea_City_A.F.C.' }, { label: '2013 Football League Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2013_Football_League_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['cardiff-city', 'newport-county-a'],
  },
  {
    kind: 'club-guide', slug: 'middlesbrough', clubId: 'middlesbrough',
    title: 'Middlesbrough: the Riverside revival and the 2006 UEFA Cup run',
    dek: 'A Teesside club with a modern stadium, a League Cup and one of the great European comebacks.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/middlesbrough',
    keywords: 'middlesbrough riverside league cup 2004 uefa cup 2006 juninho',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Middlesbrough FC were founded in 1876 and play at the Riverside Stadium, which opened in 1995. The red shirt and the Teesside identity are central to the club’s support.',
        'The club’s modern history is tied to Steve Gibson’s ownership and the move from Ayresome Park. Gibson’s investment stabilised the club and funded a period of top-flight football and European competition.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Middlesbrough won the League Cup in 2004 and reached the UEFA Cup final in 2006. The 2004 side, managed by Steve McClaren, included Juninho, Gaizka Mendieta and Jimmy Floyd Hasselbaink.',
        'The 2006 UEFA Cup run featured a 4–3 aggregate comeback against Basel in the quarter-finals and a 4–1 win over Steaua București in the semi-final. The final against Sevilla was lost 4–0.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Sunderland and Newcastle United are the main rivalries, the Tees-Wear and Tees-Tyne derbies. Leeds United and Sheffield United add regional edge.',
        'The Riverside is a modern ground with a strong home atmosphere. The club’s supporters are known for their loyalty through promotions and relegations.',
      ] },
    ],
    sources: [{ label: 'Middlesbrough F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Middlesbrough_F.C.' }, { label: '2005–06 UEFA Cup — Wikipedia', url: 'https://en.wikipedia.org/wiki/2005%E2%80%9306_UEFA_Cup' }],
    relatedPlayerIds: [], relatedClubIds: ['sunderland', 'newcastle-united', 'leeds-united'],
  },
  {
    kind: 'club-guide', slug: 'anderlecht', clubId: 'r-anderlecht',
    title: 'Anderlecht: the Brussels club and the European trophies',
    dek: 'Belgium’s most decorated club, with two Cup Winners’ Cups and a famous youth academy.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/anderlecht',
    keywords: 'anderlecht brussels belgian pro league cup winners cup 1976 1978',
    tone: 'purple',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'RSC Anderlecht were founded in 1908 and play at Lotto Park in the Brussels municipality of Anderlecht. The purple-and-white shirt and the club’s record Belgian title haul define its identity.',
        'Anderlecht’s academy, known as Neerpede, has produced some of Belgium’s best players, including Romelu Lukaku, Youri Tielemans and Leander Dendoncker.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Anderlecht won the European Cup Winners’ Cup in 1976 and 1978, beating West Ham and Austria Wien in the finals. The club also won the UEFA Cup in 1983, beating Benfica over two legs.',
        'Anderlecht dominated Belgian football in the 1960s, 1970s and 1980s, and returned to the Champions League in the 2000s. The 2016–17 side won the Belgian title and reached the Europa League quarter-finals.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Club Brugge is the main rivalry, a contest between Belgium’s two most successful modern clubs. Standard Liège and Racing Genk add competitive edge.',
        'Lotto Park is a traditional ground with a strong home atmosphere. The club’s supporters are known for their purple displays and their European nights.',
      ] },
    ],
    sources: [{ label: 'R.S.C. Anderlecht — Wikipedia', url: 'https://en.wikipedia.org/wiki/R.S.C._Anderlecht' }, { label: '1983 UEFA Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1983_UEFA_Cup_final' }],
    relatedPlayerIds: ['vincent-kompany'], relatedClubIds: ['club-brugge-k-v', 'standard-liege', 'k-r-c-genk'],
  },
  {
    kind: 'club-guide', slug: 'club-brugge', clubId: 'club-brugge-k-v',
    title: 'Club Brugge: the blue-black identity and the 1978 final',
    dek: 'A historic Bruges club with Belgian titles, a European final and a modern resurgence.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/club-brugge',
    keywords: 'club brugge jan breydel belgian pro league 1978 european cup',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Club Brugge KV were founded in 1891 and play at the Jan Breydel Stadium. The blue-and-black shirt and the Bruges identity are central to the club’s support.',
        'Brugge is a small, historic city with a strong local identity. The club’s rivalry with Anderlecht is one of the defining contests of Belgian football.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Club Brugge reached the European Cup final in 1978, losing to Liverpool at Wembley. The club won the Belgian league in 1973, 1976, 1977, 1978, 1980, 1988, 1990, 1992, 1996, 1998, 2003, 2005, 2016, 2018, 2020, 2021 and 2022.',
        'The modern side reached the Champions League knockout stages in 2022–23 and won the Belgian title in 2024. The club’s academy and scouting have produced players such as Kevin De Bruyne and Romelu Lukaku.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Anderlecht is the main rivalry. Cercle Brugge is the city derby, and Standard Liège and Genk add competitive edge.',
        'The Jan Breydel is a traditional ground with a strong home atmosphere. The club’s supporters are known for their blue-and-black displays and their European away trips.',
      ] },
    ],
    sources: [{ label: 'Club Brugge KV — Wikipedia', url: 'https://en.wikipedia.org/wiki/Club_Brugge_K.V.' }, { label: '1978 European Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1978_European_Cup_final' }],
    relatedPlayerIds: ['kevin-de-bruyne'], relatedClubIds: ['r-anderlecht', 'cercle-brugge-k', 'standard-liege'],
  },
  {
    kind: 'club-guide', slug: 'genk', clubId: 'k-r-c-genk',
    title: 'Genk: the Limburg academy and the title years',
    dek: 'A young Belgian club with a strong scouting record and four league titles.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/genk',
    keywords: 'genk limburg belgian pro league de bruyne 2019 champions league',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'KRC Genk were formed in 1988 through a merger of Waterschei Thor and KFC Winterslag, with predecessor roots going back to 1923. The club plays at the Cegeka Arena in Genk, a Limburg town shaped by coal mining.',
        'Genk’s identity is built on youth development and scouting. The club has produced Kevin De Bruyne, Thibaut Courtois, Divock Origi and Leon Bailey.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Genk won the Belgian league in 1998–99, 2001–02, 2010–11 and 2018–19. The 2010–11 title was built around De Bruyne and Courtois, and the 2018–19 side reached the Champions League group stage.',
        'Genk’s 2016–17 Europa League run included a win over Athletic Bilbao and a quarter-final against Celta Vigo. The club has remained a regular European qualifier.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Standard Liège and Anderlecht are the main rivalries. Sint-Truiden is the local derby.',
        'The Cegeka Arena is a modern ground with a strong home atmosphere. The club’s supporters are known for their Limburg identity and their youth-academy pride.',
      ] },
    ],
    sources: [{ label: 'K.R.C. Genk — Wikipedia', url: 'https://en.wikipedia.org/wiki/K.R.C._Genk' }, { label: '2018–19 Belgian First Division A — Wikipedia', url: 'https://en.wikipedia.org/wiki/2018%E2%80%9319_Belgian_First_Division_A' }],
    relatedPlayerIds: ['kevin-de-bruyne'], relatedClubIds: ['standard-liege', 'r-anderlecht', 'sint-truidense-v-v'],
  },
  {
    kind: 'club-guide', slug: 'sheffield-united', clubId: 'sheffield-united',
    title: 'Sheffield United: Bramall Lane and the oldest derby',
    dek: 'A founder member with a Victorian title, four FA Cups and a distinct Sheffield identity.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/sheffield-united',
    keywords: 'sheffield united bramall lane steel city derby 1898 fa cup wilder',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Sheffield United were founded in 1889 and play at Bramall Lane, one of the oldest professional football grounds in the world. The red-and-white stripes and the “Blades” nickname are central to the club’s identity.',
        'Sheffield is the birthplace of organised football, and the city’s two clubs share a deep history. United’s support is rooted in the industrial east of the city.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Sheffield United won the First Division in 1898 and the FA Cup in 1899, 1902, 1915 and 1925. The 1898 title remains the club’s only league championship.',
        'Chris Wilder managed United from 2016 to 2021, winning two promotions and taking the club to ninth in the Premier League in 2019–20. The overlapping centre-back system became a defining tactical identity.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Sheffield Wednesday is the main rivalry, the Steel City derby. Leeds United, Barnsley and Rotherham United add regional edge.',
        'Bramall Lane is a traditional ground with a strong home atmosphere. The Kop is the club’s main singing stand.',
      ] },
    ],
    sources: [{ label: 'Sheffield United F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Sheffield_United_F.C.' }, { label: '1897–98 Football League — Wikipedia', url: 'https://en.wikipedia.org/wiki/1897%E2%80%9398_Football_League' }],
    relatedPlayerIds: [], relatedClubIds: ['sheffield-wednesday', 'leeds-united', 'barnsley'],
  },
  {
    kind: 'club-guide', slug: 'preston-north-end', clubId: 'preston-north-end',
    title: 'Preston North End: the Invincibles and the first double',
    dek: 'The first English league champions, an unbeaten double and a Deepdale tradition.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/preston-north-end',
    keywords: 'preston north end invincibles 1889 deepdale fa cup double',
    tone: 'white',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Preston North End were founded in 1880 and play at Deepdale, one of the oldest football grounds in the world. The white shirt and the “Lilywhites” nickname are central to the club’s identity.',
        'Preston were a dominant force in the early years of professional football. The club’s 1888–89 season is still remembered as one of the greatest in English history.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Preston won the first Football League title in 1888–89 without losing a match, and also won the FA Cup that season to complete the first double. The side became known as the Invincibles.',
        'Preston won the league again in 1890 and the FA Cup in 1938. The club reached the FA Cup final in 1954 and spent much of the postwar period in the top flight before relegation in 1961.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Blackburn Rovers and Burnley are the main rivalries. Blackpool and Bolton Wanderers add local edge.',
        'Deepdale is a traditional ground that has been redeveloped stand by stand. The Town End and the Sir Tom Finney Stand give the ground its character.',
      ] },
    ],
    sources: [{ label: 'Preston North End F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Preston_North_End_F.C.' }, { label: '1888–89 Football League — Wikipedia', url: 'https://en.wikipedia.org/wiki/1888%E2%80%9389_Football_League' }],
    relatedPlayerIds: [], relatedClubIds: ['blackburn-rovers', 'burnley', 'blackpool'],
  },
  {
    kind: 'club-guide', slug: 'derby-county', clubId: 'derby-county',
    title: 'Derby County: Clough, the Rams and the Baseball Ground',
    dek: 'Two league titles, a European Cup run and one of English football’s great managerial stories.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/derby-county',
    keywords: 'derby county rams brian clough 1972 1975 baseball ground pride park',
    tone: 'white',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Derby County were founded in 1884 and play at Pride Park, which opened in 1997. The white shirt and the ram emblem are central to the club’s identity.',
        'The club’s history is tied to the Baseball Ground, a tight, intimidating stadium that hosted some of the great sides of the 1970s.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Brian Clough and Peter Taylor managed Derby from 1967 to 1973, winning the First Division in 1972. Derby reached the European Cup semi-final in 1973 before losing to Juventus.',
        'Dave Mackay led Derby to a second league title in 1975. The club won the FA Cup in 1946 and reached the final again in 1898, 1899 and 1903.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Nottingham Forest is the main rivalry, the East Midlands derby. Leicester City, Leeds United and Sheffield Wednesday add edge.',
        'Pride Park is a modern ground with a strong home atmosphere. The club’s supporters are known for their loyalty through the 2007–08 Premier League season, when Derby recorded the lowest points total in the competition’s history.',
      ] },
    ],
    sources: [{ label: 'Derby County F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Derby_County_F.C.' }, { label: '1971–72 Football League — Wikipedia', url: 'https://en.wikipedia.org/wiki/1971%E2%80%9372_Football_League' }],
    relatedPlayerIds: [], relatedClubIds: ['nottingham-forest', 'leicester-city', 'leeds-united'],
  },
  {
    kind: 'club-guide', slug: 'west-bromwich-albion', clubId: 'west-bromwich-albion',
    title: 'West Bromwich Albion: the Baggies and the Hawthorns',
    dek: 'A founder member with a league title, five FA Cups and a long top-flight tradition.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/west-bromwich-albion',
    keywords: 'west brom albion baggies hawthorns 1920 fa cup 1954 1968',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'West Bromwich Albion were founded in 1878 and play at the Hawthorns, the highest ground in the English Football League. The blue-and-white stripes and the “Baggies” nickname are central to the club’s identity.',
        'Albion were a founding member of the Football League and one of the dominant clubs of the Victorian and Edwardian eras.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Albion won the First Division in 1920 and the FA Cup in 1888, 1892, 1931, 1954 and 1968. The 1954 side, led by Ronnie Allen, is one of the club’s most celebrated.',
        'The 1970s side under Johnny Giles played some of the best football in England, with Bryan Robson and Laurie Cunningham. Albion returned to the Premier League in 2002 and spent much of the 2010s in the top flight.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Wolverhampton Wanderers is the main rivalry, the Black Country derby. Aston Villa and Birmingham City add regional edge.',
        'The Hawthorns is a traditional ground with a strong home atmosphere. The Smethwick End and the Birmingham Road End give the stadium its character.',
      ] },
    ],
    sources: [{ label: 'West Bromwich Albion F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/West_Bromwich_Albion_F.C.' }, { label: '1953–54 FA Cup — Wikipedia', url: 'https://en.wikipedia.org/wiki/1953%E2%80%9354_FA_Cup' }],
    relatedPlayerIds: [], relatedClubIds: ['wolves', 'aston-villa', 'birmingham-city'],
  },
  {
    kind: 'club-guide', slug: 'wolfsburg', clubId: 'wolfsburg',
    title: 'Wolfsburg: the Volkswagen club and the 2009 title',
    dek: 'A company town, a surprise Bundesliga championship and a modern cup-winning era.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/wolfsburg',
    keywords: 'wolfsburg volkswagen bundesliga 2009 grafite dzeko dfb pokal',
    tone: 'green',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'VfL Wolfsburg were founded in 1945 and are owned by Volkswagen, whose headquarters are in the city. The club plays at the Volkswagen Arena, opened in 2002.',
        'Wolfsburg’s identity is tied to the company town and the green-and-white shirt. The club has been a Bundesliga regular since 1997 and has occasionally challenged the established order.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Wolfsburg won the Bundesliga in 2009 under Felix Magath, with Grafite and Edin Džeko scoring 54 league goals between them. The title was the club’s first major trophy.',
        'Wolfsburg won the DFB-Pokal in 2015 and reached the Champions League quarter-finals in 2015–16, beating Real Madrid in the first leg. Kevin De Bruyne was the central figure of that side.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Hannover 96 and Eintracht Braunschweig are the main rivalries. Bayern Munich and Borussia Dortmund are bigger occasions.',
        'The Volkswagen Arena is a modern ground with a strong home atmosphere. The club’s support is smaller than the stadium’s capacity, and away fans often fill the upper tiers.',
      ] },
    ],
    sources: [{ label: 'VfL Wolfsburg — Wikipedia', url: 'https://en.wikipedia.org/wiki/VfL_Wolfsburg' }, { label: '2008–09 Bundesliga — Wikipedia', url: 'https://en.wikipedia.org/wiki/2008%E2%80%9309_Bundesliga' }],
    relatedPlayerIds: ['kevin-de-bruyne'], relatedClubIds: ['hannover-96', 'eintracht-braunschweig-infobox', 'bayern-munich'],
  },
  {
    kind: 'club-guide', slug: 'nantes', clubId: 'nantes',
    title: 'Nantes: eight titles and the Beaujoire',
    dek: 'One of France’s great provincial clubs, with a beautiful stadium and a famous academy.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/nantes',
    keywords: 'nantes canaries beaujoire ligue 1 1995 2022 coupe de france',
    tone: 'yellow',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'FC Nantes were founded in 1943 and play at the Stade de la Beaujoire. The yellow-and-green shirt and the “Canaries” nickname are central to the club’s identity.',
        'Nantes are based in western France and have a strong regional support. The club’s academy produced Marcel Desailly, Claude Makélélé, Didier Deschamps and many other internationals.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Nantes won the French league in 1965, 1966, 1973, 1977, 1980, 1983, 1995 and 2001. The 1995 side reached the Champions League semi-final, losing to Juventus.',
        'Nantes won the Coupe de France in 1979, 1999 and 2000, and reached the 2022 final, beating Nice in the semi-final before losing to Toulouse. The club’s 2022–23 season ended in relegation.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Rennes is the main rivalry, the Breton derby. Bordeaux and Angers add regional edge.',
        'La Beaujoire is a large, open ground with a strong home atmosphere. The club’s supporters are known for their yellow-and-green displays and their loyalty through relegation.',
      ] },
    ],
    sources: [{ label: 'FC Nantes — Wikipedia', url: 'https://en.wikipedia.org/wiki/FC_Nantes' }, { label: '1994–95 UEFA Champions League — Wikipedia', url: 'https://en.wikipedia.org/wiki/1994%E2%80%9395_UEFA_Champions_League' }],
    relatedPlayerIds: [], relatedClubIds: ['rennes', 'girondins-de-bordeaux', 'angers'],
  },
  {
    kind: 'club-guide', slug: 'reims', clubId: 'reims',
    title: 'Reims: the champagne club and the European finals',
    dek: 'Six French titles, two European Cup finals and a central place in French football history.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/reims',
    keywords: 'reims stade de reims 1950s european cup kopa platini',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Stade de Reims were founded in 1931 and play at the Stade Auguste-Delaune. The red-and-white shirt and the Champagne region identity are central to the club’s support.',
        'Reims were one of the dominant clubs of French football in the 1950s, combining technical sophistication with a strong local identity.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Reims won the French league in 1949, 1953, 1955, 1958, 1960 and 1962. The club reached the European Cup final in 1956 and 1959, losing to Real Madrid both times.',
        'Raymond Kopa and Michel Platini are the club’s most famous players. Reims returned to Ligue 1 in 2018 and qualified for the Europa League, but were relegated in 2025.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Troyes and Metz are the main regional rivalries. Paris Saint-Germain and Marseille are bigger national occasions.',
        'The Stade Auguste-Delaune is a traditional ground with a strong home atmosphere. The club’s supporters are known for their attachment to the 1950s golden age.',
      ] },
    ],
    sources: [{ label: 'Stade de Reims — Wikipedia', url: 'https://en.wikipedia.org/wiki/Stade_de_Reims' }, { label: '1956 European Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1956_European_Cup_final' }],
    relatedPlayerIds: ['raymond-kopa', 'michel-platini'], relatedClubIds: ['es-troyes', 'metz', 'paris-saint-germain'],
  },
  {
    kind: 'club-guide', slug: 'bordeaux', clubId: 'girondins-de-bordeaux',
    title: 'Bordeaux: six titles, Zidane and the long fall',
    dek: 'One of France’s great provincial clubs, with a rich title history and a painful modern decline.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/bordeaux',
    keywords: 'bordeaux girondins matmut atlantique 2009 zidane lizarazu',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Girondins de Bordeaux were founded in 1881 and played at the Stade Chaban-Delmas before moving to the Matmut Atlantique in 2015. The blue-and-white shirt and the Girondins identity are central to the club’s support.',
        'Bordeaux’s support is tied to the city’s wine and port culture. The club’s academy produced Zinedine Zidane, Christophe Dugarry and Bixente Lizarazu.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Bordeaux won six French league titles between 1950 and 2009, and the Coupe de France in 1941, 1986, 1987 and 2013. The 1987 double and the 1996 UEFA Cup final are modern reference points.',
        'The 2008–09 title under Laurent Blanc, with Yoann Gourcuff and Marouane Chamakh, was the club’s last major triumph. Financial problems led to relegation and a long fight for survival.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Nantes and Toulouse are the main regional rivals. Marseille and Lyon provide bigger national occasions.',
        'The Matmut Atlantique is a modern ground, but the club’s identity remains tied to the old Chaban-Delmas and the city’s football culture.',
      ] },
    ],
    sources: [{ label: 'FC Girondins de Bordeaux — Wikipedia', url: 'https://en.wikipedia.org/wiki/FC_Girondins_de_Bordeaux' }, { label: '2008–09 Ligue 1 — Wikipedia', url: 'https://en.wikipedia.org/wiki/2008%E2%80%9309_Ligue_1' }],
    relatedPlayerIds: ['zinedine-zidane'], relatedClubIds: ['nantes', 'toulouse', 'marseille'],
  },
  {
    kind: 'club-guide', slug: 'udinese', clubId: 'udinese',
    title: 'Udinese: the Friuli scouting machine',
    dek: 'A small Italian club with a global network, a famous stadium and a record scorer.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/udinese',
    keywords: 'udinese friuli serie a di natale scouting champions league',
    tone: 'black',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Udinese Calcio were founded in 1896 and play at the Bluenergy Stadium in Udine. The black-and-white shirt and the Friuli identity are central to the club’s support.',
        'Udinese built a reputation as one of Europe’s smartest scouting clubs, signing players from smaller leagues and selling them at a profit while remaining competitive in Serie A.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Udinese finished second in Serie A in 1954–55 and won the Anglo-Italian Cup in 1978. The club returned to Serie A in 1995 and became a regular European qualifier under Alberto Zaccheroni and then Luciano Spalletti.',
        'Antonio Di Natale scored 227 goals for the club, making him Udinese’s record scorer. The 2011–12 side finished third and reached the Champions League play-off round.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Triestina and Hellas Verona are the main rivalries. Juventus and Milan are bigger occasions.',
        'The Bluenergy Stadium is a modern ground with a strong home atmosphere. The club’s supporters are known for their attachment to the Friuli region and their patience with young players.',
      ] },
    ],
    sources: [{ label: 'Udinese Calcio — Wikipedia', url: 'https://en.wikipedia.org/wiki/Udinese_Calcio' }, { label: 'Antonio Di Natale — Wikipedia', url: 'https://en.wikipedia.org/wiki/Antonio_Di_Natale' }],
    relatedPlayerIds: [], relatedClubIds: ['atalanta', 'juventus', 'ac-milan'],
  },
  {
    kind: 'club-guide', slug: 'real-valladolid', clubId: 'real-valladolid',
    title: 'Real Valladolid: the Pucela and the Zorrilla',
    dek: 'A Castilian club with a modern stadium, a 1984 cup and a long top-flight history.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/real-valladolid',
    keywords: 'valladolid pucela zorrilla copa de la liga 1984 cup winners cup',
    tone: 'purple',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Real Valladolid were founded in 1928 and play at the José Zorrilla, which opened in 1982. The purple-and-white shirt and the “Pucela” nickname are central to the club’s identity.',
        'Valladolid is a Castilian city with a strong football tradition. The club has spent much of its history moving between La Liga and the Segunda División.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Valladolid won the Copa de la Liga in 1984 and reached the Cup Winners’ Cup final in 1989, losing to Barcelona. The club finished seventh in La Liga in 1996–97 and remained in the top flight for much of the 1990s.',
        'Ronaldo Nazário became the club’s majority owner in 2018. Valladolid won promotion back to La Liga in 2022 but were relegated in 2023 and again in 2025.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Real Zaragoza and Salamanca are the main regional rivalries. Real Madrid and Atlético Madrid are bigger occasions.',
        'The José Zorrilla is a large, modern ground with a strong home atmosphere. The club’s supporters are known for their purple displays and their loyalty through relegation.',
      ] },
    ],
    sources: [{ label: 'Real Valladolid — Wikipedia', url: 'https://en.wikipedia.org/wiki/Real_Valladolid' }, { label: '1989 European Cup Winners\' Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1989_European_Cup_Winners%27_Cup_final' }],
    relatedPlayerIds: ['ronaldo-nazario'], relatedClubIds: ['real-zaragoza', 'real-madrid', 'atletico-madrid'],
  },
  {
    kind: 'club-guide', slug: 'angers', clubId: 'angers',
    title: 'Angers: the Anjou club and the modern Ligue 1 years',
    dek: 'A western French club with a long history, a famous old stadium and a recent top-flight run.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/angers',
    keywords: 'angers sco anjou raymond kopa ligue 1 2017 coupe de france',
    tone: 'black',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Angers SCO were founded in 1919 and play at the Stade Raymond Kopa. The black-and-white shirt and the Anjou identity are central to the club’s support.',
        'The club is named after the historic province of Anjou and has a strong regional following in western France. Raymond Kopa, one of France’s greatest players, began his career in Angers.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Angers reached the Coupe de France final in 1957 and 2017, losing to Toulouse and Paris Saint-Germain. The club spent much of the postwar period in the top two divisions.',
        'Angers returned to Ligue 1 in 2015 and stayed for eight seasons, with a highest finish of ninth in 2019–20. Relegation in 2023 was followed by promotion back to Ligue 1 in 2024.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Nantes and Rennes are the main regional rivalries. Le Mans and Laval add local history.',
        'The Stade Raymond Kopa is a traditional ground with a strong home atmosphere. The club’s supporters are known for their black-and-white displays and their attachment to the Anjou region.',
      ] },
    ],
    sources: [{ label: 'Angers SCO — Wikipedia', url: 'https://en.wikipedia.org/wiki/Angers_SCO' }, { label: '2017 Coupe de France final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2017_Coupe_de_France_final' }],
    relatedPlayerIds: [], relatedClubIds: ['nantes', 'rennes', 'le-mans'],
  },
  {
    kind: 'club-guide', slug: 'real-oviedo', clubId: 'real-oviedo',
    title: 'Real Oviedo: the Asturian club and the long road back',
    dek: 'A historic northern club with a famous stadium, a strong 1990s side and a long exile.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/real-oviedo',
    keywords: 'real oviedo asturias carlos tartiere 1990s 2024 promotion',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Real Oviedo were founded in 1926 and play at the Carlos Tartiere. The blue shirt and the Asturian identity are central to the club’s support.',
        'Oviedo were one of the strongest clubs in Spain in the early 1930s, finishing third in La Liga in 1935 and reaching the Copa del Rey semi-finals. The club’s modern history has been shaped by financial crises and promotions.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Oviedo returned to La Liga in 1988 and spent a decade in the top flight, with a side that included Carlos, Berto and Oli. The club finished eighth in 1991–92.',
        'Financial problems led to relegation in 2001 and a long spell in the lower divisions. Oviedo won promotion back to La Liga in 2024 after a play-off final against Espanyol.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Sporting Gijón is the main rivalry, the Asturian derby. Racing Santander and Real Valladolid add regional edge.',
        'The Carlos Tartiere is a modern ground with a strong home atmosphere. The club’s supporters are known for their loyalty through the years outside the top flight.',
      ] },
    ],
    sources: [{ label: 'Real Oviedo — Wikipedia', url: 'https://en.wikipedia.org/wiki/Real_Oviedo' }, { label: '2024 Segunda División play-offs — Wikipedia', url: 'https://en.wikipedia.org/wiki/2023%E2%80%9324_Segunda_Divisi%C3%B3n' }],
    relatedPlayerIds: [], relatedClubIds: ['real-valladolid', 'espanyol-de-barcelona', 'real-madrid'],
  },
  {
    kind: 'club-guide', slug: 'lens', clubId: 'r-c-lens',
    title: 'Lens: the blood-and-gold and the Bollaert',
    dek: 'A northern mining club with a league title, a famous stadium and one of France’s loudest atmospheres.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/lens',
    keywords: 'lens rcl bollaert 1998 ligue 1 2002 champions league',
    tone: 'yellow',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'RC Lens were founded in 1906 and play at the Stade Bollaert-Delelis. The blood-and-gold shirt and the mining identity of the Pas-de-Calais are central to the club’s support.',
        'Lens is a working-class club with a fierce local identity. The Bollaert is one of the largest stadiums in France and is known for its steep stands and intense atmosphere.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Lens won Ligue 1 in 1998 under Daniel Leclercq, a surprise title built on a strong team spirit and the goals of Anto Drobnjak. The club reached the Champions League in 1998–99 and 2002–03.',
        'Lens reached the UEFA Cup semi-final in 2000 and the Coupe de France final in 1998. The club finished second in Ligue 1 in 2022–23, qualifying for the Champions League.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Lille is the main rivalry, the Derby du Nord. Valenciennes and Arras add regional edge.',
        'The Bollaert is a traditional ground with one of the best atmospheres in France. The kop is known for its sustained singing and the club’s mining heritage.',
      ] },
    ],
    sources: [{ label: 'RC Lens — Wikipedia', url: 'https://en.wikipedia.org/wiki/RC_Lens' }, { label: '1997–98 French Division 1 — Wikipedia', url: 'https://en.wikipedia.org/wiki/1997%E2%80%9398_French_Division_1' }],
    relatedPlayerIds: [], relatedClubIds: ['lille', 'valenciennes', 'marseille'],
  },
  {
    kind: 'club-guide', slug: 'malaga', clubId: 'malaga',
    title: 'Málaga: the Rosaleda and the Champions League quarter-final',
    dek: 'An Andalusian club with a passionate support, a famous stadium and one remarkable European run.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/malaga',
    keywords: 'malaga la rosaleda champions league 2013 andalusia cazorla',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Málaga CF were founded in 1948, succeeding the earlier CD Málaga (1904), and play at La Rosaleda. The blue-and-white shirt and the Andalusian identity are central to the club’s support.',
        'Málaga have spent much of their history moving between La Liga and the Segunda División. The club’s modern identity was shaped by a period of investment in the 2000s and a strong youth academy.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Málaga returned to La Liga in 2008 and finished fourth in 2011–12 under Manuel Pellegrini, qualifying for the Champions League. The 2012–13 side reached the quarter-finals, losing to Borussia Dortmund in controversial circumstances.',
        'Santi Cazorla, Isco and Joaquín were central to that era. Financial problems led to relegation in 2018 and a long spell in the lower divisions.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Sevilla and Real Betis are the main rivalries. Granada and Cádiz add regional edge.',
        'La Rosaleda is a traditional ground with a strong home atmosphere. The club’s supporters are known for their blue-and-white displays and their European nights.',
      ] },
    ],
    sources: [{ label: 'Málaga CF — Wikipedia', url: 'https://en.wikipedia.org/wiki/M%C3%A1laga_CF' }, { label: '2012–13 UEFA Champions League — Wikipedia', url: 'https://en.wikipedia.org/wiki/2012%E2%80%9313_UEFA_Champions_League' }],
    relatedPlayerIds: ['santi-cazorla'], relatedClubIds: ['sevilla', 'real-betis-balompie', 'granada'],
  },
  {
    kind: 'club-guide', slug: 'olympiacos', clubId: 'olympiacos',
    title: 'Olympiacos: the Piraeus record and the European nights',
    dek: 'Greece’s most decorated club, with a domestic dominance and a famous Champions League win.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/olympiacos',
    keywords: 'olympiacos piraeus karaiskakis greek super league champions league',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Olympiacos were founded in 1925 in Piraeus, the port of Athens. The red-and-white shirt and the port identity are central to the club’s support.',
        'Olympiacos are Greece’s most successful club, with a record number of league titles and a strong rivalry with Panathinaikos. The club’s support is among the most intense in the Balkans.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Olympiacos have won the Greek league more than 45 times and the Greek Cup more than 25 times. The club reached the European Cup quarter-final in 1999 and the Champions League knockout stages in the 2000s.',
        'In 2013–14, Olympiacos beat Manchester United in the Champions League round of 16 first leg. The club also reached the Europa League round of 16 in 2017 and 2019.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Panathinaikos is the main rivalry, the Derby of the Eternal Enemies. AEK Athens and PAOK add competitive edge.',
        'The Karaiskakis Stadium is a modern, enclosed ground with a fierce home atmosphere. The club’s supporters are known for their displays and their European away followings.',
      ] },
    ],
    sources: [{ label: 'Olympiacos F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Olympiacos_F.C.' }, { label: '2013–14 UEFA Champions League — Wikipedia', url: 'https://en.wikipedia.org/wiki/2013%E2%80%9314_UEFA_Champions_League' }],
    relatedPlayerIds: [], relatedClubIds: ['panathinaikos', 'aek-athens', 'paok'],
  },
  {
    kind: 'club-guide', slug: 'dinamo-zagreb', clubId: 'gnk-dinamo-zagreb',
    title: 'Dinamo Zagreb: the Croatian academy and the European nights',
    dek: 'Croatia’s dominant club, with a famous youth pipeline and a long European history.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/dinamo-zagreb',
    keywords: 'dinamo zagreb croatian league maksimir academy modric',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'GNK Dinamo Zagreb were founded in 1945, with roots in the earlier HAŠK and Građanski clubs. The blue shirt and the Zagreb identity are central to the club’s support.',
        'Dinamo’s academy is one of the most productive in Europe, developing Luka Modrić, Mateo Kovačić, Andrej Kramarić and many other internationals.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Dinamo have won the Croatian league more than 20 times and dominated the competition since independence. The club won the Inter-Cities Fairs Cup in 1967 and reached the European Cup quarter-final in 1983.',
        'Dinamo reached the Europa League knockout stages in the 2010s and the Champions League group stage in 2016–17 and 2019–20. The 2018–19 side beat Atalanta and reached the Europa League round of 16.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Hajduk Split is the main rivalry, the Eternal Derby. Red Star Belgrade and Partizan add regional history.',
        'Maksimir Stadium is a traditional ground with a strong home atmosphere. The club’s supporters are known for their displays and their academy pride.',
      ] },
    ],
    sources: [{ label: 'GNK Dinamo Zagreb — Wikipedia', url: 'https://en.wikipedia.org/wiki/GNK_Dinamo_Zagreb' }, { label: '1966–67 Inter-Cities Fairs Cup — Wikipedia', url: 'https://en.wikipedia.org/wiki/1966%E2%80%9367_Inter-Cities_Fairs_Cup' }],
    relatedPlayerIds: ['luka-modric'], relatedClubIds: ['hnk-hajduk-split', 'partizan'],
  },
  {
    kind: 'club-guide', slug: 'sao-paulo', clubId: 'sao-paulo',
    title: 'São Paulo: the Libertadores dynasty and the Morumbi',
    dek: 'A Brazilian giant with three Copa Libertadores titles and a reputation for defensive excellence.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/sao-paulo',
    keywords: 'sao paulo morumbi libertadores 1992 1993 2005 rogerio ceni',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'São Paulo FC were founded in 1930 and play at the Morumbi. The white shirt with red and black trim and the Paulista identity are central to the club’s support.',
        'São Paulo are one of Brazil’s most successful clubs, with a reputation for organisation and defensive solidity. The club’s academy has produced Kaká, Lucas Moura and many other internationals.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'São Paulo won the Copa Libertadores in 1992, 1993 and 2005, and the Intercontinental Cup in 1992, 1993 and 2005. The 1992–93 side, led by Telê Santana, is one of the great Brazilian club teams.',
        'Rogério Ceni, the goalkeeper, scored more than 100 goals and spent his entire career at the club. São Paulo won the Brasileirão in 2006, 2007 and 2008, and the Copa do Brasil in 2023.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Corinthians is the main rivalry, the Majestoso. Palmeiras and Santos add the Paulista derby circuit.',
        'The Morumbi is a large, historic ground with a strong home atmosphere. The club’s supporters are known for their white shirts and their Libertadores nights.',
      ] },
    ],
    sources: [{ label: 'São Paulo FC — Wikipedia', url: 'https://en.wikipedia.org/wiki/S%C3%A3o_Paulo_FC' }, { label: 'Copa Libertadores — Wikipedia', url: 'https://en.wikipedia.org/wiki/Copa_Libertadores' }],
    relatedPlayerIds: [], relatedClubIds: ['corinthians', 'palmeiras', 'santos'],
  },
  {
    kind: 'club-guide', slug: 'inter-miami', clubId: 'inter-miami',
    title: 'Inter Miami: the MLS project and the Messi era',
    dek: 'A young Florida club that became a global story after signing Lionel Messi.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/inter-miami',
    keywords: 'inter miami mls messi beckham 2023 leagues cup supporters shield',
    tone: 'pink',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Inter Miami CF were founded in 2018 and began play in MLS in 2020. The club is owned by David Beckham’s group and plays at Chase Stadium in Fort Lauderdale before a planned Miami stadium.',
        'The pink shirt and the Miami identity are central to the club’s branding. Inter Miami have quickly become one of MLS’s most visible clubs.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Inter Miami won the Leagues Cup in 2023 after Lionel Messi joined the club, beating Nashville in the final. Messi’s arrival transformed the club’s global profile and attendance.',
        'The 2024 side won the Supporters’ Shield with a record points total, led by Messi, Luis Suárez, Sergio Busquets and Jordi Alba. The club’s academy and South Florida base remain central to its long-term plan.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Orlando City is the main rivalry, the Florida derby. Atlanta United and New York City add competitive edge.',
        'Chase Stadium is a compact, modern ground with a strong home atmosphere. The club’s supporters are known for their pink displays and their South American following.',
      ] },
    ],
    sources: [{ label: 'Inter Miami CF — Wikipedia', url: 'https://en.wikipedia.org/wiki/Inter_Miami_CF' }, { label: '2023 Leagues Cup — Wikipedia', url: 'https://en.wikipedia.org/wiki/2023_Leagues_Cup' }],
    relatedPlayerIds: ['lionel-messi', 'luis-suarez', 'sergio-busquets'], relatedClubIds: ['orlando-city', 'atlanta-united', 'new-york-city-fc'],
  },
  {
    kind: 'club-guide', slug: 'toulouse', clubId: 'toulouse',
    title: 'Toulouse: the violets and the 2023 cup',
    dek: 'A southern French club with a distinctive purple identity and a modern cup-winning era.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/toulouse',
    keywords: 'toulouse tfc violets coupe de france 2023 stadium municipal',
    tone: 'purple',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Toulouse FC were founded in 1970, succeeding the earlier Toulouse FC. The club plays at the Stadium de Toulouse and wears purple, a colour unique in French football.',
        'Toulouse’s identity is tied to the city’s rugby culture as well as football. The club’s supporters are known for their loyalty and their distinctive violet displays.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Toulouse won the Coupe de France in 2023, beating Nantes in the final. It was the club’s first major trophy since the 1957 cup win of the predecessor club.',
        'Toulouse returned to Ligue 1 in 2022 and qualified for the Europa League after the cup win. The club’s academy has produced players such as Moussa Diaby and Alban Lafont.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Bordeaux is the main rivalry, the Derby de la Garonne. Nantes and Montpellier add regional edge.',
        'The Stadium de Toulouse is a modern ground with a strong home atmosphere. The club’s supporters are known for their violet colours and their cup final following.',
      ] },
    ],
    sources: [{ label: 'Toulouse FC — Wikipedia', url: 'https://en.wikipedia.org/wiki/Toulouse_FC' }, { label: '2023 Coupe de France final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2023_Coupe_de_France_final' }],
    relatedPlayerIds: [], relatedClubIds: ['girondins-de-bordeaux', 'nantes', 'montpellier-herault-sport-club'],
  },
  {
    kind: 'club-guide', slug: 'freiburg', clubId: 'freiburg',
    title: 'Freiburg: the Black Forest club and the Streich years',
    dek: 'A patient, well-run Bundesliga club with a strong academy and a distinctive identity.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/freiburg',
    keywords: 'freiburg sc freiburg schwarzwald europa park stadion streich',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'SC Freiburg were founded in 1904 and play at the Europa-Park Stadion. The red-and-white shirt and the Black Forest identity are central to the club’s support.',
        'Freiburg are known for stability, youth development and a strong connection to the city. The club has spent most of its recent history in the Bundesliga.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Freiburg reached the DFB-Pokal final in 2021–22, losing to RB Leipzig. The club qualified for the Europa League and reached the round of 16 in 2022–23.',
        'Christian Streich managed the club from 2011 to 2024, combining pressing football with a strong social conscience. Freiburg finished fifth in the Bundesliga in 2021–22, their best recent placing.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'VfB Stuttgart is the main rivalry. Hoffenheim and Karlsruher SC add regional edge.',
        'The Europa-Park Stadion is a modern, compact ground with a strong home atmosphere. The club’s supporters are known for their environmental activism and their loyalty.',
      ] },
    ],
    sources: [{ label: 'SC Freiburg — Wikipedia', url: 'https://en.wikipedia.org/wiki/SC_Freiburg' }, { label: '2021–22 DFB-Pokal — Wikipedia', url: 'https://en.wikipedia.org/wiki/2021%E2%80%9322_DFB-Pokal' }],
    relatedPlayerIds: [], relatedClubIds: ['vfb-stuttgart', 'hoffenheim', 'karlsruher'],
  },
  {
    kind: 'club-guide', slug: 'nurnberg', clubId: '1-nurnberg',
    title: 'Nürnberg: nine German titles and the Franken derby',
    dek: 'A historic German club with a record of early success and a fierce regional rivalry.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/nurnberg',
    keywords: 'nurnberg 1 fc nurnberg bundesliga dfb pokal 2007 furth derby',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        '1. FC Nürnberg were founded in 1900 and play at the Max-Morlock-Stadion. The red-and-white shirt and the Franconian identity are central to the club’s support.',
        'Nürnberg were one of the dominant clubs of early German football, winning nine national championships between 1920 and 1968.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Nürnberg won the German championship in 1920, 1921, 1924, 1925, 1927, 1936, 1948, 1961 and 1968. The club won the DFB-Pokal in 2007, their first major trophy in decades.',
        'Nürnberg have spent much of the modern era moving between the Bundesliga and the 2. Bundesliga. The club’s academy and regional support remain central to its identity.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'SpVgg Greuther Fürth is the main rivalry, the Franken derby. Bayern Munich and Eintracht Frankfurt add bigger occasions.',
        'The Max-Morlock-Stadion is a traditional ground with a strong home atmosphere. The club’s supporters are known for their red-and-white displays and their loyalty through relegation.',
      ] },
    ],
    sources: [{ label: '1. FC Nürnberg — Wikipedia', url: 'https://en.wikipedia.org/wiki/1._FC_N%C3%BCrnberg' }, { label: '2007 DFB-Pokal final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2007_DFB-Pokal_final' }],
    relatedPlayerIds: [], relatedClubIds: ['spvgg-greuther-furth', 'bayern-munich', 'eintracht-frankfurt'],
  },
  {
    kind: 'club-guide', slug: 'koln', clubId: '1-koln',
    title: 'Köln: the Billy Goats and the Bundesliga’s first title',
    dek: 'A Rhine club with three German championships, a famous stadium and a distinctive carnival culture.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/koln',
    keywords: 'koln 1 fc koln billy goats bundesliga 1964 1978 carnival',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        '1. FC Köln were founded in 1948 and play at the RheinEnergieStadion. The red-and-white shirt and the “Billy Goats” nickname are central to the club’s identity.',
        'Köln is one of Germany’s largest cities, and the club’s support is tied to the city’s carnival culture. The club has a strong rivalry with Borussia Mönchengladbach.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Köln won the German championship in 1962, 1964 and 1978. The 1963–64 title was the first Bundesliga championship, and the club also won the DFB-Pokal in 1968, 1977, 1978 and 1983.',
        'Köln reached the UEFA Cup semi-final in 1981 and the final in 1986, losing to Real Madrid. The club returned to the Bundesliga in 2019 and has since established itself in the top flight.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Borussia Mönchengladbach is the main rivalry, the Rhine derby. Bayer Leverkusen and Fortuna Düsseldorf add regional edge.',
        'The RheinEnergieStadion is a modern ground with a strong home atmosphere. The club’s supporters are known for their carnival displays and their red-and-white colours.',
      ] },
    ],
    sources: [{ label: '1. FC Köln — Wikipedia', url: 'https://en.wikipedia.org/wiki/1._FC_K%C3%B6ln' }, { label: '1963–64 Bundesliga — Wikipedia', url: 'https://en.wikipedia.org/wiki/1963%E2%80%9364_Bundesliga' }],
    relatedPlayerIds: [], relatedClubIds: ['borussia-monchengladbach', 'bayer-leverkusen', 'fortuna-dusseldorf'],
  },
  {
    kind: 'club-guide', slug: 'mainz', clubId: 'mainz',
    title: 'Mainz 05: the Klopp school and the Rheinhessen identity',
    dek: 'A smaller Bundesliga club with a famous coaching lineage and a strong local following.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/mainz',
    keywords: 'mainz 05 klopp tuchel bundesliga mewa arena rheinhessen',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        '1. FSV Mainz 05 were founded in 1905 and play at the Mewa Arena. The red-and-white shirt and the Rheinhessen identity are central to the club’s support.',
        'Mainz are based in the Rhineland-Palatinate and have a strong regional following. The club’s modern identity was shaped by Jürgen Klopp, who managed Mainz from 2001 to 2008.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Klopp took Mainz to the Bundesliga for the first time in 2004 and kept the club in the top flight for two seasons. Thomas Tuchel followed him and led Mainz to the Europa League in 2014–15.',
        'Mainz have remained a Bundesliga regular, with a reputation for pressing football and smart recruitment. The club finished sixth in 2015–16 and reached the Europa League group stage.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Eintracht Frankfurt is the main rivalry. Bayer Leverkusen and Hoffenheim add regional edge.',
        'The Mewa Arena is a modern ground with a strong home atmosphere. The club’s supporters are known for their red-and-white displays and their connection to the city’s carnival culture.',
      ] },
    ],
    sources: [{ label: '1. FSV Mainz 05 — Wikipedia', url: 'https://en.wikipedia.org/wiki/1._FSV_Mainz_05' }, { label: 'Jürgen Klopp — Wikipedia', url: 'https://en.wikipedia.org/wiki/J%C3%BCrgen_Klopp' }],
    relatedPlayerIds: [], relatedClubIds: ['eintracht-frankfurt', 'bayer-leverkusen', 'hoffenheim'],
  },
  {
    kind: 'club-guide', slug: 'hertha-bsc', clubId: 'hertha-bsc',
    title: 'Hertha BSC: the Berlin club and the Olympiastadion',
    dek: 'The capital’s traditional club, with two German titles and a distinctive blue-and-white identity.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/hertha-bsc',
    keywords: 'hertha bsc berlin olympiastadion bundesliga 1930 1931',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Hertha BSC were founded in 1892 and play at the Olympiastadion. The blue-and-white shirt and the Berlin identity are central to the club’s support.',
        'Hertha are Berlin’s traditional major club. The club’s name comes from a ship, and the blue-and-white colours reflect that maritime origin.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Hertha won the German championship in 1930 and 1931 and reached the DFB-Pokal final in 1977, 1979 and 1993. The club played in the Bundesliga for much of the 2000s and 2010s.',
        'Hertha returned to the Bundesliga in 2013 and finished sixth in 2016–17, reaching the Europa League. The club’s academy has produced players such as Jérôme Boateng and Maximilian Mittelstädt.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Union Berlin is the main rivalry, the Berlin derby. Bayern Munich and Borussia Dortmund are bigger occasions.',
        'The Olympiastadion is a vast, historic ground with a strong home atmosphere when full. The club’s supporters are known for their blue-and-white displays and their Berlin identity.',
      ] },
    ],
    sources: [{ label: 'Hertha BSC — Wikipedia', url: 'https://en.wikipedia.org/wiki/Hertha_BSC' }, { label: '1930 German football championship — Wikipedia', url: 'https://en.wikipedia.org/wiki/1930_German_football_championship' }],
    relatedPlayerIds: [], relatedClubIds: ['union-berlin', 'bayern-munich', 'borussia-dortmund'],
  },
  {
    kind: 'club-guide', slug: 'basel', clubId: 'basel',
    title: 'Basel: the Swiss record and the European scalps',
    dek: 'Switzerland’s most decorated club, with a modern stadium and a habit of beating bigger names.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/basel',
    keywords: 'basel fc basel swiss super league st jakob park 2011 manchester united',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'FC Basel were founded in 1893 and play at St. Jakob-Park. The red-and-blue shirt and the Basel identity are central to the club’s support.',
        'Basel are Switzerland’s most successful club, with a record number of league titles and a strong record in European competition.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Basel dominated Swiss football in the 2010s, winning the league repeatedly under coaches such as Thorsten Fink and Urs Fischer. The club reached the Europa League semi-final in 2013 and 2019.',
        'In 2011–12, Basel beat Manchester United in the Champions League group stage and reached the round of 16. The club has also produced players such as Mohamed Salah, Granit Xhaka and Ivan Rakitić.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Zürich is the main rivalry, the Swiss derby. Young Boys and Servette add competitive edge.',
        'St. Jakob-Park is a modern ground with a strong home atmosphere. The club’s supporters are known for their red-and-blue displays and their European nights.',
      ] },
    ],
    sources: [{ label: 'FC Basel — Wikipedia', url: 'https://en.wikipedia.org/wiki/FC_Basel' }, { label: '2011–12 UEFA Champions League — Wikipedia', url: 'https://en.wikipedia.org/wiki/2011%E2%80%9312_UEFA_Champions_League' }],
    relatedPlayerIds: ['mohamed-salah'], relatedClubIds: ['zurich', 'bsc-young-boys', 'servette'],
  },
  {
    kind: 'club-guide', slug: 'twente', clubId: 'twente',
    title: 'Twente: the Enschede title and the De Grolsch Veste',
    dek: 'A regional Dutch club with one famous championship and a strong academy tradition.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/twente',
    keywords: 'twente fc twente enschede eredivisie 2010 de grolsch veste',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'FC Twente were founded in 1965 through a merger of Sportclub Enschede and Enschedese Boys. The club plays at De Grolsch Veste and wears red.',
        'Twente are based in Enschede, near the German border, and have a strong regional following in the eastern Netherlands.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Twente won the Eredivisie in 2009–10 under Steve McClaren, the club’s only league title. The side included Bryan Ruiz, Luuk de Jong and Theo Janssen.',
        'Twente won the KNVB Cup in 2011 and reached the Europa League round of 16 in 2012–13. The club’s academy has produced players such as Dusan Tadić and Hakim Ziyech.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Heracles Almelo is the main rivalry, the Twente derby. FC Groningen and PSV add regional and competitive edge.',
        'De Grolsch Veste is a modern ground with a strong home atmosphere. The club’s supporters are known for their red displays and their regional identity.',
      ] },
    ],
    sources: [{ label: 'FC Twente — Wikipedia', url: 'https://en.wikipedia.org/wiki/FC_Twente' }, { label: '2009–10 Eredivisie — Wikipedia', url: 'https://en.wikipedia.org/wiki/2009%E2%80%9310_Eredivisie' }],
    relatedPlayerIds: [], relatedClubIds: ['heracles-almelo', 'groningen', 'psv'],
  },
  {
    kind: 'club-guide', slug: 'levante', clubId: 'levante',
    title: 'Levante: the Granota and the Valencia city rivalry',
    dek: 'A Valencian club with a distinctive frog nickname, a modern stadium and a memorable European run.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/levante',
    keywords: 'levante granota valencia ciutat de valencia la liga europa league',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Levante UD were founded in 1909 and play at the Estadi Ciutat de València. The blue-and-red shirt and the “Granota” (frog) nickname are central to the club’s identity.',
        'Levante are the smaller of Valencia’s two main clubs, with a strong local support and a history of promotions and relegations.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Levante reached La Liga in 2004 and again in 2010, and finished sixth in 2011–12 to qualify for the Europa League. The club reached the round of 16 in 2012–13, beating Olympiacos along the way.',
        'Levante won the Segunda División in 2016–17 and returned to La Liga. The club’s supporters are known for their frog nickname and their fierce local identity.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Valencia is the main rivalry, the Valencia derby. Villarreal and Elche add regional edge.',
        'The Ciutat de València is a compact, modern ground with a strong home atmosphere. The club’s supporters are known for their blue-and-red displays and their local pride.',
      ] },
    ],
    sources: [{ label: 'Levante UD — Wikipedia', url: 'https://en.wikipedia.org/wiki/Levante_UD' }, { label: '2012–13 UEFA Europa League — Wikipedia', url: 'https://en.wikipedia.org/wiki/2012%E2%80%9313_UEFA_Europa_League' }],
    relatedPlayerIds: [], relatedClubIds: ['valencia', 'villarreal', 'elche'],
  },
  {
    kind: 'club-guide', slug: 'las-palmas', clubId: 'las-palmas',
    title: 'Las Palmas: the Canary Islands’ La Liga story',
    dek: 'An island club with a famous 1960s side, a modern stadium and a strong youth tradition.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/las-palmas',
    keywords: 'las palmas canary islands gran canaria la liga 1969',
    tone: 'yellow',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'UD Las Palmas were founded in 1949 and play at the Estadio de Gran Canaria. The yellow-and-blue shirt and the Canary Islands identity are central to the club’s support.',
        'Las Palmas are the oldest and best-supported club in the Canary Islands. The club’s support travels long distances to mainland Spain, giving it a distinctive away following.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Las Palmas finished second in La Liga in 1968–69, the club’s best-ever placing. The side included Tonono, Germán Dévora and José Manuel León, and qualified for the Fairs Cup.',
        'The club returned to La Liga in 2015 and again in 2023. Las Palmas are known for developing technical midfielders and for a patient, possession-based style.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Tenerife is the main rivalry, the Canary Islands derby. Real Madrid and Barcelona are bigger occasions.',
        'The Estadio de Gran Canaria is a modern ground with a strong home atmosphere. The club’s supporters are known for their yellow displays and their island identity.',
      ] },
    ],
    sources: [{ label: 'UD Las Palmas — Wikipedia', url: 'https://en.wikipedia.org/wiki/UD_Las_Palmas' }, { label: '1968–69 La Liga — Wikipedia', url: 'https://en.wikipedia.org/wiki/1968%E2%80%9369_La_Liga' }],
    relatedPlayerIds: [], relatedClubIds: ['c-d-tenerife', 'real-madrid', 'barcelona'],
  },
  {
    kind: 'club-guide', slug: 'alaves', clubId: 'alaves',
    title: 'Alavés: the 2001 UEFA Cup final and the Basque revival',
    dek: 'A small Basque club that produced one of the great European cup runs and a modern cup final.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/alaves',
    keywords: 'alaves deportivo alaves mendizorroza 2001 uefa cup 2017 copa del rey',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Deportivo Alavés were founded in 1921 and play at Mendizorroza in Vitoria-Gasteiz. The blue-and-white stripes and the Basque identity are central to the club’s support.',
        'Alavés are a small club with a strong local following. The club’s 2001 European run remains the defining achievement in its history.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Alavés reached the UEFA Cup final in 2001, losing 5–4 to Liverpool in Dortmund after a remarkable run that included wins over Inter Milan and Kaiserslautern. The side was managed by Mané and featured Javi Moreno and Jordi Cruyff.',
        'Alavés returned to La Liga in 2016 and reached the Copa del Rey final in 2017, losing to Barcelona. The club won promotion back to La Liga in 2023 and has remained a competitive top-flight side.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Athletic Bilbao and Real Sociedad are the main rivalries. Eibar and Osasuna add regional edge.',
        'Mendizorroza is a traditional ground with a strong home atmosphere. The club’s supporters are known for their blue-and-white displays and their Basque identity.',
      ] },
    ],
    sources: [{ label: 'Deportivo Alavés — Wikipedia', url: 'https://en.wikipedia.org/wiki/Deportivo_Alav%C3%A9s' }, { label: '2001 UEFA Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2001_UEFA_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['athletic-club', 'real-sociedad', 'sd-eibar'],
  },
];
