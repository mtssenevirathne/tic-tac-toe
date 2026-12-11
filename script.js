
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const scoreX = document.getElementById("score-x");
const scoreO = document.getElementById("score-o");

const xCard = document.getElementById("x-score");
const oCard = document.getElementById("o-score");

const restartButton = document.getElementById("restart");
const resetButton = document.getElementById("reset");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

let scores = { X: 0, O: 0 };

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function updateStatus() {
  statusText.textContent = `Player ${currentPlayer}'s turn`;

  xCard.classList.toggle("active", currentPlayer === "X");
  oCard.classList.toggle("active", currentPlayer === "O");
}

function checkWinner() {
  return winningCombinations.find(combination =>
    combination.every(index => board[index] === currentPlayer)
  );
}

function handleClick(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index);

  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;

  if (currentPlayer === "O") {
    cell.classList.add("o");
  }

  const winningLine = checkWinner();

  if (winningLine) {
    winningLine.forEach(index => {
      cells[index].classList.add("winner");
    });

    statusText.textContent = `Player ${currentPlayer} wins! 🎉`;
    scores[currentPlayer]++;
    updateScores();
    gameActive = false;
    return;
  }

  if (board.every(cell => cell !== "")) {
    statusText.textContent = "It's a draw! 🤝";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus();
}

function updateScores() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
}

function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("o", "winner");
  });

  updateStatus();
}

function resetScores() {
  scores = { X: 0, O: 0 };
  updateScores();
  restartGame();
}

cells.forEach(cell => {
  cell.addEventListener("click", handleClick);
});

restartButton.addEventListener("click", restartGame);
resetButton.addEventListener("click", resetScores);

updateStatus();
