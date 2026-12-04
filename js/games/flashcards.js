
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

        // Update word
        document.getElementById("spanish-word").textContent =
            card.spanish;

        document.getElementById("english-word").textContent =
            card.english;

        document.getElementById("word-category").textContent =
            card.category;

        document.getElementById("card-number").textContent =
            String(cardNumber).padStart(2, "0");

        // Reset hint whenever a different card is displayed
        this.closeHint();

        // Card status
        const currentStatus = this.status[card.spanish];

        const instruction = document.getElementById("card-instruction");

        if (currentStatus === "known") {
            instruction.textContent = "✓ Already in your known pile";
        } else if (currentStatus === "practice") {
            instruction.textContent = "↻ Saved for more practice";
        } else {
            instruction.textContent = "Your next Spanish word awaits.";
        }

        // Deck progress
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

        // Sorting pile counts
        const known = Object.values(this.status)
            .filter(value => value === "known").length;

        const practice = Object.values(this.status)
            .filter(value => value === "practice").length;

        document.getElementById("known-count").textContent = known;
        document.getElementById("practice-count").textContent = practice;

        // Previous/next availability
        document.getElementById("previous-card").disabled =
            this.index === 0;

        document.getElementById("next-card").disabled =
            this.index === total - 1;

        // Current card animation
        const wrap = document.getElementById("current-card-wrap");

        wrap.classList.remove("card-arrive");

        void wrap.offsetWidth;

        wrap.classList.add("card-arrive");

        this.updateSortingButtons();
    },

    updateSortingButtons() {
        const currentStatus = this.status[this.current.spanish];

        document.getElementById("right-button").disabled =
            currentStatus === "known";

        document.getElementById("wrong-button").disabled =
            currentStatus === "practice";
    },

    toggleHint() {
        this.hintOpen = !this.hintOpen;

        const hint = document.getElementById("hint-content");
        const button = document.getElementById("hint-button");

        hint.classList.toggle("hidden", !this.hintOpen);

        if (this.hintOpen) {
            document.getElementById("hint-text").textContent =
                this.current.english;

            button.innerHTML = "<span>✦</span> Hide hint";
        } else {
            button.innerHTML = "<span>✦</span> Show hint";
        }
    },

    closeHint() {
        this.hintOpen = false;

        document.getElementById("hint-content")
            .classList.add("hidden");

        document.getElementById("hint-button").innerHTML =
            "<span>✦</span> Show hint";
    },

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

    // The stock pile acts like a solitaire draw pile
    draw() {
        this.next();
    },

    sort(type) {
        const word = this.current.spanish;

        // Do not count the same card twice
        if (this.status[word]) return;

        this.status[word] = type;

        this.updatePile(type);

        // Automatically move to the next unsorted card
        const nextIndex = this.findNextUnsorted();

        if (nextIndex !== -1) {
            this.index = nextIndex;
            this.render();
        } else {
            this.finish();
        }
    },

    findNextUnsorted() {
        for (let i = this.index + 1; i < this.deck.length; i++) {
            if (!this.status[this.deck[i].spanish]) {
                return i;
            }
        }

        // Search from the beginning if needed
        for (let i = 0; i < this.index; i++) {
            if (!this.status[this.deck[i].spanish]) {
                return i;
            }
        }

        return -1;
    },

    updatePile(type) {
        const pile = document.getElementById(
            type === "known" ? "known-pile" : "practice-pile"
        );

        pile.classList.remove("pile-pop");

        void pile.offsetWidth;

        pile.classList.add("pile-pop");
    },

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
    }
};
