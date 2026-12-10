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
// Sound settings
const soundToggle = document.getElementById("soundToggle");
let soundEnabled = true;
soundToggle.addEventListener("click", function() {
    soundEnabled = !soundEnabled;

    if (soundEnabled) {
        soundToggle.textContent = "🔊 Sound: ON";
    } else {
        soundToggle.textContent = "🔇 Sound: OFF";
    }
});
// Player Profile HTML elements
const profileNameDisplay = document.getElementById("profileName");
const profileSearchInput = document.getElementById("profileSearchInput");
const searchProfileButton = document.getElementById("searchProfileButton");
// Press Enter to finish entering player name
nameInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        nameInput.blur();
    }
});

// Press Enter to search player profile
profileSearchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchProfileButton.click();
        profileSearchInput.blur();
    }
});
const profileSearchMessage = document.getElementById("profileSearchMessage");
const profileGamesDisplay = document.getElementById("profileGames");
const profileWinsDisplay = document.getElementById("profileWins");
const profileLossesDisplay = document.getElementById("profileLosses");
const profileWinRateDisplay = document.getElementById("profileWinRate");
const profileBestScoreDisplay = document.getElementById("profileBestScore");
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
// Player profiles storage
const PROFILES_KEY = "numberGameProfiles";

let profiles = {};

// Load saved player profiles
try {
    const savedProfiles = JSON.parse(
        localStorage.getItem(PROFILES_KEY)
    );

    if (
        savedProfiles &&
        typeof savedProfiles === "object" &&
        !Array.isArray(savedProfiles)
    ) {
        profiles = savedProfiles;
    }

} catch (error) {
    profiles = {};
    console.log("Could not load player profiles:", error);
}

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
// Get or create a player's profile
function getPlayerProfile(playerName) {

    const profileKey = playerName.trim().toLowerCase();

    if (!profiles[profileKey]) {

        profiles[profileKey] = {
            name: playerName.trim(),
            totalGames: 0,
            totalWins: 0,
            totalLosses: 0,
            bestScore: 0
        };

    }

    return profiles[profileKey];
}


// Display player profile
function displayPlayerProfile(playerName) {

    if (!playerName || playerName.trim() === "") {

        profileNameDisplay.textContent = "No Player Selected";
        profileGamesDisplay.textContent = 0;
        profileWinsDisplay.textContent = 0;
        profileLossesDisplay.textContent = 0;
        profileWinRateDisplay.textContent = "0%";
        profileBestScoreDisplay.textContent = 0;

        return;
    }

    const player = getPlayerProfile(playerName);

    profileNameDisplay.textContent = player.name;
    profileGamesDisplay.textContent = player.totalGames;
    profileWinsDisplay.textContent = player.totalWins;
    profileLossesDisplay.textContent = player.totalLosses;

    let winRate = 0;

    if (player.totalGames > 0) {
        winRate = Math.round(
            (player.totalWins / player.totalGames) * 100
        );
    }

    profileWinRateDisplay.textContent = winRate + "%";
    profileBestScoreDisplay.textContent = player.bestScore;
}
searchProfileButton.addEventListener("click", function() {
    const searchedName = profileSearchInput.value.trim();

    if (searchedName === "") {
        profileSearchMessage.textContent = "Please enter a player name!";
        return;
    }

    const profileKey = searchedName.toLowerCase();

    if (!profiles[profileKey]) {
        profileSearchMessage.textContent = "Player profile not found!";
        return;
    }

    profileSearchMessage.textContent = "";
    displayPlayerProfile(searchedName);
});


// Update player profile after a completed game
function updatePlayerProfile(playerName, won, score = 0) {

    const player = getPlayerProfile(playerName);

    player.totalGames++;

    if (won) {

        player.totalWins++;

        if (score > player.bestScore) {
            player.bestScore = score;
        }

    } else {

        player.totalLosses++;

    }

    try {

        localStorage.setItem(
            PROFILES_KEY,
            JSON.stringify(profiles)
        );

    } catch (error) {

        console.log("Could not save player profiles:", error);

    }

    displayPlayerProfile(playerName);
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
// Sound engine
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(frequency, duration, type = "sine") {
    if (!soundEnabled) return;

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        audioContext.currentTime + duration
    );

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}
// Sound when player makes a guess
function guessSound() {
    playSound(500, 0.15, "sine");
}

// Sound when player wins
function winSound() {
    playSound(523, 0.2);
    setTimeout(() => playSound(659, 0.2), 200);
    setTimeout(() => playSound(784, 0.4), 400);
}

// Sound when player loses
function loseSound() {
    playSound(300, 0.3, "triangle");
    setTimeout(() => playSound(200, 0.5, "triangle"), 300);
}
// Create winning confetti
function launchConfetti() {
    const container = document.getElementById("confetti-container");

    const colors = [
        "#ff4757",
        "#ffa502",
        "#2ed573",
        "#1e90ff",
        "#a78bfa",
        "#ff6bcb"
    ];

    for (let i = 0; i < 100; i++) {
        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left = Math.random() * 100 + "vw";
        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay = Math.random() * 1.5 + "s";

        container.appendChild(piece);

        setTimeout(function() {
            piece.remove();
        }, 5000);
    }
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
        winSound();
        launchConfetti();

        const finalScore = saveScore(playerName);
        // Update individual player profile
updatePlayerProfile(playerName, true, finalScore);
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
        loseSound();
        // Trigger losing animation
const gameContainer = document.querySelector(".game-container");

gameContainer.classList.remove("game-over-animation");

// Restart animation
void gameContainer.offsetWidth;

gameContainer.classList.add("game-over-animation");
        // Update individual player profile
updatePlayerProfile(playerName, false);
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
        guessSound();

        message.textContent =
            "📉 Too low! Try a bigger number.";

    } else {
        guessSound();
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