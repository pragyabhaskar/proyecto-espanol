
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
        this.nextCard();
        this.updateStats();
    },

    // Randomise the word order
    shuffle() {

        for (let i = this.deck.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [this.deck[i], this.deck[j]] =
            [this.deck[j], this.deck[i]];
        }
    },

    // Display next word
    nextCard() {

        if (this.deck.length === 0) {
            this.finish();
            return;
        }

        this.currentCard = this.deck.pop();

        document.getElementById("english-word")
            .textContent = this.currentCard.english;

        document.getElementById("spanish-word")
            .textContent = this.currentCard.spanish;

        document.getElementById("answer-area")
            .classList.add("hidden");

        document.getElementById("rating-buttons")
            .classList.add("hidden");

        document.getElementById("reveal-answer")
            .classList.remove("hidden");

        this.updateProgress();
    },

    // Reveal Spanish translation
    reveal() {

        document.getElementById("answer-area")
            .classList.remove("hidden");

        document.getElementById("rating-buttons")
            .classList.remove("hidden");

        document.getElementById("reveal-answer")
            .classList.add("hidden");
    },

    // User knows the answer
    markKnown() {

        this.known++;
        this.updateStats();
        this.nextCard();
    },

    // User needs more practice
    markPractice() {

        this.practice++;
        this.updateStats();
        this.nextCard();
    },

    updateStats() {

        document.getElementById("known-count")
            .textContent = this.known;

        document.getElementById("practice-count")
            .textContent = this.practice;
    },

    updateProgress() {

        const total = WORD_BANK.length;
        const completed = total - this.deck.length;

        document.getElementById("card-count")
            .textContent = `Card ${completed} of ${total}`;

        document.getElementById("remaining-count")
            .textContent = `${this.deck.length} remaining`;

        document.getElementById("progress-bar")
            .style.width = `${(completed / total) * 100}%`;
    },

    finish() {

        document.getElementById("flashcard-game")
            .querySelector(".flashcard")
            .classList.add("hidden");

        document.getElementById("progress-area")
            .classList.add("hidden");

        document.getElementById("completion-message")
            .classList.remove("hidden");

        document.getElementById("progress-bar").style.width = "100%";

       document.getElementById("card-count").textContent =
      `Card ${WORD_BANK.length} of ${WORD_BANK.length}`;
    }
};

