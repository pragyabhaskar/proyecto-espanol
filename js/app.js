
const startButton = document.getElementById("start-flashcards");

const exitButton = document.getElementById("exit-game");

const gameSection = document.getElementById("flashcard-game");

const gamesSection = document.getElementById("games");


// Start flashcard game

startButton.addEventListener("click", () => {

    gamesSection.classList.add("hidden");

    gameSection.classList.remove("hidden");

    resetScreen();

    FlashcardGame.start();

    gameSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// Exit game

exitButton.addEventListener("click", () => {

    gameSection.classList.add("hidden");

    gamesSection.classList.remove("hidden");

    gamesSection.scrollIntoView({
        behavior: "smooth"
    });

});


// Reveal English answer

document.getElementById("reveal-answer")
    .addEventListener("click", () => {

        FlashcardGame.reveal();

    });


// Known

document.getElementById("known-btn")
    .addEventListener("click", () => {

        FlashcardGame.markKnown();

    });


// Needs practice

document.getElementById("practice-btn")
    .addEventListener("click", () => {

        FlashcardGame.markPractice();

    });


// Restart

document.getElementById("restart-game")
    .addEventListener("click", () => {

        resetScreen();

        FlashcardGame.start();

    });


// Reset the interface

function resetScreen() {

    document.getElementById("flashcard")
        .classList.remove("hidden");

    document.getElementById("card-inner")
        .classList.remove("is-flipped");

    document.querySelector(".deck-info")
        .classList.remove("hidden");

    document.querySelector(".progress-track")
        .classList.remove("hidden");

    document.querySelector(".stats")
        .classList.remove("hidden");

    document.getElementById("completion-message")
        .classList.add("hidden");

}
