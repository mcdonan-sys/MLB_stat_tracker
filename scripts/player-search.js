// NEW FILE: scripts/player-search.js
// Handles player search and rendering for players.html

document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('playerSearchInput');
  const playerList = document.getElementById('playerList');

  function renderPlayers(players) {
    playerList.innerHTML = '';
    if (!players.length) {
      playerList.innerHTML = '<div style="color:#888;padding:1.2rem;">No players found.</div>';
      return;
    }
    players.forEach(player => {
      const card = document.createElement('div');
      card.className = 'player-card';
      card.innerHTML = `
        <div class="player-info">
          <span class="player-name">${player.name}</span>
          <span class="player-team">${player.team}</span>
          <span class="player-pos">${player.position}</span>
          <span class="player-stats">AVG: ${player.stats.avg} | HR: ${player.stats.hr} | RBI: ${player.stats.rbi}</span>
        </div>
        <button class="favorite-btn" title="Favorite" data-type="player" data-id="${player.name}">&#11088;</button>
      `;
      playerList.appendChild(card);
    });
    // Attach favorite button listeners
    document.querySelectorAll('.favorite-btn').forEach(btn => {
      btn.onclick = function() {
        window.Favorites && window.Favorites.toggleFavorite('player', this.getAttribute('data-id'));
        this.classList.toggle('favorited');
      };
    });
  }

  // Initial render
  renderPlayers(window.PLAYERS || []);

  // Search filter
  searchInput.addEventListener('input', function(e) {
    const filter = e.target.value.toLowerCase();
    const filtered = (window.PLAYERS || []).filter(player =>
      player.name.toLowerCase().includes(filter) ||
      player.team.toLowerCase().includes(filter) ||
      player.position.toLowerCase().includes(filter)
    );
    renderPlayers(filtered);
  });
});
