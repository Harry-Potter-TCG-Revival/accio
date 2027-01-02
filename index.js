import { cards } from './cards.js';

function loadCardImage(imgElement, fileName) {

    const folders = ['cardimages', 'cardimages2', 'cardimages3'];
    let index = 0;

    function tryNext() {

        if (index < folders.length) {
            imgElement.src = folders[index] + '/' + fileName;
            index++;
        } else {
            imgElement.onerror = null;
            imgElement.src = 'images/card-back@3x.png';
        }

    }

    imgElement.onerror = tryNext;

    tryNext();
}

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('Home_Page_Search_Bar');
    const searchString = document.getElementById('search_input');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        const StringValue = searchString.value.trim().toLowerCase();
        const url = `Search_Display.html?search=${encodeURIComponent(StringValue)}`;
        window.location.href = url;
    });

    // Function to animate floating cards
    const floatingCards = document.querySelectorAll('.Floating_Card');

    // Select random cards
    const randomCards = selectRandomCards(cards, floatingCards.length);

    // Update floating cards with random images and add click event listeners
    floatingCards.forEach((cardElement, index) => {
        const card = randomCards[index];
        const cardName = card.name;
        
        // Add 'horizontal' class if the card has the horizontal property set to true
        if (card.horizontal) {
            cardElement.classList.add('horizontal');
        }
        
        img = cardElement.querySelector('img').src;
        
        loadCardImage(img, card.imgSrc);

        cardElement.addEventListener('click', function() {
            const url = `Card_Display.html?card=${encodeURIComponent(cardName)}`;
            window.location.href = url;
        });
    });

    function animateFloatingCard(card) {
        const duration = Math.random() * 5 + 5; // Random duration between 5s and 10s
        const delay = Math.random() * 2; // Random delay between 0s and 2s

        card.style.animation = `float ${duration}s ease-in-out ${delay}s infinite alternate`;
    }

    floatingCards.forEach(card => {
        animateFloatingCard(card);
    });
});

function selectRandomCards(cards, numberOfCards) {
    const shuffled = cards.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, numberOfCards);
}

//code for rotating backgrounds
document.addEventListener('DOMContentLoaded', function () {
  const homeBackground = document.getElementById('Home_Background');

  // List your background images inside your Images/backgrounds/ folder
  const backgrounds = [
    'Images/backgrounds/backgroundHOS.png',
    'Images/backgrounds/backgroundPOA.png',
    'Images/backgrounds/backgroundHOS.png'
  ];

  if (homeBackground && backgrounds.length > 0) {
    const randomIndex = Math.floor(Math.random() * backgrounds.length);
    homeBackground.style.backgroundImage = `url('${backgrounds[randomIndex]}')`;
  }
});

