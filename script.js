
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const message = document.getElementById("message");
const startBtn = document.getElementById("startBtn");

const box = 20;

let snake;
let food;
let direction;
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
    score = 0;
    scoreDisplay.textContent = score;

    createFood();

    message.textContent = "Game Started!";
    startBtn.textContent = "Restart Game";

    running = true;
    gameInterval = setInterval(drawGame, 120);
}

function createFood() {
    food = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };

    if (snake && snake.some(part =>
        part.x === food.x && part.y === food.y
    )) {
        createFood();
    }
}

document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (key === "ArrowUp" && direction !== "DOWN") {
        direction = "UP";
    }
    else if (key === "ArrowDown" && direction !== "UP") {
        direction = "DOWN";
    }
    else if (key === "ArrowLeft" && direction !== "RIGHT") {
        direction = "LEFT";
    }
    else if (key === "ArrowRight" && direction !== "LEFT") {
        direction = "RIGHT";
    }
});

function drawGame() {
    ctx.fillStyle = "#101820";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw snake
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#2ecc71" : "#27ae60";
        ctx.fillRect(part.x, part.y, box - 2, box - 2);
    });

    // Draw food
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box - 2, box - 2);

    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === "UP") headY -= box;
    if (direction === "DOWN") headY += box;
    if (direction === "LEFT") headX -= box;
    if (direction === "RIGHT") headX += box;

    // Check food collision
    if (headX === food.x && headY === food.y) {
        score++;
        scoreDisplay.textContent = score;
        createFood();
    } else {
        snake.pop();
    }

    const newHead = { x: headX, y: headY };

    // Check wall collision
    if (
        headX < 0 || headY < 0 ||
        headX >= canvas.width || headY >= canvas.height
    ) {
        gameOver();
        return;
    }

    // Check self collision
    if (snake.some(part => part.x === headX && part.y === headY)) {
        gameOver();
        return;
    }

    snake.unshift(newHead);
}

function gameOver() {
    clearInterval(gameInterval);
    running = false;
    message.textContent = "Game Over! Your Score: " + score;
}

startBtn.addEventListener("click", startGame);
