// scripts/statsService.js
// Fetches real MLB team stats from the MLB Stats API and matches to mlbTeams

const MLBStatsService = {
  async fetchTeams() {
    const url = 'https://statsapi.mlb.com/api/v1/teams?sportId=1';
    try {
      const res = await fetch(url);
      const data = await res.json();
      return data.teams || [];
    } catch (e) {
      console.error('Failed to fetch MLB teams:', e);
      return [];
    }
  },

  async fetchStandings() {
    const url = 'https://statsapi.mlb.com/api/v1/standings?leagueId=103,104&season=2025';
    try {
      const res = await fetch(url);
      const data = await res.json();
      return data.records || [];
    } catch (e) {
      console.error('Failed to fetch MLB standings:', e);
      return [];
    }
  },

  matchTeams(apiTeams, mlbTeams) {
    const apiMap = {};
    for (const t of apiTeams) {
      if (t.abbreviation) {
        apiMap[t.abbreviation.toLowerCase()] = t;
      }
    }

    return mlbTeams.map(team => {
      const apiTeam = apiMap[team.abbr];
      return { ...team, apiTeam };
    });
  },

  matchStandings(apiStandings, mlbTeams) {
    const allTeams = [];
    for (const record of apiStandings) {
      if (record.teamRecords) {
        allTeams.push(...record.teamRecords);
      }
    }

    const standingsMap = {};
    for (const t of allTeams) {
      if (t.team && typeof t.team.id === 'number') {
        standingsMap[t.team.id] = t;
      }
    }

    return mlbTeams.map(team => {
      const standing = standingsMap[team.id];
      return { ...team, standing };
    });
  },

  async getTeamStats(team) {
    if (!team.standing) return null;

    const s = team.standing;

    const record = `${s.wins}-${s.losses}`;
    const winPct = s.winningPercentage || 'N/A';
    const runsScored =
      typeof s.runsScored !== 'undefined' ? s.runsScored : 'N/A';
    const runsAllowed =
      typeof s.runsAllowed !== 'undefined' ? s.runsAllowed : 'N/A';
    const runDiff =
      typeof s.runsScored !== 'undefined' && typeof s.runsAllowed !== 'undefined'
        ? s.runsScored - s.runsAllowed
        : 'N/A';
    const divisionRank = s.divisionRank || 'N/A';

    let battingAvg = 'N/A';
    let homeRuns = 'N/A';
    let era = 'N/A';
    let strikeouts = 'N/A';

    try {
      console.log('TEAM ID:', team.id);

      const statsUrl = `https://statsapi.mlb.com/api/v1/teams/${team.id}/stats?stats=season&group=hitting,pitching&season=2025`;
      const statsRes = await fetch(statsUrl);
      const data = await statsRes.json();

      console.log('FULL STATS DATA:', data);

      const hitting = data.stats?.find(
        statGroup => statGroup.group?.displayName?.toLowerCase() === 'hitting'
      );
      const pitching = data.stats?.find(
        statGroup => statGroup.group?.displayName?.toLowerCase() === 'pitching'
      );

      console.log('Hitting:', hitting);
      console.log('Pitching:', pitching);

      battingAvg = hitting?.splits?.[0]?.stat?.avg ?? 'N/A';
      homeRuns = hitting?.splits?.[0]?.stat?.homeRuns ?? 'N/A';
      era = pitching?.splits?.[0]?.stat?.era ?? 'N/A';
      strikeouts = pitching?.splits?.[0]?.stat?.strikeOuts ?? 'N/A';
    } catch (e) {
      console.error('Failed to fetch team stats for', team.id, e);
    }

    return {
      record,
      winPct,
      divisionRank,
      runDiff,
      runsScored,
      runsAllowed,
      battingAvg,
      homeRuns,
      era,
      strikeouts
    };
  }
};