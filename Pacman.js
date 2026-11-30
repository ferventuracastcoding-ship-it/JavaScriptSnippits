// ================================
// PAC-MAN MAIN GAME CODE
// ================================

// Get the canvas and drawing context.
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// -------------------------------
// GAME SETTINGS
// -------------------------------

const TILE = 24;

const ROWS = 21;
const COLS = 19;

canvas.width = COLS * TILE;
canvas.height = ROWS * TILE;

// -------------------------------
// MAZE
// -------------------------------

// # = wall
// . = pellet
// P = Pac-Man starting position
// G = ghost starting position

const maze = [
    "###################",
    "#........#........#",
    "#.###.###.###.###.#",
    "#.................#",
    "#.###.#.#####.#.###",
    "#.....#...#...#...#",
    "#####.###.#.###.###",
    "#.....#...G...#...#",
    "#.###.#.#####.#.###",
    "#...#...........#.#",
    "#.#.#.###.###.#.#.#",
    "#.#.............#.#",
    "#.###.#.#####.#.###",
    "#.....#...P...#...#",
    "#####.###.#.###.###",
    "#........#........#",
    "#.###.###.###.###.#",
    "#.................#",
    "#.###############.#",
    "#.................#",
    "###################"
];

// -------------------------------
// GAME VARIABLES
// -------------------------------

let score = 0;
let lives = 3;
let gameRunning = true;

let pellets = [];

// -------------------------------
// PAC-MAN
// -------------------------------

const pacman = {
    x: 9,
    y: 13,

    direction: "left",
    nextDirection: "left",

    speed: 1
};

// -------------------------------
// GHOSTS
// -------------------------------

const ghosts = [
    {
        x: 9,
        y: 7,
        color: "red",
        direction: "left"
    },

    {
        x: 10,
        y: 7,
        color: "pink",
        direction: "right"
    }
];

// -------------------------------
// CREATE PELLETS
// -------------------------------

function createPellets() {

    pellets = [];

    for (let y = 0; y < ROWS; y++) {

        for (let x = 0; x < COLS; x++) {

            if (maze[y][x] === ".") {

                pellets.push({
                    x: x,
                    y: y
                });
            }
        }
    }
}

// -------------------------------
// DRAW MAZE
// -------------------------------

function drawMaze() {

    for (let y = 0; y < ROWS; y++) {

        for (let x = 0; x < COLS; x++) {

            const tile = maze[y][x];

            // Draw walls.
            if (tile === "#") {

                ctx.fillStyle = "#1010aa";

                ctx.fillRect(
                    x * TILE,
                    y * TILE,
                    TILE,
                    TILE
                );
            }
        }
    }
}

// -------------------------------
// DRAW PELLETS
// -------------------------------

function drawPellets() {

    ctx.fillStyle = "white";

    pellets.forEach(pellet => {

        ctx.beginPath();

        ctx.arc(
            pellet.x * TILE + TILE / 2,
            pellet.y * TILE + TILE / 2,
            3,
            0,
            Math.PI * 2
        );

        ctx.fill();
    });
}

// -------------------------------
// DRAW PAC-MAN
// -------------------------------

function drawPacman() {

    const centerX =
        pacman.x * TILE + TILE / 2;

    const centerY =
        pacman.y * TILE + TILE / 2;

    ctx.fillStyle = "yellow";

    ctx.beginPath();

    ctx.arc(
        centerX,
        centerY,
        TILE / 2 - 2,
        0.25 * Math.PI,
        1.75 * Math.PI
    );

    ctx.lineTo(centerX, centerY);

    ctx.fill();
}

// -------------------------------
// DRAW GHOSTS
// -------------------------------

function drawGhosts() {

    ghosts.forEach(ghost => {

        const x = ghost.x * TILE;
        const y = ghost.y * TILE;

        ctx.fillStyle = ghost.color;

        // Ghost head.
        ctx.beginPath();

        ctx.arc(
            x + TILE / 2,
            y + TILE / 2,
            TILE / 2 - 2,
            Math.PI,
            0
        );

        ctx.lineTo(x + TILE - 2, y + TILE);

        ctx.lineTo(x + 2, y + TILE);

        ctx.closePath();

        ctx.fill();

        // Eyes.
        ctx.fillStyle = "white";

        ctx.beginPath();

        ctx.arc(x + 8, y + 9, 4, 0, Math.PI * 2);

        ctx.arc(x + 16, y + 9, 4, 0, Math.PI * 2);

        ctx.fill();

        ctx.fillStyle = "blue";

        ctx.beginPath();

        ctx.arc(x + 8, y + 9, 2, 0, Math.PI * 2);

        ctx.arc(x + 16, y + 9, 2, 0, Math.PI * 2);

        ctx.fill();
    });
}

// -------------------------------
// CHECK WALL
// -------------------------------

function isWall(x, y) {

    // Outside the maze is treated as a wall.
    if (
        x < 0 ||
        x >= COLS ||
        y < 0 ||
        y >= ROWS
    ) {
        return true;
    }

    return maze[y][x] === "#";
}

// -------------------------------
// MOVE PAC-MAN
// -------------------------------

