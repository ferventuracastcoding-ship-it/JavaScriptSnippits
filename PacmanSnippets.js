const canvas =
document.getElementById("game");
const ctx =
canvas.getContext("2d");
const scoreEl =
document.getElementById("score");
const highScoreEl =
document.getElementById("highScore");
const ghostCountEl =
document.getElementById("ghostCount");
const timerEl =
document.getElementById("timer");
const message =
document.getElementById("message");
const powerStatus =
document.getElementById("powerStatus");
const startBtn =
document.getElementById("startBtn");
const stopBtn =
document.getElementById("stopBtn");
const restartBtn =
document.getElementById("restartBtn");
const powerBtn =
document.getElementById("powerBtn");
/*
====================================================
MAZE
====================================================
*/
const maze = [
"11111111111111111111111111111111111",
"12222222222221111122222222222222221",
"12111111111121111211111111111111121",
"12122222222122222212222222222221221",
"12121111112111111112111111111211221",
"12221222222222222222222222222122221",
"11121211111121111121111111112121111",
"22222211111121111121111111112222222",
"11121211111121111121111111112121111",
"12121222222222222222222222222121221",
"12121111111121111121111111112121221",
"12222222222121111121222222222222221",
"11111111112121111121211111111111111",
"22222222222222222222222222222222222",
"11111111112121111121211111111111111",
"12222222222121111121211111111111121",
"12121111111121111121111111112121221",
"12121222222222222222222222222121221",
"11121211111121111121111111112121111",
"22222211111121111121111111112222222",
"11121211111121111121111111112121111",
"12122222222122222212222222222221221",
"12111111112111111112111111111211221",
"12222222222222222222222222222222221",
"11111111111111111111111111111111111"
];
const ROWS =
maze.length;
const COLS =
maze[0].length;
/*
====================================================
CANVAS
====================================================
*/
let tile;
let boardWidth;
let boardHeight;
function resizeCanvas() {
    boardWidth =
        Math.min(
            1100,
            window.innerWidth - 35
        );
    tile =
        Math.floor(
            boardWidth / COLS
        );
    if (tile < 8) {
        tile = 8;
    }
    boardWidth =
        tile * COLS;
    boardHeight =
        tile * ROWS;
    canvas.width =
        boardWidth;
    canvas.height =
        boardHeight;
}
resizeCanvas();
window.addEventListener(
    "resize",
    resizeCanvas
);
/*
====================================================
GAME STATE
====================================================
*/
let grid;
let player;
let ghosts = [];
let particles = [];
let score = 0;
let highScore =
    Number(
        localStorage.getItem(
            "infinitePacmanHighScore"
        )
    ) || 0;
let running = false;
let gameOver = false;
let lastTime = 0;
let animationId;
let timeRemaining = 180;
let ghostSpawnTimer = 0;
let wave = 1;
let combo = 1;
let comboTimer = 0;
let powerMode = false;
let powerTimer = 0;
let shake = 0;
let totalGhostsEaten = 0;
/*
====================================================
DIRECTIONS
====================================================
*/
const directions = {
    up:
    {
        x: 0,
        y: -1
    },
    down:
    {
        x: 0,
        y: 1
    },
    left:
    {
        x: -1,
        y: 0
    },
    right:
    {
        x: 1,
        y: 0
    }
};
/*
====================================================
GRID
====================================================
*/
function resetGrid() {
    grid =
        maze.map(
            row =>
                row.split("").map(Number)
        );
}
