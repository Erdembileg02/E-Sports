
// =====================================
// 1. GAME SLIDER
// =====================================

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const gameTitle = document.getElementById("game-title");
const gameDescription = document.getElementById("game-description");
const gameGenre = document.getElementById("game-genre");
const gameMode = document.getElementById("game-mode");
const gameDeveloper = document.getElementById("game-developer");

const games = [
    {
        title: "COUNTER-STRIKE 2",
        description: "Experience intense tactical battles in the world's most competitive FPS game.",
        genre: "FPS",
        mode: "5 VS 5",
        developer: "VALVE"
    },
    {
        title: "MOBILE LEGENDS",
        description: "Build your team, master your heroes and dominate the battlefield.",
        genre: "MOBA",
        mode: "5 VS 5",
        developer: "MOONTON"
    },
    {
        title: "VALORANT",
        description: "Combine precise gunplay with unique abilities and tactical team strategies.",
        genre: "FPS",
        mode: "5 VS 5",
        developer: "RIOT GAMES"
    },
    {
        title: "DOTA 2",
        description: "Choose your hero, develop your strategy and fight for victory.",
        genre: "MOBA",
        mode: "5 VS 5",
        developer: "VALVE"
    }
];

let currentIndex = 0;
let autoSlide;

function showSlide(index) {

    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentIndex);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
    });

    gameTitle.textContent = games[currentIndex].title;
    gameDescription.textContent = games[currentIndex].description;
    gameGenre.textContent = games[currentIndex].genre;
    gameMode.textContent = games[currentIndex].mode;
    gameDeveloper.textContent = games[currentIndex].developer;
}

// NEXT BUTTON

document.getElementById("next").addEventListener("click", () => {
    showSlide(currentIndex + 1);
    startAutoSlide();
});

// PREVIOUS BUTTON

document.getElementById("prev").addEventListener("click", () => {
    showSlide(currentIndex - 1);
    startAutoSlide();
});

// DOTS

dots.forEach((dot) => {

    dot.addEventListener("click", () => {

        showSlide(Number(dot.dataset.index));

        startAutoSlide();

    });

});

// AUTO SLIDER

function startAutoSlide() {

    clearInterval(autoSlide);

    autoSlide = setInterval(() => {

        showSlide(currentIndex + 1);

    }, 5000);

}

startAutoSlide();


// =====================================
// 2. TOURNAMENT DETAILS
// =====================================

const modal = document.getElementById("modal");

const closeButton = document.getElementById("chase");

const detailButtons = document.querySelectorAll(".cards a");

const tournamentData = [

    {
        game: "COUNTER-STRIKE 2",
        title: "CS2 Winter Championship",
        description: "Compete against the best teams and fight for victory in this exciting Counter-Strike 2 tournament.",
        date: "Jan 15, 2027",
        prize: "$10,000",
        teams: "16 Teams"
    },

    {
        game: "VALORANT",
        title: "Valorant Champions Cup",
        description: "Show your skills, master your agents and dominate the battlefield.",
        date: "Jan 22, 2027",
        prize: "$5,000",
        teams: "12 Teams"
    },

    {
        game: "DOTA 2",
        title: "Dota 2 Winter Clash",
        description: "Choose your heroes, build your strategy and compete for the championship.",
        date: "Feb 05, 2027",
        prize: "$8,000",
        teams: "8 Teams"
    },

    {
        game: "MOBILE LEGENDS",
        title: "MCT SEA 2026",
        description: "Join the competition and prove your team's strength in Mobile Legends.",
        date: "Dec 09, 2026",
        prize: "$50,000",
        teams: "12 Teams"
    }

];


// OPEN DETAILS

detailButtons.forEach((button, index) => {

    button.addEventListener("click", (event) => {

        event.preventDefault();

        const data = tournamentData[index];

        document.getElementById("gama").textContent = data.game;

        document.getElementById("title").textContent = data.title;

        document.getElementById("description").textContent = data.description;

        document.getElementById("date").textContent = data.date;

        document.getElementById("prize").textContent = data.prize;

        document.getElementById("teams").textContent = data.teams;

        modal.classList.add("show");

    });

});


// CLOSE BUTTON

closeButton.addEventListener("click", () => {

    modal.classList.remove("show");

});


// CLICK OUTSIDE TO CLOSE

modal.addEventListener("click", (event) => {

    if (event.target === modal) {

        modal.classList.remove("show");

    }

});


// ESCAPE KEY TO CLOSE

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        modal.classList.remove("show");

    }

});
