const people = [
    { name: "Mikuben", image: "bagu1.png" },
    { name: "Hagyjuk inkább", image: "bubu.png" },
    { name: "szep", image: "csorba.png" },
    { name: "grincs", image: "dave.png" },
    { name: "Jeges Zsolti", image: "varadi.jpg" },
    { name: "casual gazi", image: "gazi.png" },
    { name: "menő manó", image: "geri.png" },
    { name: "Homi Ledi", image: "levi1.png" },
    { name: "Nazi", image: "peti.png" },
    { name: "ho ember", image: "regi.png" },
    { name: "fidesz", image: "zeteny.png" },
];

let currentIndex = 0;
let ratings = [];
let currentStarRating = 0;

const personImage = document.getElementById('person-image');
const personName = document.getElementById('person-name');
const submitBtn = document.getElementById('submit-btn');
const ratedCount = document.getElementById('rated-count');
const progressFill = document.getElementById('progress-fill');
const cardContainer = document.getElementById('card-container');
const ratingSection = document.getElementById('rating-section');
const resultsSection = document.getElementById('results-section');
const resultsContainer = document.getElementById('results-container');
const restartBtn = document.getElementById('restart-btn');
const currentCard = document.getElementById('current-card');

const sliders = {
    looks: document.getElementById('looks'),
    performance: document.getElementById('performance'),
    potential: document.getElementById('potential'),
    personality: document.getElementById('personality'),
    humor: document.getElementById('humor'),
    intelligence: document.getElementById('intelligence')
};

const sliderValues = {
    looks: document.getElementById('looks-value'),
    performance: document.getElementById('performance-value'),
    potential: document.getElementById('potential-value'),
    personality: document.getElementById('personality-value'),
    humor: document.getElementById('humor-value'),
    intelligence: document.getElementById('intelligence-value')
};

const stars = document.querySelectorAll('.star');

function initSliders() {
    Object.keys(sliders).forEach(key => {
        sliders[key].addEventListener('input', (e) => {
            sliderValues[key].textContent = e.target.value;
        });
    });
}

function initStars() {
    stars.forEach(star => {
        star.addEventListener('click', () => {
            const rating = parseInt(star.dataset.rating);
            currentStarRating = rating;
            updateStars(rating);
        });

        star.addEventListener('mouseenter', () => {
            const rating = parseInt(star.dataset.rating);
            updateStars(rating);
        });
    });

    document.querySelector('.stars').addEventListener('mouseleave', () => {
        updateStars(currentStarRating);
    });
}

function updateStars(rating) {
    stars.forEach(star => {
        const starRating = parseInt(star.dataset.rating);
        if (starRating <= rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

function loadPerson() {
    if (currentIndex < people.length) {
        const person = people[currentIndex];
        personName.textContent = person.name;
        personImage.src = person.image;
        personImage.alt = person.name;

        resetRatings();
        updateProgress();
    } else {
        showResults();
    }
}

function resetRatings() {
    Object.keys(sliders).forEach(key => {
        sliders[key].value = 5;
        sliderValues[key].textContent = '5';
    });
    currentStarRating = 0;
    updateStars(0);
}

function updateProgress() {
    ratedCount.textContent = currentIndex + 1;
    const percentage = ((currentIndex + 1) / people.length) * 100;
    progressFill.style.width = percentage + '%';
}

function submitRating() {
    if (currentStarRating === 0) {
        alert('Kérlek adj csillagos értékelést is');
        return;
    }

    submitBtn.disabled = true;

    const rating = {
        person: people[currentIndex].name,
        looks: parseInt(sliders.looks.value),
        performance: parseInt(sliders.performance.value),
        potential: parseInt(sliders.potential.value),
        personality: parseInt(sliders.personality.value),
        humor: parseInt(sliders.humor.value),
        intelligence: parseInt(sliders.intelligence.value),
        stars: currentStarRating
    };

    ratings.push(rating);

    currentCard.classList.add('swipe-right');

    setTimeout(() => {
        currentCard.classList.remove('swipe-right');
        currentIndex++;
        loadPerson();
        submitBtn.disabled = false;
    }, 500);
}

function showResults() {
    cardContainer.style.display = 'none';
    ratingSection.style.display = 'none';
    resultsSection.style.display = 'block';

    resultsContainer.innerHTML = '';

    ratings.sort((a, b) => b.stars - a.stars).forEach((rating, index) => {
        const person = people.find(p => p.name === rating.person);

        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';
        resultItem.style.animationDelay = `${index * 0.05}s`;

        const starsHtml = '★'.repeat(rating.stars) + '☆'.repeat(5 - rating.stars);

        resultItem.innerHTML = `
            <div class="result-rank">${index + 1}</div>
            <div class="result-image">
                <img src="${person.image}" alt="${rating.person}">
            </div>
            <h3>${rating.person}</h3>
            <div class="result-stars">${starsHtml}</div>
            <div class="result-details">
                <div class="result-detail">Kinézet: ${rating.looks}/10</div>
                <div class="result-detail">Teljesítmény: ${rating.performance}/10</div>
                <div class="result-detail">Potenciál: ${rating.potential}/10</div>
                <div class="result-detail">Személyiség: ${rating.personality}/10</div>
                <div class="result-detail">Humorérzék: ${rating.humor}/10</div>
                <div class="result-detail">Intelligencia: ${rating.intelligence}/10</div>
            </div>
        `;

        resultsContainer.appendChild(resultItem);
    });
}

function restart() {
    currentIndex = 0;
    ratings = [];
    currentStarRating = 0;

    cardContainer.style.display = 'block';
    ratingSection.style.display = 'block';
    resultsSection.style.display = 'none';

    loadPerson();
}

submitBtn.addEventListener('click', submitRating);
restartBtn.addEventListener('click', restart);

initSliders();
initStars();
loadPerson();
