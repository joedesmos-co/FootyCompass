const FLAGS = {
  Argentina: '🇦🇷',
  Brazil: '🇧🇷',
  England: '🏴',
  France: '🇫🇷',
  Spain: '🇪🇸',
  Portugal: '🇵🇹',
  Germany: '🇩🇪',
  Italy: '🇮🇹',
  Netherlands: '🇳🇱',
  Belgium: '🇧🇪',
  Croatia: '🇭🇷',
  Uruguay: '🇺🇾',
  Colombia: '🇨🇴',
  Chile: '🇨🇱',
  Mexico: '🇲🇽',
  'United States': '🇺🇸',
  Canada: '🇨🇦',
  Japan: '🇯🇵',
  'South Korea': '🇰🇷',
  Norway: '🇳🇴',
  Sweden: '🇸🇪',
  Denmark: '🇩🇰',
  Poland: '🇵🇱',
  Serbia: '🇷🇸',
  Turkey: '🇹🇷',
  Morocco: '🇲🇦',
  Senegal: '🇸🇳',
  Nigeria: '🇳🇬',
  Ghana: '🇬🇭',
  Egypt: '🇪🇬',
  Cameroon: '🇨🇲',
  Australia: '🇦🇺',
  Scotland: '🏴',
  Wales: '🏴',
  Ireland: '🇮🇪',
  'Northern Ireland': '🇬🇧',
  Austria: '🇦🇹',
  Switzerland: '🇨🇭',
  Ukraine: '🇺🇦',
  Greece: '🇬🇷',
  'Czech Republic': '🇨🇿',
  Slovakia: '🇸🇰',
  Hungary: '🇭🇺',
  Romania: '🇷🇴',
  'Bosnia and Herzegovina': '🇧🇦',
  Slovenia: '🇸🇮',
};

export default function CountryFlag({ nationality, className = '' }) {
  const flag = FLAGS[nationality];
  if (!flag) return null;
  return (
    <span className={className} role="img" aria-label={`${nationality} flag`}>
      {flag}
    </span>
  );
}
