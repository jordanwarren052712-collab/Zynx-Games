const games = [
  {
    name: "Idle Breakout",
    thumbnail: "https://games.crazygames.com/en_US/idle-breakout/1/cover-512x384.webp",
    embed: "https://games.crazygames.com/en_US/idle-breakout/index.html"
  },
  {
    name: "Geometry Dash",
    thumbnail: "https://html5gameshq.com/thumb/geometry-dash.jpg",
    embed: "https://html5gameshq.com/iframed/geometry-dash"
  }
];

const carousel = document.getElementById('carousel');
const gameFrame = document.getElementById('gameFrame');

games.forEach((g, idx) => {
  const card = document.createElement('div');
  card.className = 'game-card';
  card.innerHTML = `<img src="${g.thumbnail}" alt="${g.name}"><p>${g.name}</p>`;
  card.addEventListener('click', () => {
    gameFrame.src = g.embed;
  });
  carousel.appendChild(card);
  if (idx === 0) gameFrame.src = g.embed;
});
