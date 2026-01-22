const randomNumber = Math.floor(Math.random() * 100) + 1;

const input = document.getElementById("guessInput");
const button = document.getElementById("guessBtn");
const attemptsBtn = document.getElementById("attemptsBtn");
const result = document.getElementById("result");

let attempts = 0;

button.addEventListener("click", function () {
  const userGuess = Number(input.value);

  if (!userGuess || userGuess < 1 || userGuess > 100) {
    result.textContent = "❌ Please enter a number between 1 and 100";
    result.style.color = "orange";
    return;
  }

  // زيادة عدد المحاولات
  attempts++;
  attemptsBtn.textContent = `Attempts: ${attempts}`;

  if (userGuess === randomNumber) {
    result.textContent = "🎉 Congratulations! You guessed the correct number!";
    result.style.color = "lime";
    input.disabled = true;
    button.disabled = true;
  } 
  else if (userGuess > randomNumber) {
    result.textContent = "⬇️ Too high! Try a lower number.";
    result.style.color = "red";
  } 
  else {
    result.textContent = "⬆️ Too low! Try a higher number.";
    result.style.color = "red";
  }
});
