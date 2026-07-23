// NEW FILE: scripts/favorites-page.js
// Renders favorites on favorites.html and allows removal

document.addEventListener('DOMContentLoaded', function() {
  const favTeamsDiv = document.getElementById('favoriteTeams');
  const favPlayersDiv = document.getElementById('favoritePlayers');
  const favs = window.Favorites.getFavorites();

  // Render favorite teams
  favTeamsDiv.innerHTML = '';
  (window.mlbTeams || []).forEach(team => {
    if (favs.teams.includes(team.abbr)) {
      const card = document.createElement('div');
      card.className = 'favorite-card';
      card.innerHTML = `
        <span class="favorite-title">${team.name}</span>
        <span class="favorite-meta">${team.city} &mdash; ${team.division}</span>
        <button class="remove-btn" title="Remove" data-type="team" data-id="${team.abbr}">&times;</button>
      `;
      favTeamsDiv.appendChild(card);
    }
  });

  // Render favorite players
  favPlayersDiv.innerHTML = '';
  (window.PLAYERS || []).forEach(player => {
    if (favs.players.includes(player.name)) {
      const card = document.createElement('div');
      card.className = 'favorite-card';
      card.innerHTML = `
        <span class="favorite-title">${player.name}</span>
        <span class="favorite-meta">${player.team} &mdash; ${player.position}</span>
        <span class="favorite-stats">AVG: ${player.stats.avg} | HR: ${player.stats.hr} | RBI: ${player.stats.rbi}</span>
        <button class="remove-btn" title="Remove" data-type="player" data-id="${player.name}">&times;</button>
      `;
      favPlayersDiv.appendChild(card);
    }
  });

  // Remove favorite handler
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.onclick = function() {
      window.Favorites && window.Favorites.removeFavorite(this.getAttribute('data-type'), this.getAttribute('data-id'));
      this.parentElement.remove();
    };
  });
});
