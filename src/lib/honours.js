const KIND_LABEL = {
  team: 'team / squad row',
  individual: 'individual award',
  recognition: 'recognition',
  nomination: 'nomination / shortlist',
  record: 'record / statistical feat',
  'youth-team': 'youth team honour',
  'other-team': 'other team honour',
};

export function honourName(honour = {}) {
  return honour.competition || honour.label || honour.name || 'Honour';
}

export function honourYears(honour = {}) {
  if (Array.isArray(honour.seasons) && honour.seasons.length) return honour.seasons.join(', ');
  return honour.years || 'No season rows in the source';
}

export function honourKind(honour = {}) {
  if (honour.tier && KIND_LABEL[honour.tier]) return honour.tier;
  if (honour.scope === 'individual') return 'individual';
  if (honour.type === 'other') return 'other-team';
  return 'team';
}

export function honourKindLabel(honour = {}) {
  return KIND_LABEL[honourKind(honour)] || 'team / squad row';
}

export function summariseHonours(honours = []) {
  const summary = {
    rows: honours.length,
    teamRows: 0,
    teamTitles: 0,
    individualRows: 0,
    individualAwards: 0,
    recognitionRows: 0,
    nominationRows: 0,
    otherRows: 0,
    recordRows: 0,
    youthTeamRows: 0,
    managerRows: 0,
    managerTitles: 0,
  };
  for (const honour of honours) {
    const kind = honourKind(honour);
    const count = Number(honour.count) || 1;
    if (honour.capacity === 'manager') {
      summary.managerRows += 1;
      summary.managerTitles += count;
      continue;
    }
    if (kind === 'team') {
      summary.teamRows += 1;
      summary.teamTitles += count;
    } else if (kind === 'individual') {
      summary.individualRows += 1;
      summary.individualAwards += count;
    } else if (kind === 'recognition') {
      summary.recognitionRows += 1;
    } else if (kind === 'nomination') {
      summary.nominationRows += 1;
    } else if (kind === 'record') {
      summary.recordRows += 1;
    } else if (kind === 'youth-team') {
      summary.youthTeamRows += 1;
    } else {
      summary.otherRows += 1;
    }
  }
  return summary;
}

export function sortHonours(honours = []) {
  const order = { team: 0, individual: 1, 'other-team': 2, recognition: 3, nomination: 4, record: 5, 'youth-team': 6 };
  return [...honours].sort((a, b) => {
    const kind = (order[honourKind(a)] ?? 5) - (order[honourKind(b)] ?? 5);
    if (kind) return kind;
    return (Number(b.count) || 0) - (Number(a.count) || 0) || honourName(a).localeCompare(honourName(b));
  });
}
