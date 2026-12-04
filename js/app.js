
const gameSection = document.getElementById("flashcard-game");

const exitButton = document.getElementById("exit-game");
const hintButton = document.getElementById("hint-button");

const previousButton = document.getElementById("previous-card");
const nextButton = document.getElementById("next-card");

const stockPile = document.getElementById("stock-pile");
const playingCard = document.getElementById("playing-card");

const rightButton = document.getElementById("right-button");
const wrongButton = document.getElementById("wrong-button");

const restartButton = document.getElementById("restart-game");


// INITIALISE GAME.

FlashcardGame.start();


// EXIT GAME.

exitButton.addEventListener("click", () => {

    if (confirm("Exit your vocabulary deck?")) {
        window.location.href = "#";
    }

});


// HINT.

hintButton.addEventListener("click", () => {
    FlashcardGame.toggleHint();
});


// PREVIOUS.

previousButton.addEventListener("click", () => {
    FlashcardGame.previous();
});


// NEXT.

nextButton.addEventListener("click", () => {
    FlashcardGame.next();
});


// DRAW FROM STOCK.

stockPile.addEventListener("click", () => {
    FlashcardGame.draw();
});


// CLICK ACTIVE CARD TO DRAW NEXT.

playingCard.addEventListener("click", () => {
    FlashcardGame.draw();
});


// SORT INTO GOT IT.

rightButton.addEventListener("click", () => {
    FlashcardGame.sort("known");
});


// SORT INTO NEEDS PRACTICE.

wrongButton.addEventListener("click", () => {
    FlashcardGame.sort("practice");
});


// RESTART GAME.

restartButton.addEventListener("click", () => {

    gameSection.classList.remove("finished");

    document.getElementById("completion-message")
        .classList.add("hidden");

    FlashcardGame.start();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
