
const startButton = document.getElementById("start-flashcards");
const exitButton = document.getElementById("exit-game");

const gameSection = document.getElementById("flashcard-game");
const gamesSection = document.getElementById("games");

startButton.addEventListener("click", () => {

    gamesSection.classList.add("hidden");
    gameSection.classList.remove("hidden");

    resetScreen();
    FlashcardGame.start();

    gameSection.scrollIntoView({
        behavior: "smooth"
    });
});

exitButton.addEventListener("click", () => {

    gameSection.classList.add("hidden");
    gamesSection.classList.remove("hidden");

    gamesSection.scrollIntoView({
        behavior: "smooth"
    });
});

document.getElementById("reveal-answer")
    .addEventListener("click", () => {
        FlashcardGame.reveal();
    });

document.getElementById("known-btn")
    .addEventListener("click", () => {
        FlashcardGame.markKnown();
    });

document.getElementById("practice-btn")
    .addEventListener("click", () => {
        FlashcardGame.markPractice();
    });

document.getElementById("restart-game")
    .addEventListener("click", () => {

        resetScreen();
        FlashcardGame.start();
    });


function resetScreen() {

    document.querySelector(".flashcard")
        .classList.remove("hidden");

    document.getElementById("progress-area")
        .classList.remove("hidden");

    document.getElementById("completion-message")
        .classList.add("hidden");
}

