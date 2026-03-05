// Initialize DOM elements
const gameGrid = document.querySelector(".game-grid"),
    movesDisplay = document.querySelector("#moves"),
    secondsDisplay = document.querySelector("#seconds"),
    msDisplay = document.querySelector("#milliseconds"),
    restartBtn = document.querySelector("#restart-btn");

// Game variables
const symbols = ["✦", "◈", "⬢", "❈", "🌀", "⚛", "☣", "⌬"];
let cards = [...symbols, ...symbols];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timerStarted = false;
let timeInterval;
let startTime;

// Shuffle function (Fisher-Yates)
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Format time
function pad(num) {
    return num.toString().padStart(2, "0");
}

// Start timer
function startTimer() {
    startTime = Date.now();
    timeInterval = setInterval(() => {
        let elapsedTime = Date.now() - startTime;
        let seconds = Math.floor(elapsedTime / 1000);
        let ms = Math.floor((elapsedTime % 1000) / 10);
        secondsDisplay.textContent = pad(seconds);
        msDisplay.textContent = pad(ms);
    }, 10);
}

// Stop timer
function stopTimer() {
    clearInterval(timeInterval);
}

// Initialize the game
function initGame() {
    // Reset variables
    gameGrid.innerHTML = "";
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    movesDisplay.textContent = moves;
    secondsDisplay.textContent = "00";
    msDisplay.textContent = "00";
    stopTimer();
    timerStarted = false;

    // Shuffle and display cards
    shuffle(cards).forEach((emoji) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.value = emoji;
        card.innerHTML = "?"; // Show question mark initially
        card.addEventListener("click", flipCard);
        gameGrid.appendChild(card);
    });
}

// Flip card logic
function flipCard() {
    if (this.classList.contains("flipped") || this.classList.contains("matched") || flippedCards.length === 2) {
        return;
    }

    if (!timerStarted) {
        startTimer();
        timerStarted = true;
    }

    this.classList.add("flipped");
    this.innerHTML = this.dataset.value;
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        checkMatch();
    }
}

// Check if cards match
function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.value === card2.dataset.value) {
        card1.classList.add("matched");
        card2.classList.add("matched");
        matchedPairs++;
        flippedCards = [];

        if (matchedPairs === symbols.length) {
            stopTimer();
            setTimeout(() => alert(`Congrats! You won in ${moves} moves!`), 500);
        }
    } else {
        setTimeout(() => {
            card1.classList.remove("flipped");
            card2.classList.remove("flipped");
            card1.innerHTML = "?";
            card2.innerHTML = "?";
            flippedCards = [];
        }, 1000);
    }
}

// Event listeners
restartBtn.addEventListener("click", initGame);

// Start game initially
initGame();
