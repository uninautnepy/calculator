let gameAnswer = 0;
let gameActive = false;
let gameSolved = false;
let celebrationTimeout = null;

function insert(num) {
    const screen = document.form1.textview;
    if (screen.value === "Error") {
        screen.value = "";
    }
    screen.value += num;
    checkEasterEgg();
}

function clearScreen() {
    document.form1.textview.value = "";
    checkEasterEgg();
}

function backspace() {
    const screen = document.form1.textview;
    screen.value = screen.value.slice(0, -1);
    checkEasterEgg();
}

function equal() {
    const screen = document.form1.textview;
    if (!screen.value) return;

    try {
        const result = eval(screen.value);
        screen.value = Number.isFinite(result) ? result : "Error";

        if (gameActive) {
            checkGameAnswer(screen.value);
        }
    } catch (error) {
        screen.value = "Error";
    }
    checkEasterEgg();
}

function checkEasterEgg() {
    const calculator = document.querySelector(".calculator");
    const screen = document.form1.textview;

    if (screen.value === "5318008") {
        calculator.classList.add("upside-down");
    } else {
        calculator.classList.remove("upside-down");
    }
}

function checkGameAnswer(value) {
    const answer = Number(value);
    const message = document.getElementById("gameMessage");

    if (!Number.isFinite(answer)) return;

    if (answer === gameAnswer && !gameSolved) {
        gameSolved = true;
        celebrateCorrectAnswer();
    } else if (answer !== gameAnswer) {
        message.textContent = "Not quite — try another answer!";
    }
}

function openGame() {
    gameActive = true;
    nextEquation();
    document.querySelector(".mission").classList.add("game-open");
    const playButton = document.querySelector(".play-game-btn");
    const gamePanel = document.querySelector(".game-panel");
    gamePanel.prepend(playButton);
    gamePanel.appendChild(document.querySelector(".signal"));
    playButton.setAttribute("aria-label", "Restart game");
    playButton.title = "Restart game";
    document.getElementById("gameModal").hidden = false;
}

function closeGame() {
    gameActive = false;
    gameSolved = false;
    window.clearTimeout(celebrationTimeout);
    celebrationTimeout = null;
    document.querySelector(".calculator").classList.remove("celebrating");
    clearScreen();
    document.getElementById("gameModal").hidden = true;
    const playButton = document.querySelector(".play-game-btn");
    const header = document.querySelector(".mission-header");
    const signal = document.querySelector(".signal");
    header.appendChild(signal);
    header.insertBefore(playButton, signal);
    playButton.setAttribute("aria-label", "Play a game");
    playButton.title = "Play a game";
    document.querySelector(".mission").classList.remove("game-open");
}

function nextEquation() {
    window.clearTimeout(celebrationTimeout);
    celebrationTimeout = null;
    gameSolved = false;
    document.querySelector(".calculator").classList.remove("celebrating");

    const first = Math.floor(Math.random() * 10) + 1;
    const second = Math.floor(Math.random() * 10) + 1;
    let operations = [
        { symbol: "+", answer: first + second },
        { symbol: "×", answer: first * second }
    ];

    if (first >= second) {
        operations.push({ symbol: "−", answer: first - second });
    }

    const operation = operations[Math.floor(Math.random() * operations.length)];

    gameAnswer = operation.answer;
    document.getElementById("gameEquation").textContent =
        `${first} ${operation.symbol} ${second}`;
    document.getElementById("gameMessage").textContent =
        "Type the answer on the calculator.";
    clearScreen();
}

function celebrateCorrectAnswer() {
    const calculator = document.querySelector(".calculator");
    calculator.classList.remove("celebrating");
    void calculator.offsetWidth;
    calculator.classList.add("celebrating");

    document.getElementById("gameMessage").textContent =
        "Correct! Next equation incoming...";

    celebrationTimeout = window.setTimeout(function () {
        calculator.classList.remove("celebrating");
        celebrationTimeout = null;
        if (gameActive && gameSolved) {
            nextEquation();
        }
    }, 2400);
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && gameActive) {
        closeGame();
    }

    if (gameActive && event.key === "Enter") {
        equal();
    }
});