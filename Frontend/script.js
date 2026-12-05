// Game variables
let secretNumber = Math.floor(Math.random() * 100) + 1;
const MAX_ATTEMPTS = 7;
let attemptsLeft = MAX_ATTEMPTS;

// HTML elements
const nameInput = document.getElementById("playerName");
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const restartButton = document.getElementById("restartButton");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const progressBar = document.getElementById("progress-bar");

// Handle guesses
guessButton.addEventListener("click", function () {

    const playerName = nameInput.value.trim();
    const guess = Number(guessInput.value);

    if (playerName === "") {
        message.textContent = "⚠️ Enter your name first!";
        return;
    }

    if (guessInput.value === "" || !Number.isInteger(guess) || guess < 1 || guess > 100) {
        message.textContent = "⚠️ Enter a number between 1 and 100!";
        return;
    }

    if (attemptsLeft <= 0) {
        return;
    }

    attemptsLeft--;

    attemptsDisplay.textContent = attemptsLeft;

    // Update progress bar
    progressBar.style.width = (attemptsLeft / 7 * 100) + "%";

    if (guess === secretNumber) {

        message.textContent = "🎉 Congratulations " + playerName + "! You Won!";
        message.style.color = "#00ff99";
        guessButton.disabled = true;
        restartButton.hidden = false;

    } else if (attemptsLeft === 0) {

        message.textContent = "💀 Game Over! The number was " + secretNumber;
        message.style.color = "#ff5555";
        guessButton.disabled = true;
        restartButton.hidden = false;

    } else if (guess < secretNumber) {

        message.textContent = "📉 Too low! Try a bigger number.";

    } else {

        message.textContent = "📈 Too high! Try a smaller number.";

    }

    guessInput.value = "";
}
);
// Restart the game

restartButton.addEventListener("click", function () {

    // Generate a new secret number
    secretNumber = Math.floor(Math.random() * 100) + 1;

    // Reset attempts
    attemptsLeft = MAX_ATTEMPTS;

    // Update the screen
    attemptsDisplay.textContent = attemptsLeft;
    progressBar.style.width = "100%";

    // Clear previous inputs and messages
    guessInput.value = "";
    nameInput.value = "";

    message.textContent = "🎮 New game! Good luck!";
    message.style.color = "white";

    // Enable the submit button
    guessButton.disabled = false;

    // Hide the restart button
    restartButton.hidden = true;

});