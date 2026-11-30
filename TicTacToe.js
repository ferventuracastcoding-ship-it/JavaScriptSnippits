// ================================
// TIC-TAC-TOE MAIN JAVASCRIPT
// ================================

// Create the board.
// 0 = empty
// X = Player 1
// O = Player 2
let board = [
    "", "", "",
    "", "", "",
    "", "", ""
];

// Keep track of whose turn it is.
let currentPlayer = "X";

// Game state.
let gameRunning = true;

// All possible winning combinations.
const winningPatterns = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row

    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column

    [0, 4, 8], // Diagonal
    [2, 4, 6]  // Diagonal
];

// -------------------------------
// MAKE A MOVE
// -------------------------------

function makeMove(index) {

    // Don't allow moves after the game ends.
    if (!gameRunning) {
        return;
    }

    // Don't allow a player to overwrite a square.
    if (board[index] !== "") {
        return;
    }

    // Put X or O into the board.
    board[index] = currentPlayer;

    // Update the HTML board.
    renderBoard();

    // Check for a winner.
    if (checkWinner()) {
        console.log(currentPlayer + " wins!");
        gameRunning = false;
        return;
    }

    // Check for a draw.
    if (!board.includes("")) {
        console.log("Draw!");
        gameRunning = false;
        return;
    }

    // Switch players.
    currentPlayer =
        currentPlayer === "X" ? "O" : "X";

    console.log("Turn:", currentPlayer);
}

// -------------------------------
// CHECK WINNER
// -------------------------------

function checkWinner() {

    for (const pattern of winningPatterns) {

        const [a, b, c] = pattern;

        // Check whether all three positions
        // contain the same player.
        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            console.log(
                "Winning combination:",
                pattern
            );

            return true;
        }
    }

    return false;
}

// -------------------------------
// DRAW BOARD
// -------------------------------

function renderBoard() {

    console.log(
        board.slice(0, 3).join(" | ")
    );

    console.log(
        board.slice(3, 6).join(" | ")
    );

    console.log(
        board.slice(6, 9).join(" | ")
    );

    console.log("----------------");
}

// -------------------------------
// RESET GAME
// -------------------------------

function resetGame() {

    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];

    currentPlayer = "X";

    gameRunning = true;

    renderBoard();

    console.log("New game started!");
}

// -------------------------------
// EXAMPLE GAME
// -------------------------------

makeMove(0); // X
makeMove(1); // O
makeMove(4); // X
makeMove(2); // O
makeMove(8); // X wins
