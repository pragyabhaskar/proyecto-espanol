
const startButton = document.getElementById("start-flashcards");
const exitButton = document.getElementById("exit-game");

const gameSection = document.getElementById("flashcard-game");
const gamesSection = document.getElementById("games");


// OPEN GAME

startButton.addEventListener("click", () => {
    openGame();
});

function openGame() {
    gamesSection.classList.add("hidden");
    gameSection.classList.remove("hidden", "finished");

    document.getElementById("completion-message")
        .classList.add("hidden");

    FlashcardGame.start();

    gameSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// EXIT GAME

exitButton.addEventListener("click", () => {
    gameSection.classList.add("hidden");
    gamesSection.classList.remove("hidden");

    gameSection.scrollIntoView({
        behavior: "smooth"
    });
});


// HINT

document.getElementById("hint-button")
    .addEventListener("click", () => {
        FlashcardGame.toggleHint();
    });


// PREVIOUS AND NEXT

document.getElementById("previous-card")
    .addEventListener("click", () => {
        FlashcardGame.previous();
    });

document.getElementById("next-card")
    .addEventListener("click", () => {
        FlashcardGame.next();
    });


// CLICK THE STOCK DECK TO DRAW THE NEXT CARD

document.getElementById("stock-pile")
    .addEventListener("click", () => {
        FlashcardGame.draw();
    });


// SORT INTO PILES

document.getElementById("right-button")
    .addEventListener("click", () => {
        FlashcardGame.sort("known");
    });

document.getElementById("wrong-button")
    .addEventListener("click", () => {
        FlashcardGame.sort("practice");
    });


// RESTART

document.getElementById("restart-game")
    .addEventListener("click", () => {
        gameSection.classList.remove("finished");

        document.getElementById("completion-message")
            .classList.add("hidden");

        FlashcardGame.start();
    });

// Click the active card to draw the next card

document.getElementById("playing-card")
    .addEventListener("click", () => {
        FlashcardGame.draw();
    });
