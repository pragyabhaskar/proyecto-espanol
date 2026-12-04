
const FlashcardGame = {

    deck: [],
    currentCard: null,

    known: 0,
    practice: 0,

    busy: false,

    start() {

        this.deck = [...WORD_BANK];

        this.known = 0;
        this.practice = 0;
        this.busy = false;

        this.shuffle();

        this.updateStats();

        document.getElementById("progress-bar").style.width = "0%";

        this.nextCard();

    },


    // Shuffle cards randomly

    shuffle() {

        for (let i = this.deck.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [this.deck[i], this.deck[j]] =
            [this.deck[j], this.deck[i]];

        }

    },


    // Display a new card

    nextCard() {

        const inner = document.getElementById("card-inner");

        inner.classList.remove("is-flipped");

        if (this.deck.length === 0) {

            this.finish();

            return;

        }

        this.currentCard = this.deck.pop();

        document.getElementById("spanish-word").textContent =
            this.currentCard.spanish;

        document.getElementById("english-word").textContent =
            this.currentCard.english;

        this.updateProgress();

    },


    // Flip the card

    reveal() {

        if (this.busy) return;

        document.getElementById("card-inner")
            .classList.add("is-flipped");

    },


    // Move to the next card

    advance() {

        if (this.busy) return;

        this.busy = true;

        const flashcard = document.getElementById("flashcard");

        flashcard.classList.add("card-dealing");

        setTimeout(() => {

            flashcard.classList.remove("card-dealing");

            this.nextCard();

            this.busy = false;

        }, 350);

    },


    // Mark as known

    markKnown() {

        this.known++;

        this.updateStats();

        this.advance();

    },


    // Mark for revision

    markPractice() {

        this.practice++;

        this.updateStats();

        this.advance();

    },


    // Update statistics

    updateStats() {

        document.getElementById("known-count").textContent =
            this.known;

        document.getElementById("practice-count").textContent =
            this.practice;

    },


    // Update progress

    updateProgress() {

        const total = WORD_BANK.length;

        const completed = total - this.deck.length;

        document.getElementById("card-count").textContent =
            `${String(completed).padStart(2, "0")} / ${total}`;

        document.getElementById("remaining-count").textContent =
            `${this.deck.length} cards left`;

        document.getElementById("progress-bar").style.width =
            `${(completed / total) * 100}%`;

    },


    // Finish the deck

    finish() {

        document.getElementById("flashcard")
            .classList.add("hidden");

        document.querySelector(".deck-info")
            .classList.add("hidden");

        document.querySelector(".progress-track")
            .classList.add("hidden");

        document.querySelector(".stats")
            .classList.add("hidden");

        document.getElementById("completion-message")
            .classList.remove("hidden");

        document.getElementById("final-known").textContent =
            this.known;

        document.getElementById("final-practice").textContent =
            this.practice;

    }

};
