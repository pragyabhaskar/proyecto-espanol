
const gameSection = document.getElementById("flashcard-game");
const gamesSection = document.getElementById("games");

const startButton = document.getElementById("start-flashcards");
const exitButton = document.getElementById("exit-game");
const hintButton = document.getElementById("hint-button");

const previousButton = document.getElementById("previous-card");
const nextButton = document.getElementById("next-card");

const stockPile = document.getElementById("stock-pile");
const playingCard = document.getElementById("playing-card");

const rightButton = document.getElementById("right-button");
const wrongButton = document.getElementById("wrong-button");

const restartButton = document.getElementById("restart-game");


// OPEN GAME

startButton.addEventListener("click", () => {

    gamesSection.classList.add("hidden");

    gameSection.classList.remove("hidden", "finished");

    document.getElementById("completion-message")
        .classList.add("hidden");

    FlashcardGame.start();

    gameSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// EXIT GAME

exitButton.addEventListener("click", () => {

    gameSection.classList.add("hidden", "finished");

    document.getElementById("completion-message")
        .classList.add("hidden");

    gamesSection.classList.remove("hidden");

    gamesSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// SHOW / HIDE ENGLISH HINT

hintButton.addEventListener("click", () => {
    FlashcardGame.toggleHint();
});


// PREVIOUS CARD

previousButton.addEventListener("click", () => {
    FlashcardGame.previous();
});


// NEXT CARD

nextButton.addEventListener("click", () => {
    FlashcardGame.next();
});


// DRAW FROM STOCK DECK

stockPile.addEventListener("click", () => {
    FlashcardGame.draw();
});


// CLICK CURRENT CARD TO DRAW NEXT

playingCard.addEventListener("click", () => {
    FlashcardGame.draw();
});


// SORT: GOT IT

rightButton.addEventListener("click", () => {
    FlashcardGame.sort("known");
});


// SORT: NEEDS PRACTICE

wrongButton.addEventListener("click", () => {
    FlashcardGame.sort("practice");
});


// RESTART DECK

restartButton.addEventListener("click", () => {

    gameSection.classList.remove("finished");

    document.getElementById("completion-message")
        .classList.add("hidden");

    FlashcardGame.start();

    gameSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});
