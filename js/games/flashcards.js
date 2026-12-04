
const FlashcardGame = {

    deck: [],
    index: 0,
    status: {},
    hintOpen: false,

    start() {
        this.deck = [...WORD_BANK];
        this.index = 0;
        this.status = {};
        this.hintOpen = false;

        this.shuffle();
        this.render();
    },

    shuffle() {
        for (let i = this.deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [this.deck[i], this.deck[j]] =
            [this.deck[j], this.deck[i]];
        }
    },

    get current() {
        return this.deck[this.index];
    },

    render() {
        if (!this.current) return;

        const card = this.current;
        const cardNumber = this.index + 1;

        // Show only the Spanish word on the card.
        document.getElementById("spanish-word").textContent =
            card.spanish;

        document.getElementById("word-category").textContent =
            card.category;

        document.getElementById("card-number").textContent =
            String(cardNumber).padStart(2, "0");

        // Refresh the hidden hint for every new card.
        this.closeHint();

        // Update status message.
        const currentStatus = this.status[card.spanish];
        const instruction = document.getElementById("card-instruction");

        if (currentStatus === "known") {
            instruction.textContent = "✓ Already in your Got it pile";
        } else if (currentStatus === "practice") {
            instruction.textContent = "↻ Saved for more practice";
        } else {
            instruction.textContent = "Your next Spanish word awaits.";
        }

        // Progress.
        const total = this.deck.length;
        const completed = Object.keys(this.status).length;
        const remaining = total - completed;

        document.getElementById("card-count").textContent =
            `${String(cardNumber).padStart(2, "0")} / ${total}`;

        document.getElementById("remaining-count").textContent =
            `${remaining} cards remaining`;

        document.getElementById("stock-count").textContent =
            `${remaining} unsorted`;

        document.getElementById("progress-bar").style.width =
            `${(completed / total) * 100}%`;

        // Sorting pile totals.
        const known = Object.values(this.status)
            .filter(value => value === "known").length;

        const practice = Object.values(this.status)
            .filter(value => value === "practice").length;

        document.getElementById("known-count").textContent = known;
        document.getElementById("practice-count").textContent = practice;

        // Navigation buttons.
        document.getElementById("previous-card").disabled =
            this.index === 0;

        document.getElementById("next-card").disabled =
            this.index === total - 1;

        // Sorting buttons.
        this.updateSortingButtons();

        // Card arrival animation.
        const wrap = document.getElementById("current-card-wrap");

        wrap.classList.remove("card-arrive");
        void wrap.offsetWidth;
        wrap.classList.add("card-arrive");

        // Completion state.
        if (completed === total) {
            this.finish();
        }
    },

    updateSortingButtons() {
        const currentStatus = this.status[this.current.spanish];

        document.getElementById("right-button").disabled =
            currentStatus === "known";

        document.getElementById("wrong-button").disabled =
            currentStatus === "practice";
    },

    // SHOW / HIDE ENGLISH MEANING.

    toggleHint() {
        this.hintOpen = !this.hintOpen;

        const hint = document.getElementById("hint-content");
        const button = document.getElementById("hint-button");

        hint.classList.toggle("hidden", !this.hintOpen);

        if (this.hintOpen) {
            document.getElementById("hint-text").textContent =
                this.current.english;

            button.textContent = "✦ Hide English meaning";
        } else {
            button.textContent = "✦ Show English meaning";
        }
    },

    closeHint() {
        this.hintOpen = false;

        document.getElementById("hint-content")
            .classList.add("hidden");

        document.getElementById("hint-button").textContent =
            "✦ Show English meaning";
    },

    // NAVIGATION.

    next() {
        if (this.index >= this.deck.length - 1) return;

        this.index++;
        this.render();
    },

    previous() {
        if (this.index <= 0) return;

        this.index--;
        this.render();
    },

    // DRAW FROM STOCK PILE.

    draw() {
        this.next();
    },

    // SORT CURRENT CARD.

    sort(type) {
        const word = this.current.spanish;

        // Avoid counting a word twice.
        if (this.status[word]) return;

        this.status[word] = type;

        this.updatePile(type);

        // Find next card that has not been sorted.
        const nextIndex = this.findNextUnsorted();

        if (nextIndex !== -1) {
            this.index = nextIndex;
        }

        this.render();
    },

    findNextUnsorted() {

        // Search forward.
        for (let i = this.index + 1; i < this.deck.length; i++) {
            if (!this.status[this.deck[i].spanish]) {
                return i;
            }
        }

        // Search from beginning.
        for (let i = 0; i < this.index; i++) {
            if (!this.status[this.deck[i].spanish]) {
                return i;
            }
        }

        return -1;
    },

    // PILE ANIMATION.

    updatePile(type) {

        const pile = document.getElementById(
            type === "known" ? "known-pile" : "practice-pile"
        );

        pile.classList.remove("pile-pop");

        void pile.offsetWidth;

        pile.classList.add("pile-pop");
    },

    // FINISH GAME.

    finish() {

        document.getElementById("flashcard-game")
            .classList.add("finished");

        document.getElementById("completion-message")
            .classList.remove("hidden");

        document.getElementById("final-known").textContent =
            Object.values(this.status)
                .filter(value => value === "known").length;

        document.getElementById("final-practice").textContent =
            Object.values(this.status)
                .filter(value => value === "practice").length;

        document.getElementById("progress-bar").style.width = "100%";

        document.getElementById("remaining-count").textContent =
            "0 cards remaining";
    }
};
