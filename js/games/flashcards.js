
const FlashcardGame = {

    deck: [],

    currentCard: null,

    known: 0,
    practice: 0,

    start() {

        this.deck = [...WORD_BANK];

        this.known = 0;
        this.practice = 0;

        this.shuffle();

        this.updateStats();

        document.getElementById("progress-bar").style.width = "0%";

        this.nextCard();
    },


    // Shuffle the word bank

    shuffle() {

        for (let i = this.deck.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [this.deck[i], this.deck[j]] =
            [this.deck[j], this.deck[i]];

        }

    },


    // Display the next card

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


    // Flip card to reveal English

    reveal() {

        document.getElementById("card-inner")
            .classList.add("is-flipped");

    },


    // Mark as known

    markKnown() {

        this.known++;

        this.updateStats();

        this.nextCard();

    },


    // Mark for additional practice

    markPractice() {

        this.practice++;

        this.updateStats();

        this.nextCard();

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
            `Card ${completed} of ${total}`;

        document.getElementById("remaining-count").textContent =
            `${this.deck.length} remaining`;

        document.getElementById("progress-bar").style.width =
            `${(completed / total) * 100}%`;

    },


    // Finish the round

    finish() {

        document.getElementById("flashcard").classList.add("hidden");

        document.getElementById("progress-area").classList.add("hidden");

        document.getElementById("completion-message")
            .classList.remove("hidden");

        document.getElementById("completion-message")
            .querySelector("p").textContent =
            `You knew ${this.known} words and marked ${this.practice} for practice.`;

    }

};
