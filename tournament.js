
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const title = document.getElementById("game-title");
const description = document.getElementById("game-description");
const genre = document.getElementById("game-genre");
const mode = document.getElementById("game-mode");
const developer = document.getElementById("game-developer");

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

// CHANGE SLIDE

function showSlide(index) {

    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentIndex);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
    });

    // CHANGE GAME INFORMATION

    title.textContent = games[currentIndex].title;

    description.textContent = games[currentIndex].description;

    genre.textContent = games[currentIndex].genre;

    mode.textContent = games[currentIndex].mode;

    developer.textContent = games[currentIndex].developer;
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


// DOT BUTTONS

dots.forEach((dot) => {

    dot.addEventListener("click", () => {

        showSlide(Number(dot.dataset.index));

        startAutoSlide();

    });

});


// AUTO SLIDE

function startAutoSlide() {

    clearInterval(autoSlide);

    autoSlide = setInterval(() => {

        showSlide(currentIndex + 1);

    }, 5000);

}

startAutoSlide();
