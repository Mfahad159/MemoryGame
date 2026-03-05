// Initialize DOM elements
const gameGrid = document.querySelector(".game-grid"),
    movesDisplay = document.querySelector("#moves"),
    secondsDisplay = document.querySelector("#seconds"),
    msDisplay = document.querySelector("#milliseconds"),
    restartBtn = document.querySelector("#restart-btn");

// Game variables
const baseSymbols = ["✦", "◈", "⬢", "❈", "🌀", "⚛"];
let cards = [...baseSymbols, ...baseSymbols]; // 12 tiles total
let flippedCards = [];
let matchedPairsValue = 0;
let moves = 0;
let timerStarted = false;
let timeInterval;
let startTime;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startTimer() {
    startTime = Date.now();
    timeInterval = setInterval(() => {
        let elapsedTime = Date.now() - startTime;
        let seconds = Math.floor(elapsedTime / 1000);
        let ms = Math.floor((elapsedTime % 1000) / 10);
        secondsDisplay.textContent = seconds;
        msDisplay.textContent = ms.toString().padStart(2, "0");
    }, 10);
}

function stopTimer() {
    clearInterval(timeInterval);
}

function initGame() {
    gameGrid.innerHTML = "";
    flippedCards = [];
    matchedPairsValue = 0;
    moves = 0;
    movesDisplay.textContent = moves;
    secondsDisplay.textContent = "0";
    msDisplay.textContent = "00";
    stopTimer();
    timerStarted = false;

    shuffle(cards).forEach((symbol) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.value = symbol;
        card.innerHTML = "?";
        card.addEventListener("click", flipCard);
        gameGrid.appendChild(card);
    });
}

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

function checkMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.value === card2.dataset.value) {
        card1.classList.add("matched");
        card2.classList.add("matched");
        matchedPairsValue++;
        flippedCards = [];
        if (matchedPairsValue === baseSymbols.length) {
            stopTimer();
            setTimeout(() => alert(`Won in ${moves} moves!`), 500);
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

restartBtn.addEventListener("click", initGame);
initGame();
