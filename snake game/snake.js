let direction = {x:0,y:0};
let inputDir = {x: 0, y: 0};
const foodSound = new Audio("food.mp3");
const gameOverSound = new Audio("gameoversound.mp3");
const moveSound = new Audio("move2.mp3");
const musicSound = new Audio("backgroundmusic.mp3");
let score = document.querySelector('.score');
let board = document.querySelector('.board');
let lastPaintTime = 0;
let speed = 5;
let snakeArray = [{x: 13, y: 15}];
let currentScore = 0;
let food = {x: 10, y: 12};

//runs the game and change the animation
function main(ctime){
  window.requestAnimationFrame(main);
  if((ctime - lastPaintTime)/1000 < 1/speed) return;
  lastPaintTime = ctime;
  gameEngine();
}

function isCollide(sarr){
  // check if head collides with body
  for (let i = 1; i < sarr.length; i++) {
    if(sarr[i].x === sarr[0].x && sarr[i].y === sarr[0].y) return true;
  }
  // check wall collision
  if(sarr[0].x <= 0 || sarr[0].x >= 18 || sarr[0].y <= 0 || sarr[0].y >= 18) return true;
  return false;
}

function gameEngine(){
  // Part 1: Update the snake array and food
  if(isCollide(snakeArray)){
    gameOverSound.play();
    score.innerHTML = "Score : " + 0;
    inputDir = {x:0 , y:0};
    alert("Game over! Press any key to play again.");
    gameOverSound.pause();
    snakeArray = [{x:13, y:15}];
    
    currentScore = 0;
  }

  // If food is eaten
  if(snakeArray[0].x === food.x && snakeArray[0].y === food.y){
    foodSound.play();
    currentScore += 1;
    score.innerHTML = "Score : "+ currentScore;
    snakeArray.unshift({...snakeArray[0]});

    let a = 2, b = 16;
    food = {
      x: Math.round(a + (b - a) * Math.random()),
      y: Math.round(a + (b - a) * Math.random())
    }
  }

  // Moving the snake
  for(let i = snakeArray.length - 2; i >= 0; i--){
    snakeArray[i + 1] = {...snakeArray[i]};
  }
  snakeArray[0].x += inputDir.x;
  snakeArray[0].y += inputDir.y;

  // Part 2: Render snake and food
  board.innerHTML = "";
  snakeArray.forEach((e, index) => {
    let snakeElement = document.createElement('div');
    snakeElement.style.gridRowStart = e.y;
    snakeElement.style.gridColumnStart = e.x;
    if(index === 0){
      snakeElement.classList.add('head');
    } else {
      snakeElement.classList.add('snake');
    }
    board.appendChild(snakeElement);
  });

  const foodElement = document.createElement('div');
  foodElement.style.gridRowStart = food.y;
  foodElement.style.gridColumnStart = food.x;
  foodElement.classList.add('food');
  board.appendChild(foodElement);
}

// Main logic start
window.addEventListener('keydown', (e) => {
  moveSound.play();
  switch(e.key){
    case "ArrowUp":
      inputDir = {x: 0, y: -1};
      break;
    case "ArrowDown":
      inputDir = {x: 0, y: 1};
      break;
    case "ArrowLeft":
      inputDir = {x: -1, y: 0};
      break;
    case "ArrowRight":
      inputDir = {x: 1, y: 0};
      break;
  }
});


window.requestAnimationFrame(main);
