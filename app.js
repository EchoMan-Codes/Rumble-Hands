const buttons = document.querySelectorAll(".btn");
const startText = document.querySelector(".start");
const playerHand = document.querySelector("#playerHand");
const computerHand = document.querySelector("#computerHand");
const restart = document.querySelector(".restart");

const choices = ["rock", "paper", "scissors"];

// HIDE RESTART INITIALLY
restart.style.display = "none";

// GAME BUTTONS
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const playerChoice = button.id;
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    playerHand.className = `fa-solid fa-hand-${playerChoice}`;
    computerHand.className = `fa-solid fa-hand-${computerChoice}`;

    if (playerChoice === computerChoice) {
      startText.textContent = "DRAW!";
    } else if (
      (playerChoice === "rock" && computerChoice === "scissors") ||
      (playerChoice === "paper" && computerChoice === "rock") ||
      (playerChoice === "scissors" && computerChoice === "paper")
    ) {
      startText.textContent = "YOU WIN!";
    } else {
      startText.textContent = "YOU LOSE!";
    }

    // DISABLE ALL GAME BUTTONS
    buttons.forEach((btn) => (btn.disabled = true));

    // SHOW RESTART
    restart.style.display = "flex";
  });
});

// RESTART BUTTON
restart.addEventListener("click", () => {
  startText.textContent = "START!";

  playerHand.className = "fa-solid fa-hand-back-fist";
  computerHand.className = "fa-solid fa-hand-back-fist";

  // ENABLE GAME BUTTONS
  buttons.forEach((btn) => (btn.disabled = false));

  // HIDE RESTART
  restart.style.display = "none";
});