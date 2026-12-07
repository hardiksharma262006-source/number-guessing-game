// Game settings
const DIFFICULTIES = {
    easy: { max: 50, attempts: 10, multiplier: 1 },
    medium: { max: 100, attempts: 7, multiplier: 1.5 },
    hard: { max: 200, attempts: 5, multiplier: 2 }
};

let currentDifficulty = "medium";
let maxNumber = 100;
let MAX_ATTEMPTS = 7;

let secretNumber;
let attemptsLeft;

// HTML elements
const nameInput = document.getElementById("playerName");
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const restartButton = document.getElementById("restartButton");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const progressBar = document.getElementById("progress-bar");

const difficultySelect = document.getElementById("difficultySelect");
const leaderboard = document.getElementById("leaderboard");
const guessLabel = document.getElementById("guessLabel");
// Sidebar navigation
const navButtons = document.querySelectorAll(".nav-button");

navButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the selected page ID
        const targetPage = this.dataset.page;

        // Hide all pages
        document.querySelectorAll(".page-section").forEach(function(page) {
            page.classList.remove("active");
        });

        // Show selected page
        document.getElementById(targetPage).classList.add("active");

        // Remove active style from all buttons
        navButtons.forEach(function(navButton) {
            navButton.classList.remove("active");
        });

        // Highlight clicked button
        this.classList.add("active");

    });

});
// Statistics HTML elements
const totalGamesDisplay = document.getElementById("totalGames");
const totalWinsDisplay = document.getElementById("totalWins");
const totalLossesDisplay = document.getElementById("totalLosses");
const winRateDisplay = document.getElementById("winRate");
const bestScoreDisplay = document.getElementById("bestScore");

// Leaderboard storage
const STORAGE_KEY = "numberGameLeaderboard";
// Statistics storage
const STATS_KEY = "numberGameStats";

let stats = {
    totalGames: 0,
    totalWins: 0,
    totalLosses: 0,
    bestScore: 0
};

// Load saved statistics
try {
    const savedStats = JSON.parse(localStorage.getItem(STATS_KEY));

    if (savedStats && typeof savedStats === "object") {
        stats = { ...stats, ...savedStats };
    }
} catch (error) {
    console.log("Could not load statistics:", error);
}

let scores = [];

try {
    scores = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
} catch (error) {
    scores = [];
}

// Display leaderboard
function displayLeaderboard() {

    leaderboard.innerHTML = "";

    if (scores.length === 0) {
        leaderboard.innerHTML = "<li>No scores yet. Be the first!</li>";
        return;
    }

    scores.forEach(function (player) {

        const li = document.createElement("li");

        li.textContent =
            player.name + " - " +
            player.score + " points (" +
            player.difficulty + ")";

        leaderboard.appendChild(li);

    });
}
// Display player statistics
function displayStats() {

    totalGamesDisplay.textContent = stats.totalGames;
    totalWinsDisplay.textContent = stats.totalWins;
    totalLossesDisplay.textContent = stats.totalLosses;

    // Calculate win percentage
    let winPercentage = 0;

    if (stats.totalGames > 0) {
        winPercentage = Math.round(
            (stats.totalWins / stats.totalGames) * 100
        );
    }

    winRateDisplay.textContent = winPercentage + "%";

    bestScoreDisplay.textContent = stats.bestScore;
}
// Save statistics
function saveStats() {

    try {
        localStorage.setItem(
            STATS_KEY,
            JSON.stringify(stats)
        );
    } catch (error) {
        console.log("Could not save statistics:", error);
    }

    displayStats();
}

// Save player score
function saveScore(playerName) {

    const settings = DIFFICULTIES[currentDifficulty];

    const baseScore = 100 + (attemptsLeft * 20);

    const finalScore = Math.round(
        baseScore * settings.multiplier
    );

    scores.push({
        name: playerName,
        score: finalScore,
        difficulty: currentDifficulty
    });

    // Highest scores first
    scores.sort(function (a, b) {
        return b.score - a.score;
    });

    // Keep only top 5
    scores = scores.slice(0, 5);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(scores)
    );

    displayLeaderboard();

    return finalScore;
}

// Start or reset game
function startNewGame(clearName = false) {

    const settings = DIFFICULTIES[currentDifficulty];

    maxNumber = settings.max;
    MAX_ATTEMPTS = settings.attempts;

    secretNumber = Math.floor(Math.random() * maxNumber) + 1;

    attemptsLeft = MAX_ATTEMPTS;

    attemptsDisplay.textContent = attemptsLeft;

    progressBar.style.width = "100%";

    guessLabel.textContent =
        "Enter Your Guess (1-" + maxNumber + "):";

    guessInput.value = "";

    if (clearName) {
        nameInput.value = "";
    }

    message.textContent = "🎮 New game! Good luck!";
    message.style.color = "white";

    guessButton.disabled = false;
    restartButton.hidden = true;
}

// Handle guesses
guessButton.addEventListener("click", function () {

    const playerName = nameInput.value.trim();
    const guess = Number(guessInput.value);

    if (playerName === "") {
        message.textContent = "⚠️ Enter your name first!";
        return;
    }

    if (
        guessInput.value === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > maxNumber
    ) {
        message.textContent =
            "⚠️ Enter a number between 1 and " + maxNumber + "!";
        return;
    }

    if (attemptsLeft <= 0) {
        return;
    }

    attemptsLeft--;

    attemptsDisplay.textContent = attemptsLeft;

    // Update progress bar
    progressBar.style.width =
        (attemptsLeft / MAX_ATTEMPTS * 100) + "%";

    if (guess === secretNumber) {

        const finalScore = saveScore(playerName);
        // Update winning statistics
    stats.totalGames++;
    stats.totalWins++;

    if (finalScore > stats.bestScore) {
        stats.bestScore = finalScore;
    }

    saveStats();

        message.textContent =
            "🎉 Congratulations " + playerName +
            "! You Won! 🏆 Score: " + finalScore;

        message.style.color = "#00ff99";

        guessButton.disabled = true;
        restartButton.hidden = false;

    } else if (attemptsLeft === 0) {
        // Update losing statistics
    stats.totalGames++;
    stats.totalLosses++;

    saveStats();

        message.textContent =
            "💀 Game Over! The number was " + secretNumber;

        message.style.color = "#ff5555";

        guessButton.disabled = true;
        restartButton.hidden = false;

    } else if (guess < secretNumber) {

        message.textContent =
            "📉 Too low! Try a bigger number.";

    } else {

        message.textContent =
            "📈 Too high! Try a smaller number.";

    }

    guessInput.value = "";
});

// Restart game
restartButton.addEventListener("click", function () {

    startNewGame(true);

});

// Change difficulty
difficultySelect.addEventListener("change", function () {

    currentDifficulty = difficultySelect.value;

    startNewGame(false);

});

// Allow Enter key to submit guess
guessInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        guessButton.click();
    }

});

// Initialize game
displayLeaderboard();
displayStats();
startNewGame();