function movePacman() {

    let dx = 0;
    let dy = 0;

    if (pacman.nextDirection === "up") {
        dy = -1;
    }

    if (pacman.nextDirection === "down") {
        dy = 1;
    }

    if (pacman.nextDirection === "left") {
        dx = -1;
    }

    if (pacman.nextDirection === "right") {
        dx = 1;
    }

    // Allow Pac-Man to change direction
    // only if the next tile isn't a wall.
    if (!isWall(pacman.x + dx, pacman.y + dy)) {

        pacman.direction =
            pacman.nextDirection;
    }

    // Calculate current direction.
    dx = 0;
    dy = 0;

    if (pacman.direction === "up") dy = -1;
    if (pacman.direction === "down") dy = 1;
    if (pacman.direction === "left") dx = -1;
    if (pacman.direction === "right") dx = 1;

    // Move if there isn't a wall.
    if (!isWall(pacman.x + dx, pacman.y + dy)) {

        pacman.x += dx;
        pacman.y += dy;
    }
}

// -------------------------------
// COLLECT PELLETS
// -------------------------------

function collectPellets() {

    for (let i = pellets.length - 1; i >= 0; i--) {

        if (
            pellets[i].x === pacman.x &&
            pellets[i].y === pacman.y
        ) {

            pellets.splice(i, 1);

            score += 10;
        }
    }

    // Win when all pellets are collected.
    if (pellets.length === 0) {

        gameRunning = false;

        alert("YOU WIN! Score: " + score);
    }
}

// -------------------------------
// MOVE GHOSTS
// -------------------------------

function moveGhosts() {

    ghosts.forEach(ghost => {

        const directions = [
            "up",
            "down",
            "left",
            "right"
        ];

        // Randomly choose a direction.
        let possibleDirections =
            directions.filter(direction => {

                let dx = 0;
                let dy = 0;

                if (direction === "up") dy = -1;
                if (direction === "down") dy = 1;
                if (direction === "left") dx = -1;
                if (direction === "right") dx = 1;

                return !isWall(
                    ghost.x + dx,
                    ghost.y + dy
                );
            });

        if (possibleDirections.length > 0) {

            ghost.direction =
                possibleDirections[
                    Math.floor(
                        Math.random() *
                        possibleDirections.length
                    )
                ];
        }

        let dx = 0;
        let dy = 0;

        if (ghost.direction === "up") dy = -1;
        if (ghost.direction === "down") dy = 1;
        if (ghost.direction === "left") dx = -1;
        if (ghost.direction === "right") dx = 1;

        if (!isWall(
            ghost.x + dx,
            ghost.y + dy
        )) {

            ghost.x += dx;
            ghost.y += dy;
        }
    });
}

// -------------------------------
// GHOST COLLISION
// -------------------------------

function checkGhostCollision() {

    ghosts.forEach(ghost => {

        if (
            ghost.x === pacman.x &&
            ghost.y === pacman.y
        ) {

            lives--;

            resetPacman();

            if (lives <= 0) {

                gameRunning = false;

                alert(
                    "GAME OVER!\nScore: " +
                    score
                );
            }
        }
    });
}

// -------------------------------
// RESET PAC-MAN
// -------------------------------

function resetPacman() {

    pacman.x = 9;
    pacman.y = 13;

    pacman.direction = "left";
    pacman.nextDirection = "left";
}

// -------------------------------
// KEYBOARD CONTROLS
// -------------------------------

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "ArrowUp" ||
            event.key === "w") {

            pacman.nextDirection = "up";
        }

        if (event.key === "ArrowDown" ||
            event.key === "s") {

            pacman.nextDirection = "down";
        }

        if (event.key === "ArrowLeft" ||
            event.key === "a") {

            pacman.nextDirection = "left";
        }

        if (event.key === "ArrowRight" ||
            event.key === "d") {

            pacman.nextDirection = "right";
        }
    }
);

// -------------------------------
// DRAW EVERYTHING
// -------------------------------

function drawGame() {

    // Clear screen.
    ctx.fillStyle = "black";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    // Draw game objects.
    drawMaze();

    drawPellets();

    drawPacman();

    drawGhosts();

    // Draw score.
    ctx.fillStyle = "white";

    ctx.font = "16px monospace";

    ctx.fillText(
        "SCORE: " + score,
        10,
        canvas.height - 5
    );

    ctx.fillText(
        "LIVES: " + lives,
        130,
        canvas.height - 5
    );
}

// -------------------------------
// MAIN GAME LOOP
// -------------------------------

let lastTime = 0;
let accumulator = 0;

const gameSpeed = 120;

function gameLoop(timestamp) {

    if (!gameRunning) {
        drawGame();
        return;
    }

    const deltaTime =
        timestamp - lastTime;

    lastTime = timestamp;

    accumulator += deltaTime;

    // Update the game every 120ms.
    if (accumulator >= gameSpeed) {

        accumulator = 0;

        // 1. Move Pac-Man.
        movePacman();

        // 2. Collect pellets.
        collectPellets();

        // 3. Move ghosts.
        moveGhosts();

        // 4. Check collisions.
        checkGhostCollision();
    }

    // Draw the current game state.
    drawGame();

    // Run the next frame.
    requestAnimationFrame(gameLoop);
}

// -------------------------------
// START GAME
// -------------------------------

createPellets();

requestAnimationFrame(gameLoop);
