// Original club guides added in the Project Invincibles coverage pass.
// Factual claims are checked against the club/competition pages listed in
// each guide's sources; the copy is written for FootyCompass.

export const invinciblesClubGuides = [
  {
    kind: 'club-guide', slug: 'brentford', clubId: 'brentford',
    title: 'Brentford: the data club that learned to stay',
    dek: 'A west London club with a tiny old ground, a sharp recruitment model and a hard-won place in the Premier League.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/brentford',
    keywords: 'brentford griffin park community stadium moneyball premier league',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Brentford were founded in 1889 and played at Griffin Park, a ground famous for having a pub on each corner, until 2020. The club moved to the Brentford Community Stadium, now the Gtech Community Stadium, in west London.',
        'For most of their history the Bees were a lower-division club with a strong local support. The modern identity is built on smart recruitment, set-piece coaching and a refusal to spend beyond the club’s means.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Brentford won the Second Division in 1934–35 and spent several seasons in the old First Division. The club returned to the second tier in the 2010s and reached the Championship play-offs repeatedly before winning promotion in 2021.',
        'The 2021–22 Premier League season began with a win over Arsenal and ended with survival. Thomas Frank’s side became known for long throws, aggressive pressing and a ability to replace sold players with cheaper, well-scouted alternatives.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Fulham and Queens Park Rangers are the closest local rivals, with Chelsea and Arsenal providing the bigger Premier League occasions. The west London geography gives these fixtures a neighbourhood edge.',
        'The Community Stadium is small by Premier League standards, which keeps the crowd close to the pitch. The club’s pub culture and away following remain part of the Brentford identity.',
      ] },
    ],
    sources: [{ label: 'Brentford F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Brentford_F.C.' }, { label: 'Griffin Park — Wikipedia', url: 'https://en.wikipedia.org/wiki/Griffin_Park' }],
    relatedPlayerIds: ['bryan-mbeumo'], relatedClubIds: ['fulham', 'queens-park-rangers'],
  },
  {
    kind: 'club-guide', slug: 'brighton', clubId: 'brighton',
    title: 'Brighton: the seaside club with a recruitment edge',
    dek: 'From the brink of extinction to Europe, Brighton built a modern club around data, patience and a very good stadium.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/brighton',
    keywords: 'brighton hove albion amex withdean recruitment europe',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Brighton & Hove Albion were founded in 1901 and played at the Goldstone Ground until 1997. After two years groundsharing at Gillingham and a long spell at the Withdean athletics track, the club moved to the Amex Stadium in 2011.',
        'The Seagulls’ identity is tied to the south coast city, its independent culture and a support base that stayed loyal through the club’s near-extinction in the late 1990s.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Brighton reached the FA Cup final in 1983, drawing 2–2 with Manchester United before losing the replay. The club spent decades moving between divisions before winning promotion to the Premier League in 2017.',
        'Under Graham Potter and then Roberto De Zerbi, Brighton became known for progressive possession, flexible formations and a recruitment pipeline that found undervalued players in Europe and South America. The 2022–23 side qualified for the Europa League.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Crystal Palace is the main rival, a rivalry sharpened by the 1980s and the repeated meetings in the Championship and Premier League. Portsmouth and Southampton are the other south-coast antagonists.',
        'The Amex is a modern, steep-sided ground with a strong home record. The club’s LGBTQ+ support and inclusive culture are a distinctive part of its modern identity.',
      ] },
    ],
    sources: [{ label: 'Brighton & Hove Albion F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Brighton_%26_Hove_Albion_F.C.' }, { label: '1983 FA Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1983_FA_Cup_final' }],
    relatedPlayerIds: ['lewis-dunk', 'kaoru-mitoma'], relatedClubIds: ['crystal-palace', 'portsmouth'],
  },
  {
    kind: 'club-guide', slug: 'crystal-palace', clubId: 'crystal-palace',
    title: 'Crystal Palace: Selhurst Park and the south London voice',
    dek: 'A club with one of England’s most atmospheric old grounds, a famous 1990 cup run and a long Premier League stay.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/crystal-palace',
    keywords: 'crystal palace selhurst park 1990 fa cup south london',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Crystal Palace were founded in 1905 and have played at Selhurst Park since 1924. The ground is one of the oldest in the Premier League and is famous for the Holmesdale Fanatics and the noise generated by the Arthur Wait Stand.',
        'The club’s name comes from the Crystal Palace building in Hyde Park, where the original team played. The red-and-blue shirts and the eagle emblem are the modern symbols of a distinctly south London identity.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Palace reached the FA Cup final in 1990, drawing 3–3 with Manchester United before losing the replay. The team of the early 1990s, with Ian Wright and Mark Bright, remains a reference point for attacking football.',
        'The club returned to the Premier League in 2013 and stayed there, twice reaching the FA Cup final in the 2010s and building a reputation for developing wingers and academy players.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Brighton is the main rivalry, while Millwall and Charlton Athletic provide local south London edge. Chelsea and Arsenal are the biggest Premier League draws.',
        'Selhurst Park is cramped, vertical and loud. The Holmesdale End’s displays and the away end’s low roof make it one of the most intimidating old-school grounds in England.',
      ] },
    ],
    sources: [{ label: 'Crystal Palace F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Crystal_Palace_F.C.' }, { label: '1990 FA Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1990_FA_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['brighton', 'millwall', 'charlton-athletic'],
  },
  {
    kind: 'club-guide', slug: 'fulham', clubId: 'fulham',
    title: 'Fulham: Craven Cottage and the Europa League run',
    dek: 'London’s oldest professional ground, a historic cottage by the Thames and one unforgettable European final.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/fulham',
    keywords: 'fulham craven cottage europa league 2010 cottagers',
    tone: 'white',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Fulham were founded in 1879 as Fulham St Andrew’s Church Sunday School and are the oldest professional club in London. Craven Cottage, their home since 1896, sits beside the River Thames and includes the distinctive Johnny Haynes Stand.',
        'The club’s white shirt and black shorts are simple and recognisable. Fulham’s support is associated with west London, the Hammersmith End and a more restrained matchday culture than some of its neighbours.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Fulham spent much of their history in the lower divisions before reaching the Premier League in 2001. The 2009–10 season under Roy Hodgson produced a run to the Europa League final, with wins over Juventus and Hamburg along the way.',
        'The club reached the 2010 final in Hamburg, losing 2–1 to Atlético Madrid. Fulham have since moved between the Premier League and Championship, returning to the top flight in 2022.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Chelsea is the closest local rival, while Brentford and Queens Park Rangers provide west London derbies. The Fulham–Chelsea fixture is the most regular top-flight meeting.',
        'Craven Cottage is unique: a small, old ground with a cottage in the corner and the Thames behind one stand. The Hammersmith End generates the club’s main atmosphere.',
      ] },
    ],
    sources: [{ label: 'Fulham F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Fulham_F.C.' }, { label: '2010 UEFA Europa League final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2010_UEFA_Europa_League_final' }],
    relatedPlayerIds: [], relatedClubIds: ['chelsea', 'brentford', 'queens-park-rangers'],
  },
  {
    kind: 'club-guide', slug: 'nottingham-forest', clubId: 'nottingham-forest',
    title: 'Nottingham Forest: Clough, the City Ground and two European Cups',
    dek: 'A provincial club that produced one of football’s greatest managerial stories and still lives beside the Trent.',
    readingTime: 5, category: 'Club guide', href: '/learn/club-guides/nottingham-forest',
    keywords: 'nottingham forest brian clough european cup city ground trent',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Nottingham Forest were founded in 1865 and are one of the world’s oldest football clubs. They have played at the City Ground, beside the River Trent, since 1898.',
        'Forest’s red shirt and the tree emblem are tied to the city’s identity. The club’s support is proud of its history without pretending it is a modern giant.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Brian Clough arrived in 1975 and took Forest from the Second Division to the First Division title in 1978. The club then won the European Cup in 1979 and 1980, a feat unmatched by any club of similar size.',
        'The 1990s side under Frank Clark finished third in the Premier League and reached the 1991 FA Cup final. Forest returned to the top flight in 2022 after a long absence and established themselves as a Premier League club.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Derby County is the main rivalry, a East Midlands derby with a long history. Leicester City and Notts County provide local antagonism.',
        'The City Ground is one of England’s most atmospheric old grounds, especially when the Trent End is full. The walk along the river and the sight of the ground from the bridge are part of the matchday ritual.',
      ] },
    ],
    sources: [{ label: 'Nottingham Forest F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Nottingham_Forest_F.C.' }, { label: '1979 European Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1979_European_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['derby-county', 'leicester-city', 'notts-county'],
  },
  {
    kind: 'club-guide', slug: 'leeds-united', clubId: 'leeds-united',
    title: 'Leeds United: Revie, Elland Road and the hard edge',
    dek: 'A club with a fierce atmosphere, a great 1970s side and a modern history of dramatic swings.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/leeds-united',
    keywords: 'leeds united elland road don revie 1974 champions league',
    tone: 'white',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Leeds United were formed in 1919 and play at Elland Road, one of England’s largest club grounds. The white shirt and the Yorkshire identity are central to the club’s self-image.',
        'Leeds’ support has a reputation for noise and a long memory. The club’s history is marked by great teams, controversial defeats and a sense of grievance that fuels the atmosphere.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Don Revie’s side of the late 1960s and 1970s won the league in 1968–69 and 1973–74, the FA Cup in 1972 and the League Cup in 1968. The team was renowned for its physicality, pressing and tactical discipline.',
        'Leeds reached the Champions League semi-final in 2001 under David O’Leary, then suffered financial collapse and relegation. The club returned to the Premier League in 2020 after a 16-year absence.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Manchester United is the main rivalry, a cross-Pennine antagonism with a long history. Chelsea, Millwall and local Yorkshire clubs add other layers.',
        'Elland Road’s Kop is one of England’s great ends. The ground’s size and the city’s football culture make Leeds one of the most intimidating away trips in the country.',
      ] },
    ],
    sources: [{ label: 'Leeds United F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Leeds_United_F.C.' }, { label: '1974 Football League First Division — Wikipedia', url: 'https://en.wikipedia.org/wiki/1973%E2%80%9374_Football_League' }],
    relatedPlayerIds: [], relatedClubIds: ['manchester-united', 'chelsea'],
  },
  {
    kind: 'club-guide', slug: 'sunderland', clubId: 'sunderland',
    title: 'Sunderland: six titles, the Stadium of Light and the Wear',
    dek: 'One of England’s great football cities, with a trophy history that predates the modern game.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/sunderland',
    keywords: 'sunderland stadium of light 1973 fa cup tyne wear derby',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Sunderland were founded in 1879 and were among the dominant clubs of the late Victorian era. The club played at Roker Park for almost a century before moving to the Stadium of Light in 1997.',
        'The red-and-white stripes and the shipbuilding heritage of Wearside are central. Sunderland’s support is among the most numerous in England, even during long spells outside the top flight.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Sunderland won six league titles between 1892 and 1936, a record that still defines the club’s place in English football history. The 1973 FA Cup final win over Leeds United is the modern high point.',
        'The club reached the Premier League in 1999 and became a regular top-flight side under Peter Reid. Later relegations and a spell in League One ended with promotion back to the Championship and then the Premier League.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Newcastle United is the defining rivalry, the Tyne–Wear derby. Middlesbrough is the other major north-east antagonist.',
        'The Stadium of Light is a large, modern ground with a strong atmosphere when full. The Roker End’s memory and the club’s away support remain part of the Sunderland identity.',
      ] },
    ],
    sources: [{ label: 'Sunderland A.F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Sunderland_A.F.C.' }, { label: '1973 FA Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1973_FA_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['newcastle-united', 'middlesbrough'],
  },
  {
    kind: 'club-guide', slug: 'ipswich-town', clubId: 'ipswich-town',
    title: 'Ipswich Town: Robson, the UEFA Cup and Portman Road',
    dek: 'A Suffolk club that won the league under Bobby Robson and built a lasting reputation for good football.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/ipswich-town',
    keywords: 'ipswich town bobby robson 1962 league uefa cup portman road',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Ipswich Town were founded in 1878 and turned professional in 1936. The club plays at Portman Road, a traditional ground close to the town centre.',
        'The blue shirt and the Suffolk identity give Ipswich a local support base that has remained loyal through long periods in the second and third tiers.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Bobby Robson managed Ipswich from 1969 to 1982, winning the FA Cup in 1978 and the UEFA Cup in 1981. The league title had arrived earlier, in 1961–62 under Alf Ramsey.',
        'Ipswich finished fifth in the Premier League in 2000–01 under George Burley, but relegation followed and the club spent years in the Championship and League One before returning to the top flight in 2024.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Norwich City is the main rivalry, the Old Farm derby. Colchester United and Cambridge United provide local edge.',
        'Portman Road is an old-fashioned ground with a strong home atmosphere. The Sir Alf Ramsey Stand and the club’s history of developing English managers are part of its identity.',
      ] },
    ],
    sources: [{ label: 'Ipswich Town F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Ipswich_Town_F.C.' }, { label: '1981 UEFA Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1981_UEFA_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['norwich-city', 'colchester-united'],
  },
  {
    kind: 'club-guide', slug: 'coventry-city', clubId: 'coventry-city',
    title: 'Coventry City: the 1987 cup and the long road back',
    dek: 'A Midlands club with one famous Wembley win, a nomadic recent history and a stubborn support.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/coventry-city',
    keywords: 'coventry city 1987 fa cup highfield road ricoh arena',
    tone: 'sky',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Coventry City were founded in 1883 and played at Highfield Road from 1899 to 2005. The club then moved to the Ricoh Arena and later to St Andrew’s, before returning to Coventry in 2021.',
        'The sky-blue shirt is the club’s defining colour. Coventry’s support has endured long periods of uncertainty about ownership and home grounds.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Coventry spent 34 consecutive years in the top flight from 1967 to 2001. The 1987 FA Cup final win over Tottenham Hotspur, with Keith Houchen’s diving header, is the club’s greatest day.',
        'Relegation in 2001 began a long decline that included administration and spells in League One and League Two. The club returned to the Championship in 2020 and reached the 2024 FA Cup semi-final.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Leicester City and Aston Villa are the main rivalries, with Birmingham City and Wolverhampton Wanderers adding West Midlands edge.',
        'The return to the Coventry Building Society Arena gave the club a permanent home again. The atmosphere is strongest when the away end is full and the club’s recent cup runs have revived the old Wembley feeling.',
      ] },
    ],
    sources: [{ label: 'Coventry City F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Coventry_City_F.C.' }, { label: '1987 FA Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1987_FA_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['leicester-city', 'aston-villa', 'birmingham-city'],
  },
  {
    kind: 'club-guide', slug: 'hull-city', clubId: 'hull-city-a',
    title: 'Hull City: the Tigers and the KC Stadium',
    dek: 'A port city club with a distinctive amber shirt, a modern stadium and a first taste of the Premier League in 2008.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/hull-city',
    keywords: 'hull city tigers kc stadium 2014 fa cup final',
    tone: 'amber',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Hull City were founded in 1904 and played at Boothferry Park before moving to the KC Stadium in 2002. The amber-and-black stripes and the tiger emblem are among the most distinctive in England.',
        'The club’s support is tied to the port city’s identity. Hull has often been a second-tier club, but its 2008 promotion and 2014 FA Cup run raised its profile.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Hull reached the Premier League for the first time in 2008 under Phil Brown. The club survived one season, returned in 2013 and reached the 2014 FA Cup final, losing to Arsenal after extra time.',
        'The 2014 final and the Europa League campaign that followed are the modern high points. The club has since moved between the Championship and League One.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Hull’s main rivals are Leeds United and Grimsby Town, with Scunthorpe United and York City adding local edge. The Humber derby against Grimsby is the historic fixture.',
        'The KC Stadium, now the MKM Stadium, is a modern ground shared with rugby league. The atmosphere is strongest for cup nights and derby fixtures.',
      ] },
    ],
    sources: [{ label: 'Hull City A.F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Hull_City_A.F.C.' }, { label: '2014 FA Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2014_FA_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['leeds-united', 'grimsby-town'],
  },
  {
    kind: 'club-guide', slug: 'bournemouth', clubId: 'bournemouth',
    title: 'Bournemouth: the smallest ground and the fastest rise',
    dek: 'A south-coast club that went from near-extinction to the Premier League in a decade.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/bournemouth',
    keywords: 'bournemouth dean court eddie howe premier league cherries',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'AFC Bournemouth were founded in 1899 and play at Dean Court, the smallest ground in the Premier League. The club’s red-and-black stripes and the Cherries nickname are local institutions.',
        'Bournemouth’s modern story is one of survival and rapid ascent. The club was close to liquidation in 1997 and again in 2009 before Eddie Howe’s return began a climb through the divisions.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Bournemouth won the Championship in 2014–15 and reached the Premier League for the first time. The club survived five seasons in the top flight before relegation in 2020 and returned in 2022.',
        'Under Andoni Iraola, Bournemouth became known for aggressive pressing and quick transitions. The 2024–25 season produced a club-record Premier League points total and a push for European qualification.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Southampton and Portsmouth are the main south-coast rivals, with Brighton adding another. The club’s small ground makes away allocations tiny and the atmosphere intimate.',
        'Dean Court is compact and close to the pitch. The East Stand and the away end create a noisy, old-fashioned matchday despite the club’s modern rise.',
      ] },
    ],
    sources: [{ label: 'AFC Bournemouth — Wikipedia', url: 'https://en.wikipedia.org/wiki/AFC_Bournemouth' }, { label: 'Dean Court — Wikipedia', url: 'https://en.wikipedia.org/wiki/Dean_Court' }],
    relatedPlayerIds: [], relatedClubIds: ['southampton', 'portsmouth', 'brighton'],
  },
  {
    kind: 'club-guide', slug: 'wolves', clubId: 'wolves',
    title: 'Wolverhampton Wanderers: the 1950s giants',
    dek: 'A founder of the European Cup idea, with a gold shirt and a history of floodlit nights.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/wolves',
    keywords: 'wolverhampton wanderers molineux billy wright 1950s european cup',
    tone: 'gold',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Wolverhampton Wanderers were founded in 1877 and are one of the twelve founder members of the Football League. The club has played at Molineux since 1889.',
        'The gold shirt and black shorts are among the most recognisable in England. Wolves’ support is tied to the Black Country and the industrial history of the West Midlands.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Wolves won the league in 1953–54, 1957–58 and 1958–59 under Stan Cullis, with Billy Wright as captain. The club’s floodlit friendlies against European champions helped inspire the creation of the European Cup.',
        'The 1970s brought the League Cup and a UEFA Cup final, while the 2010s revival under Nuno Espírito Santo returned Wolves to the Premier League and Europe.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'West Bromwich Albion is the main rivalry, the Black Country derby. Aston Villa, Birmingham City and Stoke City add local edge.',
        'Molineux is a traditional ground with a strong home atmosphere. The South Bank is the club’s singing end and the gold flags are a familiar sight on European nights.',
      ] },
    ],
    sources: [{ label: 'Wolverhampton Wanderers F.C. — Wikipedia', url: 'https://en.wikipedia.org/wiki/Wolverhampton_Wanderers_F.C.' }, { label: 'Billy Wright — Wikipedia', url: 'https://en.wikipedia.org/wiki/Billy_Wright' }],
    relatedPlayerIds: [], relatedClubIds: ['west-bromwich-albion', 'aston-villa', 'birmingham-city'],
  },
  {
    kind: 'club-guide', slug: 'athletic-bilbao', clubId: 'athletic-club',
    title: 'Athletic Bilbao: the Basque policy and the Copa tradition',
    dek: 'A club that has kept a distinct identity through its player policy, its academy and a fierce local support.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/athletic-bilbao',
    keywords: 'athletic bilbao basque san mames copa del rey policy',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Athletic Club were founded in 1898 and play at San Mamés, one of Spain’s most atmospheric grounds. The club’s red-and-white stripes are said to have been inspired by Southampton shirts brought to Bilbao.',
        'Athletic’s identity is built on its policy of fielding players with Basque connections, a tradition that has survived the globalisation of football and shaped the club’s academy.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Athletic have won La Liga eight times and the Copa del Rey more than any other club. The 1983–84 double and the 1984–85 Supercopa are the modern high points of the all-Basque approach.',
        'The club reached the 2012 Europa League final and the 2021 Copa del Rey final, losing both. In 2024, Athletic won the Copa del Rey for the first time in 40 years, beating Mallorca on penalties.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Real Sociedad is the main rivalry, the Basque derby. Real Madrid and Barcelona are the biggest national antagonists.',
        'San Mamés is a steep, modern ground built on the site of the old stadium. The club’s policy and the local academy give the support a strong sense of ownership.',
      ] },
    ],
    sources: [{ label: 'Athletic Bilbao — Wikipedia', url: 'https://en.wikipedia.org/wiki/Athletic_Bilbao' }, { label: '2024 Copa del Rey final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2024_Copa_del_Rey_final' }],
    relatedPlayerIds: [], relatedClubIds: ['real-sociedad', 'real-madrid', 'barcelona'],
  },
  {
    kind: 'club-guide', slug: 'real-sociedad', clubId: 'real-sociedad',
    title: 'Real Sociedad: the Basque title years and Anoeta',
    dek: 'A San Sebastián club with two league titles, a famous academy and a modern revival.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/real-sociedad',
    keywords: 'real sociedad anoeta basque 1982 liga xabi alonso',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Real Sociedad were founded in 1909 and play at the Reale Arena, usually called Anoeta. The blue-and-white stripes and the txuri-urdin identity are central to the club’s San Sebastián support.',
        'The club has a strong academy tradition and a Basque identity that is less restrictive than Athletic’s but still central to its self-image.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Real Sociedad won La Liga in 1980–81 and 1981–82, the club’s greatest achievement. The team of that era included Jesús María Zamora, Roberto López Ufarte and Luis Arconada.',
        'The club reached the 2020 Copa del Rey final and won it in 2021, beating Athletic Bilbao. Xabi Alonso’s coaching and a strong academy pipeline returned Real Sociedad to the Champions League in 2023–24.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Athletic Bilbao is the main rivalry, the Basque derby. Osasuna and Alavés provide local edge.',
        'Anoeta is a modern, steep ground with a strong home atmosphere. The club’s txuri-urdin flags and the local academy give the support a distinct identity.',
      ] },
    ],
    sources: [{ label: 'Real Sociedad — Wikipedia', url: 'https://en.wikipedia.org/wiki/Real_Sociedad' }, { label: '2021 Copa del Rey final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2021_Copa_del_Rey_final' }],
    relatedPlayerIds: [], relatedClubIds: ['athletic-club', 'osasuna', 'alaves'],
  },
  {
    kind: 'club-guide', slug: 'real-betis', clubId: 'real-betis-balompie',
    title: 'Real Betis: the green-and-white identity of Seville',
    dek: 'A club of poets, a passionate support and a Copa del Rey won in their own stadium.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/real-betis',
    keywords: 'real betis benito villamarin seville copa del rey verdiblancos',
    tone: 'green',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Real Betis were founded in 1907 and play at the Benito Villamarín. The green-and-white stripes and the club’s working-class Sevillian identity are central to its support.',
        'Betis are known for a romantic, poetic self-image and a large, vocal following. The club’s motto, “Viva el Betis manque pierda” — long live Betis even if they lose — captures the relationship.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Betis won La Liga in 1934–35 and the Copa del Rey in 1977 and 2005. The 1990s and 2000s brought regular European football and a strong Sevilla derby rivalry.',
        'In 2022, Betis won the Copa del Rey in their own stadium, beating Valencia on penalties. The club has also reached the Europa League knockout stages repeatedly under Manuel Pellegrini.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Sevilla is the main rivalry, the Derbi Sevillano. The two clubs share a city but not a social identity, and the fixture is one of Spain’s most intense.',
        'The Benito Villamarín is a large, steep ground with a strong atmosphere. The Gol Sur and the club’s green-and-white flags make it one of the most visually distinctive stadiums in Spain.',
      ] },
    ],
    sources: [{ label: 'Real Betis — Wikipedia', url: 'https://en.wikipedia.org/wiki/Real_Betis' }, { label: '2022 Copa del Rey final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2022_Copa_del_Rey_final' }],
    relatedPlayerIds: [], relatedClubIds: ['sevilla'],
  },
  {
    kind: 'club-guide', slug: 'celta-vigo', clubId: 'celta-vigo',
    title: 'Celta Vigo: Balaídos and the Galician football school',
    dek: 'A club from Spain’s north-west with a distinctive sky-blue shirt and a tradition of technical football.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/celta-vigo',
    keywords: 'celta vigo balaidos galicia europa league',
    tone: 'sky',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Celta Vigo were founded in 1923 and play at Balaídos, one of Spain’s older grounds. The sky-blue shirt and the Galician identity are central to the club.',
        'Celta have often been a development club, producing and selling technical players while maintaining a reputation for attractive football.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Celta reached the UEFA Cup quarter-finals in 1999 and the Champions League round of 16 in 2003–04. The 2016–17 Europa League run to the semi-final, with wins over Manchester United’s conquerors and Genk, is the modern high point.',
        'The club has moved between La Liga and the second tier but remains a regular top-flight presence. Iago Aspas’s return and goals defined the 2010s and 2020s.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Deportivo La Coruña is the main rivalry, the Galician derby. Braga and Porto provide cross-border edge.',
        'Balaídos is a traditional ground with a strong home atmosphere, especially when the club is chasing European qualification.',
      ] },
    ],
    sources: [{ label: 'Celta de Vigo — Wikipedia', url: 'https://en.wikipedia.org/wiki/Celta_de_Vigo' }, { label: '2016–17 UEFA Europa League — Wikipedia', url: 'https://en.wikipedia.org/wiki/2016%E2%80%9317_UEFA_Europa_League' }],
    relatedPlayerIds: ['iago-aspas'], relatedClubIds: ['deportivo-la-coruna', 'braga'],
  },
  {
    kind: 'club-guide', slug: 'girona', clubId: 'girona',
    title: 'Girona: the Catalan club that broke the hierarchy',
    dek: 'A small Catalan club whose 2023–24 season turned a modest budget into a Champions League place.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/girona',
    keywords: 'girona catalonia montilivi champions league city group',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Girona FC were founded in 1930 and play at Montilivi, a compact ground in the Catalan city. The red-and-white stripes reflect the city’s colours.',
        'For most of its history Girona were a regional club. The modern story begins with the City Football Group investment and a series of smart loans and signings.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Girona reached La Liga in 2017 and survived two seasons before relegation. They returned in 2022 and finished tenth in 2022–23.',
        'The 2023–24 season was the breakthrough: Girona finished third and qualified for the Champions League for the first time. The team’s attacking football and the goals of Artem Dovbyk, who won the Pichichi, made it one of the stories of the season.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Barcelona is the biggest regional rival, while Espanyol and the other Catalan clubs provide local edge.',
        'Montilivi is small and close to the pitch, creating an intimate atmosphere that became one of La Liga’s most distinctive during the Champions League season.',
      ] },
    ],
    sources: [{ label: 'Girona FC — Wikipedia', url: 'https://en.wikipedia.org/wiki/Girona_FC' }, { label: '2023–24 La Liga — Wikipedia', url: 'https://en.wikipedia.org/wiki/2023%E2%80%9324_La_Liga' }],
    relatedPlayerIds: [], relatedClubIds: ['barcelona', 'espanyol'],
  },
  {
    kind: 'club-guide', slug: 'mallorca', clubId: 'mallorca',
    title: 'Mallorca: the island club and the 2003 Copa',
    dek: 'A Balearic club with a famous cup win, a compact stadium and a strong island identity.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/mallorca',
    keywords: 'mallorca copa del rey 2003 son moix balearic',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'RCD Mallorca were founded in 1916 and play at the Son Moix stadium in Palma. The red-and-black stripes and the island identity are central to the club.',
        'Mallorca have often punched above their weight, combining a strong local support with a knack for signing experienced players from mainland Spain and abroad.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Mallorca won the Copa del Rey in 2003, beating Recreativo de Huelva in the final. The club also reached the 1999 Copa final and the 2001 Champions League third qualifying round.',
        'The 2010s brought financial trouble and relegation, but Mallorca returned to La Liga in 2021 and reached the 2024 Copa del Rey final, losing to Athletic Bilbao on penalties.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'The island derby against Ibiza and the regional rivalry with Barcelona are the main fixtures. Real Madrid and Atlético are the biggest mainland draws.',
        'Son Moix is a compact, modern ground with a strong home atmosphere. The island setting and the club’s red-and-black colours give it a distinct matchday feel.',
      ] },
    ],
    sources: [{ label: 'RCD Mallorca — Wikipedia', url: 'https://en.wikipedia.org/wiki/RCD_Mallorca' }, { label: '2003 Copa del Rey final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2003_Copa_del_Rey_final' }],
    relatedPlayerIds: [], relatedClubIds: ['ibiza', 'barcelona'],
  },
  {
    kind: 'club-guide', slug: 'rayo-vallecano', clubId: 'rayo-vallecano',
    title: 'Rayo Vallecano: the working-class voice of Vallecas',
    dek: 'A Madrid club with a fierce neighbourhood identity, a tiny ground and a reputation for resistance.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/rayo-vallecano',
    keywords: 'rayo vallecano vallecas working class madrid',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Rayo Vallecano were founded in 1924 and play at the Campo de Fútbol de Vallecas, a small, old ground in the working-class district of Madrid.',
        'The club’s red sash, the “Rayo” name and the neighbourhood identity are central. Rayo’s support is known for its social activism and its resistance to the commercialisation of football.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Rayo reached La Liga in 1992 and spent much of the 1990s and 2000s in the top flight, including a UEFA Cup quarter-final in 2001. The club’s 2011–12 promotion began a memorable top-flight spell under José Ramón Sandoval and later Paco Jémez.',
        'Rayo returned to La Liga in 2021 and established themselves as a competitive mid-table side, with a strong home record at Vallecas.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Real Madrid and Atlético Madrid are the main city rivals, while Getafe and Leganés provide local edge. The Vallecas stadium’s atmosphere is the club’s defining asset.',
        'The ground is small, steep and loud. The fans’ social campaigns and the club’s community ownership model make Rayo one of the most distinctive clubs in Spain.',
      ] },
    ],
    sources: [{ label: 'Rayo Vallecano — Wikipedia', url: 'https://en.wikipedia.org/wiki/Rayo_Vallecano' }, { label: 'Campo de Fútbol de Vallecas — Wikipedia', url: 'https://en.wikipedia.org/wiki/Campo_de_F%C3%BAtbol_de_Vallecas' }],
    relatedPlayerIds: [], relatedClubIds: ['real-madrid', 'atletico-madrid', 'getafe'],
  },
  {
    kind: 'club-guide', slug: 'osasuna', clubId: 'club-atletico-osasuna',
    title: 'Osasuna: El Sadar and the Navarrese edge',
    dek: 'A Pamplona club with a fiercely local support, a physical style and a famous cup run.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/osasuna',
    keywords: 'osasuna el sadar pamplona navarre copa del rey',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Club Atlético Osasuna were founded in 1920 and play at El Sadar, one of Spain’s most intimidating smaller grounds. The red shirt and the Navarrese identity are central.',
        'Osasuna’s support is known for its noise and its insistence on local identity. The club has strong ties to Pamplona and the surrounding region.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Osasuna reached the Copa del Rey final in 2005, losing to Real Betis, and the UEFA Cup semi-final in 2007. The club’s 2005–06 La Liga season ended with a fourth-place finish and Champions League qualification.',
        'Osasuna returned to La Liga in 2019 and reached the 2023 Copa del Rey final, losing to Real Madrid. The run included a famous win over Athletic Bilbao.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Real Sociedad and Athletic Bilbao are the main regional rivals, with Real Madrid and Barcelona the biggest national draws.',
        'El Sadar is compact and loud, with the red-and-blue support close to the pitch. The stadium’s atmosphere is one of the reasons Osasuna are difficult to beat at home.',
      ] },
    ],
    sources: [{ label: 'CA Osasuna — Wikipedia', url: 'https://en.wikipedia.org/wiki/CA_Osasuna' }, { label: '2023 Copa del Rey final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2023_Copa_del_Rey_final' }],
    relatedPlayerIds: [], relatedClubIds: ['real-sociedad', 'athletic-club'],
  },
  {
    kind: 'club-guide', slug: 'torino', clubId: 'torino',
    title: 'Torino: the Grande Torino and Superga',
    dek: 'A club with one of Italian football’s greatest teams and a tragedy that shaped its identity.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/torino',
    keywords: 'torino grande torino superga 1949 derby della mole',
    tone: 'claret',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Torino were founded in 1906 and play at the Stadio Olimpico Grande Torino. The claret shirt and the bull emblem are tied to the city’s identity.',
        'Torino’s history is dominated by the Grande Torino team of the 1940s, one of the strongest club sides in European football at the time.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'The Grande Torino won five consecutive Serie A titles from 1942–43 to 1948–49. The team was built around Valentino Mazzola and included many Italy internationals.',
        'On 4 May 1949, the entire team died in the Superga air disaster while returning from a friendly in Portugal. The club has never fully recovered its pre-war dominance, but the memory of that side remains central.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Juventus is the main rivalry, the Derby della Mole. The two clubs share a city but not a social history, and Torino’s support defines itself against Juventus’s national reach.',
        'The Olimpico Grande Torino is a traditional ground with a strong home atmosphere. The Curva Maratona and the club’s commemorations of Superga give matchdays a solemn edge.',
      ] },
    ],
    sources: [{ label: 'Torino FC — Wikipedia', url: 'https://en.wikipedia.org/wiki/Torino_FC' }, { label: 'Superga air disaster — Wikipedia', url: 'https://en.wikipedia.org/wiki/Superga_air_disaster' }],
    relatedPlayerIds: [], relatedClubIds: ['juventus'],
  },
  {
    kind: 'club-guide', slug: 'genoa', clubId: 'genoa',
    title: 'Genoa: Italy’s oldest club and the port identity',
    dek: 'A historic club from Italy’s largest port, with nine league titles and a distinctive red-and-blue shirt.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/genoa',
    keywords: 'genoa cfc oldest italian club port derby della lanterna',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Genoa Cricket and Football Club were founded in 1893 and are Italy’s oldest football club. The red-and-blue shirt and the griffin emblem reflect the city’s maritime identity.',
        'Genoa play at the Stadio Luigi Ferraris, shared with Sampdoria. The ground is one of Italy’s oldest and most atmospheric.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Genoa won nine Italian league titles between 1898 and 1924, a record that still places them among the country’s most successful clubs. The post-war years brought fewer trophies and long spells in Serie B.',
        'The club returned to Serie A in 2007 and has since moved between the top flight and the second tier, with a strong support base and a famous derby.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Sampdoria is the main rivalry, the Derby della Lanterna. The two clubs share the Luigi Ferraris and a long history of city competition.',
        'The Luigi Ferraris is steep, loud and close to the pitch. The Gradinata Nord and the Genoa support create one of Italy’s best derby atmospheres.',
      ] },
    ],
    sources: [{ label: 'Genoa CFC — Wikipedia', url: 'https://en.wikipedia.org/wiki/Genoa_CFC' }, { label: 'Derby della Lanterna — Wikipedia', url: 'https://en.wikipedia.org/wiki/Derby_della_Lanterna' }],
    relatedPlayerIds: [], relatedClubIds: ['sampdoria'],
  },
  {
    kind: 'club-guide', slug: 'bologna', clubId: 'bologna-1909',
    title: 'Bologna: seven titles and the portico city',
    dek: 'A club with a rich pre-war record, a famous stadium and a strong civic identity.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/bologna',
    keywords: 'bologna 1909 scudetto dallara portico rossoblu',
    tone: 'red',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Bologna were founded in 1909 and play at the Stadio Renato Dall’Ara. The red-and-blue stripes and the city’s porticoes are part of the club’s visual identity.',
        'Bologna’s support is strongly local and the club has a reputation for patient, technical football.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Bologna won seven Serie A titles between 1925 and 1964, including a run of five in the 1930s. The 1964 title was the club’s last league championship.',
        'The club returned to Serie A in 2015 and qualified for the Champions League in 2024–25 under Thiago Motta, a rare modern high point.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Fiorentina is the main rivalry, with Parma and Modena adding local edge. The Derby dell’Appennino against Fiorentina is the most charged fixture.',
        'The Dall’Ara is a traditional ground with a strong home atmosphere. The Curva Bulgarelli is the club’s singing end.',
      ] },
    ],
    sources: [{ label: 'Bologna FC 1909 — Wikipedia', url: 'https://en.wikipedia.org/wiki/Bologna_FC_1909' }, { label: 'Stadio Renato Dall’Ara — Wikipedia', url: 'https://en.wikipedia.org/wiki/Stadio_Renato_Dall%27Ara' }],
    relatedPlayerIds: [], relatedClubIds: ['fiorentina', 'parma'],
  },
  {
    kind: 'club-guide', slug: 'sampdoria', clubId: 'sampdoria',
    title: 'Sampdoria: the 1991 title and the Vialli–Mancini era',
    dek: 'A Genoese club that produced one of Italy’s most exciting teams and a European Cup final.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/sampdoria',
    keywords: 'sampdoria 1991 scudetto vialli mancini european cup',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Sampdoria were formed in 1946 by the merger of Andrea Doria and Sampierdarenese. The blue shirt with a white, red and black band is one of Italy’s most distinctive.',
        'Sampdoria share the Stadio Luigi Ferraris with Genoa and have a strong working-class support in the city’s eastern districts.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Sampdoria won their only Serie A title in 1990–91, with Gianluca Vialli and Roberto Mancini forming one of Italy’s great attacking partnerships. The club also won four Coppa Italia titles and reached the 1992 European Cup final.',
        'The 1992 final at Wembley ended in a 1–0 defeat to Barcelona. Sampdoria later suffered relegation and financial trouble, but the Vialli–Mancini era remains the club’s golden age.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Genoa is the main rivalry, the Derby della Lanterna. The two clubs share a stadium and a long city divide.',
        'The Luigi Ferraris’s tight stands and the Sampdoria support in the Gradinata Sud create a strong atmosphere, especially for the derby.',
      ] },
    ],
    sources: [{ label: 'UC Sampdoria — Wikipedia', url: 'https://en.wikipedia.org/wiki/UC_Sampdoria' }, { label: '1992 European Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1992_European_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['genoa'],
  },
  {
    kind: 'club-guide', slug: 'schalke-04', clubId: 'schalke-04',
    title: 'Schalke 04: the Ruhr, the Veltins-Arena and the 1997 UEFA Cup',
    dek: 'A working-class club from Gelsenkirchen with a huge following and a European trophy.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/schalke-04',
    keywords: 'schalke 04 gelsenkirchen veltins arena 1997 uefa cup ruhr',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Schalke 04 were founded in 1904 and are one of Germany’s most supported clubs. The royal-blue shirt and the club’s Ruhr identity are central.',
        'Schalke played at the Parkstadion before moving to the Veltins-Arena in 2001. The new ground has a retractable roof and one of the loudest atmospheres in Germany.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Schalke won seven German championships between 1934 and 1958 and the DFB-Pokal in 1937, 1972, 2001 and 2002. The club’s greatest European achievement was the 1997 UEFA Cup win over Inter Milan on penalties.',
        'The 2010–11 team reached the Champions League semi-final under Ralf Rangnick, and the club has remained a major Bundesliga presence despite recent relegations.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Borussia Dortmund is the main rivalry, the Revierderby. The two clubs represent different parts of the Ruhr and have one of Germany’s most intense derby cultures.',
        'The Veltins-Arena’s steep stands and the Nordkurve create a powerful atmosphere. The club’s working-class identity and the “Schalke” anthem are central to matchday.',
      ] },
    ],
    sources: [{ label: 'FC Schalke 04 — Wikipedia', url: 'https://en.wikipedia.org/wiki/FC_Schalke_04' }, { label: '1997 UEFA Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1997_UEFA_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['borussia-dortmund'],
  },
  {
    kind: 'club-guide', slug: 'hamburger-sv', clubId: 'hamburger-sv',
    title: 'Hamburger SV: the clock, the 1983 European Cup and the fall',
    dek: 'A founding Bundesliga club with a famous clock, a European crown and a long battle to return.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/hamburger-sv',
    keywords: 'hamburger sv bundesliga clock 1983 european cup volksparkstadion',
    tone: 'blue',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Hamburger SV were founded in 1887 and play at the Volksparkstadion. The blue-and-black shirt and the club’s Hanseatic identity are central.',
        'HSV are the only club to have played every season in the Bundesliga from its foundation in 1963 until their relegation in 2018. The stadium clock marked that unbroken run.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'HSV won six German championships and the 1983 European Cup, beating Juventus 1–0 in Athens through Felix Magath’s goal. The club also won the 1977 European Cup Winners’ Cup.',
        'The 2018 relegation ended the Bundesliga clock. HSV have since stabilised in the second tier and are fighting to return to the top flight.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Werder Bremen is the main rivalry, the Nordderby. St. Pauli is the local city rivalry, with a strong political and cultural dimension.',
        'The Volksparkstadion is a large, modern ground with a strong home atmosphere. The clock and the club’s long Bundesliga history remain part of the identity.',
      ] },
    ],
    sources: [{ label: 'Hamburger SV — Wikipedia', url: 'https://en.wikipedia.org/wiki/Hamburger_SV' }, { label: '1983 European Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1983_European_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['werder-bremen', 'st-pauli'],
  },
  {
    kind: 'club-guide', slug: 'eintracht-frankfurt', clubId: 'eintracht-frankfurt',
    title: 'Eintracht Frankfurt: the Eagles and the 2022 Europa League',
    dek: 'A Frankfurt club with a huge support, a 1959 European final and a modern European trophy.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/eintracht-frankfurt',
    keywords: 'eintracht frankfurt waldstadion 2022 europa league eagles',
    tone: 'black',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Eintracht Frankfurt were founded in 1899 and play at the Deutsche Bank Park, usually called the Waldstadion. The black, red and white colours and the eagle emblem are central.',
        'Frankfurt’s support is among the most passionate in Germany, with a large travelling following and a strong ultra culture.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Eintracht reached the 1960 European Cup final, losing 7–3 to Real Madrid at Hampden Park. The club won the DFB-Pokal in 1974, 1975, 1981, 1988 and 2018.',
        'In 2022, Eintracht won the Europa League by beating Rangers on penalties in Seville, a run that included a famous win at Barcelona. The club also reached the 2023 DFB-Pokal final.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Mainz 05 and Darmstadt 98 are the main regional rivals, with Bayern Munich and Borussia Dortmund the biggest national draws.',
        'The Waldstadion’s steep stands and the Frankfurt support create one of Germany’s best atmospheres, especially on European nights.',
      ] },
    ],
    sources: [{ label: 'Eintracht Frankfurt — Wikipedia', url: 'https://en.wikipedia.org/wiki/Eintracht_Frankfurt' }, { label: '2022 UEFA Europa League final — Wikipedia', url: 'https://en.wikipedia.org/wiki/2022_UEFA_Europa_League_final' }],
    relatedPlayerIds: [], relatedClubIds: ['mainz-05', 'darmstadt-98'],
  },
  {
    kind: 'club-guide', slug: 'werder-bremen', clubId: 'werder-bremen',
    title: 'Werder Bremen: the Green-Whites and the 1992 Cup Winners’ Cup',
    dek: 'A northern German club with a strong identity, a famous youth academy and a European trophy.',
    readingTime: 3, category: 'Club guide', href: '/learn/club-guides/werder-bremen',
    keywords: 'werder bremen weserstadion 1992 cup winners cup green whites',
    tone: 'green',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'Werder Bremen were founded in 1899 and play at the Weserstadion. The green-and-white shirt and the club’s Hanseatic identity are central.',
        'Werder have a reputation for attacking football and for developing young players, especially through their academy.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'Werder won the Bundesliga in 1964–65, 1987–88, 1992–93 and 2003–04, and the DFB-Pokal six times. The 1991–92 European Cup Winners’ Cup win over Monaco is the club’s greatest European achievement.',
        'The 2003–04 double under Thomas Schaaf, with Miroslav Klose and Johan Micoud, is the modern high point. Werder have since moved between the Bundesliga and the second tier.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Hamburger SV is the main rivalry, the Nordderby. St. Pauli and Hannover 96 add northern edge.',
        'The Weserstadion is a traditional ground with a strong home atmosphere. The Ostkurve is the club’s singing end.',
      ] },
    ],
    sources: [{ label: 'SV Werder Bremen — Wikipedia', url: 'https://en.wikipedia.org/wiki/SV_Werder_Bremen' }, { label: '1992 European Cup Winners’ Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1992_European_Cup_Winners%27_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['hamburger-sv', 'st-pauli', 'hannover-96'],
  },
  {
    kind: 'club-guide', slug: 'saint-etienne', clubId: 'saint-etienne',
    title: 'Saint-Étienne: the green giants of French football',
    dek: 'France’s most successful club, a famous stadium and the 1976 European Cup final.',
    readingTime: 4, category: 'Club guide', href: '/learn/club-guides/saint-etienne',
    keywords: 'saint etienne asse 1976 european cup geoffroy guichard green',
    tone: 'green',
    sections: [
      { heading: 'Identity and origins', paragraphs: [
        'AS Saint-Étienne were founded in 1933 and play at the Stade Geoffroy-Guichard, known as the Chaudron. The green shirt and the club’s industrial identity are central.',
        'Saint-Étienne dominated French football in the 1960s and 1970s, winning ten league titles and six Coupes de France.',
      ] },
      { heading: 'The eras that made the club', paragraphs: [
        'The club won the league in 1957, 1964, 1967, 1968, 1969, 1970, 1974, 1975, 1976 and 1981. The 1976 European Cup run ended with a 1–0 defeat to Bayern Munich in Glasgow.',
        'Saint-Étienne reached the 1981 Coupe de France final and remained a major force until the 1980s. The club has since moved between Ligue 1 and Ligue 2, with a strong support base.',
      ] },
      { heading: 'Rivalries and matchday', paragraphs: [
        'Lyon is the main rivalry, the Derby du Rhône. The two clubs represent different parts of the region and have a long history of competition.',
        'The Geoffroy-Guichard is one of France’s great old grounds, with steep stands and a famous atmosphere. The Kop Sud is the club’s singing end.',
      ] },
    ],
    sources: [{ label: 'AS Saint-Étienne — Wikipedia', url: 'https://en.wikipedia.org/wiki/AS_Saint-%C3%89tienne' }, { label: '1976 European Cup final — Wikipedia', url: 'https://en.wikipedia.org/wiki/1976_European_Cup_final' }],
    relatedPlayerIds: [], relatedClubIds: ['lyon'],
  },
];
