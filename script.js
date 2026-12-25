
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const message = document.getElementById("message");
const startBtn = document.getElementById("startBtn");

const box = 20;
const total = canvas.width / box;

let snake;
let food;
let direction;
let nextDirection;
let score;
let gameInterval;
let running = false;

function startGame() {
    clearInterval(gameInterval);

    snake = [
        { x: 200, y: 200 },
        { x: 180, y: 200 },
        { x: 160, y: 200 }
    ];

    direction = "RIGHT";
    nextDirection = "RIGHT";
    score = 0;

    scoreDisplay.textContent = score;

    createFood();

    message.textContent = "Game Started!";
    startBtn.textContent = "Restart Game";

    running = true;

    gameInterval = setInterval(drawGame, 120);
}

function createFood() {
    do {
        food = {
            x: Math.floor(Math.random() * total) * box,
            y: Math.floor(Math.random() * total) * box
        };
    } while (snake.some(part =>
        part.x === food.x && part.y === food.y
    ));
}

// Control snake using arrow keys
document.addEventListener("keydown", function(event) {

    const keys = [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight"
    ];

    if (keys.includes(event.key)) {
        event.preventDefault();
    }

    if (!running) return;

    if (event.key === "ArrowUp" && direction !== "DOWN") {
        nextDirection = "UP";
    }
    else if (event.key === "ArrowDown" && direction !== "UP") {
        nextDirection = "DOWN";
    }
    else if (event.key === "ArrowLeft" && direction !== "RIGHT") {
        nextDirection = "LEFT";
    }
    else if (event.key === "ArrowRight" && direction !== "LEFT") {
        nextDirection = "RIGHT";
    }
});

function drawGame() {

    // Background
    ctx.fillStyle = "#172b24";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = "rgba(255,255,255,0.06)";

    for (let i = 0; i < canvas.width; i += box) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
    }

    direction = nextDirection;

    let headX = snake[0].x;
    let headY = snake[0].y;

    // Move snake
    if (direction === "UP") headY -= box;
    if (direction === "DOWN") headY += box;
    if (direction === "LEFT") headX -= box;
    if (direction === "RIGHT") headX += box;

    // Cross boundary and appear on opposite side
    headX = (headX + canvas.width) % canvas.width;
    headY = (headY + canvas.height) % canvas.height;

    const newHead = {
        x: headX,
        y: headY
    };

    // Check whether snake eats food
    const ateFood = headX === food.x && headY === food.y;

    // Check body collision
    // Tail moves away if food is not eaten
    const body = ateFood ? snake : snake.slice(0, -1);

    if (body.some(part =>
        part.x === headX && part.y === headY
    )) {
        gameOver();
        return;
    }

    snake.unshift(newHead);

    if (ateFood) {
        score++;
        scoreDisplay.textContent = score;
        createFood();
    } else {
        snake.pop();
    }

    // Draw snake
    snake.forEach((part, index) => {

        ctx.fillStyle = index === 0 ? "#f1c40f" : "#2ecc71";

        ctx.fillRect(
            part.x + 1,
            part.y + 1,
            box - 2,
            box - 2
        );
    });

    // Draw food
    ctx.fillStyle = "#ff4757";
    ctx.beginPath();
    ctx.arc(
        food.x + box / 2,
        food.y + box / 2,
        box / 2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
}

// Game over
function gameOver() {

    clearInterval(gameInterval);
    running = false;

    message.textContent = "GAME OVER! Final Score: " + score;

    startBtn.textContent = "Play Again";

    // Display game over on canvas
    ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ff4757";
    ctx.font = "bold 35px Arial";
    ctx.textAlign = "center";

    ctx.fillText("GAME OVER", canvas.width / 2, 185);

    ctx.fillStyle = "#f1c40f";
    ctx.font = "bold 24px Arial";

    ctx.fillText(
        "Score: " + score,
        canvas.width / 2,
        230
    );
}

startBtn.addEventListener("click", startGame);
