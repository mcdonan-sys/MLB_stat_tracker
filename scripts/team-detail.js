// NEW FILE: scripts/team-detail.js
// Handles rendering of the Team Detail Page

// Helper: Get team name from URL
function getTeamFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get('team');
}

function renderTeamHero(team) {
  const hero = document.getElementById('teamHero');
  if (!team) {
    hero.innerHTML = `<div class="team-detail-hero-inner"><h2>Team not found</h2></div>`;
    return;
  }
  hero.innerHTML = `
    <div class="team-detail-hero-inner">
      <div class="team-logo-wrapper" style="width:90px;height:90px;margin-bottom:1rem;">
        <img src="https://a.espncdn.com/i/teamlogos/mlb/500/${team.abbr}.png" alt="${team.name} Logo" style="width:80px;height:80px;object-fit:contain;background:#fff;" />
      </div>
      <h2 style="font-size:2rem;font-weight:800;margin-bottom:0.3rem;">${team.name}</h2>
      <div class="team-division-label" style="font-size:1.1rem;">${team.city} &mdash; ${team.division}</div>
      <div class="team-record-label" style="font-size:1.1rem;margin-top:0.3rem;">Record: <strong>${team.record}</strong></div>
    </div>
  `;
}

function renderTeamStats(team) {
  const statsSection = document.getElementById('teamStats');
  if (!team) {
    statsSection.innerHTML = '';
    return;
  }
  statsSection.innerHTML = `
    <div class="team-stats-card">
      <h3>Team Stats</h3>
      <div class="team-stats-grid">
        <div><span>Runs</span><strong>${team.runs}</strong></div>
        <div><span>ERA</span><strong>${team.era}</strong></div>
        <div><span>Batting Avg</span><strong>${team.battingAvg}</strong></div>
      </div>
    </div>
  `;
}

function renderTeamRoster(team, players) {
  const rosterSection = document.getElementById('teamRoster');
  if (!team) {
    rosterSection.innerHTML = '';
    return;
  }
  const roster = players.filter(p => p.team === team.name).slice(0, 7);
  rosterSection.innerHTML = `
    <div class="team-roster-card">
      <h3>Roster Preview</h3>
      <div class="team-roster-list">
        ${roster.map(player => `
          <div class="roster-player">
            <span class="roster-player-name">${player.name}</span>
            <span class="roster-player-pos">${player.position}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// Main render
window.addEventListener('DOMContentLoaded', function() {
  // Use window.team if set by team.html, otherwise fallback
  let team = window.team;
  if (!team) {
    // fallback for direct access or old links
    const params = new URLSearchParams(window.location.search);
    const teamAbbr = params.get('team');
    if (typeof mlbTeams !== 'undefined') {
      team = mlbTeams.find(t => t.abbr === teamAbbr);
    }
  }
  renderTeamHero(team);
  renderTeamStats(team);
  renderTeamRoster(team, PLAYERS);
});
