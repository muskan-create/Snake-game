// for(let i=0;i<row*col;i++){
//     const block=document.createElement('div')
//     block.classList.add('block')
//     board.appendChild(block);
// }

const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const start = document.querySelector(".start-game")
const GameOver = document.querySelector(".Game-over")
const HighScore = document.querySelector("#high-score")
const score = document.querySelector("#score")
const time = document.querySelector("#time")
const BlockHeight = 30;
const BlockWidth = 30;
const row = Math.floor(board.clientHeight / BlockHeight);
const col = Math.floor(board.clientWidth / BlockWidth);
const blocks = [];
let intervalId = null;
let timeintervalId=null
let food = {
    x: Math.floor(Math.random() * row), y: Math.floor(Math.random() * col)
};
let snake = [
    { x: 1, y: 2 }, //treated as first object as well as head of snake
    // {x:1, y:3},
    // {x:1, y:4}
];
let Highscore = localStorage.getItem("Highscore") || 0
HighScore.innerText = Highscore
let Scores = 0
let Time = `00-00`

let direction = "down";
for (let i = 0; i < row; i++) {
    for (let j = 0; j < col; j++) {
        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        // block.innerText = `${i}-${j}`;
        blocks[`${i}-${j}`] = block;
    }
}

function render() {
    let head = null;
    blocks[`${food.x}-${food.y}`].classList.add('food');
    if (direction === "left") head = { x: snake[0].x, y: snake[0].y - 1 };
    else if (direction === "right") head = { x: snake[0].x, y: snake[0].y + 1 };
    else if (direction === "up") head = { x: snake[0].x - 1, y: snake[0].y };
    else if (direction === "down") head = { x: snake[0].x + 1, y: snake[0].y };
    // wall collison logice
    if (head.x < 0 || head.y < 0 || head.x >= row || head.y >= col) {
        // alert("GameOver");
        clearInterval(intervalId);
        modal.style.display = "flex";
        start.style.display = "none";
        GameOver.style.display = "flex";
        return;
    }
    // food consume logic
    if (head.x == food.x && head.y == food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove('food');
        food = { x: Math.floor(Math.random() * row), y: Math.floor(Math.random() * col) };
        blocks[`${food.x}-${food.y}`].classList.add("food")
        snake.unshift(head);
        Scores += 10
        score.innerText = Scores
        if (Scores > Highscore) {
            Highscore = Scores
            localStorage.setItem("Highscore", Highscore)
        }
    }
    snake.forEach((element) => {
        // console.log(blocks[`${element.x}-${element.y}`]);
        blocks[`${element.x}-${element.y}`].classList.remove("fill");
    });

    snake.unshift(head);// insert new object make as head more like we say snake head move on desired direction
    snake.pop();// if food is not consume then last object when it move one block at a time
    snake.forEach((element) => {
        // console.log(blocks[`${element.x}-${element.y}`]);
        blocks[`${element.x}-${element.y}`].classList.add("fill");
    });
}
startButton.addEventListener("click", () => {
    modal.style.display = "none";
    intervalId = setInterval(() => {
        render();
    }, 300);
    timeintervalId=setInterval(() => {
        let[min,sec]=Time.split("-").map(Number)
        if(sec==59){
            min+=1
            sec=0
        }
        else{sec+=1}
        Time=`${min}-${sec}`
        time.innerText=Time   
        
        
    }, 1000);
});
function restartgame() {
    blocks[`${food.x}-${food.y}`].classList.remove('food');
    snake.forEach((element) => {
        // console.log(blocks[`${element.x}-${element.y}`]);
        blocks[`${element.x}-${element.y}`].classList.remove("fill");
    });
    Scores = 0
    Time = `00-00`
    score.innerText = Scores
    time.innerText = Time
    HighScore.innerText = Highscore
    modal.style.display = "none";
    snake = [
        { x: 1, y: 2 }, //treated as first object as well as head of snake
        // {x:1, y:3},
        // {x:1, y:4}
    ];
    food = { x: Math.floor(Math.random() * row), y: Math.floor(Math.random() * col) }
    intervalId = setInterval(() => {
        render();
    }, 300)


}
// GameOver.addEventListener("click", restartgame) or
GameOver.addEventListener("click", () => {
    restartgame();
})


// intervalId = setInterval(() => {
//     render();
// }, 400);
// less interval time snake move fast more like interval time inversly proptional to snake speed
/* During putting event listner first click on page then pressing any key would be helpful otherwise(view in consle) it will not work
script.js:67 ArrowUp
script.js:67 ArrowDown 
script.js:67 ArrowLeft 
script.js:67 ArrowRight
 */
addEventListener("keydown", (event) => {
    // console.log(event.key)
    if (event.key == "ArrowUp") direction = "up";
    else if (event.key == "ArrowDown") direction = "down";
    else if (event.key == "ArrowLeft") direction = "left";
    else if (event.key == "ArrowRight") direction = "right";
});
