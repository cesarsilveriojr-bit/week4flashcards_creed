// Creed Flash Card Script

// DOM
const container = document.getElementById('card-container'); // main grid container

// creed array
const creeds = [
    { 
        name: 'Passion',
        desc: 'Swift and aggressive gameplay, emphasizing relentless pressure and damage.',
        img: 'assets/Creed-Passion Gem Emblem.png'
    },
    {
        name: 'Knowledge',
        desc: 'Manipulates and manages the game state through precision and foresight.',
        img: 'assets/Creed-Knowledge Gem Emblem.png'
    },
    {
        name: 'Justice',
        desc: 'Wields the proverbial shield and sword; steady deployment of threats and answers.',
        img: 'assets/Creed-Justice Gem Emblem.png'
    },
    {
        name: 'Hope',
        desc: 'Focuses on growth and resource acceleration to bring out powerful tools and heroes.',
        img: 'assets/Creed-Hope Gem Emblem.png'
    },
    {
        name: 'Balance',
        desc: 'Controls pace, delays aggression, and shifts initiative with efficiency.',
        img: 'assets/Creed-Balance Gem Emblem.png'
    },
    {
        name: 'Spirit',
        desc: 'Weaves multiple effects into complex and powerful sequences.',
        img: 'assets/Creed-Spirit Gem Emblem.png' },
    {
        name: 'Devotion',
        desc: 'Adapts and empowers other Creeds; bridges gaps and enhances synergy.',
        img: 'assets/Creed-Devotion Gem Emblem.png'
    }
];

// render function
function renderCards() {
  container.innerHTML = ''; // clear grid

  for (const creed of creeds) {
    // create elements
    const cardEl    = document.createElement('figure');
    const imageEl   = document.createElement('img');
    const captionEl = document.createElement('figcaption');
    const frontEl   = document.createElement('section');
    const backEl    = document.createElement('section');

    // add classes/attributes
    cardEl.className = 'card';
    cardEl.setAttribute('data-side', 'front');
    imageEl.className = 'creed-image';
    frontEl.className = 'card-front';
    backEl.className  = 'card-back';

    // add content
    imageEl.src = creed.img;
    frontEl.textContent = creed.name;
    backEl.textContent  = creed.desc;

    // html parent structure
    cardEl.appendChild(imageEl);
    cardEl.appendChild(captionEl);
    captionEl.appendChild(frontEl);
    captionEl.appendChild(backEl);
    container.appendChild(cardEl);

    // individual card flip
    cardEl.addEventListener('click', () => {
      const side = cardEl.getAttribute('data-side');
      const flip = (side === 'front') ? 'back' : 'front';
      cardEl.setAttribute('data-side', flip);
    });
  }
}

// key event listeners
// press Enter or Space to flip all cards
document.addEventListener('keydown', (key) => {
  if (key.code === 'Enter' || key.code === 'Space') {
    if (key.code === 'Space') key.preventDefault(); // prevent page scroll
    const cards = document.querySelectorAll('.card');
    for (const card of cards) {
      const side = card.getAttribute('data-side');
      const flip = (side === 'front') ? 'back' : 'front';
      card.setAttribute('data-side', flip);
    }
  }
});

// call function
renderCards();