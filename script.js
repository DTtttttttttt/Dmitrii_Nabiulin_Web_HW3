const board = document.getElementById("board");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset-btn");

let currentPlayer = "X";
let gameState = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

const winCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function createBoard() {
    board.innerHTML = "";

    for (let i = 0; i < 9; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.id = "cell-" + i;
        cell.dataset.index = i;
        cell.addEventListener("click", handleCellClick);
        board.appendChild(cell);
    }
}

function handleCellClick(event) {
    const cell = event.target;
    const index = cell.dataset.index;

    if (gameState[index] !== "" || gameOver) {
        return;
    }

    gameState[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add("taken");

    if (checkWinner()) {
        statusText.textContent = "Победил игрок: " + currentPlayer + "!";
        gameOver = true;
        return;
    }

    if (checkDraw()) {
        statusText.textContent = "Ничья!";
        gameOver = true;
        return;
    }

    if (currentPlayer === "X") {
        currentPlayer = "O";
    } else {
        currentPlayer = "X";
    }

    statusText.textContent = "Ход игрока: " + currentPlayer;
}

function checkWinner() {
    for (let i = 0; i < winCombinations.length; i++) {
        const combo = winCombinations[i];
        const a = combo[0];
        const b = combo[1];
        const c = combo[2];

        if (gameState[a] !== "" && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
            return true;
        }
    }

    return false;
}

function checkDraw() {
    for (let i = 0; i < gameState.length; i++) {
        if (gameState[i] === "") {
            return false;
        }
    }

    return true;
}

function resetGame() {
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    gameOver = false;
    statusText.textContent = "Ход игрока: X";
    createBoard();
}

resetBtn.addEventListener("click", resetGame);

createBoard();
