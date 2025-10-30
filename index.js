let playerTextE1 = document.getElementById("playerText");
let RestartbtnE1 = document.getElementById("Restartbtn");
let boxes = Array.from(document.getElementsByClassName("box"));
const winningBlock = getComputedStyle(document.body).getPropertyValue("--winning-block");

const O_Text = "O";
const X_Text = "X";
let currentPlayer = X_Text;
let spaces = Array(9).fill(null);

// Start the game
const startGame = () => {
  boxes.forEach(box => box.addEventListener("click", boxClicked));
};

// When a box is clicked
function boxClicked(e) {
  const id = e.target.id;

  // ✅ Fix: spaces[id] instead of spaces.id
  if (!spaces[id]) {
    spaces[id] = currentPlayer;
    e.target.innerText = currentPlayer;

    const winningCombo = playerHasWon();

    if (winningCombo !== false) {
      playerTextE1.innerText = `${currentPlayer} has won!!!`;
      winningCombo.forEach(index => {
        boxes[index].style.backgroundColor = winningBlock;
      });

      boxes.forEach(box => box.removeEventListener("click", boxClicked));
      return;
    }

    currentPlayer = currentPlayer === X_Text ? O_Text : X_Text;
  }
}

// Winning combinations
const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Check winner
function playerHasWon() {
  for (const combo of winningCombos) {
    let [a, b, c] = combo;
    if (spaces[a] && spaces[a] === spaces[b] && spaces[a] === spaces[c]) {
      return combo;
    }
  }
  return false;
}

// Restart button click event
RestartbtnE1.addEventListener("click", restartGame);

function restartGame() {
  spaces.fill(null);
  boxes.forEach(box => {
    box.innerText = "";
    box.style.backgroundColor = "";
  });
  playerTextE1.innerText = "Tic Tac Toe";
  currentPlayer = X_Text;
  startGame();
}

// Start the first round
startGame();
