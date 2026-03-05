$(document).ready(function () {
    const $gameGrid = $(".game-grid");
    const $movesDisplay = $("#moves");
    const $secondsDisplay = $("#seconds");
    const $msDisplay = $("#milliseconds");
    const $restartBtn = $("#restart-btn");

    const baseSymbols = ["✦", "◈", "⬢", "❈", "🌀", "⚛"];
    let cards = [...baseSymbols, ...baseSymbols];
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
        timeInterval = setInterval(function () {
            const elapsedTime = Date.now() - startTime;
            const seconds = Math.floor(elapsedTime / 1000);
            const ms = Math.floor((elapsedTime % 1000) / 10);
            $secondsDisplay.text(seconds);
            $msDisplay.text(ms.toString().padStart(2, "0"));
        }, 10);
    }

    function stopTimer() {
        clearInterval(timeInterval);
    }

    function initGame() {
        $gameGrid.empty();
        flippedCards = [];
        matchedPairsValue = 0;
        moves = 0;
        $movesDisplay.text(moves);
        $secondsDisplay.text("0");
        $msDisplay.text("00");
        stopTimer();
        timerStarted = false;

        $.each(shuffle(cards), function (index, symbol) {
            const $card = $("<div class='card'></div>")
                .data("value", symbol)
                .text("?");

            $card.on("click", function () {
                flipCard($(this));
            });

            $gameGrid.append($card);
        });
    }

    function flipCard($card) {
        if ($card.hasClass("flipped") || $card.hasClass("matched") || flippedCards.length === 2) {
            return;
        }

        if (!timerStarted) {
            startTimer();
            timerStarted = true;
        }

        $card.addClass("flipped").text($card.data("value"));
        flippedCards.push($card);

        if (flippedCards.length === 2) {
            moves++;
            $movesDisplay.text(moves);
            checkMatch();
        }
    }

    function checkMatch() {
        const $card1 = flippedCards[0];
        const $card2 = flippedCards[1];

        if ($card1.data("value") === $card2.data("value")) {
            $card1.addClass("matched");
            $card2.addClass("matched");
            matchedPairsValue++;
            flippedCards = [];

            if (matchedPairsValue === baseSymbols.length) {
                stopTimer();
                setTimeout(function () {
                    alert("Won in " + moves + " moves!");
                }, 500);
            }
        } else {
            // Use slow animation style as hinted by user
            setTimeout(function () {
                $card1.removeClass("flipped").text("?");
                $card2.removeClass("flipped").text("?");
                flippedCards = [];
            }, 1000);
        }
    }

    $restartBtn.on("click", function () {
        initGame();
    });

    initGame();
});
